<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use DateTimeImmutable;
use DateTimeZone;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItem;
use OCA\Rechnungswerk\Db\InvoiceItemMapper;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Mandate;
use OCA\Rechnungswerk\Db\MandateMapper;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Db\RecurringMapper;
use OCA\Rechnungswerk\Db\SepaBatch;
use OCA\Rechnungswerk\Db\SepaBatchMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Db\SettingsMapper;
use OCA\Rechnungswerk\Service\ArchiveService;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\CompanyClock;
use OCA\Rechnungswerk\Service\CountryService;
use OCA\Rechnungswerk\Service\DirectDebitService;
use OCA\Rechnungswerk\Service\DocumentStore;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\MailService;
use OCA\Rechnungswerk\Service\NumberFormatMessage;
use OCA\Rechnungswerk\Service\SettingsService;
use OCA\Rechnungswerk\Service\TextSnippetService;
use OCA\Rechnungswerk\Service\ZugferdService;
use OCP\AppFramework\Db\Entity;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\IConfig;
use OCP\IDBConnection;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/** Two companies with opposite settings: whatever still reads the first one by accident shows up here. */
class CompanyOfDocumentTest extends TestCase {

	use TranslatorStub;

	private const FIRST = 3;
	private const SECOND = 8;

	private InvoiceMapper&MockObject $invoices;
	private SettingsService&MockObject $settings;
	private MailService&MockObject $mail;
	private InvoiceService $service;
	/** @var list<InvoiceItem> */
	private array $insertedItems = [];
	/** @var list<Invoice> */
	private array $inserted = [];
	/** @var list<array{string, ?int}> */
	private array $reserved = [];

	protected function setUp(): void {
		parent::setUp();
		$companies = [self::FIRST => $this->company(self::FIRST, 'Muster Bau GmbH', 0, 'Europe/Berlin'), self::SECOND => $this->company(self::SECOND, 'Muster Immobilien GmbH', 1, 'Pacific/Auckland')];

		$this->settings = $this->createMock(SettingsService::class);
		$this->settings->method('getCompany')->willReturnCallback(static fn (?int $id): Settings => $companies[$id ?? self::FIRST]);
		$this->settings->method('reserveNextNumber')->willReturnCallback(function (\DateTimeInterface $date, ?int $companyId): string {
			$this->reserved[] = [$date->format('Y-m-d'), $companyId];
			return 'RE-2026-0001';
		});
		$this->settings->method('reserveNextQuoteNumber')->willReturnCallback(function (\DateTimeInterface $date, ?int $companyId): string {
			$this->reserved[] = [$date->format('Y-m-d'), $companyId];
			return 'AN-2026-0001';
		});

		$this->invoices = $this->createMock(InvoiceMapper::class);
		$this->invoices->method('insert')->willReturnCallback(function (Invoice $i): Invoice {
			$i->setId(90 + count($this->inserted));
			$this->inserted[] = $i;
			return $i;
		});
		$this->invoices->method('update')->willReturnArgument(0);
		$items = $this->createMock(InvoiceItemMapper::class);
		$items->method('findByInvoice')->willReturn([$this->item()]);
		$items->method('insert')->willReturnCallback(function (InvoiceItem $i): InvoiceItem {
			$this->insertedItems[] = $i;
			return $i;
		});

		$settingsMapper = $this->createMock(SettingsMapper::class);
		$settingsMapper->method('findByOwner')->willReturn($companies[self::FIRST]);
		$settingsMapper->method('findById')->willReturnCallback(static fn (int $id): Settings => $companies[$id]);
		$time = $this->createMock(ITimeFactory::class);
		$time->method('now')->willReturn(new DateTimeImmutable('2026-12-24 15:00:00', new DateTimeZone('UTC')));

		$this->mail = $this->createMock(MailService::class);
		$this->service = new InvoiceService(
			$this->invoices, $items, $this->settings,
			$this->createMock(ZugferdService::class), $this->createMock(ArchiveService::class),
			$this->createMock(DocumentStore::class), $this->mail, $this->createMock(CountryService::class),
			$this->createMock(IDBConnection::class), $this->createMock(LoggerInterface::class),
			new NumberFormatMessage($this->l10nStub()), $this->l10nStub(), $this->createMock(AuditService::class),
			new CompanyClock($settingsMapper, $this->createMock(IConfig::class), $time),
			$this->createMock(AttachmentService::class), $this->createMock(DirectDebitService::class),
			$this->createMock(TextSnippetService::class), $this->createMock(EntitlementService::class),
		);
	}

