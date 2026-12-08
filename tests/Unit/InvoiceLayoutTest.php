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

class InvoiceLayoutTest extends TestCase {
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
		$s->setOwnerUserId('alice');
		$s->setCompanyName('Muster GmbH');
		$s->setCompanyAddress("Hauptstraße 1\n10115 Berlin");
		$s->setVatId('DE123456789');
		$s->setTaxNumber('33/145/02918');
		$s->setRegisterNumber('HRB 12345');
		$s->setIban('DE02120300000000202051');
		$s->setBic('BYLADEM1001');
		$s->setBankName('Sparkasse Berlin');
		$s->setContactPhone('+49 30 123456');
		$s->setContactEmail('info@muster.de');
		$s->setSmallBusiness(0);
		$s->setNumberFormat(Settings::DEFAULT_NUMBER_FORMAT);
		$s->setNumberCounter(1);
		$s->setDefaultTaxRateBp(1900);
		return $s;
	}

	private function invoice(): Invoice {
		$inv = new Invoice();
		$inv->setStatus(Invoice::STATUS_COMMITTED);
		$inv->setInvoiceType(Invoice::TYPE_INVOICE);
		$inv->setNumber('RE-2026-0001');
		$inv->setIssueDate(new DateTime('2026-06-16'));
		$inv->setDueDate(new DateTime('2026-06-30'));
		$inv->setRecipientName('Kunde AG');
		$inv->setRecipientAddress('Kundenweg 5');
		$inv->setRecipientPostalCode('80331');
		$inv->setRecipientCity('München');
		$inv->setRecipientCountry('DE');
		$inv->setSubtotalCents(20000);
		$inv->setTotalCents(23800);
		$inv->setTaxBreakdown(json_encode([['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800]]));
		return $inv;
	}

	/** @return InvoiceItem[] */
	private function items(int $count = 1): array {
		$items = [];
		for ($n = 0; $n < $count; $n++) {
			$i = new InvoiceItem();
			$i->setName('Beratung ' . $n);
			$i->setDescription('Umsetzung und Test');
			$i->setQuantity('2');
			$i->setUnitCode(InvoiceItem::UNIT_PIECE);
			$i->setUnitPriceE4(1000000);
			$i->setTaxRateBp(1900);
			$i->setLineTotalCents(20000);
			$i->setSortOrder($n);
			$items[] = $i;
		}
		return $items;
	}

	private function html(Invoice $invoice, Settings $settings, bool $preview = false, int $items = 1): string {
		$m = new \ReflectionMethod(ZugferdService::class, 'renderHtml');
		return (string)$m->invoke($this->service, $invoice, $this->items($items), $settings, null, null, $preview);
	}

	private function footer(string $html): string {
		$this->assertSame(1, preg_match('#<div class="footer">(.*?)</div>#s', $html, $m), 'Fuß fehlt');
		return $m[1];
	}

	private function infoBlock(string $html): string {
		$this->assertSame(1, preg_match('#<table class="info">(.*?)</table>#s', $html, $m), 'Infoblock fehlt');
		return $m[1];
	}

	private function pageCount(string $pdf): int {
		return preg_match_all('#/Type\s*/Page[^s]#', $pdf);
	}

	private function pdfText(string $pdf): string {
		preg_match_all('#stream\r?\n(.*?)\r?\nendstream#s', $pdf, $m);
		$text = '';
		foreach ($m[1] as $stream) {
			$plain = @gzuncompress($stream);
			$text .= str_replace("\0", '', $plain === false ? $stream : $plain);
		}
		return $text;
	}

	private function requireDompdf(): void {
		if (!is_dir(dirname(__DIR__, 2) . '/vendor/dompdf/dompdf/lib/fonts')) {
			$this->markTestSkipped('vendor/dompdf nicht installiert');
		}
	}

	private function visiblePdf(Invoice $invoice, Settings $settings, int $items): string {
		$m = new \ReflectionMethod(ZugferdService::class, 'renderVisiblePdf');
		return (string)$m->invoke($this->service, $invoice, $this->items($items), $settings, null, null, false);
	}

	public function testFooterCarriesTheLegalDetailsOnEveryPage(): void {
		$s = $this->settings();
		$s->setManagement('Geschäftsführer: Erika Muster');
		$s->setRegisteredOffice('Berlin');
		$s->setRegisterCourt('Amtsgericht Charlottenburg');
		$s->setWebsite('www.muster.de');

		$html = $this->html($this->invoice(), $s);
		$footer = $this->footer($html);

		foreach (['Muster GmbH', 'Hauptstraße 1', 'Geschäftsführer: Erika Muster', '+49 30 123456', 'info@muster.de',
			'www.muster.de', 'Sparkasse Berlin', 'DE02120300000000202051', 'BYLADEM1001', 'Sitz: Berlin',
			'Amtsgericht Charlottenburg', 'HRB 12345', 'USt-IdNr. DE123456789', 'Steuernr. 33/145/02918'] as $part) {
			$this->assertStringContainsString($part, $footer);
		}
		$this->assertMatchesRegularExpression('#\.footer\s*\{[^}]*position:\s*fixed#', $html, 'Der Fuß muss sich auf jeder Seite wiederholen');
	}

	public function testFooterLeavesOutEmptyDetails(): void {
		$s = $this->settings();
		$s->setTaxNumber(null);
		$s->setBankName(null);

		$footer = $this->footer($this->html($this->invoice(), $s));

		$this->assertStringNotContainsString('Sitz:', $footer);
		$this->assertStringNotContainsString('Steuernr.', $footer);
		$this->assertStringNotContainsString('Sparkasse', $footer);
		$this->assertStringContainsString('HRB 12345', $footer);
	}

	public function testBankDetailsMoveIntoTheFooter(): void {
		$html = $this->html($this->invoice(), $this->settings());

		$this->assertStringNotContainsString('class="bank"', $html);
		$this->assertStringContainsString('DE02120300000000202051', $this->footer($html));
	}

	public function testCustomFooterTextIsEscapedAndShown(): void {
		$s = $this->settings();
		$s->setFooterText("Vorstand: A. Beispiel\n<script>x</script>");

		$footer = $this->footer($this->html($this->invoice(), $s));

		$this->assertStringContainsString('Vorstand: A. Beispiel', $footer);
		$this->assertStringContainsString('&lt;script&gt;', $footer);
		$this->assertStringNotContainsString('<script>', $footer);
	}

	public function testInfoBlockShowsMandatoryDataAndHidesSwitchedOffFields(): void {
		$inv = $this->invoice();
		$inv->setRecipientCustomerNumber('K-1042');
		$inv->setProjectReference('Lagerverwaltung');
		$inv->setOrderNumber('B-77');
		$s = $this->settings();
		$s->setInfoHidden(json_encode(['customerNumber', 'orderNumber']));

		$info = $this->infoBlock($this->html($inv, $s));

		$this->assertStringContainsString('RE-2026-0001', $info);
		$this->assertStringContainsString('16.06.2026', $info);
		$this->assertStringContainsString('30.06.2026', $info);
		$this->assertStringContainsString('Lagerverwaltung', $info);
		$this->assertStringNotContainsString('K-1042', $info);
		$this->assertStringNotContainsString('B-77', $info);
	}

	public function testInfoBlockShowsTheContactPerson(): void {
		$inv = $this->invoice();
		$inv->setSellerContactPerson('Axel Beispiel');

		$this->assertStringContainsString('Axel Beispiel', $this->infoBlock($this->html($inv, $this->settings())));
	}

	public function testCustomerVatIdIsLeftOffADomesticInvoice(): void {
		$inv = $this->invoice();
		$inv->setRecipientVatId('DE999999999');

		$this->assertStringNotContainsString('DE999999999', $this->html($inv, $this->settings()));
		$this->assertStringContainsString('DE999999999', $this->service->buildXml($inv, $this->items(), $this->settings()), 'Im XML bleibt sie');
	}

	public function testCustomerVatIdIsShownForReverseChargeAndIntraCommunitySupply(): void {
		foreach ([Invoice::SPECIAL_TAX_REVERSE_CHARGE, Invoice::SPECIAL_TAX_INTRA_COMMUNITY] as $case) {
			$inv = $this->invoice();
			$inv->setRecipientCountry('AT');
			$inv->setRecipientVatId('ATU12345678');
			$inv->setSpecialTaxCase($case);

			$this->assertStringContainsString('ATU12345678', $this->infoBlock($this->html($inv, $this->settings())), $case);
		}
	}

	public function testCustomerVatIdCannotBeSwitchedOffWhereItIsMandatory(): void {
		$inv = $this->invoice();
		$inv->setRecipientCountry('AT');
		$inv->setRecipientVatId('ATU12345678');
		$inv->setSpecialTaxCase(Invoice::SPECIAL_TAX_INTRA_COMMUNITY);
		$s = $this->settings();
		$s->setInfoHidden(json_encode(Settings::INFO_FIELDS));

		$this->assertStringContainsString('ATU12345678', $this->infoBlock($this->html($inv, $s)));
	}

	public function testLogoPositionControlsTheHeaderAlignment(): void {
		foreach (['left', 'center', 'right'] as $pos) {
			$s = $this->settings();
			$s->setLogoPosition($pos);
			$this->assertStringContainsString('class="head head--' . $pos . '"', $this->html($this->invoice(), $s));
		}
		$s = $this->settings();
		$s->setLogoPosition(null);
		$this->assertStringContainsString('class="head head--right"', $this->html($this->invoice(), $s), 'Standard ist rechts');
	}

	public function testPaymentSentenceNamesAmountDueDateAndReference(): void {
		$html = $this->html($this->invoice(), $this->settings());

		$this->assertMatchesRegularExpression('#Bitte überweisen Sie <b>238,00\s€</b>.*?<b>30\.06\.2026</b>#su', $html);
		$this->assertStringContainsString('Verwendungszweck: RE-2026-0001', $html);
	}

	public function testGirocodeSitsBesideTheClosingAndNeverOnThePreview(): void {
		if (!extension_loaded('gd')) {
			$this->markTestSkipped('GD fehlt, der Girocode wird ohne GD nicht gezeichnet');
		}
		$s = $this->settings();
		$s->setGirocodeEnabled(1);

		$this->assertMatchesRegularExpression('#<table class="closing">.*Zahlen mit Girocode#s', $this->html($this->invoice(), $s));
		$this->assertStringNotContainsString('Zahlen mit Girocode', $this->html($this->invoice(), $s, true));
	}

	public function testSellerLegalInformationGoesIntoTheXmlAsBt33(): void {
		$s = $this->settings();
		$s->setManagement('Geschäftsführer: Erika Muster');
		$s->setRegisteredOffice('Berlin');
		$s->setRegisterCourt('Amtsgericht Charlottenburg');

		$xml = $this->service->buildXml($this->invoice(), $this->items(), $s);

		$this->assertMatchesRegularExpression(
			'#<ram:SellerTradeParty>.*?<ram:Description>Geschäftsführer: Erika Muster; Sitz: Berlin; Amtsgericht Charlottenburg</ram:Description>#s',
			$xml,
		);
	}

	public function testWithoutLegalInformationTheXmlHasNoSellerDescription(): void {
		$xml = $this->service->buildXml($this->invoice(), $this->items(), $this->settings());

		$this->assertDoesNotMatchRegularExpression('#<ram:SellerTradeParty>.*?<ram:Description>.*?</ram:SellerTradeParty>#s', $xml);
	}

	public function testLayoutSwitchesDoNotChangeTheXml(): void {
		$inv = $this->invoice();
		$inv->setRecipientCustomerNumber('K-1042');
		$before = $this->service->buildXml($inv, $this->items(), $this->settings());

		$s = $this->settings();
		$s->setLogoPosition('left');
		$s->setFooterText('Vereinsvorstand');
		$s->setInfoHidden(json_encode(Settings::INFO_FIELDS));
		$s->setWebsite('www.muster.de');

		$this->assertSame($before, $this->service->buildXml($inv, $this->items(), $s));
	}

	public function testShortInvoiceFitsOnOnePage(): void {
		if (!is_dir(dirname(__DIR__, 2) . '/vendor/dompdf/dompdf/lib/fonts')) {
			$this->markTestSkipped('vendor/dompdf nicht installiert');
		}
		$m = new \ReflectionMethod(ZugferdService::class, 'renderVisiblePdf');
		$s = $this->settings();
		$s->setManagement('Geschäftsführer: Erika Muster');

		$this->assertSame(1, $this->pageCount((string)$m->invoke($this->service, $this->invoice(), $this->items(2), $s, null, null, false)));
		$this->assertGreaterThan(1, $this->pageCount((string)$m->invoke($this->service, $this->invoice(), $this->items(30), $s, null, null, false)));
	}

	public function testPageNumbersAppearOnlyFromTheSecondPageOn(): void {
		$this->requireDompdf();

		$long = $this->pdfText($this->visiblePdf($this->invoice(), $this->settings(), 30));
		$short = $this->pdfText($this->visiblePdf($this->invoice(), $this->settings(), 2));

		$this->assertMatchesRegularExpression('#Seite 1 von [2-9]#', $long);
		$this->assertStringNotContainsString('Seite 1 von', $short);
	}

	public function testOtherPdfsKeepTheirLayoutWithoutPageNumbers(): void {
		$this->requireDompdf();

		$pdf = $this->service->renderHtmlToPdf('<html><body>' . str_repeat('<p>Umsatz</p>', 200) . '</body></html>');

		$this->assertGreaterThan(1, $this->pageCount($pdf));
		$this->assertStringNotContainsString('Seite 1 von', $this->pdfText($pdf));
	}

	public function testLongManagementStaysOnOnePage(): void {
		$this->requireDompdf();
		$s = $this->settings();
		$s->setManagement(str_repeat('Geschäftsführer Erika Muster, ', 8));
		$s->setRegisterCourt(str_repeat('Amtsgericht ', 10));

		$this->assertSame(1, $this->pageCount($this->visiblePdf($this->invoice(), $s, 2)));
	}

	public function testEveryUserValueIsEscaped(): void {
		$evil = 'A&B "Q" <i>x</i>';
		$s = $this->settings();
		$s->setCompanyName($evil);
		$s->setManagement($evil);
		$s->setWebsite($evil);
		$s->setRegisteredOffice($evil);
		$s->setRegisterCourt($evil);
		$inv = $this->invoice();
		$inv->setRecipientCustomerNumber($evil);
		$inv->setProjectReference($evil);
		$inv->setDiscountTerms($evil);

		$html = $this->html($inv, $s);

		$this->assertStringNotContainsString('<i>x</i>', $html);
		$this->assertGreaterThanOrEqual(9, substr_count($html, 'A&amp;B &quot;Q&quot; &lt;i&gt;x&lt;/i&gt;'));
	}

	public function testNoPaymentRequestOnCancellationZeroTotalOrQuote(): void {
		$storno = $this->invoice();
		$storno->setInvoiceType(Invoice::TYPE_CANCELLATION);
		$storno->setTotalCents(-23800);
		$zero = $this->invoice();
		$zero->setTotalCents(0);
		$quote = $this->invoice();
		$quote->setInvoiceType(Invoice::TYPE_QUOTE);

		foreach ([$storno, $zero, $quote] as $inv) {
			$html = $this->html($inv, $this->settings());
			$this->assertStringNotContainsString('Bitte überweisen', $html);
			$this->assertStringNotContainsString('Zahlen mit Girocode', $html);
		}
	}

	public function testPaymentSentenceWithTermDaysDiscountAndWithoutIban(): void {
		$inv = $this->invoice();
		$inv->setDueDate(null);
		$inv->setPaymentTermDays(14);
		$inv->setDiscountTerms('2 % Skonto bei Zahlung binnen 7 Tagen.');
		$s = $this->settings();
		$s->setIban(null);

		$html = $this->html($inv, $s);

		$this->assertMatchesRegularExpression('#Bitte überweisen Sie <b>238,00\s€</b> innerhalb von 14 Tagen\. 2 % Skonto#u', $html);
		$this->assertStringNotContainsString('unten genannte Konto', $html);
	}

	public function testPreviewOfADraftShowsThatTheNumberComesLater(): void {
		$inv = $this->invoice();
		$inv->setStatus(Invoice::STATUS_DRAFT);
		$inv->setNumber(null);

		$html = $this->html($inv, $this->settings(), true);

		$this->assertStringContainsString('<h1>Rechnung</h1>', $html);
		$this->assertStringContainsString('wird beim Festschreiben vergeben', $this->infoBlock($html));
		$this->assertStringNotContainsString('Verwendungszweck', $html);
	}
}
