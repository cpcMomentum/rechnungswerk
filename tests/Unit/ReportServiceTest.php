<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\ReportService;
use OCA\Rechnungswerk\Service\SettingsService;
use OCA\Rechnungswerk\Service\ZugferdService;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class ReportServiceTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private InvoiceMapper&MockObject $mapper;
	private ReportService $service;

	protected function setUp(): void {
		parent::setUp();
		$this->mapper = $this->createMock(InvoiceMapper::class);
		$settings = new Settings();
		$settings->setCompanyName('Muster & Söhne');
		$settingsService = $this->createMock(SettingsService::class);
		$settingsService->method('getCompany')->willReturn($settings);
		$this->service = new ReportService(
			$this->mapper,
			$settingsService,
			$this->createMock(ZugferdService::class),
			$this->l10nStub(),
			$this->companyClock(),
		);
	}

	/**
	 * @param list<array{rateBp: int, netCents: int, taxCents: int}> $breakdown
	 */
	private function invoice(
		int $id,
		string $number,
		string $issueDate,
		array $breakdown,
		string $type = Invoice::TYPE_INVOICE,
		string $status = Invoice::STATUS_COMMITTED,
		?string $paidAt = null,
		string $recipient = 'Kunde',
		int $adjustment = 0,
	): Invoice {
		$invoice = new Invoice();
		$invoice->setId($id);
		$invoice->setNumber($number);
		$invoice->setInvoiceType($type);
		$invoice->setStatus($status);
		$invoice->setRecipientName($recipient);
		$invoice->setIssueDate(new DateTime($issueDate));
		$invoice->setPaidAt($paidAt !== null ? new DateTime($paidAt) : null);
		$invoice->setSmallBusiness(0);
		$net = array_sum(array_column($breakdown, 'netCents'));
		$tax = array_sum(array_column($breakdown, 'taxCents'));
		$invoice->setSubtotalCents($net);
		$invoice->setTotalCents($net + $tax + $adjustment);
		$invoice->setRoundingAdjustmentCents($adjustment);
		$invoice->setTaxBreakdown((string)json_encode($breakdown));
		return $invoice;
	}

	public function testSumsDocumentsAndLetsStornoCancelOut(): void {
		$this->mapper->method('findIssuedBetween')->willReturn([
			$this->invoice(1, 'RE-1', '2026-03-02', [['rateBp' => 1900, 'netCents' => 10000, 'taxCents' => 1900]]),
			$this->invoice(2, 'RE-2', '2026-03-10', [['rateBp' => 1900, 'netCents' => 5000, 'taxCents' => 950]],
				Invoice::TYPE_INVOICE, Invoice::STATUS_CANCELLED),
			$this->invoice(3, 'RE-3', '2026-03-11', [['rateBp' => 1900, 'netCents' => -5000, 'taxCents' => -950]],
				Invoice::TYPE_CANCELLATION),
		]);

		$report = $this->service->build('2026-03-01', '2026-03-31');

		$this->assertSame(['count' => 3, 'netCents' => 10000, 'taxCents' => 1900, 'grossCents' => 11900], $report['totals']);
		$this->assertCount(3, $report['rows']);
		$this->assertSame('2026-03-02', $report['rows'][0]['date']);
		$this->assertSame(-5950, $report['rows'][2]['grossCents']);
	}

	public function testGroupsByTaxRateAndTaxCase(): void {
		$mixed = $this->invoice(1, 'RE-1', '2026-01-15', [
			['rateBp' => 700, 'netCents' => 2000, 'taxCents' => 140],
			['rateBp' => 1900, 'netCents' => 10000, 'taxCents' => 1900],
		]);
		// Steuerfreie Faelle fuehren den Satz der Positionen weiter, weisen aber
		// keine Steuer aus — sie gehoeren in eine eigene Zeile, nicht zu "19 %".
		$reverse = $this->invoice(2, 'RE-2', '2026-02-01', [['rateBp' => 1900, 'netCents' => 30000, 'taxCents' => 0]]);
		$reverse->setSpecialTaxCase(Invoice::SPECIAL_TAX_REVERSE_CHARGE);
		$small = $this->invoice(3, 'RE-3', '2026-02-03', [['rateBp' => 1900, 'netCents' => 4000, 'taxCents' => 0]]);
		$small->setSmallBusiness(1);
		$this->mapper->method('findIssuedBetween')->willReturn([$mixed, $reverse, $small]);

		$report = $this->service->build('2026-01-01', '2026-12-31');

		$this->assertSame([
			['category' => 'standard', 'rateBp' => 1900, 'label' => 'Umsätze zu 19 %', 'netCents' => 10000, 'taxCents' => 1900],
			['category' => 'standard', 'rateBp' => 700, 'label' => 'Umsätze zu 7 %', 'netCents' => 2000, 'taxCents' => 140],
			['category' => 'small_business', 'rateBp' => null, 'label' => 'Kleinunternehmer (§ 19 UStG)', 'netCents' => 4000, 'taxCents' => 0],
			['category' => 'reverse_charge', 'rateBp' => null, 'label' => 'Reverse Charge (§ 13b UStG)', 'netCents' => 30000, 'taxCents' => 0],
		], $report['taxGroups']);
		// Die Gruppen muessen dieselbe Summe ergeben wie die Belege.
		$this->assertSame($report['totals']['netCents'], array_sum(array_column($report['taxGroups'], 'netCents')));
		$this->assertSame($report['totals']['taxCents'], array_sum(array_column($report['taxGroups'], 'taxCents')));
		$this->assertSame([
			['month' => '2026-01', 'count' => 1, 'netCents' => 12000, 'taxCents' => 2040, 'grossCents' => 14040],
			['month' => '2026-02', 'count' => 2, 'netCents' => 34000, 'taxCents' => 0, 'grossCents' => 34000],
		], $report['months']);
	}

	public function testLegacyDocumentWithoutBreakdownStillAddsUp(): void {
		$legacy = $this->invoice(1, 'RE-1', '2026-01-15', []);
		$legacy->setSubtotalCents(10000);
		$legacy->setTotalCents(11900);
		$legacy->setTaxBreakdown(null);
		$this->mapper->method('findIssuedBetween')->willReturn([$legacy]);

		$report = $this->service->build('2026-01-01', '2026-01-31');

		$this->assertSame([
			['category' => 'standard', 'rateBp' => null, 'label' => 'Ohne Steuersatz', 'netCents' => 10000, 'taxCents' => 1900],
		], $report['taxGroups']);
	}

	public function testRoundingAdjustmentIsNotReportedAsTax(): void {
		$this->mapper->method('findIssuedBetween')->willReturn([
			$this->invoice(1, 'RE-1', '2026-03-02', [['rateBp' => 1900, 'netCents' => 10000, 'taxCents' => 1900]], adjustment: 1),
		]);

		$report = $this->service->build('2026-03-01', '2026-03-31');

		$this->assertSame(1900, $report['rows'][0]['taxCents']);
		$this->assertSame(11901, $report['rows'][0]['grossCents']);
		$this->assertSame(['count' => 1, 'netCents' => 10000, 'taxCents' => 1900, 'grossCents' => 11901], $report['totals']);
		$this->assertStringContainsString(';100,00;19,00;119,01;', $this->service->toCsv($report));
	}

	public function testRoundingAdjustmentIsNotTaxOnASmallBusinessInvoice(): void {
		$small = $this->invoice(1, 'RE-1', '2026-03-02', [['rateBp' => 1900, 'netCents' => 50000, 'taxCents' => 0]], adjustment: 1);
		$small->setSmallBusiness(1);
		$this->mapper->method('findIssuedBetween')->willReturn([$small]);

		$report = $this->service->build('2026-03-01', '2026-03-31');

		$this->assertSame(0, $report['rows'][0]['taxCents']);
		$this->assertSame(50001, $report['rows'][0]['grossCents']);
		$this->assertSame(0, $report['taxGroups'][0]['taxCents']);
	}

	public function testQueriesTheDayAfterTheLastDayExclusively(): void {
		$this->mapper->expects($this->once())->method('findIssuedBetween')
			->with(
				$this->callback(static fn (DateTime $d): bool => $d->format('Y-m-d H:i:s') === '2026-10-12 00:00:00'),
				$this->callback(static fn (DateTime $d): bool => $d->format('Y-m-d H:i:s') === '2026-10-19 00:00:00'),
			)
			->willReturn([]);
		$this->mapper->expects($this->once())->method('findPaidBetween')
			->with(
				$this->callback(static fn (DateTime $d): bool => $d->format('Y-m-d H:i:s') === '2026-10-12 00:00:00'),
				$this->callback(static fn (DateTime $d): bool => $d->format('Y-m-d H:i:s') === '2026-10-19 00:00:00'),
			)
			->willReturn([]);

		$report = $this->service->build('2026-10-12', '2026-10-18');

		$this->assertSame('2026-10-18', $report['to']);
		$this->assertSame(0, $report['totals']['count']);
	}

	public function testPaymentBasisUsesThePaymentDate(): void {
		$this->mapper->expects($this->never())->method('findIssuedBetween');
		$this->mapper->expects($this->once())->method('findPaidBetween')->willReturn([
			$this->invoice(1, 'RE-1', '2025-12-20', [['rateBp' => 1900, 'netCents' => 10000, 'taxCents' => 1900]],
				paidAt: '2026-01-07'),
		]);

		$report = $this->service->build('2026-01-01', '2026-12-31', ReportService::BASIS_PAYMENT);

		$this->assertSame('2026-01-07', $report['rows'][0]['date']);
		$this->assertSame('2025-12-20', $report['rows'][0]['issueDate']);
		$this->assertSame('2026-01', $report['months'][0]['month']);
	}

	public function testAPartlyPaidAdvanceCountsWithWhatWasReceived(): void {
		$advance = $this->invoice(1, 'RE-1', '2026-01-02', [['rateBp' => 1900, 'netCents' => 300000, 'taxCents' => 57000]], paidAt: '2026-01-07');
		$advance->setBillingKind(Invoice::BILLING_PARTIAL);
		$advance->setReceivedCents(238000);
		$this->mapper->method('findPaidBetween')->willReturn([$advance]);
		$this->mapper->method('findIssuedBetween')->willReturn([$advance]);

		$paid = $this->service->build('2026-01-01', '2026-01-31', ReportService::BASIS_PAYMENT);
		$this->assertSame(['count' => 1, 'netCents' => 200000, 'taxCents' => 38000, 'grossCents' => 238000], $paid['totals']);
		$this->assertSame([200000, 38000], [$paid['taxGroups'][0]['netCents'], $paid['taxGroups'][0]['taxCents']]);

		$issued = $this->service->build('2026-01-01', '2026-01-31');
		$this->assertSame(238000, $issued['totals']['grossCents']);
	}

	public function testAdvancesCountOnTheDayOfPaymentInBothViews(): void {
		$net = static fn (int $cents): array => [['rateBp' => 1900, 'netCents' => $cents, 'taxCents' => intdiv($cents * 19, 100)]];
		$unpaid = $this->invoice(1, 'RE-1', '2026-02-02', $net(100000));
		$cancelled = $this->invoice(2, 'RE-2', '2026-02-03', $net(200000), status: Invoice::STATUS_CANCELLED);
		$paid = $this->invoice(3, 'RE-3', '2026-01-20', $net(300000), paidAt: '2026-02-04');
		foreach ([$unpaid, $cancelled, $paid] as $advance) {
			$advance->setBillingKind(Invoice::BILLING_PARTIAL);
		}
		$storno = $this->invoice(4, 'RE-4', '2026-02-05', $net(-200000), Invoice::TYPE_CANCELLATION);
		$storno->setRelatedInvoiceId(2);
		$ordinaryStorno = $this->invoice(5, 'RE-5', '2026-02-06', $net(-50000), Invoice::TYPE_CANCELLATION);
		$ordinaryStorno->setRelatedInvoiceId(90);
		$final = $this->invoice(6, 'RE-6', '2026-02-03', $net(700000));
		$final->setBillingKind(Invoice::BILLING_FINAL);
		$paidInvoice = $this->invoice(7, 'RE-7', '2026-01-02', $net(10000), paidAt: '2026-02-09');
		$this->mapper->method('findIssuedBetween')->willReturn([$unpaid, $cancelled, $final, $storno, $ordinaryStorno]);
		$this->mapper->method('findPaidBetween')->willReturn([$paid, $paidInvoice]);
		$this->mapper->method('findAdvanceIds')->willReturnCallback(static fn (array $ids): array => array_values(array_intersect($ids, [1, 2, 3])));

		$report = $this->service->build('2026-02-01', '2026-02-28');

		$this->assertSame(['RE-6', 'RE-3', 'RE-5'], array_column($report['rows'], 'number'));
		$this->assertSame(['final', 'partial', null], array_column($report['rows'], 'billingKind'));
		$this->assertSame(['2026-02-03', '2026-02-04', '2026-02-06'], array_column($report['rows'], 'date'));
		$this->assertSame(950000, $report['totals']['netCents']);
		$csv = $this->service->toCsv($report);
		$this->assertStringContainsString('20.01.2026;RE-3;Abschlagsrechnung;Kunde;04.02.2026;', $csv);
		$this->assertStringContainsString('03.02.2026;RE-6;Schlussrechnung;', $csv);
		$html = $this->service->toHtml($report);
		$this->assertStringContainsString('04.02.2026</td><td>RE-3', $html);
		$this->assertStringContainsString('Abschlag, zählt am Zahlungstag', $html);
		$this->assertStringNotContainsString('zählt am Zahlungstag', $this->service->toHtml($this->service->build('2026-02-01', '2026-02-28', ReportService::BASIS_PAYMENT)));
	}

	/**
	 * @dataProvider invalidRanges
	 */
	public function testRejectsInvalidInput(string $from, string $to, string $basis): void {
		$this->mapper->expects($this->never())->method('findIssuedBetween');
		$this->expectException(ValidationException::class);
		$this->service->build($from, $to, $basis);
	}

	/** @return array<string, array{string, string, string}> */
	public static function invalidRanges(): array {
		return [
			'leer' => ['', '', 'issue'],
			'kein Datum' => ['2026-01-01', 'morgen', 'issue'],
			'31. Februar' => ['2026-02-31', '2026-03-31', 'issue'],
			'Ende vor Beginn' => ['2026-03-01', '2026-02-01', 'issue'],
			'unbekannte Basis' => ['2026-01-01', '2026-01-31', 'due'],
			'mehr als fünf Jahre' => ['2020-01-01', '2025-01-01', 'issue'],
			'Jahrtausende' => ['0001-01-01', '9999-12-31', 'issue'],
		];
	}

	public function testAcceptsFiveFullYears(): void {
		$this->mapper->expects($this->once())->method('findIssuedBetween')->willReturn([]);

		$report = $this->service->build('2021-01-01', '2025-12-31');

		$this->assertSame(0, $report['totals']['count']);
	}

	public function testCsvIsReadableByGermanSpreadsheets(): void {
		$this->mapper->method('findIssuedBetween')->willReturn([
			$this->invoice(1, 'RE-1', '2026-03-02', [
				['rateBp' => 700, 'netCents' => 2000, 'taxCents' => 140],
				['rateBp' => 1900, 'netCents' => 123456, 'taxCents' => 23457],
			], paidAt: '2026-03-20', recipient: 'Müller; "Bau" GmbH'),
			$this->invoice(2, 'RE-2', '2026-03-05', [['rateBp' => 1900, 'netCents' => -10000, 'taxCents' => -1900]],
				Invoice::TYPE_CANCELLATION, recipient: '=HYPERLINK("http://x")'),
		]);

		$csv = $this->service->toCsv($this->service->build('2026-03-01', '2026-03-31'));

		$this->assertStringStartsWith("\u{FEFF}", $csv);
		$lines = explode("\r\n", substr($csv, 3));
		$this->assertSame(
			'Rechnungsdatum;Nummer;Art;Empfänger;Zahldatum;Steuerfall;Netto;USt;Brutto;Netto 19 %;USt 19 %;Netto 7 %;USt 7 %',
			$lines[0],
		);
		$this->assertSame(
			'02.03.2026;RE-1;Rechnung;"Müller; ""Bau"" GmbH";20.03.2026;;1254,56;235,97;1490,53;1234,56;234,57;20,00;1,40',
			$lines[1],
		);
		// Negative Betraege bleiben Zahlen, der Formel-Name wird entschaerft.
		$this->assertSame(
			'05.03.2026;RE-2;Storno;"\'=HYPERLINK(""http://x"")";;;-100,00;-19,00;-119,00;-100,00;-19,00;;',
			$lines[2],
		);
		$this->assertSame('', $lines[3]);
	}

	public function testHtmlShowsTotalsAndEscapesNames(): void {
		$this->mapper->method('findIssuedBetween')->willReturn([
			$this->invoice(1, 'RE-1', '2026-03-02', [['rateBp' => 1900, 'netCents' => 10000, 'taxCents' => 1900]],
				recipient: '<b>Kunde</b>'),
		]);

		$html = $this->service->toHtml($this->service->build('2026-03-01', '2026-03-31'));

		$this->assertStringContainsString('Muster &amp; Söhne', $html);
		$this->assertStringContainsString('01.03.2026 – 31.03.2026 · nach Rechnungsdatum', $html);
		$this->assertStringContainsString('&lt;b&gt;Kunde&lt;/b&gt;', $html);
		$this->assertStringContainsString('119,00 €', $html);
		// Ein einzelner Monat braucht keine Monatsuebersicht.
		$this->assertStringNotContainsString('Nach Monat', $html);
	}

	public function testFileNameCarriesPeriodAndBasis(): void {
		$this->mapper->method('findPaidBetween')->willReturn([]);
		$report = $this->service->build('2026-01-01', '2026-12-31', ReportService::BASIS_PAYMENT);
		$this->assertSame('Umsatzbericht_2026-01-01_2026-12-31_Zahlungseingang', $this->service->fileBaseName($report));
	}
}