	private function company(int $id, string $name, int $smallBusiness, string $zone): Settings {
		$company = new Settings();
		$company->setId($id);
		$company->setCompanyName($name);
		$company->setVatId('DE123456789');
		$company->setFileNameFormat('{nummer}');
		$company->setSmallBusiness($smallBusiness);
		$company->setTimezone($zone);
		return $company;
	}

	private function item(): InvoiceItem {
		$item = new InvoiceItem();
		$item->setInvoiceId(7);
		$item->setName('Beratung');
		$item->setQuantity('1');
		$item->setUnitCode('HUR');
		$item->setUnitPriceE4(1000000);
		$item->setTaxRateBp(1900);
		$item->setLineTotalCents(10000);
		$item->setSortOrder(0);
		return $item;
	}

	private function stored(string $type, string $status): Invoice {
		$doc = new Invoice();
		$doc->setId(7);
		$doc->setCompanyId(self::SECOND);
		$doc->setInvoiceType($type);
		$doc->setStatus($status);
		$doc->setNumber($status === Invoice::STATUS_DRAFT ? null : 'X-1');
		$doc->setRecipientName('Kunde AG');
		$doc->setRecipientCountry('DE');
		$doc->setCreatedAt(new DateTime('2026-11-01'));
		$doc->setUpdatedAt(new DateTime('2026-11-01'));
		$this->invoices->method('findOne')->willReturn($doc);
		$this->invoices->method('findOneForUpdate')->willReturn($doc);
		return $doc;
	}

	/** @return array<string, array{callable(InvoiceService): mixed}> */
	public static function newDocuments(): array {
		$data = ['recipientName' => 'Kunde AG', 'orderTitle' => 'Dach', 'items' => [['name' => 'A', 'quantity' => '1', 'unitPriceInput' => '10', 'taxRateBp' => 1900]]];
		return [
			'invoice' => [static fn (InvoiceService $s) => $s->create('alice', $data)],
			'quote' => [static fn (InvoiceService $s) => $s->createQuote('alice', $data)],
			'order' => [static fn (InvoiceService $s) => $s->createOrder('alice', $data)],
			'recurring template' => [static fn (InvoiceService $s) => $s->createRecurringTemplate('alice', $data)],
		];
	}

	#[DataProvider('newDocuments')]
	public function testANewDocumentBelongsToTheFirstCompany(callable $create): void {
		$create($this->service);
		$this->assertSame(self::FIRST, $this->inserted[0]->getCompanyId());
	}

	/** @return array<string, array{string, string, callable(InvoiceService, Invoice): mixed}> */
	public static function followUps(): array {
		$committed = Invoice::STATUS_COMMITTED;
		return [
			'storno' => [Invoice::TYPE_INVOICE, $committed, static fn (InvoiceService $s) => $s->cancel(7, 'alice')],
			'duplicate' => [Invoice::TYPE_INVOICE, $committed, static fn (InvoiceService $s) => $s->duplicate(7, 'alice')],
			'template from invoice' => [Invoice::TYPE_INVOICE, $committed, static fn (InvoiceService $s) => $s->createRecurringTemplateFromInvoice(7, 'alice', [])],
			'quote revision' => [Invoice::TYPE_QUOTE, $committed, static fn (InvoiceService $s) => $s->reviseQuote(7, 'alice')],
			'invoice from quote' => [Invoice::TYPE_QUOTE, $committed, static fn (InvoiceService $s) => $s->convertToInvoice(7, 'alice')],
			'order from quote' => [Invoice::TYPE_QUOTE, $committed, static fn (InvoiceService $s) => $s->createOrderFromQuote(7, 'alice', 'Dach')],
			'advance' => [Invoice::TYPE_ORDER, Invoice::STATUS_DRAFT, static fn (InvoiceService $s, Invoice $d) => $s->insertAdvance($d, 'alice', 'Abschlag', [['rateBp' => 1900, 'netCents' => 100]])],
			'final invoice' => [Invoice::TYPE_ORDER, Invoice::STATUS_DRAFT, static fn (InvoiceService $s, Invoice $d) => $s->insertFinal($d, 'alice', [])],
			'recurring draft' => [Invoice::TYPE_RECURRING_TEMPLATE, Invoice::STATUS_DRAFT, static function (InvoiceService $s) {
				$series = new Recurring();
				$series->setId(5);
				$series->setOwnerUserId('alice');
				$series->setTemplateId(7);
				return $s->createFromRecurringTemplate($series, null, static fn (string $t): string => $t, new DateTime('2026-12-01'), new DateTime('2026-12-31'));
			}],
		];
	}

