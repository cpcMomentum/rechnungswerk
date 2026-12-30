<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\Mandate;
use OCA\Rechnungswerk\Db\MandateMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\DirectDebitService;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCP\Security\ICrypto;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class DirectDebitServiceTest extends TestCase {

	use CompanyClockStub;
	use TranslatorStub;

	private const IBAN = 'DE89370400440532013000';

	private MandateMapper&MockObject $mandates;
	private bool $sepa = true;

	protected function setUp(): void {
		parent::setUp();
		$this->mandates = $this->createMock(MandateMapper::class);
		$this->sepa = true;
	}

	private function service(): DirectDebitService {
		$crypto = $this->createMock(ICrypto::class);
		$crypto->method('decrypt')->willReturnCallback(static fn (string $c) => substr($c, 4));
		$entitlement = $this->createMock(EntitlementService::class);
		$entitlement->method('hasFeature')->willReturnCallback(fn (string $flag) => $flag === 'sepa_export' ? $this->sepa : true);
		return new DirectDebitService(
			$this->mandates,
			$crypto,
			$this->companyClock('2026-12-16T10:00:00Z', 'Europe/Berlin', '', [8 => 'Pacific/Kiritimati']),
			$entitlement,
			$this->l10nStub(),
		);
	}

	private function mandate(int $id = 5, string $status = Mandate::STATUS_ACTIVE, ?int $customerId = 7, string $signedAt = '2026-12-01'): Mandate {
		$m = new Mandate();
		$m->setId($id);
		$m->setReference('M-2026-0001');
		$m->setScheme(Mandate::SCHEME_CORE);
		$m->setRecurring(1);
		$m->setFinalRequested(0);
		$m->setStatus($status);
		$m->setSignedAt(new DateTime($signedAt));
		$m->setIbanEnc('enc:' . self::IBAN);
		$m->setIbanMasked('DE89 •••• 3000');
		$m->setCustomerId($customerId);
		return $m;
	}

	private function settings(?string $creditorId = 'DE98ZZZ09999999999', int $prenotice = 14): Settings {
		$s = new Settings();
		$s->setSepaCreditorId($creditorId);
		$s->setSepaPrenoticeDays($prenotice);
		return $s;
	}

	private function draft(?int $customerId = 7): Invoice {
		$i = new Invoice();
		$i->setInvoiceType(Invoice::TYPE_INVOICE);
		$i->setStatus(Invoice::STATUS_DRAFT);
		$i->setCustomerId($customerId);
		return $i;
	}

	public function testDraftWithoutPaymentFieldsStaysUntouched(): void {
		$invoice = $this->draft();
		$this->mandates->expects($this->never())->method('find');

		$this->service()->applyToDraft($invoice, ['recipientName' => 'Kunde AG'], $this->settings());

		$this->assertNull($invoice->getPaymentMethod());
	}

	/** @return array<string, array{string}> */
	public static function plainMethods(): array {
		return ['transfer' => ['transfer'], 'cash' => ['cash']];
	}

	#[DataProvider('plainMethods')]
	public function testTransferAndCashClearAnyMandate(string $method): void {
		$invoice = $this->draft();
		$invoice->setPaymentMethod('sepa_dd');
		$invoice->setMandateId(5);
		$invoice->setSepaMandateRef('M-1');
		$invoice->setSepaDebtorIban('DE89XXXXXXXXXXXXXX3000');

		$this->service()->applyToDraft($invoice, ['paymentMethod' => $method, 'mandateId' => 5], $this->settings());

		$this->assertSame($method, $invoice->getPaymentMethod());
		$this->assertNull($invoice->getMandateId());
		$this->assertNull($invoice->getSepaMandateRef());
		$this->assertNull($invoice->getSepaDebtorIban());
	}

	public function testDirectDebitStoresTheMandateAndAMaskedSnapshot(): void {
		$this->mandates->method('find')->with(5)->willReturn($this->mandate());
		$invoice = $this->draft();

		$this->service()->applyToDraft($invoice, ['paymentMethod' => 'sepa_dd', 'mandateId' => 5], $this->settings());

		$this->assertSame('sepa_dd', $invoice->getPaymentMethod());
		$this->assertSame(5, $invoice->getMandateId());
		$this->assertSame('M-2026-0001', $invoice->getSepaMandateRef());
		$this->assertSame('DE89XXXXXXXXXXXXXX3000', $invoice->getSepaDebtorIban());
		$this->assertSame('CORE', $invoice->getSepaScheme());
		$this->assertSame('DE98ZZZ09999999999', $invoice->getSepaCreditorId());
	}

	public function testDirectDebitDraftMayWaitForItsMandate(): void {
		$invoice = $this->draft();

		$this->service()->applyToDraft($invoice, ['paymentMethod' => 'sepa_dd'], $this->settings());

		$this->assertSame('sepa_dd', $invoice->getPaymentMethod());
		$this->assertNull($invoice->getMandateId());
	}

	public function testAMandateAloneKeepsTheStoredDirectDebitMethod(): void {
		$this->mandates->method('find')->willReturn($this->mandate());
		$invoice = $this->draft();
		$invoice->setPaymentMethod('sepa_dd');

		$this->service()->applyToDraft($invoice, ['mandateId' => '5'], $this->settings());

		$this->assertSame(5, $invoice->getMandateId());
	}

	/** @return array<string, array{array<string, mixed>, ?Mandate}> */
	public static function unusableDrafts(): array {
		return [
			'unknown method' => [['paymentMethod' => 'paypal'], null],
			'method not text' => [['paymentMethod' => ['sepa_dd']], null],
			'mandate id not a number' => [['paymentMethod' => 'sepa_dd', 'mandateId' => 'abc'], null],
			'unknown mandate' => [['paymentMethod' => 'sepa_dd', 'mandateId' => 99], null],
		];
	}

	/** @param array<string, mixed> $data */
	#[DataProvider('unusableDrafts')]
	public function testUnusableInputIsAValidationError(array $data, ?Mandate $mandate): void {
		$this->mandates->method('find')->willReturn($mandate);

		try {
			$this->service()->applyToDraft($this->draft(), $data, $this->settings());
			$this->fail('Erwartete ValidationException');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::VALIDATION_FAILED, $e->getErrorCode());
		}
	}

	public function testARevokedMandateCannotBeChosen(): void {
		$this->mandates->method('find')->willReturn($this->mandate(status: Mandate::STATUS_REVOKED));

		$this->expectException(ValidationException::class);
		$this->service()->applyToDraft($this->draft(), ['paymentMethod' => 'sepa_dd', 'mandateId' => 5], $this->settings());
	}

	public function testAMandateExpiresOnTheDayOfItsOwnCompany(): void {
		$mandate = $this->mandate(signedAt: '2023-12-16');
		$this->mandates->method('find')->willReturn($mandate);
		$this->service()->applyToDraft($this->draft(), ['paymentMethod' => 'sepa_dd', 'mandateId' => 5], $this->settings());

		$mandate->setCompanyId(8);
		$draft = $this->draft();
		$draft->setCompanyId(8);
		$this->expectException(ValidationException::class);
		$this->expectExceptionMessage('verfallen');
		$this->service()->applyToDraft($draft, ['paymentMethod' => 'sepa_dd', 'mandateId' => 5], $this->settings());
	}

	public function testAnExpiredMandateCannotBeChosen(): void {
		$this->mandates->method('find')->willReturn($this->mandate(signedAt: '2023-12-01'));

		$this->expectException(ValidationException::class);
		$this->service()->applyToDraft($this->draft(), ['paymentMethod' => 'sepa_dd', 'mandateId' => 5], $this->settings());
	}

	public function testAMandateOfAnotherCustomerCannotBeChosen(): void {
		$this->mandates->method('find')->willReturn($this->mandate(customerId: 8));

		$this->expectException(ValidationException::class);
		$this->service()->applyToDraft($this->draft(customerId: 7), ['paymentMethod' => 'sepa_dd', 'mandateId' => 5], $this->settings());
	}

	public function testAMandateWithoutCustomerFitsAnInlineRecipient(): void {
		$this->mandates->method('find')->willReturn($this->mandate(customerId: null));
		$invoice = $this->draft(customerId: null);

		$this->service()->applyToDraft($invoice, ['paymentMethod' => 'sepa_dd', 'mandateId' => 5], $this->settings());

		$this->assertSame(5, $invoice->getMandateId());
	}

	public function testDirectDebitWithoutTheLicenseIsLocked(): void {
		$this->sepa = false;

		try {
			$this->service()->applyToDraft($this->draft(), ['paymentMethod' => 'sepa_dd'], $this->settings());
			$this->fail('Erwartete FeatureLockedException');
		} catch (FeatureLockedException $e) {
			$this->assertSame('sepa_export', $e->getFeature());
		}
	}

	public function testTransferAndCashNeedNoLicense(): void {
		$this->sepa = false;
		$invoice = $this->draft();

		$this->service()->applyToDraft($invoice, ['paymentMethod' => 'cash'], $this->settings());

		$this->assertSame('cash', $invoice->getPaymentMethod());
	}

	private function readyToCommit(string $due = '2026-12-30'): Invoice {
		$invoice = $this->draft();
		$invoice->setPaymentMethod('sepa_dd');
		$invoice->setMandateId(5);
		$invoice->setIssueDate(new DateTime('2026-12-16'));
		$invoice->setDueDate(new DateTime($due));
		return $invoice;
	}

	public function testCommitFreezesTheCurrentMandateAndCreditor(): void {
		$this->mandates->method('find')->willReturn($this->mandate());
		$invoice = $this->readyToCommit();
		$invoice->setSepaMandateRef('stale');

		$this->service()->prepareCommit($invoice, $this->settings());

		$this->assertSame('M-2026-0001', $invoice->getSepaMandateRef());
		$this->assertSame('DE89XXXXXXXXXXXXXX3000', $invoice->getSepaDebtorIban());
		$this->assertSame('DE98ZZZ09999999999', $invoice->getSepaCreditorId());
		$this->assertSame('CORE', $invoice->getSepaScheme());
	}

	public function testCommitIgnoresInvoicesThatAreNotDirectDebits(): void {
		$this->mandates->expects($this->never())->method('find');
		$invoice = $this->draft();
		$invoice->setPaymentMethod('transfer');

		$this->service()->prepareCommit($invoice, $this->settings(creditorId: null));

		$this->addToAssertionCount(1);
	}

	/** @return array<string, array{callable(self): array{Invoice, Settings, ?Mandate}}> */
	public static function notReady(): array {
		return [
			'no creditor id' => [static fn (self $t) => [$t->readyToCommit(), $t->settings(creditorId: null), $t->mandate()]],
			'invalid creditor id' => [static fn (self $t) => [$t->readyToCommit(), $t->settings(creditorId: 'DE97ZZZ09999999999'), $t->mandate()]],
			'no mandate chosen' => [static function (self $t) {
				$i = $t->readyToCommit();
				$i->setMandateId(null);
				return [$i, $t->settings(), null];
			}],
			'mandate deleted meanwhile' => [static fn (self $t) => [$t->readyToCommit(), $t->settings(), null]],
			'mandate revoked meanwhile' => [static fn (self $t) => [$t->readyToCommit(), $t->settings(), $t->mandate(status: Mandate::STATUS_REVOKED)]],
			'mandate expired' => [static fn (self $t) => [$t->readyToCommit(), $t->settings(), $t->mandate(signedAt: '2023-12-01')]],
			'mandate of another customer' => [static fn (self $t) => [$t->readyToCommit(), $t->settings(), $t->mandate(customerId: 8)]],
			'no due date' => [static function (self $t) {
				$i = $t->readyToCommit();
				$i->setDueDate(null);
				return [$i, $t->settings(), $t->mandate()];
			}],
			'due date inside the prenotice period' => [static fn (self $t) => [$t->readyToCommit('2026-12-29'), $t->settings(), $t->mandate()]],
		];
	}

	/** @param callable(self): array{Invoice, Settings, ?Mandate} $case */
	#[DataProvider('notReady')]
	public function testCommitRefusesAnIncompleteDirectDebit(callable $case): void {
		[$invoice, $settings, $mandate] = $case($this);
		$this->mandates->method('find')->willReturn($mandate);

		try {
			$this->service()->prepareCommit($invoice, $settings);
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertNotInstanceOf(FeatureLockedException::class, $e);
			$this->assertSame(ErrorCode::DIRECT_DEBIT_NOT_READY, $e->getErrorCode());
			$this->assertStringNotContainsString('0532013000', $e->getMessage());
		}
	}

	public function testDueDateExactlyAtTheEndOfThePrenoticePeriodIsEnough(): void {
		$this->mandates->method('find')->willReturn($this->mandate());

		$this->service()->prepareCommit($this->readyToCommit('2026-12-30'), $this->settings(prenotice: 14));

		$this->addToAssertionCount(1);
	}

	public function testAShorterAgreedPrenoticePeriodIsHonoured(): void {
		$this->mandates->method('find')->willReturn($this->mandate());

		$this->service()->prepareCommit($this->readyToCommit('2026-12-17'), $this->settings(prenotice: 1));

		$this->addToAssertionCount(1);
	}

	public function testCommitOfADirectDebitWithoutTheLicenseIsLocked(): void {
		$this->sepa = false;

		$this->expectException(FeatureLockedException::class);
		$this->service()->prepareCommit($this->readyToCommit(), $this->settings());
	}

	public function testADirectDebitWithoutPaymentTermGetsThePrenoticePeriod(): void {
		$invoice = $this->draft();

		$this->service()->applyToDraft($invoice, ['paymentMethod' => 'sepa_dd'], $this->settings(prenotice: 10));

		$this->assertSame(10, $invoice->getPaymentTermDays());
	}

	public function testAnExplicitPaymentTermIsKept(): void {
		$invoice = $this->draft();
		$invoice->setPaymentTermDays(3);

		$this->service()->applyToDraft($invoice, ['paymentMethod' => 'sepa_dd'], $this->settings(prenotice: 10));

		$this->assertSame(3, $invoice->getPaymentTermDays());
	}

	public function testACustomerMandateNeverFitsARecipientWithoutCustomer(): void {
		$this->mandates->method('find')->willReturn($this->mandate(customerId: 7));

		$this->expectException(ValidationException::class);
		$this->service()->applyToDraft($this->draft(customerId: null), ['paymentMethod' => 'sepa_dd', 'mandateId' => 5], $this->settings());
	}

	public function testAMandateWithoutCustomerStillFitsACustomerInvoice(): void {
		$this->mandates->method('find')->willReturn($this->mandate(customerId: null));
		$invoice = $this->draft(customerId: 7);

		$this->service()->applyToDraft($invoice, ['paymentMethod' => 'sepa_dd', 'mandateId' => 5], $this->settings());

		$this->assertSame(5, $invoice->getMandateId());
	}

	public function testChangingTheCustomerRechecksTheMandate(): void {
		$this->mandates->method('find')->willReturn($this->mandate(customerId: 7));
		$invoice = $this->draft(customerId: 8);
		$invoice->setPaymentMethod('sepa_dd');
		$invoice->setMandateId(5);

		$this->expectException(ValidationException::class);
		$this->service()->applyToDraft($invoice, ['customerId' => 8], $this->settings());
	}

	public function testKeepingTheCustomerRefreshesTheSnapshot(): void {
		$this->mandates->method('find')->willReturn($this->mandate(customerId: 7));
		$invoice = $this->draft(customerId: 7);
		$invoice->setPaymentMethod('sepa_dd');
		$invoice->setMandateId(5);

		$this->service()->applyToDraft($invoice, ['customerId' => 7], $this->settings());

		$this->assertSame('M-2026-0001', $invoice->getSepaMandateRef());
	}

	public function testDiscountTermsAreNotOfferedWithADirectDebit(): void {
		$invoice = $this->draft();
		$invoice->setDiscountTerms('2 % bei Zahlung binnen 7 Tagen');

		try {
			$this->service()->applyToDraft($invoice, ['paymentMethod' => 'sepa_dd'], $this->settings());
			$this->fail('Erwartete ValidationException');
		} catch (ValidationException $e) {
			$this->assertStringContainsString('Skonto', $e->getMessage());
		}
	}

	public function testAddingDiscountTermsToADirectDebitIsRejected(): void {
		$invoice = $this->draft();
		$invoice->setPaymentMethod('sepa_dd');
		$invoice->setDiscountTerms('2 %');

		$this->expectException(ValidationException::class);
		$this->service()->applyToDraft($invoice, ['discountTerms' => '2 %'], $this->settings());
	}

	public function testCommitRefusesADirectDebitWithDiscountTerms(): void {
		$this->mandates->method('find')->willReturn($this->mandate());
		$invoice = $this->readyToCommit();
		$invoice->setDiscountTerms('2 %');

		try {
			$this->service()->prepareCommit($invoice, $this->settings());
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::DIRECT_DEBIT_NOT_READY, $e->getErrorCode());
		}
	}

	public function testAShortPaymentTermIsWarnedAboutWhenSaving(): void {
		$invoice = $this->draft();
		$invoice->setPaymentMethod('sepa_dd');
		$invoice->setPaymentTermDays(5);

		$this->assertSame([DirectDebitService::WARNING_TERM_BELOW_PRENOTICE], $this->service()->warnings($invoice, $this->settings(prenotice: 14)));

		$invoice->setPaymentTermDays(14);
		$this->assertSame([], $this->service()->warnings($invoice, $this->settings(prenotice: 14)));
		$invoice->setPaymentMethod('transfer');
		$invoice->setPaymentTermDays(1);
		$this->assertSame([], $this->service()->warnings($invoice, $this->settings(prenotice: 14)));
	}

	private function original(?Mandate $mandate, ?int $customerId = 7): Invoice {
		$this->mandates->method('find')->willReturn($mandate);
		$original = $this->draft($customerId);
		$original->setPaymentMethod('sepa_dd');
		$original->setMandateId(5);
		$original->setSepaMandateRef('M-2026-0001');
		$original->setSepaDebtorIban('DE89XXXXXXXXXXXXXX3000');
		$original->setSepaScheme('CORE');
		$original->setSepaCreditorId('DE98ZZZ09999999999');
		return $original;
	}

	private function copyOf(Invoice $original): Invoice {
		$copy = new Invoice();
		$copy->setCustomerId($original->getCustomerId());
		return $copy;
	}

	public function testDuplicatingAUsableDirectDebitKeepsIt(): void {
		$original = $this->original($this->mandate());
		$copy = $this->copyOf($original);

		$this->assertNull($this->service()->carryOver($original, $copy));
		$this->assertSame('sepa_dd', $copy->getPaymentMethod());
		$this->assertSame(5, $copy->getMandateId());
		$this->assertSame('DE89XXXXXXXXXXXXXX3000', $copy->getSepaDebtorIban());
	}

	/** @return array<string, array{callable(self): array{Invoice, bool}}> */
	public static function unusableOriginals(): array {
		return [
			'mandate revoked' => [static fn (self $t) => [$t->original($t->mandate(status: Mandate::STATUS_REVOKED)), true]],
			'mandate gone' => [static fn (self $t) => [$t->original(null), true]],
			'mandate expired' => [static fn (self $t) => [$t->original($t->mandate(signedAt: '2023-12-01')), true]],
			'mandate of another customer' => [static fn (self $t) => [$t->original($t->mandate(customerId: 8)), true]],
			'no license' => [static fn (self $t) => [$t->original($t->mandate()), false]],
		];
	}

	/** @param callable(self): array{Invoice, bool} $case */
	#[DataProvider('unusableOriginals')]
	public function testDuplicatingAnUnusableDirectDebitFallsBackToTransfer(callable $case): void {
		[$original, $licensed] = $case($this);
		$this->sepa = $licensed;
		$copy = $this->copyOf($original);

		$this->assertSame(DirectDebitService::WARNING_DIRECT_DEBIT_RESET, $this->service()->carryOver($original, $copy));
		$this->assertSame('transfer', $copy->getPaymentMethod());
		$this->assertNull($copy->getMandateId());
		$this->assertNull($copy->getSepaDebtorIban());
		$this->assertNull($copy->getSepaMandateRef());
	}

	public function testDuplicatingCashKeepsCash(): void {
		$original = $this->draft();
		$original->setPaymentMethod('cash');
		$copy = $this->copyOf($original);

		$this->assertNull($this->service()->carryOver($original, $copy));
		$this->assertSame('cash', $copy->getPaymentMethod());
	}

	public function testASeriesNeedsAMandateForRecurringPayments(): void {
		$mandate = $this->mandate();
		$mandate->setRecurring(0);
		$original = $this->original($mandate);
		$template = $this->copyOf($original);
		$template->setInvoiceType(Invoice::TYPE_RECURRING_TEMPLATE);

		$this->assertNull($this->service()->carryOver($original, $this->copyOf($original)));
		$this->assertSame(DirectDebitService::WARNING_DIRECT_DEBIT_RESET, $this->service()->carryOver($original, $template));
		$this->expectException(ValidationException::class);
		$this->service()->applyToDraft($template, ['paymentMethod' => 'sepa_dd', 'mandateId' => 5], $this->settings());
	}

	public function testAMandateOfAnotherCompanyCannotBeChosen(): void {
		$mandate = $this->mandate();
		$mandate->setCompanyId(3);
		$this->mandates->method('find')->willReturn($mandate);
		$draft = $this->draft();
		$draft->setCompanyId(3);
		$this->service()->applyToDraft($draft, ['paymentMethod' => 'sepa_dd', 'mandateId' => 5], $this->settings());
		$this->assertSame(5, $draft->getMandateId());

		$draft->setCompanyId(8);
		$this->expectException(ValidationException::class);
		$this->service()->applyToDraft($draft, ['paymentMethod' => 'sepa_dd', 'mandateId' => 5], $this->settings());
	}
}
