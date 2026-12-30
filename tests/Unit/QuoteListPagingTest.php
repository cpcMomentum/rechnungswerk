<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItemMapper;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ValidationException;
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

/** Angebotsliste für die Handy-App: Ausschnitt per limit/offset, ohne Parameter der ganze Bestand. */
class QuoteListPagingTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private InvoiceMapper&MockObject $invoiceMapper;
	private InvoiceService $service;

	protected function setUp(): void {
		parent::setUp();
		$this->invoiceMapper = $this->createMock(InvoiceMapper::class);
		$settingsService = $this->createMock(SettingsService::class);
		$settingsService->method('getCompany')->willReturnCallback(static function (?int $id): Settings {
			$company = new Settings();
			$company->setId($id ?? 5);
			return $company;
		});

		$this->service = new InvoiceService(
			$this->invoiceMapper,
			$this->createMock(InvoiceItemMapper::class),
			$settingsService,
			$this->createMock(ZugferdService::class),
			$this->createMock(ArchiveService::class),
			$this->createMock(DocumentStore::class),
			$this->createMock(MailService::class),
			$this->createMock(CountryService::class),
			$this->createMock(IDBConnection::class),
			$this->createMock(LoggerInterface::class),
			new NumberFormatMessage($this->l10nStub()),
			$this->l10nStub(),
			$this->createMock(AuditService::class),
			$this->companyClock('2026-12-15 10:00:00'),
			$this->createMock(AttachmentService::class),
			$this->createMock(DirectDebitService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\TextSnippetService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\EntitlementService::class),
		);
	}

	public function testWithoutParametersTheWholeStockIsRead(): void {
		$this->invoiceMapper->expects($this->once())->method('findByTypes')->with([Invoice::TYPE_QUOTE], 5, null, 0)->willReturn([]);

		$this->assertSame([], $this->service->listQuotes());
	}

	public function testPagingIsPassedToTheMapper(): void {
		$this->invoiceMapper->expects($this->once())->method('findByTypes')->with([Invoice::TYPE_QUOTE], 5, 20, 40)->willReturn([]);

		$this->service->listQuotes(['limit' => '20', 'offset' => '40']);
	}

	public function testOffsetAloneGetsTheCap(): void {
		$this->invoiceMapper->expects($this->once())->method('findByTypes')->with([Invoice::TYPE_QUOTE], 5, 500, 10)->willReturn([]);

		$this->service->listQuotes(['offset' => '10']);
	}

	public function testUnreadablePagingIsRefused(): void {
		$this->invoiceMapper->expects($this->never())->method('findByTypes');

		$this->expectException(ValidationException::class);
		$this->service->listQuotes(['limit' => '0']);
	}

	public function testCountQuotesAsksTheMapperForQuotesOnly(): void {
		$this->invoiceMapper->expects($this->once())->method('countByTypes')->with([Invoice::TYPE_QUOTE])->willReturn(31);

		$this->assertSame(31, $this->service->countQuotes());
	}

	public function testRowsKeepTheDerivedQuoteStatusAndIntegerAmounts(): void {
		$quote = new Invoice();
		$quote->setId(3);
		$quote->setInvoiceType(Invoice::TYPE_QUOTE);
		$quote->setStatus(Invoice::STATUS_COMMITTED);
		$quote->setTotalCents(250000);
		$quote->setValidUntil(new DateTime('2026-12-01', new \DateTimeZone('UTC')));
		$quote->setCreatedAt(new DateTime('2026-11-01'));
		$quote->setUpdatedAt(new DateTime('2026-11-01'));
		$this->invoiceMapper->method('findByTypes')->willReturn([$quote]);

		$row = $this->service->listQuotes(['limit' => '10'])[0];

		$this->assertSame('expired', $row['quoteStatus']);
		$this->assertSame(250000, $row['totalCents']);
	}

	public function testQuotesAreListedAndCountedForTheNamedCompany(): void {
		$this->invoiceMapper->expects($this->once())->method('findByTypes')->with([Invoice::TYPE_QUOTE], 8)->willReturn([]);
		$this->invoiceMapper->expects($this->once())->method('countByTypes')->with([Invoice::TYPE_QUOTE], 8)->willReturn(0);

		$this->service->listQuotes(['companyId' => '8']);
		$this->service->countQuotes(['companyId' => '8']);
	}
}
