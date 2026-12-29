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
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Service\GirocodeService;
use OCA\Rechnungswerk\Service\InvoiceCalculator;
use OCA\Rechnungswerk\Service\ProgressBilling;
use OCA\Rechnungswerk\Service\ZugferdService;
use OCP\Files\IRootFolder;
use OCP\ITempManager;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class ProgressInvoiceDocumentTest extends TestCase {
	use CompanyClockStub;

	private ZugferdService $service;

	protected function setUp(): void {
		parent::setUp();
		$tempManager = $this->createMock(ITempManager::class);
		$tempManager->method('getTempBaseDir')->willReturn(sys_get_temp_dir());
		$this->service = new ZugferdService(
			$this->createMock(IRootFolder::class),
			new GirocodeService($this->createMock(LoggerInterface::class)),
			$this->createMock(LoggerInterface::class),
			$tempManager,
			$this->companyClock(),
		);
	}

	private function settings(): Settings {
		$s = new Settings();
		$s->setCompanyName('Muster GmbH');
		$s->setCompanyAddress("Hauptstraße 1\n10115 Berlin");
		$s->setVatId('DE123456789');
		$s->setSmallBusiness(0);
		return $s;
	}

	private function item(string $name, int $netCents, int $rateBp = 1900): InvoiceItem {
		$item = new InvoiceItem();
		$item->setName($name);
		$item->setQuantity('1');
		$item->setUnitCode(InvoiceItem::UNIT_LUMP_SUM);
		$item->setUnitPriceE4($netCents * 100);
		$item->setTaxRateBp($rateBp);
		$item->setLineTotalCents($netCents);
		$item->setSortOrder(0);
		return $item;
	}

	/** @param InvoiceItem[] $items */
	private function invoice(string $number, ?string $kind, array $items): Invoice {
		$inv = new Invoice();
		$inv->setStatus(Invoice::STATUS_COMMITTED);
		$inv->setInvoiceType(Invoice::TYPE_INVOICE);
		$inv->setBillingKind($kind);
		$inv->setSmallBusiness(0);
		$inv->setNumber($number);
		$inv->setIssueDate(new DateTime('2026-06-16'));
		$inv->setRecipientName('Familie Sommer');
		$inv->setRecipientCountry('DE');
		$totals = InvoiceCalculator::computeTotals(array_map(
			static fn (InvoiceItem $i): array => ['taxRateBp' => $i->getTaxRateBp(), 'lineTotalCents' => $i->getLineTotalCents()],
			$items,
		));
		$inv->setSubtotalCents($totals['subtotalCents']);
		$inv->setTotalCents($totals['totalCents']);
		$inv->setTaxBreakdown(json_encode($totals['taxBreakdown'], JSON_THROW_ON_ERROR));
		return $inv;
	}

	private function advance(int $id, string $number, int ...$netByLine): Invoice {
		$rates = [1900, 700];
		$items = [];
		foreach ($netByLine as $k => $net) {
			$items[] = $this->item('Abschlag', $net, $rates[$k]);
		}
		$advance = $this->invoice($number, Invoice::BILLING_PARTIAL, $items);
		$advance->setId($id);
		$advance->setIssueDate(new DateTime('2026-05-16'));
		$advance->setPaidAt(new DateTime('2026-05-20'));
		return $advance;
	}

	/** @return array{0: Invoice, 1: InvoiceItem[]} */
	private function finalInvoice(): array {
		$items = [
			$this->item('Dachausbau', 1000000),
			...ProgressBilling::deductionItems($this->advance(5, 'RE-2026-0005', 300000), 1),
			...ProgressBilling::deductionItems($this->advance(6, 'RE-2026-0006', 200000), 2),
		];
		return [$this->invoice('RE-2026-0007', Invoice::BILLING_FINAL, $items), $items];
	}

	/** @param InvoiceItem[] $items */
	private function html(Invoice $invoice, array $items): string {
		return (new \ReflectionMethod($this->service, 'renderHtml'))->invoke($this->service, $invoice, $items, $this->settings());
	}

	private function text(string $html): string {
		return html_entity_decode(trim((string)preg_replace('/\s+/', ' ', strip_tags(str_replace('<', ' <', $html)))), ENT_QUOTES, 'UTF-8');
	}

	public function testFinalInvoiceXmlTaxesOnlyTheRemainder(): void {
		[$invoice, $items] = $this->finalInvoice();
		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$this->assertStringContainsString('<ram:TypeCode>380</ram:TypeCode>', $xml);
		$this->assertStringContainsString('<ram:BasisAmount>5000.00</ram:BasisAmount>', $xml);
		$this->assertStringContainsString('<ram:CalculatedAmount>950.00</ram:CalculatedAmount>', $xml);
		$this->assertStringContainsString('<ram:DuePayableAmount>5950.00</ram:DuePayableAmount>', $xml);
		$this->assertStringNotContainsString('TotalPrepaidAmount', $xml);
	}

	public function testFinalInvoiceXmlReferencesItsOnlyAdvance(): void {
		$items = [
			$this->item('Dachausbau', 1000000),
			...ProgressBilling::deductionItems($this->advance(5, 'RE-2026-0005', 200000, 100000), 1),
		];
		$xml = $this->service->buildXml($this->invoice('RE-2026-0007', Invoice::BILLING_FINAL, $items), $items, $this->settings());

		preg_match_all('#<ram:InvoiceReferencedDocument>.*?<ram:IssuerAssignedID>(.*?)</ram:IssuerAssignedID>.*?<qdt:DateTimeString[^>]*>(\d+)<#s', $xml, $m);
		$this->assertSame(['RE-2026-0005'], $m[1]);
		$this->assertSame(['20260516'], $m[2]);
	}

	public function testFinalInvoiceXmlNamesSeveralAdvancesOnlyInTheLines(): void {
		[$invoice, $items] = $this->finalInvoice();
		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$this->assertStringNotContainsString('InvoiceReferencedDocument', $xml);
		$this->assertStringContainsString('Abzüglich Abschlagsrechnung RE-2026-0005 vom 16.05.2026', $xml);
		$this->assertStringContainsString('Abzüglich Abschlagsrechnung RE-2026-0006 vom 16.05.2026', $xml);
	}

	public function testFinalInvoiceShowsTheDeductionsBelowTheServices(): void {
		[$invoice, $items] = $this->finalInvoice();
		$html = $this->html($invoice, $items);
		[$services, $totals] = explode('<table class="totals', $html, 2);

		$this->assertStringContainsString('<h1>Schlussrechnung RE-2026-0007</h1>', $html);
		$this->assertStringNotContainsString('Abzüglich', $services);
		$text = $this->text($totals);
		$this->assertStringContainsString('Leistung insgesamt (netto) 10.000,00 €', $text);
		$this->assertStringContainsString('Abzüglich Abschlagsrechnung RE-2026-0005 vom 16.05.2026 (netto) -3.000,00 €', $text);
		$this->assertStringContainsString('Abzüglich Abschlagsrechnung RE-2026-0006 vom 16.05.2026 (netto) -2.000,00 €', $text);
		$this->assertStringContainsString('Restbetrag (netto) 5.000,00 €', $text);
		$this->assertStringContainsString('USt 19 % auf 5.000,00 € 950,00 €', $text);
		$this->assertStringContainsString('Noch zu zahlen 5.950,00 €', $text);
	}

	public function testAdvanceOverTwoRatesIsDeductedInOneRow(): void {
		$items = [$this->item('Dachausbau', 1000000), ...ProgressBilling::deductionItems($this->advance(5, 'RE-2026-0005', 200000, 100000), 1)];
		$html = $this->html($this->invoice('RE-2026-0007', Invoice::BILLING_FINAL, $items), $items);

		$this->assertSame(1, substr_count($html, 'Abzüglich Abschlagsrechnung'));
		$this->assertStringContainsString('-3.000,00 €', $html);
	}

	public function testFinalInvoiceWithoutAdvancesLooksLikeAPlainInvoice(): void {
		$items = [$this->item('Dachausbau', 1000000)];
		$invoice = $this->invoice('RE-2026-0007', Invoice::BILLING_FINAL, $items);
		$html = $this->html($invoice, $items);

		$this->assertStringContainsString('<h1>Schlussrechnung RE-2026-0007</h1>', $html);
		$this->assertStringContainsString('Zwischensumme', $html);
		$this->assertStringNotContainsString('Restbetrag', $html);
		$this->assertStringNotContainsString('InvoiceReferencedDocument', $this->service->buildXml($invoice, $items, $this->settings()));
	}

	public function testSmallBusinessFinalInvoiceStillShowsTheRemainder(): void {
		$items = [$this->item('Dachausbau', 1000000, 0), ...ProgressBilling::deductionItems($this->advance(5, 'RE-2026-0005', 300000), 1)];
		$invoice = $this->invoice('RE-2026-0007', Invoice::BILLING_FINAL, $items);
		$invoice->setSmallBusiness(1);
		$text = $this->text($this->html($invoice, $items));

		$this->assertStringContainsString('Leistung insgesamt 10.000,00 €', $text);
		$this->assertStringContainsString('Abzüglich Abschlagsrechnung RE-2026-0005 vom 16.05.2026 -3.000,00 €', $text);
		$this->assertStringNotContainsString('netto', $text);
		$this->assertStringNotContainsString('Restbetrag', $text);
	}

	public function testAdvanceNamesTheExpectedServicePeriodInPdfAndXml(): void {
		$items = [$this->item('1. Abschlag', 300000)];
		$invoice = $this->invoice('RE-2026-0005', Invoice::BILLING_PARTIAL, $items);
		$invoice->setPerformancePeriodStart(new DateTime('2026-07-01'));
		$invoice->setPerformancePeriodEnd(new DateTime('2026-07-31'));
		$note = 'Abschlagsrechnung für eine noch nicht abgeschlossene Leistung. Voraussichtlicher Leistungszeitraum: 01.07.2026 bis 31.07.2026.';

		$html = $this->html($invoice, $items);
		$this->assertStringContainsString('<h1>Abschlagsrechnung RE-2026-0005</h1>', $html);
		$this->assertStringContainsString($note, $html);
		$this->assertStringNotContainsString('<td class="l">Leistungszeitraum</td>', $html);
		$xml = $this->service->buildXml($invoice, $items, $this->settings());
		$this->assertStringContainsString($note, $xml);
		$this->assertStringContainsString('<ram:TypeCode>380</ram:TypeCode>', $xml);
	}

	public function testAdvanceDoesNotClaimADeliveryDate(): void {
		$items = [$this->item('1. Abschlag', 300000)];
		$invoice = $this->invoice('RE-2026-0005', Invoice::BILLING_PARTIAL, $items);
		$invoice->setPerformanceDate(new DateTime('2026-07-31'));

		$xml = $this->service->buildXml($invoice, $items, $this->settings());
		$this->assertStringNotContainsString('ActualDeliverySupplyChainEvent', $xml);
		$this->assertStringContainsString('Voraussichtliches Leistungsdatum: 31.07.2026.', $xml);
	}

	public function testAdvanceWithoutADateSaysSo(): void {
		$items = [$this->item('1. Abschlag', 300000)];
		$html = $this->html($this->invoice('RE-2026-0005', Invoice::BILLING_PARTIAL, $items), $items);

		$this->assertStringContainsString('Der Zeitpunkt der Leistung steht noch nicht fest.', $html);
	}

	/** @return array<string, array{0: string}> */
	public static function billingKinds(): array {
		return ['advance' => [Invoice::BILLING_PARTIAL], 'final invoice' => [Invoice::BILLING_FINAL]];
	}

	#[DataProvider('billingKinds')]
	public function testAStornoIsNeverShownAsAdvanceOrFinalInvoice(string $kind): void {
		[$invoice, $items] = $this->finalInvoice();
		$invoice->setInvoiceType(Invoice::TYPE_CANCELLATION);
		$invoice->setBillingKind($kind);
		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$html = $this->html($invoice, $items);
		$this->assertStringContainsString('<h1>Stornorechnung', $html);
		$this->assertStringNotContainsString('noch nicht abgeschlossene Leistung', $html . $xml);
		$this->assertStringContainsString('<ram:TypeCode>384</ram:TypeCode>', $xml);
		$this->assertStringNotContainsString('InvoiceReferencedDocument', $xml);
	}

	public function testIntraCommunityAdvanceKeepsTheDeliveryDateBrIc11Requires(): void {
		$items = [$this->item('1. Abschlag', 300000)];
		$invoice = $this->invoice('RE-2026-0005', Invoice::BILLING_PARTIAL, $items);
		$invoice->setSpecialTaxCase(Invoice::SPECIAL_TAX_INTRA_COMMUNITY);
		$invoice->setPerformanceDate(new DateTime('2026-07-31'));

		$this->assertStringContainsString('ActualDeliverySupplyChainEvent', $this->service->buildXml($invoice, $items, $this->settings()));
	}

	public function testRoundedFinalInvoiceStillSaysWhatIsLeftToPay(): void {
		[$invoice, $items] = $this->finalInvoice();
		$invoice->setRoundingAdjustmentCents(10);
		$invoice->setTotalCents((int)$invoice->getTotalCents() + 10);

		$this->assertStringContainsString('Noch zu zahlen 5.950,10 €', $this->text($this->html($invoice, $items)));
	}

	public function testOrderTitleIsShownOnlyWhenThereIsOne(): void {
		[$invoice, $items] = $this->finalInvoice();
		$this->assertStringNotContainsString('<td class="l">Auftrag</td>', $this->html($invoice, $items));

		$invoice->setOrderTitle('Dach & Gaube');
		$this->assertStringContainsString('<td class="l">Auftrag</td><td>Dach &amp; Gaube</td>', $this->html($invoice, $items));
	}

	public function testAdvanceWithAPerformanceDateDoesNotShowItAsDone(): void {
		$items = [$this->item('1. Abschlag', 300000)];
		$invoice = $this->invoice('RE-2026-0005', Invoice::BILLING_PARTIAL, $items);
		$invoice->setPerformanceDate(new DateTime('2026-07-31'));

		$this->assertStringNotContainsString('<td class="l">Leistungsdatum</td>', $this->html($invoice, $items));
	}
}
