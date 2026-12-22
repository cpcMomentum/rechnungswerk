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
use OCA\Rechnungswerk\Service\ZugferdService;
use OCP\Files\IRootFolder;
use OCP\ITempManager;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/**
 * Result-oriented checks on the EN16931 XML mapping: assert the produced XML
 * carries the expected document type, amounts and VAT categories — not the
 * builder call sequence.
 */
class ZugferdServiceTest extends TestCase {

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

	private function settings(int $smallBusiness = 0): Settings {
		$s = new Settings();
		$s->setOwnerUserId('alice');
		$s->setCompanyName('Muster GmbH');
		$s->setCompanyAddress("Hauptstraße 1\n10115 Berlin");
		$s->setVatId('DE123456789');
		$s->setIban('DE02120300000000202051');
		$s->setBic('BYLADEM1001');
		$s->setSmallBusiness($smallBusiness);
		$s->setNumberFormat(Settings::DEFAULT_NUMBER_FORMAT);
		$s->setNumberCounter(1);
		$s->setDefaultTaxRateBp(1900);
		return $s;
	}

	/** Rechnung unter der Kleinunternehmerregelung (#181: der Fall haengt an der Rechnung, nicht an den Einstellungen). */
	private function smallBusinessInvoice(string $type = Invoice::TYPE_INVOICE): Invoice {
		$inv = $this->invoice($type);
		$inv->setSmallBusiness(1);
		return $inv;
	}

	private function invoice(string $type = Invoice::TYPE_INVOICE): Invoice {
		$inv = new Invoice();
		$inv->setStatus(Invoice::STATUS_COMMITTED);
		$inv->setInvoiceType($type);
		$inv->setNumber('RE-2026-0001');
		$inv->setIssueDate(new DateTime('2026-06-16'));
		$inv->setRecipientName('Kunde AG');
		$inv->setRecipientAddress('Kundenweg 5');
		$inv->setRecipientPostalCode('80331');
		$inv->setRecipientCity('München');
		$inv->setRecipientCountry('DE');
		return $inv;
	}

	private function item(int $unitPriceE4, int $taxRateBp, int $lineTotalCents, string $qty = '2', string $unitCode = InvoiceItem::UNIT_PIECE, ?string $unitLabel = null): InvoiceItem {
		$i = new InvoiceItem();
		$i->setName('Beratung');
		$i->setQuantity($qty);
		$i->setUnitCode($unitCode);
		$i->setUnitLabel($unitLabel);
		$i->setUnitPriceE4($unitPriceE4);
		$i->setTaxRateBp($taxRateBp);
		$i->setLineTotalCents($lineTotalCents);
		$i->setSortOrder(0);
		return $i;
	}

	/**
	 * Ohne Firmennamen lief die Bibliothek beim Bau der PDF-Metadaten in einen
	 * TypeError, der nichts darueber sagte, was fehlt (#313). Jetzt scheitert
	 * der Bau vorher und benennt die Ursache. Kein Platzhalter-Absender.
	 */
	public function testXmlWithoutSellerNameIsRefusedWithATellingMessage(): void {
		$settings = $this->settings();
		$settings->setCompanyName(null);

		$this->expectException(\RuntimeException::class);
		$this->expectExceptionMessageMatches('/seller name/i');

		$this->service->buildXml($this->invoice(), [$this->item(9500, 1900, 19000)], $settings);
	}

	public function testDraftWithoutIssueDateIsPreviewedWithTheCompanyDay(): void {
		$tempManager = $this->createMock(ITempManager::class);
		$service = new ZugferdService(
			$this->createMock(IRootFolder::class),
			new GirocodeService($this->createMock(LoggerInterface::class)),
			$this->createMock(LoggerInterface::class),
			$tempManager,
			$this->companyClock('2026-12-31 23:30:00'),
		);
		$draft = $this->invoice();
		$draft->setStatus(Invoice::STATUS_DRAFT);
		$draft->setIssueDate(null);

		$xml = $service->buildXml($draft, [$this->item(9500, 1900, 19000)], $this->settings());

		$this->assertMatchesRegularExpression('/<udt:DateTimeString format="102">20270101</', $xml);
	}

