<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItem;
use OCA\Rechnungswerk\Db\InvoiceItemMapper;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\ArchiveService;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\CountryService;
use OCA\Rechnungswerk\Service\DirectDebitService;
use OCA\Rechnungswerk\Service\DocumentStore;
use OCA\Rechnungswerk\Service\CompanyChoice;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\MailService;
use OCA\Rechnungswerk\Service\NumberFormatMessage;
use OCA\Rechnungswerk\Service\OrderService;
use OCA\Rechnungswerk\Service\SettingsService;
use OCA\Rechnungswerk\Service\TextSnippetService;
use OCA\Rechnungswerk\Service\ZugferdService;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\IDBConnection;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class OrderServiceTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private InvoiceService $invoices;
	private OrderService $orders;
	private Settings $settings;
	/** @var array<int, Settings> further companies by id */
	private array $companies = [];
	private bool $enabled = true;
	private bool $tenants = false;
	private int $nextNumber = 41;
	/** @var array<int, Invoice> */
	private array $rows = [];
	/** @var array<int, InvoiceItem[]> */
	private array $items = [];
	/** @var list<string> */
	private array $log = [];
	/** @var list<array{string, ?string}> */
	private array $recorded = [];

	protected function setUp(): void {
		parent::setUp();
		$mapper = $this->createMock(InvoiceMapper::class);
		$mapper->method('findOne')->willReturnCallback(fn (int $id): Invoice => $this->rows[$id] ?? throw new DoesNotExistException(''));
		$mapper->method('findOneForUpdate')->willReturnCallback(function (int $id): Invoice {
			$this->log[] = 'lock ' . $id;
			return $this->rows[$id] ?? throw new DoesNotExistException('');
		});
		$mapper->method('insert')->willReturnCallback(function (Invoice $invoice): Invoice {
			$invoice->setId(count($this->rows) + 1);
			$this->log[] = 'insert ' . $invoice->getId();
			return $this->rows[$invoice->getId()] = $invoice;
		});
		$mapper->method('update')->willReturnArgument(0);
		$mapper->method('delete')->willReturnCallback(function (Invoice $invoice): Invoice {
			unset($this->rows[$invoice->getId()]);
			return $invoice;
		});
		$mapper->method('findByTypes')->willReturnCallback(fn (array $types): array => array_values(array_filter(
			$this->rows, static fn (Invoice $i): bool => in_array($i->getInvoiceType(), $types, true),
		)));
		$mapper->method('findByOrderIds')->willReturnCallback(function (array $ids): array {
			$this->log[] = 'read invoices';
			$found = [];
			foreach ($this->rows as $row) {
				if ($row->getInvoiceType() === Invoice::TYPE_INVOICE && in_array($row->getOrderId(), $ids, true)) {
					$found[$row->getOrderId()][] = $row;
				}
			}
			return $found;
		});
		$itemMapper = $this->createMock(InvoiceItemMapper::class);
		$itemMapper->method('findByInvoice')->willReturnCallback(fn (int $id): array => $this->items[$id] ?? []);
		$itemMapper->method('deleteByInvoice')->willReturnCallback(function (int $id): void {
			$this->items[$id] = [];
		});
		$itemMapper->method('delete')->willReturnCallback(function (InvoiceItem $item): InvoiceItem {
			$this->items[$item->getInvoiceId()] = array_values(array_filter($this->items[$item->getInvoiceId()], static fn (InvoiceItem $i): bool => $i !== $item));
			return $item;
		});
		$itemMapper->method('insert')->willReturnCallback(function (InvoiceItem $item): InvoiceItem {
			$this->items[$item->getInvoiceId()][] = $item;
			return $item;
		});

		$this->settings = new Settings();
		$this->settings->setCompanyName('Muster GmbH');
		$settingsService = $this->createMock(SettingsService::class);
		$settingsService->method('getCompany')->willReturnCallback(fn (?int $id): Settings => $this->companies[$id ?? 0] ?? $this->settings);
		$settingsService->method('reserveNextNumber')->willReturnCallback(fn (): string => 'RE-2026-00' . $this->nextNumber++);
		$audit = $this->createMock(AuditService::class);
		$audit->method('record')->willReturnCallback(function (string $action, Invoice $document, ?int $cents = null): void {
			$this->recorded[] = $cents === null ? [$action, $document->getInvoiceType()] : [$action, $document->getInvoiceType(), $cents];
		});
		$countries = $this->createMock(CountryService::class);
		$countries->method('resolveForStorage')->willReturnCallback(static fn (mixed $value): string => $value === 'Deutschland' ? 'DE' : ($value ?: 'DE'));
		$countries->method('resolve')->willReturnCallback(static fn (string $value): ?string => $value === 'Deutschland' ? 'DE' : ($value ?: null));
		$snippets = $this->createMock(TextSnippetService::class);
		$snippets->method('defaultContent')->willReturnCallback(static fn (string $type, string $slot): string => $type . ' ' . $slot);
		$db = $this->createMock(IDBConnection::class);

		$entitlements = $this->createMock(EntitlementService::class);
		$entitlements->method('hasFeature')->willReturnCallback(fn (string $flag): bool => ($flag === OrderService::FLAG && $this->enabled) || ($flag === CompanyChoice::FLAG && $this->tenants));
		$this->invoices = new InvoiceService(
			$mapper, $itemMapper, $settingsService,
			$this->createMock(ZugferdService::class), $this->createMock(ArchiveService::class),
			$this->createMock(DocumentStore::class), $this->createMock(MailService::class),
			$countries, $db, $this->createMock(LoggerInterface::class),
			new NumberFormatMessage($this->l10nStub()), $this->l10nStub(), $audit,
			$this->companyClock('2026-12-23T10:00:00Z'), $this->createMock(AttachmentService::class),
			$this->createMock(DirectDebitService::class), $snippets, $entitlements,
		);
		$this->orders = new OrderService($this->invoices, $mapper, $settingsService, $audit, $db, $this->l10nStub());
	}

	/** @return array<string, mixed> */
	private function item(string $price, int $rateBp = 1900): array {
		return ['name' => 'Dachausbau', 'quantity' => '1', 'unitPriceInput' => $price, 'taxRateBp' => $rateBp];
	}

	/** @param array<string, mixed> $override */
	private function order(array $override = []): int {
		return $this->orders->create('alice', $override + [
			'orderTitle' => 'Dachausbau',
			'customerId' => 5,
			'recipientName' => 'Familie Sommer',
			'paymentTermDays' => 14,
			'discountTerms' => '2 % in 7 Tagen',
			'roundingAdjustmentCents' => 5,
			'performancePeriodStart' => '2027-01-10',
			'performancePeriodEnd' => '2027-02-20',
			'items' => [$this->item('10.000,00')],
		])['id'];
	}

	private function advance(int $orderId, string $net = '3.000,00'): Invoice {
		$created = $this->orders->createAdvance($orderId, 'alice', ['label' => '1. Abschlag', 'netInput' => $net]);
		return $this->rows[$created['id']];
	}

	private function committed(int $orderId, string $net = '3.000,00'): Invoice {
		$advance = $this->advance($orderId, $net);
		$this->invoices->commit((int)$advance->getId());
		return $advance;
	}

	/** @param class-string<\Throwable> $class */
	private function assertRefused(string $class, string $message, callable $action): void {
		try {
			$action();
		} catch (\Throwable $e) {
			$this->assertInstanceOf($class, $e);
			$this->assertStringContainsString($message, $e->getMessage());
			return;
		}
		$this->fail('Expected ' . $class);
	}

	public function testAnOrderIsNoInvoice(): void {
		$id = $this->order();

		$this->assertSame(Invoice::TYPE_ORDER, $this->rows[$id]->getInvoiceType());
		$this->assertNull($this->rows[$id]->getNumber());
		$this->assertRefused(NotFoundException::class, 'Rechnung', fn () => $this->invoices->get($id));
		$this->assertRefused(NotFoundException::class, 'Rechnung', fn () => $this->invoices->commit($id));
		$this->assertRefused(NotFoundException::class, 'Rechnung', fn () => $this->invoices->updateInvoice($id, []));
		$this->assertRefused(NotFoundException::class, 'Rechnung', fn () => $this->invoices->deleteInvoice($id));
	}

	public function testAnInvoiceIsNoOrder(): void {
		$advance = $this->advance($this->order());

		foreach ([
			fn () => $this->orders->get((int)$advance->getId()),
			fn () => $this->orders->update((int)$advance->getId(), []),
			fn () => $this->orders->delete((int)$advance->getId()),
			fn () => $this->orders->createAdvance((int)$advance->getId(), 'alice', ['label' => 'x', 'netInput' => '1']),
			fn () => $this->orders->get(999),
		] as $action) {
			$this->assertRefused(NotFoundException::class, 'Auftrag', $action);
		}
	}

	/** @return iterable<string, array{mixed}> */
	public static function badTitles(): iterable {
		yield 'missing' => [null];
		yield 'blank' => ['  '];
		yield 'list' => [['x']];
		yield 'too long' => [str_repeat('ä', 256)];
	}

	#[DataProvider('badTitles')]
	public function testAnOrderNeedsAUsableTitle(mixed $title): void {
		$this->assertRefused(ValidationException::class, 'Bezeichnung', fn () => $this->order(['orderTitle' => $title]));
		$this->assertSame([], $this->rows);
	}

	public function testAnAdvanceTakesOverTheOrder(): void {
		$id = $this->order();
		$this->log = [];

		$advance = $this->advance($id);

		$this->assertTrue($advance->isAdvance());
		$this->assertSame(Invoice::STATUS_DRAFT, $advance->getStatus());
		$this->assertSame($id, $advance->getOrderId());
		$this->assertSame('Dachausbau', $advance->getOrderTitle());
		$this->assertSame('Familie Sommer', $advance->getRecipientName());
		$this->assertSame(5, $advance->getCustomerId());
		$this->assertSame(14, $advance->getPaymentTermDays());
		$this->assertSame('2027-01-10', $advance->getPerformancePeriodStart()?->format('Y-m-d'));
		$this->assertNull($advance->getDiscountTerms());
		$this->assertSame(0, $advance->getRoundingAdjustmentCents());
		$this->assertSame(300000, $advance->getSubtotalCents());
		$this->assertSame(357000, $advance->getTotalCents());
		$this->assertSame('1. Abschlag', $this->items[$advance->getId()][0]->getName());
		$this->assertSame(['lock ' . $id, 'read invoices', 'insert ' . $advance->getId()], array_slice($this->log, 0, 3));
		$this->assertContains([AuditEntry::CREATE, Invoice::TYPE_INVOICE], $this->recorded);
	}

	public function testAdvancesOfAMixedOrderNeverExceedOneRate(): void {
		$id = $this->order(['items' => [$this->item('100,01'), $this->item('33,33', 700)]]);

		foreach (['44,45', '44,45', '44,44'] as $net) {
			$this->advance($id, $net);
		}

		$byRate = [];
		foreach ($this->rows as $row) {
			if ($row->isAdvance()) {
				foreach ($row->getTaxBreakdownArray() as $group) {
					$byRate[$group['rateBp']] = ($byRate[$group['rateBp']] ?? 0) + $group['netCents'];
				}
			}
		}
		ksort($byRate);
		$this->assertSame([700 => 3333, 1900 => 10001], $byRate);
		$this->assertSame(0, $this->orders->get($id)['remainingNetCents']);
	}

	public function testDraftsCountAgainstTheRemainderAndCancelledOnesDoNot(): void {
		$id = $this->order();
		$first = $this->committed($id, '6.000,00');
		$this->advance($id, '4.000,00');

		$this->assertRefused(ValidationException::class, '0,00 €', fn () => $this->advance($id, '0,01'));

		$this->invoices->cancel((int)$first->getId(), 'alice');
		$this->assertSame(600000, $this->orders->get($id)['remainingNetCents']);
		$this->assertRefused(ValidationException::class, '6.000,00 €', fn () => $this->advance($id, '6.000,01'));
		$this->assertSame(600000, $this->advance($id, '6.000,00')->getSubtotalCents());
	}

	/** @return iterable<string, array{array<string, mixed>, string}> */
	public static function badAdvances(): iterable {
		yield 'no label' => [['netInput' => '10'], 'wofür'];
		yield 'label too long' => [['label' => str_repeat('a', 256), 'netInput' => '10'], 'wofür'];
		yield 'no amount' => [['label' => 'x'], 'über 0'];
		yield 'zero' => [['label' => 'x', 'netInput' => '0,00'], 'über 0'];
		yield 'negative' => [['label' => 'x', 'netInput' => '-5'], 'negativ'];
		yield 'fraction of a cent' => [['label' => 'x', 'netInput' => '1,001'], 'zwei Nachkommastellen'];
		yield 'unreadable' => [['label' => 'x', 'netInput' => '12.5'], 'Preis'];
	}

	/** @param array<string, mixed> $data */
	#[DataProvider('badAdvances')]
	public function testAnAdvanceNeedsALabelAndAnAmount(array $data, string $message): void {
		$id = $this->order();

		$this->assertRefused(ValidationException::class, $message, fn () => $this->orders->createAdvance($id, 'alice', $data));
		$this->assertCount(1, $this->rows);
	}

	public function testAnAdvanceStaysWithinTheAmountThatCanBeDeductedLater(): void {
		$id = $this->order(['items' => [$this->item('29.000.000,00')]]);

		$this->assertRefused(ValidationException::class, '15.000.000,00', fn () => $this->advance($id, '15.000.000,01'));
		$this->assertSame(1_500_000_000, $this->advance($id, '15.000.000,00')->getSubtotalCents());
	}

	public function testTheLargestAdvanceAtTheHighestRateKeepsTheOrderReadable(): void {
		$id = $this->order(['items' => [$this->item('15.000.000,00', 9990)]]);
		$advance = $this->committed($id, '15.000.000,00');
		$this->invoices->markPaid((int)$advance->getId());

		$this->assertSame(1_500_000_000, $this->orders->get($id)['receivedNetCents']);
	}

	/** @return iterable<string, array{int}> */
	public static function badRates(): iterable {
		yield 'negative' => [-10];
		yield 'too high' => [10000];
	}

	#[DataProvider('badRates')]
	public function testATaxRateOutsideTheAllowedRangeIsRefused(int $rateBp): void {
		$this->assertRefused(ValidationException::class, 'Steuersatz', fn () => $this->order(['items' => [$this->item('100,00', $rateBp)]]));
		$this->assertSame([], $this->rows);
	}

	public function testAnOrderWithANegativeRateCannotBeSplit(): void {
		$id = $this->order(['items' => [$this->item('100,00'), ['quantity' => '-1'] + $this->item('10,00', 700)]]);

		$this->assertRefused(ValidationException::class, 'Steuersätze', fn () => $this->advance($id, '50,00'));
	}

	public function testATaxExemptOrderKeepsItsCaseOnTheAdvance(): void {
		$advance = $this->advance($this->order(['specialTaxCase' => Invoice::SPECIAL_TAX_REVERSE_CHARGE]));

		$this->assertSame(Invoice::SPECIAL_TAX_REVERSE_CHARGE, $advance->getSpecialTaxCase());
		$this->assertSame(300000, $advance->getTotalCents());
	}

	public function testChangedTaxationStopsNewAndDraftedAdvances(): void {
		$id = $this->order();
		$draft = $this->advance($id);
		$this->settings->setSmallBusiness(1);

		foreach ([fn () => $this->advance($id), fn () => $this->invoices->commit((int)$draft->getId())] as $action) {
			$this->assertRefused(IllegalStateException::class, 'Kleinunternehmer', $action);
		}
		$this->assertSame(41, $this->nextNumber);
	}

	public function testTheTaxationOfTheOwnCompanyCounts(): void {
		$id = $this->order();
		$this->companies[8] = new Settings();
		$this->companies[8]->setSmallBusiness(1);
		$this->advance($id);
		$this->rows[$id]->setCompanyId(8);

		foreach ([fn () => $this->advance($id), fn () => $this->orders->createFinal($id, 'alice')] as $action) {
			$this->assertRefused(IllegalStateException::class, 'Kleinunternehmer', $action);
		}
	}

	/** @return iterable<string, array{string, mixed}> */
	public static function lockedFields(): iterable {
		yield 'items' => ['items', []];
		yield 'customer' => ['customerId', 5];
		yield 'tax case' => ['specialTaxCase', null];
		yield 'exemption reason' => ['taxExemptionReason', null];
		yield 'rounding' => ['roundingAdjustmentCents', 0];
		yield 'discount' => ['discountTerms', null];
	}

	#[DataProvider('lockedFields')]
	public function testWhatTheOrderDefinesCannotBeEditedOnTheAdvance(string $field, mixed $value): void {
		$advance = $this->advance($this->order());

		$this->assertRefused(ValidationException::class, 'Auftrag', fn () => $this->invoices->updateInvoice((int)$advance->getId(), [$field => $value]));
	}

	/** @return iterable<string, array{string, string}> */
	public static function recipientFields(): iterable {
		yield 'name' => ['recipientName', 'Andere Firma AG'];
		yield 'emptied name' => ['recipientName', ''];
		yield 'VAT id' => ['recipientVatId', 'DE999999999'];
		yield 'country' => ['recipientCountry', 'AT'];
	}

	#[DataProvider('recipientFields')]
	public function testAnAdvanceKeepsTheRecipientOfItsOrder(string $field, string $value): void {
		$advance = $this->advance($this->order(['recipientVatId' => 'DE123456789']));

		$this->assertRefused(ValidationException::class, 'Empfängers', fn () => $this->invoices->updateInvoice((int)$advance->getId(), [$field => $value]));
	}

	#[DataProvider('recipientFields')]
	public function testAnOrderKeepsItsRecipientOnceItWasBilled(string $field, string $value): void {
		$id = $this->order(['recipientVatId' => 'DE123456789']);
		$free = $this->order(['recipientVatId' => 'DE123456789']);
		$advance = $this->committed($id);

		$this->assertRefused(IllegalStateException::class, 'nicht mehr ändern', fn () => $this->orders->update($id, [$field => $value]));
		$this->orders->update($free, [$field => $value]);
		$this->invoices->cancel((int)$advance->getId(), 'alice');
		$this->rows[$id]->setRecipientName('Familie Sommer');
		$this->rows[$id]->setRecipientVatId('DE123456789');
		$this->rows[$id]->setRecipientCountry('DE');
		$this->orders->update($id, [$field => $value]);
	}

	public function testAnOldCountryNameDoesNotBlockTheAdvance(): void {
		$advance = $this->advance($this->order());
		$advance->setRecipientCountry('Deutschland');

		$this->invoices->updateInvoice((int)$advance->getId(), ['recipientCountry' => 'DE']);

		$this->assertSame('DE', $advance->getRecipientCountry());
	}

	public function testMissingRecipientDataMayBeFilledInOnTheAdvance(): void {
		$advance = $this->advance($this->order());

		$this->invoices->updateInvoice((int)$advance->getId(), ['recipientName' => 'Familie Sommer', 'recipientVatId' => 'DE123456789', 'recipientCity' => 'Hamburg']);

		$this->assertSame('DE123456789', $advance->getRecipientVatId());
		$this->assertSame('Hamburg', $advance->getRecipientCity());
	}

	public function testAnOrderWithInvoicesKeepsItsTaxationWhenTheSettingChanges(): void {
		$id = $this->order();
		$empty = $this->order();
		$this->committed($id);
		$this->settings->setSmallBusiness(1);

		$form = ['orderTitle' => 'Neuer Name', 'items' => [$this->item('10.000,00')]];
		$this->orders->update($id, $form);
		$this->orders->update($empty, $form);

		$this->assertSame('Neuer Name', $this->rows[$id]->getOrderTitle());
		$this->assertSame(0, $this->rows[$id]->getSmallBusiness());
		$this->assertSame(1900, $this->items[$id][0]->getTaxRateBp());
		$this->assertSame(0, $this->items[$empty][0]->getTaxRateBp());
		$this->assertSame(1, $this->rows[$empty]->getSmallBusiness());
	}

	public function testSavingADraftNeverMixesTheTaxationOfAnOrder(): void {
		$id = $this->order();
		$draft = $this->advance($id);
		$this->committed($id);
		$this->settings->setSmallBusiness(1);

		$this->invoices->updateInvoice((int)$draft->getId(), ['introText' => 'Neu']);
		$this->orders->update($id, ['orderTitle' => 'Neu']);

		$this->assertSame(0, $draft->getSmallBusiness());
		$this->assertSame(357000, $draft->getTotalCents());
		$this->assertSame(0, $this->rows[$id]->getSmallBusiness());
		$this->assertRefused(IllegalStateException::class, 'Kleinunternehmer', fn () => $this->invoices->commit((int)$draft->getId()));
	}

	public function testAnOrderWithoutARecipientTakesNoAdvance(): void {
		$id = $this->order(['recipientName' => ' ']);
		$this->assertRefused(ValidationException::class, 'Empfänger', fn () => $this->advance($id));
	}

	public function testTextsAndDatesOfAnAdvanceStayEditable(): void {
		$advance = $this->advance($this->order());

		$this->invoices->updateInvoice((int)$advance->getId(), ['greeting' => 'Hallo', 'performancePeriodEnd' => '2027-03-01', 'paymentTermDays' => 7]);

		$this->assertSame('Hallo', $advance->getGreeting());
		$this->assertSame(7, $advance->getPaymentTermDays());
		$this->assertSame(357000, $advance->getTotalCents());
	}

	public function testOrdinaryInvoicesStayFullyEditable(): void {
		$invoice = $this->invoices->create('alice', ['recipientName' => 'A', 'items' => [$this->item('10')]]);

		$this->invoices->updateInvoice($invoice['id'], ['items' => [$this->item('20')], 'customerId' => 9]);

		$this->assertSame(2000, $this->rows[$invoice['id']]->getSubtotalCents());
	}

	public function testAnOrderCannotShrinkBelowItsAdvances(): void {
		$id = $this->order();
		$this->advance($id);

		$this->assertRefused(IllegalStateException::class, 'kleiner', fn () => $this->orders->update($id, ['items' => [$this->item('2.999,99')]]));
		$this->assertRefused(IllegalStateException::class, 'kleiner', fn () => $this->orders->update($id, ['items' => [$this->item('9.000,00', 700)]]));
		$this->assertSame(0, $this->orders->update($id, ['items' => [$this->item('3.000,00')]])['remainingNetCents']);
	}

	public function testCustomerAndTaxCaseAreFixedOnceAnAdvanceExists(): void {
		$id = $this->order();
		$this->orders->update($id, ['customerId' => 6]);
		$advance = $this->advance($id);

		$this->assertRefused(IllegalStateException::class, 'Kunde und Steuerfall', fn () => $this->orders->update($id, ['customerId' => 7]));
		$this->orders->update($id, ['customerId' => 6]);
		$this->assertRefused(IllegalStateException::class, 'Kunde und Steuerfall', fn () => $this->orders->update($id, ['specialTaxCase' => Invoice::SPECIAL_TAX_EXPORT]));
		$this->orders->update($id, ['specialTaxCase' => null]);

		$this->invoices->commit((int)$advance->getId());
		$this->invoices->cancel((int)$advance->getId(), 'alice');
		$this->assertSame(7, $this->orders->update($id, ['customerId' => 7])['customerId']);
	}

	public function testOnlyAnOrderWithoutInvoicesCanBeDeleted(): void {
		$id = $this->order();
		$advance = $this->advance($id);

		$this->assertRefused(IllegalStateException::class, 'nicht löschen', fn () => $this->orders->delete($id));

		$this->invoices->deleteInvoice((int)$advance->getId());
		$this->orders->delete($id);
		$this->assertSame([], $this->rows);
	}

	public function testTheOrderAddsUpWhatWasBilledAndReceived(): void {
		$id = $this->order();
		$first = $this->committed($id);
		$this->invoices->markPaid((int)$first->getId(), '2026-12-20', '2.380,00');
		$this->committed($id, '2.000,00');
		$this->advance($id, '1.000,00');

		$order = $this->orders->get($id);

		$this->assertSame(OrderService::STATUS_RUNNING, $order['orderStatus']);
		$this->assertSame([500000, 100000, 200000, 400000], [
			$order['invoicedNetCents'], $order['draftNetCents'], $order['receivedNetCents'], $order['remainingNetCents'],
		]);
		$this->assertSame(['paid', 'unpaid', null], array_column($order['invoices'], 'paymentStatus'));
		$this->assertSame($order['invoicedNetCents'], $this->orders->list()[0]['invoicedNetCents']);
	}

	public function testReceivedAmountsAreRecordedKeptAndCleared(): void {
		$advance = $this->committed($this->order());
		$id = (int)$advance->getId();

		$this->invoices->markPaid($id, '2026-12-20', '2.380,00');
		$this->assertSame(238000, $advance->getReceivedCents());
		$this->invoices->markPaid($id, '2026-12-21');
		$this->assertSame(238000, $advance->getReceivedCents());
		$this->invoices->markPaid($id, '2026-12-21', '2.380,00');
		$this->assertRefused(IllegalStateException::class, 'zuerst zurück', fn () => $this->invoices->markPaid($id, '2026-12-21', '0,01'));
		$this->assertRefused(IllegalStateException::class, 'zuerst zurück', fn () => $this->invoices->markPaid($id, '2026-12-21', '3.570,00'));
		$this->assertSame(238000, $advance->getReceivedCents());
		$this->invoices->markUnpaid($id);
		$this->assertNull($advance->getReceivedCents());
		$this->invoices->markPaid($id, '2026-12-21', '3.570,00');
		$this->assertNull($advance->getReceivedCents());
		$this->assertContains([AuditEntry::PAY, Invoice::TYPE_INVOICE, 238000], $this->recorded);
		$this->assertContains([AuditEntry::PAY, Invoice::TYPE_INVOICE, 357000], $this->recorded);
	}

	/** @return iterable<string, array{string}> */
	public static function badReceipts(): iterable {
		yield 'zero' => ['0'];
		yield 'more than invoiced' => ['3.570,01'];
	}

	#[DataProvider('badReceipts')]
	public function testTheReceivedAmountStaysWithinTheInvoice(string $received): void {
		$advance = $this->committed($this->order());

		$this->assertRefused(ValidationException::class, '3.570,00', fn () => $this->invoices->markPaid((int)$advance->getId(), null, $received));
		$this->assertNull($advance->getPaidAt());
	}

	public function testAnOrdinaryInvoiceTakesNoReceivedAmount(): void {
		$invoice = $this->invoices->create('alice', ['recipientName' => 'A', 'items' => [$this->item('10')]]);
		$this->invoices->commit($invoice['id']);

		$this->assertRefused(ValidationException::class, 'Abschlagsrechnungen', fn () => $this->invoices->markPaid($invoice['id'], null, '5,00'));
	}

	public function testAPaidAdvanceIsCancelledOnlyAfterThePaymentIsTakenBack(): void {
		$advance = $this->committed($this->order());
		$id = (int)$advance->getId();
		$this->invoices->markPaid($id);

		$this->assertRefused(IllegalStateException::class, 'Zahlung zurück', fn () => $this->invoices->cancel($id, 'alice'));

		$this->invoices->markUnpaid($id);
		$storno = $this->rows[$this->invoices->cancel($id, 'alice')['id']];
		$this->assertSame(-357000, $storno->getTotalCents());
		$this->assertNull($storno->getOrderId());
		$this->assertNull($storno->getPerformancePeriodStart());
		$this->assertNull($storno->getPerformancePeriodEnd());
	}

	public function testTheStornoOfAnIntraCommunityAdvanceKeepsItsDate(): void {
		$this->settings->setVatId('DE123456789');
		$advance = $this->committed($this->order(['specialTaxCase' => Invoice::SPECIAL_TAX_INTRA_COMMUNITY, 'recipientVatId' => 'ATU12345678']));

		$storno = $this->rows[$this->invoices->cancel((int)$advance->getId(), 'alice')['id']];

		$this->assertSame('2027-01-10', $storno->getPerformancePeriodStart()?->format('Y-m-d'));
	}

	public function testACopyOfAnAdvanceIsAnOrdinaryInvoiceWithoutTheExpectedPeriod(): void {
		$advance = $this->advance($this->order());

		$copy = $this->rows[$this->invoices->duplicate((int)$advance->getId(), 'alice')['id']];

		$this->assertNull($copy->getOrderId());
		$this->assertNull($copy->getOrderTitle());
		$this->assertNull($copy->getBillingKind());
		$this->assertNull($copy->getPerformancePeriodStart());
	}

	private function quote(?string $outcome = Invoice::QUOTE_ACCEPTED): Invoice {
		$quote = new Invoice();
		$quote->setId(70);
		$quote->setInvoiceType(Invoice::TYPE_QUOTE);
		$quote->setStatus(Invoice::STATUS_COMMITTED);
		$quote->setQuoteStatus($outcome);
		$quote->setNumber('AN-2026-0012');
		$quote->setRecipientName('Familie Sommer');
		$quote->setGreeting('quote opening');
		$quote->setExtraText('Eigener Schluss');
		$quote->setCreatedAt(new DateTime('2026-12-01'));
		$quote->setUpdatedAt(new DateTime('2026-12-01'));
		$item = new InvoiceItem();
		$item->setInvoiceId(70);
		$item->setName('Dämmung');
		$item->setQuantity('2.000');
		$item->setUnitPriceE4(4000000);
		$item->setTaxRateBp(1900);
		$item->setLineTotalCents(80000);
		$item->setSortOrder(0);
		$this->items[70] = [$item];
		return $this->rows[70] = $quote;
	}

	public function testAnAcceptedQuoteBecomesAnOrderOnce(): void {
		$quote = $this->quote();

		$order = $this->orders->create('alice', ['quoteId' => 70, 'orderTitle' => 'Dachausbau']);

		$this->assertSame('Dachausbau', $order['orderTitle']);
		$this->assertSame('AN-2026-0012', $order['relatedQuoteNumber']);
		$this->assertSame('AN-2026-0012', $order['referenceNumber']);
		$this->assertSame(80000, $order['remainingNetCents']);
		$this->assertSame('Dämmung', $order['items'][0]->getName());
		$this->assertSame('invoice opening', $order['greeting']);
		$this->assertSame('Eigener Schluss', $order['extraText']);
		$this->assertSame(Invoice::QUOTE_CONVERTED, $quote->getQuoteStatus());
		$this->assertContains([AuditEntry::CONVERT_DOCUMENT, Invoice::TYPE_ORDER], $this->recorded);
		$this->assertRefused(IllegalStateException::class, 'einen Auftrag übernommen', fn () => $this->orders->create('alice', ['quoteId' => 70, 'orderTitle' => 'x']));
	}

	public function testARejectedQuoteOrOneWithoutATitleStaysUntouched(): void {
		$quote = $this->quote(Invoice::QUOTE_REJECTED);
		$this->assertRefused(IllegalStateException::class, 'abgelehnt', fn () => $this->orders->create('alice', ['quoteId' => 70, 'orderTitle' => 'x']));

		$quote->setQuoteStatus(Invoice::QUOTE_ACCEPTED);
		$this->assertRefused(ValidationException::class, 'Bezeichnung', fn () => $this->orders->create('alice', ['quoteId' => 70]));
		$this->assertSame(Invoice::QUOTE_ACCEPTED, $quote->getQuoteStatus());
	}

	public function testWithoutWerkPlusOnlyNewBusinessIsLocked(): void {
		$id = $this->order();
		$advance = $this->committed($id);
		$draft = $this->advance($id);
		$this->enabled = false;

		foreach ([fn () => $this->order(), fn () => $this->advance($id), fn () => $this->invoices->commit((int)$draft->getId()), fn () => $this->orders->create('alice', ['quoteId' => 70])] as $action) {
			$this->assertRefused(FeatureLockedException::class, 'WerkPlus', $action);
		}

		$this->assertSame(Invoice::STATUS_DRAFT, $draft->getStatus());
		$this->invoices->markPaid((int)$advance->getId(), null, '100,00');
		$this->invoices->markUnpaid((int)$advance->getId());
		$this->invoices->cancel((int)$advance->getId(), 'alice');
		$this->orders->update($id, ['orderTitle' => 'Dachausbau Süd']);
		$this->assertSame('Dachausbau Süd', $this->orders->list()[0]['orderTitle']);
	}

	private function furtherCompany(): Settings {
		$company = new Settings();
		$company->setId(8);
		$company->setOwnerUserId(SettingsService::COMPANY_KEY . '0123456789abcdef');
		$company->setCompanyName('Muster Immobilien GmbH');
		return $this->companies[8] = $company;
	}

	/** @return array<string, array{bool, class-string<\Throwable>, string}> */
	public static function lockedCompanies(): array {
		return [
			'without WerkPlus' => [false, FeatureLockedException::class, 'Weitere Firmen gehören zu WerkPlus'],
			'archived' => [true, ValidationException::class, 'archiviert'],
		];
	}

	/** @param class-string<\Throwable> $class */
	#[DataProvider('lockedCompanies')]
	public function testALockedCompanyKeepsItsDocumentsButTakesNoNewOnes(bool $archived, string $class, string $message): void {
		$company = $this->furtherCompany();
		$this->tenants = true;
		$id = $this->order(['companyId' => 8]);
		$advance = $this->committed($id);
		$draft = $this->advance($id);
		$untouched = $this->order(['companyId' => 8]);
		$invoice = (int)$this->invoices->create('alice', ['companyId' => 8, 'recipientName' => 'Sommer', 'items' => [$this->item('10,00')]])['id'];
		$this->quote()->setCompanyId(8);
		$this->tenants = $archived;
		$company->setArchived($archived ? 1 : 0);
		$before = count($this->rows);
		$data = ['companyId' => 8, 'recipientName' => 'Sommer', 'items' => []];

		foreach ([
			'invoice' => fn () => $this->invoices->create('alice', $data),
			'copy' => fn () => $this->invoices->duplicate($invoice, 'alice'),
			'quote' => fn () => $this->invoices->createQuote('alice', $data),
			'invoice from quote' => fn () => $this->invoices->convertToInvoice(70, 'alice'),
			'quote revision' => fn () => $this->invoices->reviseQuote(70, 'alice'),
			'order' => fn () => $this->order(['companyId' => 8]),
			'order from quote' => fn () => $this->orders->create('alice', ['quoteId' => 70, 'orderTitle' => 'Dach']),
			'advance' => fn () => $this->advance($id),
			'only invoice of an order' => fn () => $this->orders->createFinal($untouched, 'alice'),
			'series' => fn () => $this->invoices->createRecurringTemplate('alice', $data),
			'series from invoice' => fn () => $this->invoices->createRecurringTemplateFromInvoice((int)$advance->getId(), 'alice', []),
		] as $what => $action) {
				$this->assertRefused($class, $message, $action);
		}
		$this->assertCount($before, $this->rows);
		$this->assertSame(Invoice::QUOTE_ACCEPTED, $this->rows[70]->getQuoteStatus());

		$this->invoices->commit((int)$draft->getId());
		$this->invoices->commit($invoice);
		$this->invoices->markPaid($invoice);
		$this->invoices->markPaid((int)$advance->getId(), null, '100,00');
		$this->invoices->cancel((int)$draft->getId(), 'alice');
		$this->assertSame(Invoice::STATUS_COMMITTED, $this->rows[$invoice]->getStatus());
		$this->orders->createFinal($id, 'alice');
		$this->assertNotNull($this->invoices->create('alice', ['recipientName' => 'Sommer', 'items' => []])['id'], 'The first company stays free.');
	}

	public function testASettledOrderTakesNoFurtherAdvance(): void {
		$id = $this->order();
		$final = new Invoice();
		$final->setId(50);
		$final->setInvoiceType(Invoice::TYPE_INVOICE);
		$final->setStatus(Invoice::STATUS_COMMITTED);
		$final->setBillingKind(Invoice::BILLING_FINAL);
		$final->setOrderId($id);
		$this->rows[50] = $final;

		$this->assertSame(OrderService::STATUS_SETTLED, $this->orders->get($id)['orderStatus']);
		try {
			$this->advance($id);
			$this->fail('A settled order must refuse a new advance.');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::ORDER_STATE_INVALID, $e->getErrorCode());
		}

		$final->setStatus(Invoice::STATUS_CANCELLED);
		$this->assertSame(OrderService::STATUS_RUNNING, $this->orders->get($id)['orderStatus']);
	}

	private function paid(int $orderId, string $net = '3.000,00', ?string $received = null): Invoice {
		$advance = $this->committed($orderId, $net);
		$this->invoices->markPaid((int)$advance->getId(), '2026-12-20', $received);
		return $advance;
	}

	private function finalInvoice(int $orderId): Invoice {
		return $this->rows[$this->orders->createFinal($orderId, 'alice')['id']];
	}

	/** @return list<array{?string, int, ?int}> name, line total and deducted advance */
	private function lines(Invoice $invoice): array {
		return array_map(static fn (InvoiceItem $i): array => [$i->getName(), $i->getLineTotalCents(), $i->getAdvanceInvoiceId()], $this->items[$invoice->getId()]);
	}

	public function testTheFinalInvoiceDeductsWhatWasReceived(): void {
		$id = $this->order();
		$first = $this->paid($id);
		$second = $this->paid($id, '2.000,00', '1.190,00');

		$final = $this->finalInvoice($id);

		$this->assertTrue($final->isFinalInvoice());
		$this->assertSame([$id, 'Dachausbau', Invoice::STATUS_DRAFT, 5, 'Familie Sommer', 14, '2027-01-10'], [
			$final->getOrderId(), $final->getOrderTitle(), $final->getStatus(), $final->getCustomerId(),
			$final->getRecipientName(), $final->getPaymentTermDays(), $final->getPerformancePeriodStart()?->format('Y-m-d'),
		]);
		$this->assertSame([
			['Dachausbau', 1000000, null],
			['Abzüglich Abschlagsrechnung RE-2026-0041 vom 23.12.2026', -300000, $first->getId()],
			['Abzüglich erhaltene Zahlung auf Abschlagsrechnung RE-2026-0042 vom 23.12.2026', -100000, $second->getId()],
		], $this->lines($final));
		$this->assertSame([600000, 714005], [$final->getSubtotalCents(), $final->getTotalCents()]);
		$this->assertSame([0, 1, 2], array_map(static fn (InvoiceItem $i): int => $i->getSortOrder(), $this->items[$final->getId()]));
	}

	public function testMissingRecipientDataComesFromTheAdvance(): void {
		$id = $this->order();
		$advance = $this->advance($id);
		$this->invoices->update((int)$advance->getId(), ['recipientVatId' => 'DE123456789']);

		$this->assertSame('DE123456789', $this->finalInvoice($id)->getRecipientVatId());
	}

	public function testTheFinalDraftFollowsThePaymentsOfItsAdvances(): void {
		$id = $this->order();
		$advance = $this->committed($id);
		$final = $this->finalInvoice($id);
		$this->assertCount(1, $this->lines($final));

		$this->invoices->markPaid((int)$advance->getId(), '2026-12-20', '2.380,00');
		$this->assertSame([800000, [-200000]], [$final->getSubtotalCents(), array_column(array_slice($this->lines($final), 1), 1)]);

		$this->invoices->markUnpaid((int)$advance->getId());
		$this->assertCount(1, $this->lines($final));
		$this->assertSame(1000000, $final->getSubtotalCents());
	}

	public function testEditingTheFinalDraftNeverTouchesTheDeductions(): void {
		$id = $this->order();
		$advance = $this->paid($id);
		$final = $this->finalInvoice($id);
		$forged = ['advanceInvoiceId' => $advance->getId(), 'unitPriceInput' => '1,00'] + $this->item('1,00');

		$this->invoices->updateInvoice((int)$final->getId(), ['items' => [$this->item('10.000,00'), $forged, $this->item('500,00')]]);
		$this->assertSame([1000000, 50000, -300000], array_column($this->lines($final), 1));
		$this->assertSame(750000, $final->getSubtotalCents());

		$this->invoices->updateInvoice((int)$final->getId(), ['greeting' => 'Guten Tag']);
		$this->assertSame([1000000, 50000, -300000], array_column($this->lines($final), 1));
	}

	public function testADeductionSentBackWithoutItsMarkIsNotDeductedTwice(): void {
		$id = $this->order();
		$this->paid($id);
		$final = $this->finalInvoice($id);
		$echo = ['name' => $this->lines($final)[1][0], 'quantity' => '-1'] + $this->item('3.000,00');

		$this->invoices->updateInvoice((int)$final->getId(), ['items' => [$this->item('10.000,00'), $echo]]);

		$this->assertSame([1000000, -300000], array_column($this->lines($final), 1));
	}

	/** @return iterable<string, array{array<string, mixed>, string, int, list<int>}> order, received, total, deductions */
	public static function finalTotals(): iterable {
		$item = static fn (string $price, int $rate): array => ['name' => 'x', 'quantity' => '1', 'unitPriceInput' => $price, 'taxRateBp' => $rate];
		yield 'mixed rates' => [['items' => [$item('8.000,00', 1900), $item('2.000,00', 700)]], '', 816200, [-60000, -240000]];
		yield 'reverse charge' => [['specialTaxCase' => Invoice::SPECIAL_TAX_REVERSE_CHARGE, 'items' => [$item('10.000,00', 1900)]], '', 700000, [-300000]];
		yield 'one cent of rounding' => [['items' => [$item('10.000,00', 1900)]], '1.000,01', 1090000, [-84034]];
	}

	/**
	 * @param array<string, mixed> $order
	 * @param list<int> $deductions
	 */
	#[DataProvider('finalTotals')]
	public function testTheRemainderIsTaxedPerRate(array $order, string $received, int $total, array $deductions): void {
		$id = $this->order($order + ['roundingAdjustmentCents' => 0, 'recipientVatId' => 'DE123456789']);
		$this->paid($id, received: $received);
		$final = $this->finalInvoice($id);

		$this->invoices->commit((int)$final->getId());

		$this->assertSame($total, $final->getTotalCents());
		$this->assertSame($deductions, array_values(array_filter(array_column($this->lines($final), 1), static fn (int $cents): bool => $cents < 0)));
	}

	public function testASmallBusinessDeductsWithoutTax(): void {
		$this->settings->setSmallBusiness(1);
		$id = $this->order(['roundingAdjustmentCents' => 0]);
		$this->paid($id);
		$final = $this->finalInvoice($id);

		$this->invoices->commit((int)$final->getId());

		$this->assertSame([700000, 700000], [$final->getSubtotalCents(), $final->getTotalCents()]);
	}

	public function testAChangedTaxRateKeepsTheRateOfTheAdvance(): void {
		$id = $this->order(['roundingAdjustmentCents' => 0]);
		$this->paid($id);
		$final = $this->finalInvoice($id);
		$this->invoices->updateInvoice((int)$final->getId(), ['items' => [$this->item('10.000,00', 700)]]);

		$this->invoices->commit((int)$final->getId());

		$this->assertSame(1070000 - 357000, $final->getTotalCents());
	}

	public function testANegativeTotalIsRefusedEvenIfTheNetAmountIsNot(): void {
		$id = $this->order(['roundingAdjustmentCents' => 0]);
		$this->paid($id);
		$final = $this->finalInvoice($id);
		$this->invoices->updateInvoice((int)$final->getId(), ['items' => [$this->item('3.000,00', 700)]]);

		$this->assertRefused(IllegalStateException::class, 'höher als die Endsumme', fn () => $this->invoices->commit((int)$final->getId()));
	}

	public function testARoundingAdjustmentBelowZeroIsNamedAsTheReason(): void {
		$id = $this->order(['roundingAdjustmentCents' => -5]);
		$this->paid($id, '10.000,00');
		$final = $this->finalInvoice($id);

		$this->assertRefused(IllegalStateException::class, 'Rundungsausgleich', fn () => $this->invoices->commit((int)$final->getId()));
	}

	public function testAFinalInvoiceWithoutARemainderIsSettledAtOnce(): void {
		$id = $this->order(['roundingAdjustmentCents' => 0]);
		$this->paid($id, '10.000,00');
		$final = $this->finalInvoice($id);
		$final->setPaymentMethod(Invoice::PAYMENT_METHOD_DIRECT_DEBIT);
		$final->setMandateId(3);

		$shown = $this->invoices->commit((int)$final->getId());

		$this->assertSame([0, Invoice::PAYMENT_PAID], [$final->getTotalCents(), $shown['paymentStatus']]);
		$this->assertSame([Invoice::PAYMENT_METHOD_TRANSFER, null], [$final->getPaymentMethod(), $final->getMandateId()]);
		$this->assertNull($final->getDueDate());
		$this->assertRefused(IllegalStateException::class, 'nichts mehr offen', fn () => $this->invoices->markUnpaid((int)$final->getId()));
		$this->invoices->cancel((int)$final->getId(), 'alice');
		$this->assertSame(Invoice::STATUS_CANCELLED, $final->getStatus());
	}

	public function testAFinalInvoiceWithARemainderStaysOpen(): void {
		$id = $this->order();
		$this->paid($id);
		$final = $this->finalInvoice($id);

		$this->assertSame(Invoice::PAYMENT_UNPAID, $this->invoices->commit((int)$final->getId())['paymentStatus']);
	}

	/** @return iterable<string, array{string}> */
	public static function changes(): iterable {
		yield 'update' => ['update'];
		yield 'delete' => ['delete'];
		yield 'commit' => ['commit'];
		yield 'cancel' => ['cancel'];
		yield 'pay' => ['markPaid'];
		yield 'unpay' => ['markUnpaid'];
	}

	#[DataProvider('changes')]
	public function testEveryChangeLocksTheOrderBeforeTheInvoice(string $change): void {
		$id = $this->order();
		$invoice = in_array($change, ['update', 'delete', 'commit'], true) ? $this->advance($id) : $this->committed($id);
		$invoiceId = (int)$invoice->getId();
		$this->log = [];

		match ($change) {
			'update' => $this->invoices->update($invoiceId, ['greeting' => 'x']),
			'cancel' => $this->invoices->cancel($invoiceId, 'alice'),
			default => $this->invoices->$change($invoiceId),
		};

		$locks = array_values(array_filter($this->log, static fn (string $entry): bool => str_starts_with($entry, 'lock')));
		$this->assertSame(['lock ' . $id, 'lock ' . $invoiceId], array_slice($locks, 0, 2));
	}

	/** @return iterable<string, array{string, mixed}> */
	public static function fieldsFixedOnTheFinalInvoice(): iterable {
		yield 'customer' => ['customerId', 6];
		yield 'tax case' => ['specialTaxCase', Invoice::SPECIAL_TAX_EXPORT];
		yield 'exemption reason' => ['taxExemptionReason', 'x'];
		yield 'recipient' => ['recipientName', 'Jemand anders'];
	}

	#[DataProvider('fieldsFixedOnTheFinalInvoice')]
	public function testTheFinalInvoiceKeepsCustomerAndTaxCaseOfItsOrder(string $field, mixed $value): void {
		$final = $this->finalInvoice($this->order());

		$this->assertRefused(ValidationException::class, 'aus dem Auftrag', fn () => $this->invoices->updateInvoice((int)$final->getId(), [$field => $value]));
	}

	public function testAnOpenAdvanceBlocksTheFinalInvoice(): void {
		$id = $this->order();
		$open = $this->committed($id);
		$final = $this->finalInvoice($id);
		$commit = fn () => $this->invoices->commit((int)$final->getId());

		$this->assertRefused(IllegalStateException::class, 'RE-2026-0041', $commit);
		$this->assertSame([Invoice::STATUS_DRAFT, null], [$final->getStatus(), $final->getNumber()]);

		$this->invoices->cancel((int)$open->getId(), 'alice');
		$commit();
		$this->assertSame(Invoice::STATUS_COMMITTED, $final->getStatus());
		$this->assertSame(1000000, $final->getSubtotalCents());
	}

	public function testAnAdvanceInDraftBlocksTheFinalInvoice(): void {
		$id = $this->order();
		$draft = $this->advance($id);
		$final = $this->finalInvoice($id);

		$this->assertRefused(IllegalStateException::class, 'Entwurf', fn () => $this->invoices->commit((int)$final->getId()));
		$this->invoices->deleteInvoice((int)$draft->getId());
		$this->invoices->commit((int)$final->getId());
		$this->assertSame(Invoice::STATUS_COMMITTED, $final->getStatus());
	}

	public function testAdvancesAboveTheFinalSumBlockTheFinalInvoice(): void {
		$id = $this->order(['roundingAdjustmentCents' => 0]);
		$this->paid($id);
		$final = $this->finalInvoice($id);
		$this->invoices->updateInvoice((int)$final->getId(), ['items' => [$this->item('2.999,99')]]);

		$this->assertRefused(IllegalStateException::class, 'höher als die Endsumme', fn () => $this->invoices->commit((int)$final->getId()));

		$this->invoices->updateInvoice((int)$final->getId(), ['items' => [$this->item('3.000,00')]]);
		$this->invoices->commit((int)$final->getId());
		$this->assertSame(0, $final->getTotalCents());
	}

	public function testCommittingRecalculatesTheDeductions(): void {
		$id = $this->order();
		$advance = $this->paid($id);
		$final = $this->finalInvoice($id);
		$advance->setReceivedCents(238000);
		$this->log = [];

		$this->invoices->commit((int)$final->getId());

		$this->assertSame([1000000, -200000], array_column($this->lines($final), 1));
		$this->assertSame('lock ' . $id, $this->log[0]);
	}

	public function testADeductedAdvanceIsFixedUntilTheFinalInvoiceIsCancelled(): void {
		$id = $this->order();
		$advance = $this->paid($id);
		$final = $this->finalInvoice($id);
		$this->invoices->commit((int)$final->getId());
		$advanceId = (int)$advance->getId();

		foreach ([
			fn () => $this->invoices->markUnpaid($advanceId),
			fn () => $this->invoices->markPaid($advanceId, '2026-12-22'),
			fn () => $this->invoices->cancel($advanceId, 'alice'),
		] as $action) {
			$this->assertRefused(IllegalStateException::class, (string)$final->getNumber(), $action);
		}

		$this->invoices->cancel((int)$final->getId(), 'alice');
		$this->invoices->markUnpaid($advanceId);
		$this->invoices->cancel($advanceId, 'alice');
		$this->assertSame(Invoice::STATUS_CANCELLED, $advance->getStatus());
	}

	public function testTheFinalInvoiceItselfStaysPayable(): void {
		$id = $this->order();
		$final = $this->finalInvoice($id);
		$this->invoices->commit((int)$final->getId());

		$this->invoices->markPaid((int)$final->getId());
		$this->invoices->markUnpaid((int)$final->getId());
		$this->assertNull($final->getPaidAt());
	}

	public function testTheStornoOfTheFinalInvoiceKeepsTheDeductionsRecognisable(): void {
		$id = $this->order();
		$advance = $this->paid($id);
		$final = $this->finalInvoice($id);
		$this->invoices->commit((int)$final->getId());

		$storno = $this->rows[$this->invoices->cancel((int)$final->getId(), 'alice')['id']];

		$line = $this->items[$storno->getId()][1];
		$this->assertSame([300000, $advance->getId(), 'RE-2026-0041', '2026-12-23'], [
			$line->getLineTotalCents(), $line->getAdvanceInvoiceId(), $line->getAdvanceNumber(), $line->getAdvanceDate()?->format('Y-m-d'),
		]);
		$this->assertSame(0, $storno->getTotalCents() + $final->getTotalCents());
	}

	public function testAfterACancelledFinalInvoiceTheOrderCanBeBilledAgainWithoutWerkPlus(): void {
		$id = $this->order();
		$this->paid($id);
		$this->enabled = false;
		$first = $this->finalInvoice($id);
		$this->invoices->commit((int)$first->getId());
		$this->invoices->cancel((int)$first->getId(), 'alice');

		$second = $this->finalInvoice($id);
		$this->invoices->commit((int)$second->getId());

		$this->assertSame($first->getTotalCents(), $second->getTotalCents());
	}

	public function testWithoutWerkPlusOnlyAStartedOrderGetsItsFinalInvoice(): void {
		$fresh = $this->order();
		$drafted = $this->order();
		$this->advance($drafted);
		$cancelled = $this->order();
		$this->invoices->cancel((int)$this->committed($cancelled)->getId(), 'alice');
		$this->enabled = false;

		foreach ([$fresh, $drafted] as $id) {
			$this->assertRefused(FeatureLockedException::class, 'WerkPlus', fn () => $this->finalInvoice($id));
		}
		$this->assertTrue($this->finalInvoice($cancelled)->isFinalInvoice());
	}

	public function testAnOrderHasOneFinalInvoice(): void {
		$id = $this->order();
		$final = $this->finalInvoice($id);

		$this->assertRefused(IllegalStateException::class, 'Entwurf', fn () => $this->finalInvoice($id));
		$this->assertRefused(IllegalStateException::class, 'Entwurf', fn () => $this->advance($id));
		$this->invoices->commit((int)$final->getId());
		$this->assertRefused(IllegalStateException::class, 'abgerechnet', fn () => $this->finalInvoice($id));
		$this->assertRefused(IllegalStateException::class, 'abgerechnet', fn () => $this->orders->update($id, ['orderTitle' => 'Neu']));
	}

	public function testTheFinalInvoiceNeedsARecipientAndTheTaxationOfItsOrder(): void {
		$unnamed = $this->order(['recipientName' => '']);
		$this->assertRefused(ValidationException::class, 'Empfänger', fn () => $this->finalInvoice($unnamed));

		$id = $this->order();
		$final = $this->finalInvoice($id);
		$this->settings->setSmallBusiness(1);
		$this->invoices->updateInvoice((int)$final->getId(), ['items' => [$this->item('10.000,00')]]);
		$this->assertSame(0, $final->getSmallBusiness());
		$this->assertRefused(IllegalStateException::class, 'Kleinunternehmer', fn () => $this->invoices->commit((int)$final->getId()));
		$this->assertRefused(IllegalStateException::class, 'Kleinunternehmer', fn () => $this->finalInvoice($this->rowsOfOrderWithTaxation()));
	}

	private function rowsOfOrderWithTaxation(): int {
		$this->settings->setSmallBusiness(0);
		$id = $this->order();
		$this->settings->setSmallBusiness(1);
		return $id;
	}

	public function testACopyOfTheFinalInvoiceHasNoDeductions(): void {
		$id = $this->order();
		$this->paid($id);
		$final = $this->finalInvoice($id);

		$copy = $this->rows[$this->invoices->duplicate((int)$final->getId(), 'alice')['id']];

		$this->assertSame([['Dachausbau', 1000000, null]], $this->lines($copy));
		$this->assertSame([null, null, 1000000], [$copy->getOrderId(), $copy->getBillingKind(), $copy->getSubtotalCents()]);
	}

	public function testASettledOrderShowsItsFinalSum(): void {
		$id = $this->order();
		$this->paid($id);
		$final = $this->finalInvoice($id);
		$this->invoices->updateInvoice((int)$final->getId(), ['items' => [$this->item('10.500,00')]]);

		$this->assertSame([null, 700000], [$this->orders->get($id)['finalNetCents'], $this->orders->get($id)['remainingNetCents']]);
		$this->invoices->commit((int)$final->getId());

		$order = $this->orders->get($id);
		$this->assertSame([OrderService::STATUS_SETTLED, 1050000, 0], [$order['orderStatus'], $order['finalNetCents'], $order['remainingNetCents']]);
	}
}
