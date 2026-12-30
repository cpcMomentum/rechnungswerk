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
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/** Handy-Schnittstelle der Rechnungsliste: Suche, Kunden- und Zahlungsfilter, Kennzahlen, Gesamtzahl. */
class InvoiceServiceMobileListTest extends TestCase {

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

	public function testSearchIsTrimmedAndPassedOn(): void {
		$this->invoiceMapper->expects($this->once())->method('findFiltered')
			->with(['companyId' => 5, 'search' => 'Muster GmbH'])
			->willReturn([]);

		$this->service->list(['search' => '  Muster GmbH ']);
	}

	public function testBlankSearchIsNoFilter(): void {
		$this->invoiceMapper->expects($this->once())->method('findFiltered')->with(['companyId' => 5])->willReturn([]);

		$this->service->list(['search' => '   ']);
	}

	public function testOverlongSearchIsCutAt100Characters(): void {
		$captured = null;
		$this->invoiceMapper->method('findFiltered')->willReturnCallback(function (array $filter) use (&$captured): array {
			$captured = $filter;
			return [];
		});

		$this->service->list(['search' => str_repeat('ä', 250)]);

		$this->assertSame(100, mb_strlen($captured['search']));
	}

	public function testCustomerIdIsPassedOnAsInteger(): void {
		$this->invoiceMapper->expects($this->once())->method('findFiltered')
			->with(['companyId' => 5, 'customerId' => 42])
			->willReturn([]);

		$this->service->list(['customerId' => '42']);
	}

	public function testPaymentStatusCarriesTheCompanyToday(): void {
		$captured = null;
		$this->invoiceMapper->method('findFiltered')->willReturnCallback(function (array $filter) use (&$captured): array {
			$captured = $filter;
			return [];
		});

		$this->service->list(['paymentStatus' => 'overdue']);

		$this->assertSame('overdue', $captured['paymentStatus']);
		$this->assertSame('2026-12-15', $captured['today']->format('Y-m-d'));
	}

	/** @return array<string, array{array<string, string>}> */
	public static function unreadable(): array {
		return [
			'Zahlungsstatus unbekannt' => [['paymentStatus' => 'open']],
			'Zahlungsstatus Gross' => [['paymentStatus' => 'PAID']],
			'Kunde null' => [['customerId' => '0']],
			'Kunde Text' => [['customerId' => 'alle']],
			'Kunde negativ' => [['customerId' => '-1']],
		];
	}

	/** @param array<string, string> $query */
	#[DataProvider('unreadable')]
	public function testUnreadableValueIsRefused(array $query): void {
		$this->invoiceMapper->expects($this->never())->method('findFiltered');

		$this->expectException(ValidationException::class);
		$this->service->list($query);
	}

	public function testCountIgnoresPagingButKeepsTheFilters(): void {
		$this->invoiceMapper->expects($this->once())->method('countFiltered')
			->with(['companyId' => 5, 'paymentStatus' => 'unpaid', 'today' => new DateTime('2026-12-15', new \DateTimeZone('UTC')), 'search' => 'x'])
			->willReturn(7);

		$this->assertSame(7, $this->service->count(['paymentStatus' => 'unpaid', 'search' => 'x', 'limit' => '5', 'offset' => '10']));
	}

	public function testCountWithoutFilterCountsTheWholeStock(): void {
		$this->invoiceMapper->expects($this->once())->method('countFiltered')->with(['companyId' => 5])->willReturn(3);

		$this->assertSame(3, $this->service->count([]));
	}

	public function testCountRefusesUnreadableValues(): void {
		$this->expectException(ValidationException::class);
		$this->service->count(['paymentStatus' => 'later']);
	}

	public function testOpenSummaryReportsIntegerCentsAsOfToday(): void {
		$this->invoiceMapper->expects($this->once())->method('openTotals')
			->with($this->callback(static fn (DateTime $d): bool => $d->format('Y-m-d') === '2026-12-15'), 5, null)
			->willReturn(['openCount' => 4, 'openTotalCents' => 123456, 'overdueCount' => 1, 'overdueTotalCents' => 5000]);

		$summary = $this->service->openSummary();

		$this->assertSame([
			'openCount' => 4,
			'openTotalCents' => 123456,
			'overdueCount' => 1,
			'overdueTotalCents' => 5000,
			'asOf' => '2026-12-15',
			'currency' => 'EUR',
		], $summary);
	}

	public function testOpenSummaryCanBeLimitedToACustomer(): void {
		$this->invoiceMapper->expects($this->once())->method('openTotals')
			->with($this->anything(), 5, 9)
			->willReturn(['openCount' => 0, 'openTotalCents' => 0, 'overdueCount' => 0, 'overdueTotalCents' => 0]);

		$this->assertSame(0, $this->service->openSummary(['customerId' => '9'])['openCount']);
	}

	public function testOpenSummaryRefusesAnUnreadableCustomer(): void {
		$this->invoiceMapper->expects($this->never())->method('openTotals');

		$this->expectException(ValidationException::class);
		$this->service->openSummary(['customerId' => 'x']);
	}

	/** @param array<string, mixed> $query */
	#[DataProvider('arrayFilters')]
	public function testAnArrayAsFilterIsRefusedInsteadOfIgnored(string $method, array $query): void {
		$this->invoiceMapper->expects($this->never())->method('openTotals');

		$this->expectException(ValidationException::class);
		$this->service->$method($query);
	}

	/** @return array<string, array{string, array<string, mixed>}> */
	public static function arrayFilters(): array {
		return [
			'summary customer' => ['openSummary', ['customerId' => ['5']]],
			'list customer' => ['list', ['customerId' => ['5']]],
			'list payment status' => ['list', ['paymentStatus' => ['paid']]],
		];
	}

	/** Die App rechnet mit Zahlen, nicht mit dem Text, den die Oberfläche zeigt. */
	public function testListRowsCarryAmountsAsIntegers(): void {
		$invoice = new Invoice();
		$invoice->setId(5);
		$invoice->setInvoiceType(Invoice::TYPE_INVOICE);
		$invoice->setStatus(Invoice::STATUS_COMMITTED);
		$invoice->setSubtotalCents(10000);
		$invoice->setTotalCents(11900);
		$invoice->setRoundingAdjustmentCents(0);
		$invoice->setCreatedAt(new DateTime('2026-12-01'));
		$invoice->setUpdatedAt(new DateTime('2026-12-01'));
		$this->invoiceMapper->method('findFiltered')->willReturn([$invoice]);

		$row = $this->service->list()[0];

		$this->assertSame(11900, $row['totalCents']);
		$this->assertSame(10000, $row['subtotalCents']);
		$this->assertSame(0, $row['roundingAdjustmentCents']);
	}
}