	public function testFreeTextUnitLabelMapsToGenericCodeInXml(): void {
		// A free-text unit ("Personen") on top of a non-C62 standard code (HUR):
		// the XML must fall back to the generic C62 so it stays EN16931-valid, and
		// the label itself never leaks into the XML (display-only, #153).
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000, '2', InvoiceItem::UNIT_HOUR, 'Personen')];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$this->assertStringContainsString('unitCode="C62"', $xml);
		$this->assertStringNotContainsString('unitCode="HUR"', $xml);
		$this->assertStringNotContainsString('Personen', $xml);
	}

	public function testStandardInvoiceCarriesTypeAmountsAndParties(): void {
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$this->assertStringContainsString('RE-2026-0001', $xml);
		$this->assertStringContainsString('<ram:TypeCode>380</ram:TypeCode>', $xml);
		$this->assertStringContainsString('Muster GmbH', $xml);
		$this->assertStringContainsString('Kunde AG', $xml);
		$this->assertStringContainsString('<ram:GrandTotalAmount>238.00</ram:GrandTotalAmount>', $xml);
		$this->assertStringContainsString('<ram:TaxBasisTotalAmount>200.00</ram:TaxBasisTotalAmount>', $xml);
		$this->assertStringContainsString('<ram:CategoryCode>S</ram:CategoryCode>', $xml);
		$this->assertStringContainsString('<ram:RateApplicablePercent>19.00</ram:RateApplicablePercent>', $xml);
	}

	public function testFourDecimalUnitPriceKeepsPrecisionInXml(): void {
		// 1234 × 0,3456 €/Stk = 426,4704 € -> 426,47 € (rounded once, #147).
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(42647);
		$invoice->setTotalCents(50750); // 426,47 € × 1,19 = 507,50 €
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 42647, 'taxCents' => 8103]]));
		$items = [$this->item(3456, 1900, 42647, '1234')]; // unitPriceE4 = 3456 -> 0,3456 €

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		// The finer price (0,3456 €) is expressed exactly via a price base quantity
		// of 100: net price 34,56 € per 100 units → 0,3456 €/unit, all amounts at
		// two decimals. Line total and grand total stay in cents.
		$this->assertStringContainsString('<ram:ChargeAmount>34.56</ram:ChargeAmount>', $xml);
		$this->assertMatchesRegularExpression('/<ram:BasisQuantity[^>]*>100/', $xml);
		$this->assertStringContainsString('<ram:LineTotalAmount>426.47</ram:LineTotalAmount>', $xml);
		$this->assertStringContainsString('<ram:GrandTotalAmount>507.50</ram:GrandTotalAmount>', $xml);
	}

	public function testMixedTaxRatesProduceTwoBreakdownGroups(): void {
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(30000); // 200,00 @19% + 100,00 @7%
		$invoice->setTotalCents(34500);    // +38,00 +7,00
		$invoice->setTaxBreakdown(json_encode([
			['rateBp' => 700, 'netCents' => 10000, 'taxCents' => 700],
			['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800],
		]));
		$items = [
			$this->item(1000000, 1900, 20000),
			$this->item(1000000, 700, 10000, '1'),
		];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$this->assertStringContainsString('<ram:GrandTotalAmount>345.00</ram:GrandTotalAmount>', $xml);
		$this->assertStringContainsString('<ram:RateApplicablePercent>19.00</ram:RateApplicablePercent>', $xml);
		$this->assertStringContainsString('<ram:RateApplicablePercent>7.00</ram:RateApplicablePercent>', $xml);
		$this->assertStringContainsString('<ram:TaxTotalAmount currencyID="EUR">45.00</ram:TaxTotalAmount>', $xml);
	}

	/**
	 * #181: Der gemessene Fall. Eine festgeschriebene 19-%-Rechnung darf sich
	 * nicht veraendern, wenn spaeter der Kleinunternehmer-Schalter in den
	 * Einstellungen umgelegt wird.
	 *
	 * Vorher rendert dieselbe Rechnung mit CategoryCode E und 0,00 %, waehrend
	 * TaxTotalAmount weiter 19,00 ausweist — ein XML, das EN16931 verletzt,
	 * ausgeloest durch einen einmaligen, voellig normalen Vorgang.
	 */
	public function testCommittedInvoiceIgnoresLaterSettingsChange(): void {
		$invoice = $this->invoice();
		$invoice->setSmallBusiness(0);
		$invoice->setSubtotalCents(10000);
		$invoice->setTotalCents(11900);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 10000, 'taxCents' => 1900]]));
		$items = [$this->item(1000000, 1900, 10000, '1')];

		$vorher = $this->service->buildXml($invoice, $items, $this->settings(0));
		$nachher = $this->service->buildXml($invoice, $items, $this->settings(1));

		$this->assertSame($vorher, $nachher, 'Die Umstellung auf Kleinunternehmer darf eine bestehende Rechnung nicht anfassen');
		$this->assertStringContainsString('<ram:CategoryCode>S</ram:CategoryCode>', $nachher);
		$this->assertStringContainsString('<ram:RateApplicablePercent>19.00</ram:RateApplicablePercent>', $nachher);
		$this->assertStringNotContainsString('<ram:CategoryCode>E</ram:CategoryCode>', $nachher);
		$this->assertStringNotContainsString('§ 19 UStG', $nachher);
	}

	/** Und die Gegenrichtung: eine §19-Rechnung bleibt steuerfrei. */
	public function testSmallBusinessInvoiceStaysExemptAfterSwitchingToRegularTaxation(): void {
		$invoice = $this->smallBusinessInvoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(20000);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 0, 'netCents' => 20000, 'taxCents' => 0]]));
		$items = [$this->item(1000000, 0, 20000)];

		$vorher = $this->service->buildXml($invoice, $items, $this->settings(1));
		$nachher = $this->service->buildXml($invoice, $items, $this->settings(0));

		$this->assertSame($vorher, $nachher);
		$this->assertStringContainsString('<ram:CategoryCode>E</ram:CategoryCode>', $nachher);
		$this->assertStringContainsString('§ 19 UStG', $nachher);
	}

	public function testSmallBusinessIsTaxExemptCategoryE(): void {
		$invoice = $this->smallBusinessInvoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(20000); // no VAT
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 0, 'netCents' => 20000, 'taxCents' => 0]]));
		$items = [$this->item(1000000, 0, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $this->settings(1));

		$this->assertStringContainsString('<ram:CategoryCode>E</ram:CategoryCode>', $xml);
		$this->assertStringContainsString('§ 19 UStG', $xml);
		$this->assertStringContainsString('<ram:GrandTotalAmount>200.00</ram:GrandTotalAmount>', $xml);
		$this->assertStringContainsString('<ram:TaxBasisTotalAmount>200.00</ram:TaxBasisTotalAmount>', $xml);
		$this->assertStringNotContainsString('<ram:CategoryCode>S</ram:CategoryCode>', $xml);
	}

	public function testReverseChargeIsCategoryAEWithZeroTax(): void {
		$invoice = $this->invoice();
		$invoice->setSpecialTaxCase(Invoice::SPECIAL_TAX_REVERSE_CHARGE);
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(20000); // no VAT charged under reverse charge
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 0]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$this->assertStringContainsString('<ram:CategoryCode>AE</ram:CategoryCode>', $xml);
		$this->assertStringContainsString('<ram:GrandTotalAmount>200.00</ram:GrandTotalAmount>', $xml);
		$this->assertStringContainsString('Steuerschuldnerschaft des Leistungsempfängers', $xml);
		$this->assertStringNotContainsString('<ram:CategoryCode>S</ram:CategoryCode>', $xml);
	}

	public function testExemptDomesticIsCategoryEWithTheInvoicesReason(): void {
		$invoice = $this->invoice();
		$invoice->setSpecialTaxCase(Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC);
		$invoice->setTaxExemptionReason('Steuerfrei nach § 4 Nr. 12 Buchst. a UStG');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(20000); // no VAT charged under a domestic exemption
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 0]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$this->assertStringContainsString('<ram:CategoryCode>E</ram:CategoryCode>', $xml);
		$this->assertStringContainsString('Steuerfrei nach § 4 Nr. 12 Buchst. a UStG', $xml);
		$this->assertStringNotContainsString('<ram:CategoryCode>S</ram:CategoryCode>', $xml);
		$this->assertStringContainsString('<ram:GrandTotalAmount>200.00</ram:GrandTotalAmount>', $xml);
	}

	public function testZeroRateWithoutSpecialCaseStaysCategoryZ(): void {
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(20000);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 0, 'netCents' => 20000, 'taxCents' => 0]]));
		$items = [$this->item(1000000, 0, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$this->assertStringContainsString('<ram:CategoryCode>Z</ram:CategoryCode>', $xml);
		$this->assertStringNotContainsString('<ram:CategoryCode>E</ram:CategoryCode>', $xml);
	}

	public function testIntraCommunityCarriesTheBuyerAddressAsDeliverTo(): void {
		$invoice = $this->invoice();
		$invoice->setSpecialTaxCase(Invoice::SPECIAL_TAX_INTRA_COMMUNITY);
		$invoice->setRecipientCountry('AT');
		$invoice->setRecipientVatId('ATU12345678');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(20000);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 0]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$this->assertMatchesRegularExpression('#<ram:ShipToTradeParty>.*<ram:CountryID>AT</ram:CountryID>.*</ram:ShipToTradeParty>#s', $xml);
	}

	public function testDomesticInvoiceHasNoDeliverToParty(): void {
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));

		$xml = $this->service->buildXml($invoice, [$this->item(1000000, 1900, 20000)], $this->settings());

		$this->assertStringNotContainsString('ShipToTradeParty', $xml);
	}

	public function testRegisterNumberIsTheSellerLegalOrganisation(): void {
		$settings = $this->settings();
		$settings->setRegisterNumber('HRB 12345, Amtsgericht Stuttgart');
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));

		$xml = $this->service->buildXml($invoice, [$this->item(1000000, 1900, 20000)], $settings);

		$this->assertMatchesRegularExpression('#<ram:SellerTradeParty>.*<ram:SpecifiedLegalOrganization>\s*<ram:ID>HRB 12345, Amtsgericht Stuttgart</ram:ID>.*</ram:SellerTradeParty>#s', $xml);
	}

	public function testNoRegisterNumberMeansNoLegalOrganisation(): void {
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));

		$xml = $this->service->buildXml($invoice, [$this->item(1000000, 1900, 20000)], $this->settings());

		$this->assertStringNotContainsString('SpecifiedLegalOrganization', $xml);
	}

	public function testReferencesAndPerformanceDateInXml(): void {
		$invoice = $this->invoice();
		$invoice->setPerformanceDate(new DateTime('2026-06-10'));
		$invoice->setOrderNumber('BEST-77');
		$invoice->setReferenceNumber('REF-55');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$this->assertStringContainsString('BEST-77', $xml); // BT-13 buyer order ref
		$this->assertStringContainsString('REF-55', $xml);  // BT-14 seller order ref
		$this->assertStringContainsString('20260610', $xml); // BT-72 delivery date (CII format 102)
	}

	public function testPerformancePeriodInXml(): void {
		$invoice = $this->invoice();
		$invoice->setPerformancePeriodStart(new DateTime('2026-06-01'));
		$invoice->setPerformancePeriodEnd(new DateTime('2026-06-30'));
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$this->assertStringContainsString('20260601', $xml); // BG-14 start
		$this->assertStringContainsString('20260630', $xml); // BG-14 end
	}

	public function testSellerAndBuyerContactInXml(): void {
		$settings = $this->settings();
		$settings->setContactPerson('Erika Muster');
		$settings->setContactPhone('+49 30 111');
		$settings->setContactEmail('kontakt@muster.de');
		$invoice = $this->invoice();
		$invoice->setRecipientContactPerson('Max Kunde');
		$invoice->setRecipientPhone('+49 89 222');
		$invoice->setRecipientEmail('einkauf@kunde.de');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertStringContainsString('Erika Muster', $xml);    // BG-6 seller contact
		$this->assertStringContainsString('kontakt@muster.de', $xml);
		$this->assertStringContainsString('Max Kunde', $xml);       // BG-9 buyer contact
		$this->assertStringContainsString('einkauf@kunde.de', $xml);
	}

	public function testSellerContactOverrideWinsOverCompany(): void {
		$settings = $this->settings();
		$settings->setContactPerson('Firma Zentral');
		$settings->setContactEmail('zentrale@muster.de');
		$invoice = $this->invoice();
		$invoice->setSellerContactPerson('Axel Override');
		$invoice->setSellerContactEmail('axel@muster.de');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertStringContainsString('Axel Override', $xml);
		$this->assertStringContainsString('axel@muster.de', $xml);
		$this->assertStringNotContainsString('Firma Zentral', $xml);
		$this->assertStringNotContainsString('zentrale@muster.de', $xml);
	}

	public function testCancellationIsCorrectedInvoice384WithNegativeAmounts(): void {
		$invoice = $this->invoice(Invoice::TYPE_CANCELLATION);
		$invoice->setSubtotalCents(-20000);
		$invoice->setTotalCents(-23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => -20000, 'taxCents' => -3800]]));
		// Storno line: negative quantity, positive net price, negative line total.
		$items = [$this->item(1000000, 1900, -20000, '-2')];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		// A storno is an EN16931 corrected invoice (384). The reversal is carried
		// by NEGATIVE amounts (subtotal + VAT), expressed via a negative quantity,
		// while the net price stays positive (BR-27).
		$this->assertStringContainsString('<ram:TypeCode>384</ram:TypeCode>', $xml);
		$this->assertStringContainsString('-200.00', $xml);   // negative line / subtotal
		$this->assertStringContainsString('-238.00', $xml);   // negative grand total
		$this->assertMatchesRegularExpression('/BilledQuantity[^>]*>-2/', $xml); // negative quantity
		$this->assertStringNotContainsString('-100.00', $xml); // net price stays positive
	}

	public function testCancellationReferencesOriginalInvoiceWithDate(): void {
		$invoice = $this->invoice(Invoice::TYPE_CANCELLATION);
		$invoice->setSubtotalCents(-20000);
		$invoice->setTotalCents(-23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => -20000, 'taxCents' => -3800]]));
		$items = [$this->item(1000000, 1900, -20000, '-2')];

		$xml = $this->service->buildXml($invoice, $items, $this->settings(), 'RE-2026-0001', new DateTime('2026-05-16'));

		// BG-3 preceding-invoice reference carries the original number (BT-25) and
		// issue date (BT-26).
		$this->assertStringContainsString('InvoiceReferencedDocument', $xml);
		$this->assertMatchesRegularExpression('/InvoiceReferencedDocument>.*RE-2026-0001/s', $xml);
		$this->assertStringContainsString('20260516', $xml);
	}

	public function testAdresszusatzStehtAlsEigeneAdresszeileImXml(): void {
		// EN16931: der Zusatz gehoert in BT-50, die Strasse rutscht auf BT-51 —
		// nicht beides in eine Zeile geklebt (#304).
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setRecipientAddressAddition('z. Hd. Frau Meyer');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertMatchesRegularExpression(
			'#<ram:LineOne>z\. Hd\. Frau Meyer</ram:LineOne>\s*<ram:LineTwo>Kundenweg 5</ram:LineTwo>#',
			$xml,
			'Zusatz in Zeile 1, Strasse in Zeile 2',
		);
		$this->assertStringNotContainsString('z. Hd. Frau Meyer Kundenweg 5', $xml);
	}

	public function testOhneAdresszusatzBleibtDieStrasseInZeileEins(): void {
		// Bestandsbelege muessen unveraendert aussehen: keine leere zweite Zeile.
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertStringContainsString('<ram:LineOne>Kundenweg 5</ram:LineOne>', $xml);
		$this->assertStringNotContainsString('<ram:LineTwo>', $xml);
	}

	public function testLeererAdresszusatzErzeugtKeineZeile(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setRecipientAddressAddition('   ');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertStringContainsString('<ram:LineOne>Kundenweg 5</ram:LineOne>', $xml);
		$this->assertStringNotContainsString('<ram:LineTwo>', $xml);
	}

	public function testLieferantennummerStehtAlsVerkaeuferkennungImXml(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSupplierNumber('L-4711');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertMatchesRegularExpression(
			'#<ram:SellerTradeParty>\s*<ram:ID>L-4711</ram:ID>#',
			$xml,
			'BT-29 traegt die Lieferantennummer als Verkaeuferkennung.',
		);
	}

	public function testOhneLieferantennummerKeineVerkaeuferkennung(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertDoesNotMatchRegularExpression('#<ram:SellerTradeParty>\s*<ram:ID>#', $xml);
	}

	public function testLieferantennummerImXmlWirdGetrimmt(): void {
		$invoice = $this->invoice();
		$invoice->setSupplierNumber('  L-4711  ');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));

		$xml = $this->service->buildXml($invoice, [$this->item(1000000, 1900, 20000)], $this->settings());

		$this->assertMatchesRegularExpression('#<ram:SellerTradeParty>\s*<ram:ID>L-4711</ram:ID>#', $xml);
	}

	public function testLeereLieferantennummerErgibtKeineVerkaeuferkennung(): void {
		$invoice = $this->invoice();
		$invoice->setSupplierNumber('   ');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));

		$xml = $this->service->buildXml($invoice, [$this->item(1000000, 1900, 20000)], $this->settings());

		$this->assertDoesNotMatchRegularExpression('#<ram:SellerTradeParty>\s*<ram:ID>#', $xml);
	}

	public function testLieferantennummerImBeleg(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSupplierNumber('L-4711');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $settings, false);

		$this->assertStringContainsString('Lieferantennummer', $html);
		$this->assertStringContainsString('L-4711', $html);
	}

	public function testLieferantennummerImBelegWirdGetrimmt(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSupplierNumber('  L-4711  ');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $settings, false);

		$this->assertStringContainsString('L-4711', $html);
		$this->assertStringNotContainsString('  L-4711', $html);
	}

	public function testOhneLieferantennummerKeineZeileImBeleg(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $settings, false);

		$this->assertStringNotContainsString('Lieferantennummer', $html);
	}

	public function testKundennummerStehtAlsKaeuferkennungImXml(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setRecipientCustomerNumber('K-1001');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertMatchesRegularExpression(
			'#<ram:BuyerTradeParty>\s*<ram:ID>K-1001</ram:ID>#',
			$xml,
			'BT-46 traegt die Kundennummer als Kaeuferkennung.',
		);
	}

	public function testOhneKundennummerKeineKaeuferkennung(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertDoesNotMatchRegularExpression('#<ram:BuyerTradeParty>\s*<ram:ID>#', $xml);
	}

	public function testKundennummerImBeleg(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setRecipientCustomerNumber('K-1001');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $settings, false);

		$this->assertStringContainsString('Kundennummer', $html);
		$this->assertStringContainsString('K-1001', $html);
	}

	public function testKundennummerImBelegWirdGetrimmt(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setRecipientCustomerNumber('  K-1001  ');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $settings, false);

		$this->assertStringContainsString('K-1001', $html);
		$this->assertStringNotContainsString('  K-1001', $html);
	}

	public function testOhneKundennummerKeineZeileImBeleg(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $settings, false);

		$this->assertStringNotContainsString('Kundennummer', $html);
	}

	public function testRoundingAdjustmentTeiltGrandTotalUndZahlbetrag(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(43613);
		$invoice->setTotalCents(50000);
		$invoice->setTaxBreakdown(json_encode([
			['rateBp' => 1900, 'netCents' => 33613, 'taxCents' => 6386],
			['rateBp' => 0, 'netCents' => 10000, 'taxCents' => 0],
		]));
		$invoice->setRoundingAdjustmentCents(1);
		$items = [
			$this->item(840300, 1900, 8403, '1'),
			$this->item(1260500, 1900, 25210, '2'),
			$this->item(1000000, 0, 10000, '1'),
		];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertStringContainsString('<ram:GrandTotalAmount>499.99</ram:GrandTotalAmount>', $xml);
		$this->assertStringContainsString('<ram:DuePayableAmount>500.00</ram:DuePayableAmount>', $xml);
		$this->assertStringContainsString('<ram:RoundingAmount>0.01</ram:RoundingAmount>', $xml);
		$this->assertStringContainsString('<ram:TaxTotalAmount currencyID="EUR">63.86</ram:TaxTotalAmount>', $xml);
	}

	public function testOhneRoundingAdjustmentBleibtDasSummenXmlWieBisher(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertStringNotContainsString('RoundingAmount', $xml);
		$this->assertStringContainsString('<ram:GrandTotalAmount>238.00</ram:GrandTotalAmount>', $xml);
		$this->assertStringContainsString('<ram:DuePayableAmount>238.00</ram:DuePayableAmount>', $xml);
	}

	public function testStornoMitRoundingAdjustmentRechnetNach(): void {
		$settings = $this->settings();
		$invoice = $this->invoice(Invoice::TYPE_CANCELLATION);
		$invoice->setSubtotalCents(-43613);
		$invoice->setTotalCents(-50000);
		$invoice->setTaxBreakdown(json_encode([
			['rateBp' => 1900, 'netCents' => -33613, 'taxCents' => -6386],
			['rateBp' => 0, 'netCents' => -10000, 'taxCents' => 0],
		]));
		$invoice->setRoundingAdjustmentCents(-1);
		$items = [
			$this->item(840300, 1900, -8403, '-1'),
			$this->item(1260500, 1900, -25210, '-2'),
			$this->item(1000000, 0, -10000, '-1'),
		];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertStringContainsString('<ram:GrandTotalAmount>-499.99</ram:GrandTotalAmount>', $xml);
		$this->assertStringContainsString('<ram:DuePayableAmount>-500.00</ram:DuePayableAmount>', $xml);
		$this->assertStringContainsString('<ram:RoundingAmount>-0.01</ram:RoundingAmount>', $xml);
	}

	public function testRoundingAdjustmentZeileImBeleg(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(43613);
		$invoice->setTotalCents(50000);
		$invoice->setTaxBreakdown(json_encode([
			['rateBp' => 1900, 'netCents' => 33613, 'taxCents' => 6386],
			['rateBp' => 0, 'netCents' => 10000, 'taxCents' => 0],
		]));
		$invoice->setRoundingAdjustmentCents(1);
		$items = [
			$this->item(840300, 1900, 8403, '1'),
			$this->item(1260500, 1900, 25210, '2'),
			$this->item(1000000, 0, 10000, '1'),
		];

		$html = $this->renderHtml($invoice, $items, $settings, false);

		$this->assertStringContainsString('<tr><td>Gesamtbetrag</td><td class="num">499,99 €</td></tr>', $html);
		$this->assertStringContainsString('<tr><td>Rundungsausgleich</td><td class="num">0,01 €</td></tr>', $html);
		$this->assertStringContainsString('<tr class="grand"><td>Zahlbetrag</td><td class="num">500,00 €</td></tr>', $html);
	}

	public function testZahlungssatzNenntDenZahlbetragBeiRoundingAdjustment(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(43613);
		$invoice->setTotalCents(50000);
		$invoice->setTaxBreakdown(json_encode([
			['rateBp' => 1900, 'netCents' => 33613, 'taxCents' => 6386],
			['rateBp' => 0, 'netCents' => 10000, 'taxCents' => 0],
		]));
		$invoice->setRoundingAdjustmentCents(1);
		$items = [
			$this->item(840300, 1900, 8403, '1'),
			$this->item(1260500, 1900, 25210, '2'),
			$this->item(1000000, 0, 10000, '1'),
		];

		$html = $this->renderHtml($invoice, $items, $settings, false);

		$this->assertStringContainsString('Bitte überweisen Sie <b>500,00 €</b>', $html);
	}

	public function testOhneRoundingAdjustmentKeineZeileImBeleg(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $settings, false);

		$this->assertStringNotContainsString('Rundungsausgleich', $html);
		$this->assertStringNotContainsString('Zahlbetrag', $html);
		$this->assertStringContainsString('<tr class="grand"><td>Gesamtbetrag</td><td class="num">238,00 €</td></tr>', $html);
	}

	public function testAdresszusatzStehtImPdfZwischenNameUndStrasse(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setRecipientAddressAddition('Gebäude B');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $settings, false);

		$this->assertMatchesRegularExpression(
			'#Kunde AG<br>Gebäude B<br>Kundenweg 5#u',
			$html,
			'Reihenfolge im Adressblock: Name, Zusatz, Strasse',
		);
	}

	public function testLangeAbsenderzeileWirdImPdfUmgebrochen(): void {
		$settings = $this->settings();
		$settings->setCompanyName('Musterfirma Gebäudetechnik und Service GmbH & Co. KG');
		$settings->setCompanyAddress("Industriestraße Nord 123a\n12345 Neustadt an der Weinstraße");
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $settings, false);

		$this->assertSame(1, preg_match('/\.sender\s*\{([^}]*)\}/', $html, $matches));
		$this->assertStringNotContainsString('nowrap', $matches[1]);
		$this->assertStringNotContainsString('overflow', $matches[1]);
		$this->assertStringContainsString(
			'<div class="sender"><span>Musterfirma Gebäudetechnik und Service GmbH &amp; Co. KG&nbsp;&middot;</span> <span class="keep">Industriestraße Nord 123a&nbsp;&middot;</span> <span class="keep">12345 Neustadt an der Weinstraße</span></div>',
			$html,
		);
	}

	public function testFirmenadresseUndFusstextBehaltenSonderzeichen(): void {
		$settings = $this->settings();
		$settings->setCompanyAddress("ul. Łąkowa 1\n00-001 Warszawa");
		$settings->setFooterText('Zażółć gęślą jaźń, Åre');
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));

		$html = $this->renderHtml($invoice, [$this->item(1000000, 1900, 20000)], $settings, false);

		$this->assertStringContainsString('<span class="keep">ul. Łąkowa 1&nbsp;&middot;</span> <span class="keep">00-001 Warszawa</span></div>', $html);
		$this->assertStringContainsString('Zażółć gęślą jaźń, Åre', $html);
	}

	/**
	 * **Der Ansprechpartner gehoert nicht in die Anschrift (#328).**
	 *
	 * Bis hierher setzte das PDF eine Zeile „z. Hd. <Person>" ueber den
	 * Adresszusatz. Wer beide Felder pflegte — und der Platzhalter am
	 * Adresszusatz lud ausdruecklich dazu ein —, bekam sie doppelt. Was in der
	 * Anschrift steht, entscheidet jetzt allein der Adresszusatz.
	 */
	public function testAnsprechpartnerStehtNichtImAdressblock(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setRecipientContactPerson('Frau Meyer');
		$invoice->setRecipientAddressAddition('z. Hd. Frau Meyer');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $settings, false);

		$this->assertSame(
			1,
			substr_count($html, 'z. Hd. Frau Meyer'),
			'Die Zeile steht genau einmal — aus dem Adresszusatz, nicht zusaetzlich aus dem Ansprechpartner.',
		);
		$this->assertMatchesRegularExpression(
			'#Kunde AG<br>z\. Hd\. Frau Meyer<br>Kundenweg 5#u',
			$html,
			'Reihenfolge: Name, Adresszusatz, Strasse',
		);
	}

	/**
	 * Und er ist deshalb nicht verloren: Die E-Rechnung fuehrt ihn weiter in
	 * BT-56 (Kaeufer-Kontakt, BG-9) — dort war er immer richtig aufgehoben.
	 */
	public function testAnsprechpartnerBleibtImXmlErhalten(): void {
		$settings = $this->settings();
		$invoice = $this->invoice();
		$invoice->setRecipientContactPerson('Frau Meyer');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $settings);

		$this->assertStringContainsString('Frau Meyer', $xml, 'BT-56 traegt den Ansprechpartner weiterhin.');
	}

	public function testLabeledDecimalRateShowsLabelInPdfRowAndXmlNote(): void {
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(30000);
		$invoice->setTotalCents(34580);
		$invoice->setTaxBreakdown(json_encode([
			['rateBp' => 780, 'netCents' => 10000, 'taxCents' => 780, 'label' => 'Durchschnittssatz nach § 24 Abs. 1 UStG'],
			['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800],
		]));
		$items = [$this->item(1000000, 780, 10000, '1'), $this->item(1000000, 1900, 20000, '2')];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());
		$this->assertStringContainsString('Durchschnittssatz nach § 24 Abs. 1 UStG: 7,8 %', $xml);
		$settlement = substr($xml, (int)strpos($xml, '<ram:ApplicableHeaderTradeSettlement>'));
		$this->assertSame(2, substr_count($settlement, '<ram:CategoryCode>S</ram:CategoryCode>'));
		$this->assertMatchesRegularExpression('/<ram:RateApplicablePercent>7\.8/', $xml);

		$html = $this->renderHtml($invoice, $items, $this->settings(), false);
		$this->assertStringContainsString('Durchschnittssatz nach § 24 Abs. 1 UStG: 7,8 % auf 100,00 €', $html);
	}

	public function testLabelHtmlIsEscapedInPdfRow(): void {
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(10000);
		$invoice->setTotalCents(10780);
		$invoice->setTaxBreakdown(json_encode([
			['rateBp' => 780, 'netCents' => 10000, 'taxCents' => 780, 'label' => '<b>x</b> & Co'],
		]));
		$items = [$this->item(1000000, 780, 10000, '1')];

		$html = $this->renderHtml($invoice, $items, $this->settings(), false);

		$this->assertStringContainsString('&lt;b&gt;x&lt;/b&gt; &amp; Co: 7,8 % auf 100,00 €', $html);
		$this->assertStringNotContainsString('<b>x</b>', $html);
	}

	public function testExemptDocumentHasNoRateLabelNote(): void {
		$invoice = $this->smallBusinessInvoice();
		$invoice->setSubtotalCents(10000);
		$invoice->setTotalCents(10000);
		$invoice->setTaxBreakdown(json_encode([
			['rateBp' => 1900, 'netCents' => 10000, 'taxCents' => 0, 'label' => 'Durchschnittssatz nach § 24 Abs. 1 UStG'],
		]));
		$items = [$this->item(1000000, 1900, 10000, '1')];

		$xml = $this->service->buildXml($invoice, $items, $this->settings(1));

		$this->assertStringNotContainsString('Durchschnittssatz nach § 24 Abs. 1 UStG: 19 %', $xml);
	}

	public function testExemptDomesticDocumentHasNoRateLabelNote(): void {
		$invoice = $this->invoice();
		$invoice->setSpecialTaxCase(Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC);
		$invoice->setTaxExemptionReason('Steuerfrei nach § 4 Nr. 12 Buchst. a UStG');
		$invoice->setSubtotalCents(10000);
		$invoice->setTotalCents(10000);
		$invoice->setTaxBreakdown(json_encode([
			['rateBp' => 1900, 'netCents' => 10000, 'taxCents' => 0, 'label' => 'Durchschnittssatz nach § 24 Abs. 1 UStG'],
		]));
		$items = [$this->item(1000000, 1900, 10000, '1')];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		$this->assertStringNotContainsString('Durchschnittssatz nach § 24 Abs. 1 UStG: 19 %', $xml);
	}

	private function renderHtml(Invoice $invoice, array $items, Settings $settings, bool $preview): string {
		$m = new \ReflectionMethod(ZugferdService::class, 'renderHtml');
		return (string)$m->invoke($this->service, $invoice, $items, $settings, null, null, $preview);
	}

	private function renderPdf(Invoice $invoice, array $items, Settings $settings, bool $preview = false): string {
		$m = new \ReflectionMethod(ZugferdService::class, 'renderVisiblePdf');
		return (string)$m->invoke($this->service, $invoice, $items, $settings, null, null, $preview);
	}

	/** @return string[] Dateinamen in $dir, sortiert. */
	private function fileList(string $dir): array {
		$names = array_values(array_diff(scandir($dir) ?: [], ['.', '..']));
		sort($names);
		return $names;
	}

	/**
	 * Der Font-Cache von dompdf darf nicht in der Auslieferung landen (#241).
	 *
	 * Geprueft wird das Ergebnis, nicht die gesetzte Option: nach dem Rendern
	 * darf im dompdf-Paket keine Datei dazugekommen sein. Ohne den Fix legt
	 * dompdf dort DejaVuSans.ufm.json und DejaVuSans-Bold.ufm.json an, und die
	 * Integritaetspruefung meldet sie danach als EXTRA_FILE.
	 */
	public function testRenderingWritesNoFileIntoTheShippedPackage(): void {
		$fontDir = dirname(__DIR__, 2) . '/vendor/dompdf/dompdf/lib/fonts';
		if (!is_dir($fontDir)) {
			$this->markTestSkipped('vendor/dompdf nicht installiert');
		}
		// Vorhandene Cache-Dateien entfernen: liegen sie schon da, schreibt
		// dompdf nicht erneut und der Test bestuende auch ohne den Fix.
		foreach (glob($fontDir . '/*.ufm.json') ?: [] as $stale) {
			@unlink($stale);
		}
		$before = $this->fileList($fontDir);

		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$pdf = $this->renderPdf($invoice, [$this->item(1000000, 1900, 20000)], $this->settings());

		$this->assertStringStartsWith('%PDF', $pdf, 'Es sollte ueberhaupt ein PDF entstanden sein');
		$this->assertSame(
			[],
			array_values(array_diff($this->fileList($fontDir), $before)),
			'dompdf hat in vendor/ geschrieben — der Font-Cache gehoert ausserhalb der Auslieferung',
		);
	}

	/** @return array{0: Invoice, 1: string} */
	private function storedDocument(string $type = Invoice::TYPE_INVOICE): array {
		if (!is_dir(dirname(__DIR__, 2) . '/vendor/dompdf/dompdf/lib/fonts')) {
			$this->markTestSkipped('vendor/dompdf nicht installiert');
		}
		$sign = $type === Invoice::TYPE_INVOICE ? 1 : -1;
		$invoice = $this->invoice($type);
		$invoice->setSubtotalCents(20000 * $sign);
		$invoice->setTotalCents(23800 * $sign);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000 * $sign, 'taxCents' => 3800 * $sign]]));
		$pdf = $this->service->generatePdf($invoice, [$this->item(1000000 * $sign, 1900, 20000 * $sign)], $this->settings());
		return [$invoice, $pdf];
	}

	/** @return array{0: Invoice, 1: string} */
	private function storedDocumentWithRounding(int $sign = 1): array {
		if (!is_dir(dirname(__DIR__, 2) . '/vendor/dompdf/dompdf/lib/fonts')) {
			$this->markTestSkipped('vendor/dompdf nicht installiert');
		}
		$invoice = $this->invoice($sign === 1 ? Invoice::TYPE_INVOICE : Invoice::TYPE_CANCELLATION);
		$invoice->setSubtotalCents(43613 * $sign);
		$invoice->setRoundingAdjustmentCents(1 * $sign);
		$invoice->setTotalCents(50000 * $sign);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 43613 * $sign, 'taxCents' => 6386 * $sign]]));
		$pdf = $this->service->generatePdf($invoice, [$this->item(1000000 * $sign, 1900, 43613 * $sign)], $this->settings());
		return [$invoice, $pdf];
	}

	public function testAStoredDocumentIsRecognisedAsItsOwn(): void {
		[$invoice, $pdf] = $this->storedDocument();
		$this->assertTrue($this->service->isDocumentOf($invoice, $pdf));
	}

	public function testAStoredCancellationIsRecognisedAsItsOwn(): void {
		[$invoice, $pdf] = $this->storedDocument(Invoice::TYPE_CANCELLATION);
		$this->assertTrue($this->service->isDocumentOf($invoice, $pdf));
	}

	public function testAStoredDocumentWithRoundingAdjustmentIsRecognisedAsItsOwn(): void {
		[$invoice, $pdf] = $this->storedDocumentWithRounding();
		$this->assertTrue($this->service->isDocumentOf($invoice, $pdf));
	}

	public function testAStoredCancellationWithNegatedRoundingAdjustmentIsRecognisedAsItsOwn(): void {
		[$invoice, $pdf] = $this->storedDocumentWithRounding(-1);
		$this->assertTrue($this->service->isDocumentOf($invoice, $pdf));
	}

	public function testADocumentWithRoundingAdjustmentIsNotItsOwnForTheWrongTotal(): void {
		[$invoice, $pdf] = $this->storedDocumentWithRounding();
		$otherTotal = clone $invoice;
		$otherTotal->setTotalCents(49999);
		$this->assertFalse($this->service->isDocumentOf($otherTotal, $pdf));
	}

	public function testDataThatIsNoPdfIsNotItsOwn(): void {
		$this->assertFalse($this->service->isDocumentOf($this->invoice(), 'kein PDF'));
	}

	/** After a restore the counter is reset too, so the same number alone proves nothing. */
	public function testSameNumberWithOtherDateTotalOrBuyerIsNotItsOwn(): void {
		[$invoice, $pdf] = $this->storedDocument();

		$otherDate = clone $invoice;
		$otherDate->setIssueDate(new DateTime('2026-06-17'));
		$otherTotal = clone $invoice;
		$otherTotal->setTotalCents(23801);
		$otherBuyer = clone $invoice;
		$otherBuyer->setRecipientName('Andere GmbH');
		$otherNumber = clone $invoice;
		$otherNumber->setNumber('RE-2026-0002');

		$this->assertFalse($this->service->isDocumentOf($otherDate, $pdf));
		$this->assertFalse($this->service->isDocumentOf($otherTotal, $pdf));
		$this->assertFalse($this->service->isDocumentOf($otherBuyer, $pdf));
		$this->assertFalse($this->service->isDocumentOf($otherNumber, $pdf));
	}

	public function testAFileWithoutEInvoiceIsNotItsOwn(): void {
		$this->assertFalse($this->service->isDocumentOf($this->invoice(), '%PDF-1.7 kein Beleg'));
	}

	/**
	 * Ist der gemeinsame Cache-Ordner nicht nutzbar, darf NICHT nach vendor/
	 * ausgewichen werden (#241).
	 *
	 * Der Fall ist real: wer den Ordner zuerst anlegt, besitzt ihn, und ein
	 * CLI-Lauf als root sperrt den Webserver als www-data aus. Hier wird er
	 * ueber ein unanlegbares Basisverzeichnis erzwungen, damit der Test nicht
	 * davon abhaengt, als welcher Nutzer er laeuft — als root waere jede
	 * Rechtepruefung wirkungslos.
	 */
	public function testUnusableSharedCacheFallsBackToTempFolderNotVendor(): void {
		$fontDir = dirname(__DIR__, 2) . '/vendor/dompdf/dompdf/lib/fonts';
		if (!is_dir($fontDir)) {
			$this->markTestSkipped('vendor/dompdf nicht installiert');
		}
		foreach (glob($fontDir . '/*.ufm.json') ?: [] as $stale) {
			@unlink($stale);
		}
		$before = $this->fileList($fontDir);

		$perCall = sys_get_temp_dir() . '/rw-fonts-percall-' . getmypid();
		@mkdir($perCall, 0700, true);
		$tempManager = $this->createMock(ITempManager::class);
		$tempManager->method('getTempBaseDir')->willReturn('/proc/self/nichtanlegbar');
		$tempManager->method('getTemporaryFolder')->willReturn($perCall);
		$service = new ZugferdService(
			$this->createMock(IRootFolder::class),
			new GirocodeService($this->createMock(LoggerInterface::class)),
			$this->createMock(LoggerInterface::class),
			$tempManager,
			$this->companyClock(),
		);

		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$m = new \ReflectionMethod(ZugferdService::class, 'renderVisiblePdf');
		$pdf = (string)$m->invoke($service, $invoice, [$this->item(1000000, 1900, 20000)], $this->settings(), null, null, false);

		$this->assertStringStartsWith('%PDF', $pdf);
		$this->assertSame(
			[],
			array_values(array_diff($this->fileList($fontDir), $before)),
			'Ausweichpfad hat in vendor/ geschrieben statt in den Ersatzordner',
		);
		$this->assertNotEmpty(
			glob($perCall . '/*.ufm.json') ?: [],
			'Der Ersatzordner wurde nicht benutzt',
		);

		foreach (glob($perCall . '/*') ?: [] as $f) {
			@unlink($f);
		}
		@rmdir($perCall);
	}

	public function testPreviewHtmlCarriesDraftMarkingAndNumberPlaceholder(): void {
		$invoice = $this->invoice();
		$invoice->setStatus(Invoice::STATUS_DRAFT);
		$invoice->setNumber(null); // drafts have no final number yet
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $this->settings(), true);

		$this->assertStringContainsString('ENTWURF', $html);
		$this->assertStringContainsString('keine g&uuml;ltige Rechnung', $html);
		$this->assertStringContainsString('wird beim Festschreiben vergeben', $html);
	}

	public function testGirocodeAppearsOnCommittedRenderButNotOnPreview(): void {
		if (!extension_loaded('gd')) {
			$this->markTestSkipped('ext-gd nicht verfügbar (auf Nextcloud immer vorhanden, GD ist Pflichtmodul).');
		}
		$settings = $this->settings();
		$settings->setGirocodeEnabled(1);
		$invoice = $this->invoice();
		$invoice->setTotalCents(23800);
		$invoice->setSubtotalCents(20000);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$committedHtml = $this->renderHtml($invoice, $items, $settings, false);
		$this->assertStringContainsString('Zahlen mit Girocode', $committedHtml);
		$this->assertStringContainsString('data:image/png;base64,', $committedHtml);

		// The draft preview must never carry a scannable payment code.
		$previewHtml = $this->renderHtml($invoice, $items, $settings, true);
		$this->assertStringNotContainsString('Zahlen mit Girocode', $previewHtml);
	}

	public function testRegularRenderHasNoDraftMarking(): void {
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $this->settings(), false);

		$this->assertStringNotContainsString('ENTWURF', $html);
		$this->assertStringNotContainsString('wird beim Festschreiben vergeben', $html);
		$this->assertStringContainsString('RE-2026-0001', $html);
	}

	public function testSmallBusinessRenderHidesVatColumnAndSubtotal(): void {
		$invoice = $this->smallBusinessInvoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(20000); // no VAT
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 0, 'netCents' => 20000, 'taxCents' => 0]]));
		$items = [$this->item(10000, 0, 20000)];

		$html = $this->renderHtml($invoice, $items, $this->settings(1), false);

		$this->assertStringNotContainsString('>USt</th>', $html);
		$this->assertStringNotContainsString('Zwischensumme', $html);
		$this->assertStringNotContainsString('Steuerfrei', $html);
		$this->assertStringContainsString('§ 19 UStG', $html);
		$this->assertStringContainsString('Gesamtbetrag', $html);
	}

	public function testExemptDomesticRenderShowsTaxRowAndReasonNote(): void {
		$invoice = $this->invoice();
		$invoice->setSpecialTaxCase(Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC);
		$invoice->setTaxExemptionReason('Steuerfrei nach § 4 Nr. 12 Buchst. a UStG');
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(20000); // no VAT
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 0]]));
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $this->settings(), false);

		$this->assertStringContainsString('>Steuerfrei</td>', $html);
		$this->assertStringContainsString('exempt-note', $html);
		$this->assertStringContainsString('Steuerfrei nach § 4 Nr. 12 Buchst. a UStG', $html);
		$this->assertStringNotContainsString('USt 19 % auf', $html);
	}

	public function testRegularRenderShowsVatColumnAndSubtotal(): void {
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$items = [$this->item(10000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $this->settings(), false);

		$this->assertStringContainsString('>USt</th>', $html);
		$this->assertStringContainsString('Zwischensumme', $html);
	}

	/**
	 * #157: Die Spaltenbreiten standen in einem <colgroup>, das dompdf nicht
	 * auswertet. Zusammen mit table-layout: fixed teilte sich die Tabelle
	 * dadurch gleichmaessig auf und brach die Bezeichnung viel zu frueh um.
	 * Die Breiten muessen an den Spaltenkoepfen haengen.
	 *
	 * Wie die Tabelle am Ende wirklich aussieht, laesst sich nur am erzeugten
	 * PDF messen, nicht am HTML. Dieser Test haelt nur fest, dass die Breiten
	 * dort stehen, wo dompdf sie liest, und dass das colgroup nicht
	 * zurueckkehrt.
	 */
	public function testItemTableCarriesColumnWidthsWhereDompdfReadsThem(): void {
		$invoice = $this->invoice();
		$items = [$this->item(10000, 1900, 20000)];

		$html = $this->renderHtml($invoice, $items, $this->settings(), false);

		$this->assertStringNotContainsString('<colgroup', $html, 'dompdf wertet <col style="width"> nicht aus');
		$this->assertMatchesRegularExpression('/<th style="width: \d+%;">Bezeichnung<\/th>/', $html);
		$this->assertMatchesRegularExpression('/<th class="num" style="width: \d+%;">Menge<\/th>/', $html);
		$this->assertMatchesRegularExpression('/<th class="num" style="width: \d+%;">USt<\/th>/', $html);

		// Die Breiten muessen sich zu 100 % ergaenzen, sonst rechnet dompdf
		// den Rest selbst und die Aufteilung stimmt wieder nicht.
		preg_match_all('/<th[^>]*style="width: (\d+)%;"/', $html, $m);
		$this->assertCount(5, $m[1], 'fuenf Spalten im Regelfall');
		$this->assertSame(100, array_sum(array_map('intval', $m[1])));
	}

	/** #157: Der Editor nennt die Spalte "Bezeichnung", das PDF tat es nicht. */
	public function testItemColumnIsNamedLikeInTheEditor(): void {
		$html = $this->renderHtml($this->invoice(), [$this->item(10000, 1900, 20000)], $this->settings(), false);

		$this->assertStringContainsString('>Bezeichnung</th>', $html);
		$this->assertStringNotContainsString('>Beschreibung</th>', $html);
	}

	/** Auch der §19-Fall mit vier Spalten muss auf 100 % kommen. */
	public function testSmallBusinessTableAlsoSumsToFullWidth(): void {
		$html = $this->renderHtml($this->smallBusinessInvoice(), [$this->item(10000, 0, 20000)], $this->settings(1), false);

		preg_match_all('/<th[^>]*style="width: (\d+)%;"/', $html, $m);
		$this->assertCount(4, $m[1], 'ohne USt-Spalte sind es vier');
		$this->assertSame(100, array_sum(array_map('intval', $m[1])));
	}

	public function testReferencesAndNotesAreExportedToXml(): void {
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$invoice->setContractNumber('V-2026-004');
		$invoice->setProjectReference('OBJ-88');
		$invoice->setGreeting("Sehr geehrte Damen und Herren,\nvielen Dank für Ihren Auftrag.");
		$invoice->setExtraText('Bitte geben Sie bei Zahlung die Rechnungsnummer an.');
		$invoice->setCustomFields(json_encode(['Lieferung frei Haus', 'Es gelten unsere AGB.'], JSON_UNESCAPED_UNICODE));
		$items = [$this->item(1000000, 1900, 20000)];

		$xml = $this->service->buildXml($invoice, $items, $this->settings());

		// BT-12 contract reference and BT-18 invoiced object (type code 130).
		$this->assertStringContainsString('ContractReferencedDocument', $xml);
		$this->assertStringContainsString('V-2026-004', $xml);
		$this->assertStringContainsString('AdditionalReferencedDocument', $xml);
		$this->assertStringContainsString('OBJ-88', $xml);
		$this->assertStringContainsString('<ram:TypeCode>130</ram:TypeCode>', $xml);
		// BT-22 notes: explicit invoice notes plus greeting and closing text.
		$this->assertStringContainsString('IncludedNote', $xml);
		$this->assertStringContainsString('Lieferung frei Haus', $xml);
		$this->assertStringContainsString('Es gelten unsere AGB.', $xml);
		$this->assertStringContainsString('vielen Dank für Ihren Auftrag.', $xml);
		$this->assertStringContainsString('Bitte geben Sie bei Zahlung die Rechnungsnummer an.', $xml);
	}

	public function testLegacyLabelValueCustomFieldsReadAsNotes(): void {
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		// Pre-#41 shape: abandoned key-value custom fields survive as "label: value" notes.
		$invoice->setCustomFields(json_encode([['label' => 'Kostenstelle', 'value' => 'KST-4711']]));
		$items = [$this->item(1000000, 1900, 20000)];

		$this->assertSame(['Kostenstelle: KST-4711'], $invoice->getNotesArray());

		$xml = $this->service->buildXml($invoice, $items, $this->settings());
		$this->assertStringContainsString('Kostenstelle: KST-4711', $xml);

		$html = $this->renderHtml($invoice, $items, $this->settings(), false);
		$this->assertStringContainsString('Hinweise', $html);
		$this->assertStringContainsString('Kostenstelle: KST-4711', $html);
	}

	// --- Quotes (#111) ---------------------------------------------------

	private function quote(): Invoice {
		$q = $this->invoice(Invoice::TYPE_QUOTE);
		$q->setNumber('AN-2026-0001');
		$q->setValidUntil(new DateTime('2026-08-15'));
		$q->setSubtotalCents(20000);
		$q->setTotalCents(23800);
		$q->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		return $q;
	}

	public function testQuoteRenderShowsAngebotTitleValidityAndFreeformNote(): void {
		$quote = $this->quote();
		$quote->setOfferFreeform(1);
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($quote, $items, $this->settings(), false);

		$this->assertStringContainsString('<h1>Angebot AN-2026-0001</h1>', $html);
		$this->assertStringContainsString('Angebotsnummer', $html);
		$this->assertStringContainsString('AN-2026-0001', $html);
		$this->assertStringContainsString('Gültig bis', $html);
		$this->assertStringContainsString('15.08.2026', $html);
		// Freibleibend note (§145 BGB) only when the flag is set.
		$this->assertStringContainsString('§ 145 BGB', $html);
		// A quote is not an invoice: no invoice title, no due date.
		$this->assertStringNotContainsString('<h1>Rechnung', $html);
		$this->assertStringNotContainsString('Rechnungsnummer', $html);
		$this->assertStringNotContainsString('Fällig am', $html);
	}

	public function testQuoteWithoutFreeformFlagOmitsTheFreeformNote(): void {
		$quote = $this->quote();
		$quote->setOfferFreeform(0);
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($quote, $items, $this->settings(), false);

		$this->assertStringContainsString('gültig bis 15.08.2026', $html);
		$this->assertStringNotContainsString('§ 145 BGB', $html);
	}

	public function testQuoteRenderHasNoBankDetailsOrGirocode(): void {
		$settings = $this->settings();
		$settings->setGirocodeEnabled(1); // even enabled, a quote must not show it
		$quote = $this->quote();
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($quote, $items, $settings, false);

		// No payment circle on a quote: no IBAN block, no scannable payment code.
		$this->assertStringNotContainsString('Zahlen mit Girocode', $html);
		$this->assertStringNotContainsString('IBAN:', $html);
	}

	public function testQuotePreviewCarriesQuoteWording(): void {
		$quote = $this->quote();
		$quote->setStatus(Invoice::STATUS_DRAFT);
		$quote->setNumber(null);
		$items = [$this->item(1000000, 1900, 20000)];

		$html = $this->renderHtml($quote, $items, $this->settings(), true);

		$this->assertStringContainsString('ENTWURF', $html);
		$this->assertStringContainsString('kein g&uuml;ltiges Angebot', $html);
		$this->assertStringContainsString('wird beim Festschreiben vergeben', $html);
	}

	private function directDebitInvoice(): Invoice {
		$invoice = $this->invoice();
		$invoice->setSubtotalCents(20000);
		$invoice->setTotalCents(23800);
		$invoice->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		$invoice->setDueDate(new DateTime('2026-06-30'));
		$invoice->setPaymentMethod('sepa_dd');
		$invoice->setMandateId(5);
		$invoice->setSepaMandateRef('M-2026-0001');
		$invoice->setSepaDebtorIban('DE89XXXXXXXXXXXXXX3000');
		$invoice->setSepaScheme('CORE');
		$invoice->setSepaCreditorId('DE98ZZZ09999999999');
		return $invoice;
	}

	public function testDirectDebitXmlCarriesCode59MandateCreditorAndTheShortenedIban(): void {
		$xml = $this->service->buildXml($this->directDebitInvoice(), [$this->item(1000000, 1900, 20000)], $this->settings());

		$this->assertMatchesRegularExpression('#<ram:SpecifiedTradeSettlementPaymentMeans>\s*<ram:TypeCode>59</ram:TypeCode>#', $xml);
		$this->assertStringContainsString('<ram:IBANID>DE89XXXXXXXXXXXXXX3000</ram:IBANID>', $xml);
		$this->assertStringContainsString('<ram:CreditorReferenceID>DE98ZZZ09999999999</ram:CreditorReferenceID>', $xml);
		$this->assertStringContainsString('<ram:DirectDebitMandateID>M-2026-0001</ram:DirectDebitMandateID>', $xml);
		$this->assertStringNotContainsString('PayeePartyCreditorFinancialAccount', $xml, 'Bei Lastschrift kein Empfängerkonto (BG-17)');
		$this->assertStringNotContainsString('DE02120300000000202051', $xml, 'Die eigene IBAN gehört nicht in die Lastschrift-Zahlungsart');
		$this->assertStringNotContainsString('<ram:TypeCode>58</ram:TypeCode>', $xml);
	}

	public function testCashXmlCarriesCode10WithoutAnyAccount(): void {
		$invoice = $this->directDebitInvoice();
		$invoice->setPaymentMethod('cash');
		$invoice->setSepaDebtorIban(null);

		$xml = $this->service->buildXml($invoice, [$this->item(1000000, 1900, 20000)], $this->settings());

		$this->assertMatchesRegularExpression('#<ram:SpecifiedTradeSettlementPaymentMeans>\s*<ram:TypeCode>10</ram:TypeCode>#', $xml);
		$this->assertStringNotContainsString('IBANID', $xml);
	}

	public function testTransferStaysCode58WithTheOwnAccount(): void {
		$invoice = $this->directDebitInvoice();
		$invoice->setPaymentMethod('transfer');

		$xml = $this->service->buildXml($invoice, [$this->item(1000000, 1900, 20000)], $this->settings());

		$this->assertStringContainsString('<ram:TypeCode>58</ram:TypeCode>', $xml);
		$this->assertStringContainsString('<ram:IBANID>DE02120300000000202051</ram:IBANID>', $xml);
		$this->assertStringNotContainsString('DirectDebitMandateID', $xml);
	}

	public function testTransferXmlCarriesTheAccountHolder(): void {
		$settings = $this->settings();
		$settings->setAccountHolder('Erika Muster');
		$invoice = $this->directDebitInvoice();
		$invoice->setPaymentMethod('transfer');

		$xml = $this->service->buildXml($invoice, [$this->item(1000000, 1900, 20000)], $settings);

		$this->assertStringContainsString('<ram:AccountName>Erika Muster</ram:AccountName>', $xml);
	}

	public function testTransferXmlFallsBackToTheCompanyNameWithoutAnAccountHolder(): void {
		$settings = $this->settings();
		$settings->setAccountHolder("  \n ");
		$invoice = $this->directDebitInvoice();
		$invoice->setPaymentMethod('transfer');

		$xml = $this->service->buildXml($invoice, [$this->item(1000000, 1900, 20000)], $settings);

		$this->assertStringContainsString('<ram:AccountName>Muster GmbH</ram:AccountName>', $xml);
	}
}
