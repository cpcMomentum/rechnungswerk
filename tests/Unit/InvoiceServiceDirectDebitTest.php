<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItem;
use OCA\Rechnungswerk\Db\InvoiceItemMapper;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Service\ArchiveService;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\CountryService;
use OCA\Rechnungswerk\Service\DirectDebitService;
use OCA\Rechnungswerk\Service\DocumentStore;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\MailService;
use OCA\Rechnungswerk\Service\NumberFormatMessage;
use OCA\Rechnungswerk\Service\SettingsService;
use OCA\Rechnungswerk\Service\ZugferdService;
use OCP\IDBConnection;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/** The invoice lifecycle hands payment method and mandate to DirectDebitService at the right moments. */
class InvoiceServiceDirectDebitTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private InvoiceMapper&MockObject $invoiceMapper;
	private DirectDebitService&MockObject $directDebit;
	private IDBConnection&MockObject $db;
	private Settings $settings;
	private ?Invoice $inserted = null;

	protected function setUp(): void {
		parent::setUp();
		$this->invoiceMapper = $this->createMock(InvoiceMapper::class);
		$this->directDebit = $this->createMock(DirectDebitService::class);
		$this->db = $this->createMock(IDBConnection::class);
		$this->settings = new Settings();
		$this->settings->setOwnerUserId('__company__');
		$this->settings->setCompanyName('Muster GmbH');
		$this->settings->setVatId('DE123456789');
		$this->invoiceMapper->method('insert')->willReturnCallback(function (Invoice $i): Invoice {
			$i->setId(99);
			return $this->inserted = $i;
		});
		$this->invoiceMapper->method('update')->willReturnArgument(0);
	}

	private function service(): InvoiceService {
		$settingsService = $this->createMock(SettingsService::class);
		$settingsService->method('getCompany')->willReturn($this->settings);
		$settingsService->method('reserveNextNumber')->willReturn('RE-2026-0007');
		$items = $this->createMock(InvoiceItemMapper::class);
		$item = new InvoiceItem();
		$item->setName('Beratung');
		$item->setQuantity('1');
		$item->setUnitPriceE4(1000000);
		$item->setTaxRateBp(1900);
		$item->setLineTotalCents(10000);
		$items->method('findByInvoice')->willReturn([$item]);
		return new InvoiceService(
			$this->invoiceMapper,
			$items,
			$settingsService,
			$this->createMock(ZugferdService::class),
			$this->createMock(ArchiveService::class),
			$this->createMock(DocumentStore::class),
			$this->createMock(MailService::class),
			$this->createMock(CountryService::class),
			$this->db,
			$this->createMock(LoggerInterface::class),
			new NumberFormatMessage($this->l10nStub()),
			$this->l10nStub(),
			$this->createMock(AuditService::class),
			$this->companyClock('2026-12-16T10:00:00Z', 'Europe/Berlin'),
			$this->createMock(AttachmentService::class),
			$this->directDebit,
			$this->createMock(\OCA\Rechnungswerk\Service\TextSnippetService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\EntitlementService::class),
		);
	}

	private function stored(string $type = Invoice::TYPE_INVOICE): Invoice {
		$doc = new Invoice();
		$doc->setId(7);
		$doc->setInvoiceType($type);
		$doc->setStatus(Invoice::STATUS_DRAFT);
		$doc->setRecipientName('Kunde AG');
		$doc->setRecipientCountry('DE');
		$doc->setCreatedAt(new DateTime('2026-12-01'));
		$doc->setUpdatedAt(new DateTime('2026-12-01'));
		$this->invoiceMapper->method('findOne')->willReturn($doc);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($doc);
		return $doc;
	}

	public function testCreatingAnInvoiceAppliesThePaymentFields(): void {
		$data = ['recipientName' => 'Kunde AG', 'paymentMethod' => 'sepa_dd', 'mandateId' => 5];
		$this->directDebit->expects($this->once())->method('applyToDraft')
			->with($this->isInstanceOf(Invoice::class), $data, $this->settings);

		$this->service()->create('alice', $data);
	}

	public function testUpdatingAnInvoiceAppliesThePaymentFields(): void {
		$this->stored();
		$this->directDebit->expects($this->once())->method('applyToDraft')
			->with($this->isInstanceOf(Invoice::class), ['paymentMethod' => 'cash'], $this->settings);

		$this->service()->updateInvoice(7, ['paymentMethod' => 'cash']);
	}

	public function testUpdatingAQuoteIgnoresThePaymentFields(): void {
		$this->stored(Invoice::TYPE_QUOTE);
		$this->directDebit->expects($this->never())->method('applyToDraft');

		$this->service()->update(7, ['paymentMethod' => 'sepa_dd']);
	}

	public function testCommitChecksTheDirectDebitWithIssueAndDueDateSet(): void {
		$draft = $this->stored();
		$draft->setPaymentMethod('sepa_dd');
		$draft->setPaymentTermDays(14);
		$this->directDebit->expects($this->once())->method('prepareCommit')
			->willReturnCallback(function (Invoice $invoice, Settings $settings): void {
				$this->assertSame('2026-12-16', $invoice->getIssueDate()?->format('Y-m-d'));
				$this->assertSame('2026-12-30', $invoice->getDueDate()?->format('Y-m-d'));
				$this->assertSame($this->settings, $settings);
			});

		$this->service()->commit(7);

		$this->assertSame(Invoice::STATUS_COMMITTED, $draft->getStatus());
	}

	public function testARefusedDirectDebitRollsTheCommitBack(): void {
		$draft = $this->stored();
		$draft->setPaymentMethod('sepa_dd');
		$this->directDebit->method('prepareCommit')->willThrowException(
			(new IllegalStateException('Mandat widerrufen'))->withErrorCode(ErrorCode::DIRECT_DEBIT_NOT_READY)
		);
		$this->db->expects($this->once())->method('rollBack');
		$this->db->expects($this->never())->method('commit');
		$this->invoiceMapper->expects($this->never())->method('update');

		$this->expectException(IllegalStateException::class);
		$this->service()->commit(7);
	}

	public function testDuplicateLetsDirectDebitServiceDecideAndReportsAReset(): void {
		$original = $this->stored();
		$original->setStatus(Invoice::STATUS_COMMITTED);
		$original->setPaymentMethod('sepa_dd');
		$this->directDebit->expects($this->once())->method('carryOver')
			->with($original, $this->isInstanceOf(Invoice::class))
			->willReturnCallback(function (Invoice $from, Invoice $copy): string {
				$copy->setPaymentMethod('transfer');
				return DirectDebitService::WARNING_DIRECT_DEBIT_RESET;
			});

		$result = $this->service()->duplicate(7, 'alice');

		$this->assertSame('transfer', $this->inserted?->getPaymentMethod());
		$this->assertSame([DirectDebitService::WARNING_DIRECT_DEBIT_RESET], $result['warnings']);
	}

	public function testDuplicateWithoutResetHasNoWarning(): void {
		$original = $this->stored();
		$original->setStatus(Invoice::STATUS_COMMITTED);
		$this->directDebit->method('carryOver')->willReturn(null);

		$this->assertSame([], $this->service()->duplicate(7, 'alice')['warnings']);
	}

	public function testSavingWarnsAboutATermShorterThanThePrenotice(): void {
		$this->directDebit->method('warnings')->willReturn([DirectDebitService::WARNING_TERM_BELOW_PRENOTICE]);

		$created = $this->service()->create('alice', ['recipientName' => 'Kunde AG', 'paymentMethod' => 'sepa_dd', 'paymentTermDays' => 5]);
		$this->assertContains(DirectDebitService::WARNING_TERM_BELOW_PRENOTICE, $created['warnings']);

		$this->stored();
		$updated = $this->service()->updateInvoice(7, ['paymentTermDays' => 5]);
		$this->assertContains(DirectDebitService::WARNING_TERM_BELOW_PRENOTICE, $updated['warnings']);
	}

	public function testThePresentedInvoiceShowsTheMandateOnlyMasked(): void {
		$draft = $this->stored();
		$draft->setPaymentMethod('sepa_dd');
		$draft->setMandateId(5);
		$draft->setSepaMandateRef('M-1');
		$draft->setSepaDebtorIban('DE89XXXXXXXXXXXXXX3000');
		$draft->setSepaScheme('CORE');
		$draft->setSepaCreditorId('DE98ZZZ09999999999');

		$presented = $this->service()->get(7);

		$this->assertSame('sepa_dd', $presented['paymentMethod']);
		$this->assertSame(5, $presented['mandateId']);
		$this->assertSame(['mandateReference' => 'M-1', 'ibanMasked' => 'DE89 •••• 3000', 'creditorId' => 'DE98ZZZ09999999999', 'scheme' => 'CORE', 'status' => null], $presented['directDebit']);
	}

	public function testALegacyInvoiceIsPresentedAsTransfer(): void {
		$this->stored();

		$presented = $this->service()->get(7);

		$this->assertSame('transfer', $presented['paymentMethod']);
		$this->assertNull($presented['directDebit']);
	}

	public function testAnInvoiceInAnOpenBatchFileCannotBeCancelled(): void {
		$invoice = $this->stored();
		$invoice->setStatus(Invoice::STATUS_COMMITTED);
		$invoice->setPaymentMethod('sepa_dd');
		$invoice->setDebitStatus(Invoice::DEBIT_SCHEDULED);
		$this->invoiceMapper->expects($this->never())->method('insert');

		try {
			$this->service()->cancel(7, 'alice');
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::DIRECT_DEBIT_SCHEDULED, $e->getErrorCode());
		}
	}

	public function testAnInvoiceInAnOpenBatchFileCannotBeMarkedPaid(): void {
		$invoice = $this->stored();
		$invoice->setStatus(Invoice::STATUS_COMMITTED);
		$invoice->setPaymentMethod('sepa_dd');
		$invoice->setDebitStatus(Invoice::DEBIT_SCHEDULED);
		$this->invoiceMapper->expects($this->never())->method('update');

		try {
			$this->service()->markPaid(7, '2026-12-16');
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::DIRECT_DEBIT_SCHEDULED, $e->getErrorCode());
		}
	}

	/** @return array<string, array{string}> */
	public static function payableDebitStates(): array {
		return ['submitted' => [Invoice::DEBIT_SUBMITTED], 'returned' => [Invoice::DEBIT_RETURNED]];
	}

	#[\PHPUnit\Framework\Attributes\DataProvider('payableDebitStates')]
	public function testAfterSubmittingOrAReturnTheInvoiceCanBeMarkedPaid(string $debitStatus): void {
		$invoice = $this->stored();
		$invoice->setStatus(Invoice::STATUS_COMMITTED);
		$invoice->setPaymentMethod('sepa_dd');
		$invoice->setDebitStatus($debitStatus);
		$this->invoiceMapper->expects($this->once())->method('update');

		$this->service()->markPaid(7, '2026-12-30');

		$this->assertSame('2026-12-30', $invoice->getPaidAt()?->format('Y-m-d'));
	}
}