	#[DataProvider('followUps')]
	public function testAFollowUpKeepsTheCompanyOfItsSource(string $type, string $status, callable $act): void {
		$act($this->service, $this->stored($type, $status));
		$this->assertCount(1, $this->inserted);
		$this->assertSame(self::SECOND, $this->inserted[0]->getCompanyId());
	}

	public function testCommitUsesNumberDayAndTaxationOfTheOwnCompany(): void {
		$invoice = $this->stored(Invoice::TYPE_INVOICE, Invoice::STATUS_DRAFT);
		$this->service->commit(7);

		$this->assertSame([['2026-12-25', self::SECOND]], $this->reserved);
		$this->assertSame('2026-12-25', $invoice->getIssueDate()?->format('Y-m-d'));
		$this->assertSame(1, $invoice->getSmallBusiness());
		$this->assertSame(10000, $invoice->getTotalCents());
	}

	public function testAStornoReservesFromTheOwnCompany(): void {
		$this->stored(Invoice::TYPE_INVOICE, Invoice::STATUS_COMMITTED);
		$this->service->cancel(7, 'alice');
		$this->assertSame([['2026-12-25', self::SECOND]], $this->reserved);
	}

	public function testAQuoteReservesFromTheOwnCompany(): void {
		$this->stored(Invoice::TYPE_QUOTE, Invoice::STATUS_DRAFT);
		$this->service->commitQuote(7);
		$this->assertSame([['2026-12-25', self::SECOND]], $this->reserved);
	}

	public function testMailsCarryTheOwnCompanyAndItsAccount(): void {
		$this->stored(Invoice::TYPE_INVOICE, Invoice::STATUS_COMMITTED);
		$this->settings->expects($this->once())->method('getSmtpConfig')->with(self::SECOND)->willReturn(null);
		$this->mail->expects($this->once())->method('sendInvoicePdf')
			->with('k@example.org', 'Betreff', 'Text', $this->anything(), $this->anything(), $this->callback(static fn (Settings $s): bool => $s->getId() === self::SECOND));
		$this->service->sendToCustomer(7, 'k@example.org', 'Betreff', 'Text');
	}

	public function testItemsAreTaxedLikeTheOwnCompany(): void {
		$this->stored(Invoice::TYPE_RECURRING_TEMPLATE, Invoice::STATUS_DRAFT);
		$this->service->updateRecurringTemplate(7, ['items' => [['name' => 'A', 'quantity' => '1', 'unitPriceInput' => '10', 'taxRateBp' => 1900]]]);
		$this->assertSame([0], array_map(static fn (InvoiceItem $i): int => (int)$i->getTaxRateBp(), $this->insertedItems));
	}

	public function testCommittingGivesAnUnassignedDocumentItsCompany(): void {
		$invoice = $this->stored(Invoice::TYPE_INVOICE, Invoice::STATUS_DRAFT);
		$invoice->setCompanyId(null);
		$this->service->commit(7);
		$this->assertSame(self::FIRST, $invoice->getCompanyId());
	}

	public function testAnUnassignedInvoiceCanStillBeCancelled(): void {
		$this->stored(Invoice::TYPE_INVOICE, Invoice::STATUS_COMMITTED)->setCompanyId(null);
		$this->service->cancel(7, 'alice');
		$this->assertSame(self::FIRST, $this->inserted[0]->getCompanyId());
	}

	public function testCommittingGivesAnUnassignedQuoteItsCompany(): void {
		$quote = $this->stored(Invoice::TYPE_QUOTE, Invoice::STATUS_DRAFT);
		$quote->setCompanyId(null);
		$this->service->commitQuote(7);
		$this->assertSame(self::FIRST, $quote->getCompanyId());
	}

	public function testCompanyIdOfReadsTheDocument(): void {
		$this->stored(Invoice::TYPE_RECURRING_TEMPLATE, Invoice::STATUS_DRAFT);
		$this->assertSame(self::SECOND, $this->service->companyIdOf(7));
	}

	/** @return array<string, array{class-string, Entity}> */
	public static function guardedMappers(): array {
		return [
			'documents' => [InvoiceMapper::class, new Invoice()],
			'series' => [RecurringMapper::class, new Recurring()],
			'mandates' => [MandateMapper::class, new Mandate()],
			'batches' => [SepaBatchMapper::class, new SepaBatch()],
		];
	}

	/** @param class-string $mapper */
	#[DataProvider('guardedMappers')]
	public function testNothingIsStoredWithoutACompany(string $mapper, Entity $entity): void {
		$db = $this->createMock(IDBConnection::class);
		$db->expects($this->never())->method('getQueryBuilder');
		$this->expectException(\LogicException::class);
		(new $mapper($db))->insert($entity);
	}
}
