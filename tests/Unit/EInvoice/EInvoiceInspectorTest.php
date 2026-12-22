<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\EInvoice;

use OCA\Rechnungswerk\Exception\EInvoiceInspectionException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Service\EInvoice\BusinessRules;
use OCA\Rechnungswerk\Service\EInvoice\EInvoiceInspector;
use OCA\Rechnungswerk\Service\GirocodeService;
use OCA\Rechnungswerk\Service\ZugferdService;
use OCA\Rechnungswerk\Tests\Unit\CompanyClockStub;
use OCA\Rechnungswerk\Tests\Unit\EInvoiceSamplesTest;
use OCA\Rechnungswerk\Tests\Unit\TranslatorStub;
use OCP\Files\IRootFolder;
use OCP\ITempManager;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class EInvoiceInspectorTest extends TestCase {

	use CompanyClockStub;
	use TranslatorStub;

	private EInvoiceInspector $inspector;
	private ZugferdService $zugferd;

	protected function setUp(): void {
		parent::setUp();
		$tempManager = $this->createMock(ITempManager::class);
		$tempManager->method('getTempBaseDir')->willReturn(sys_get_temp_dir());
		$this->zugferd = new ZugferdService(
			$this->createMock(IRootFolder::class),
			new GirocodeService($this->createMock(LoggerInterface::class)),
			$this->createMock(LoggerInterface::class),
			$tempManager,
			$this->companyClock(),
		);
		$this->inspector = new EInvoiceInspector($this->l10nStub());
	}

	/** @return array<string, array{0: string}> */
	public static function sampleNames(): array {
		return array_combine(
			array_keys(EInvoiceSamplesTest::samples()),
			array_map(static fn (string $name) => [$name], array_keys(EInvoiceSamplesTest::samples())),
		);
	}

	/** Every Mustang-valid sample of our own generator must pass the in-app check without errors. */
	#[DataProvider('sampleNames')]
	public function testOwnSamplesHaveNoErrors(string $name): void {
		$report = $this->inspector->inspect($this->sampleXml($name));

		$this->assertSame([], $report['errors'], $name . ': ' . json_encode($report['errors'], JSON_UNESCAPED_UNICODE));
		$this->assertTrue($report['valid']);
		$this->assertSame('xml', $report['format']);
		$this->assertSame('CII', $report['syntax']);
	}

	public function testExtractsCiiFields(): void {
		$report = $this->inspector->inspect($this->sampleXml('references-and-period'));
		$invoice = $report['invoice'];

		$this->assertSame('en16931', $report['profile']['kind']);
		$this->assertSame('urn:cen.eu:en16931:2017', $report['profile']['id']);
		$this->assertSame('RE-2026-0001', $invoice['document']['number']);
		$this->assertSame('380', $invoice['document']['typeCode']);
		$this->assertSame('2026-06-16', $invoice['document']['issueDate']);
		$this->assertSame('EUR', $invoice['document']['currency']);
		$this->assertSame('LEITWEG-04011000-12345-67', $invoice['document']['buyerReference']);
		$this->assertSame('BEST-77', $invoice['document']['orderReference']);
		$this->assertSame('V-2026-9', $invoice['document']['contractReference']);
		$this->assertSame('2026-06-01', $invoice['document']['periodStart']);
		$this->assertSame('2026-06-30', $invoice['document']['periodEnd']);
		$this->assertSame('2 % Skonto bei Zahlung innerhalb von 7 Tagen', $invoice['document']['paymentTerms']);

		$this->assertSame('Muster GmbH', $invoice['seller']['name']);
		$this->assertSame('DE123456789', $invoice['seller']['vatId']);
		$this->assertSame('Hauptstraße 1', $invoice['seller']['street']);
		$this->assertSame('10115', $invoice['seller']['postalCode']);
		$this->assertSame('Berlin', $invoice['seller']['city']);
		$this->assertSame('DE', $invoice['seller']['country']);
		$this->assertSame('Kunde AG', $invoice['buyer']['name']);
		$this->assertSame('München', $invoice['buyer']['city']);

		$this->assertSame('58', $invoice['payment']['meansCode']);
		$this->assertSame('DE02120300000000202051', $invoice['payment']['iban']);
		$this->assertSame('BYLADEM1001', $invoice['payment']['bic']);

		$this->assertSame(20000, $invoice['totals']['lineTotalCents']);
		$this->assertSame(20000, $invoice['totals']['taxBasisTotalCents']);
		$this->assertSame(3800, $invoice['totals']['taxTotalCents']);
		$this->assertSame(23800, $invoice['totals']['grandTotalCents']);
		$this->assertSame(23800, $invoice['totals']['duePayableCents']);

		$this->assertSame([[
			'category' => 'S',
			'rateBp' => 1900,
			'basisCents' => 20000,
			'taxCents' => 3800,
			'exemptionReason' => null,
			'exemptionCode' => null,
		]], $invoice['vatBreakdown']);

		$this->assertCount(1, $invoice['lines']);
		$this->assertSame('1', $invoice['lines'][0]['id']);
		$this->assertSame('Beratung', $invoice['lines'][0]['name']);
		$this->assertSame('2', $invoice['lines'][0]['quantity']);
		$this->assertSame('C62', $invoice['lines'][0]['unitCode']);
		$this->assertSame('100', $invoice['lines'][0]['netPrice']);
		$this->assertSame(20000, $invoice['lines'][0]['netAmountCents']);
		$this->assertSame('S', $invoice['lines'][0]['vatCategory']);
		$this->assertSame(1900, $invoice['lines'][0]['vatRateBp']);
	}

	public function testReadsXmlFromZugferdPdf(): void {
		[$invoice, $items, $settings, $related, $relatedDate] = EInvoiceSamplesTest::samples()['standard'][0]();
		$pdf = $this->zugferd->generatePdf($invoice, $items, $settings, $related, $relatedDate);

		$report = $this->inspector->inspect($pdf);

		$this->assertSame('pdf', $report['format']);
		$this->assertSame('CII', $report['syntax']);
		$this->assertSame([], $report['errors']);
		$this->assertSame('RE-2026-0001', $report['invoice']['document']['number']);
	}

	public function testPdfWithoutEInvoiceIsRejected(): void {
		[$invoice, $items, $settings] = EInvoiceSamplesTest::samples()['standard'][0]();
		$pdf = $this->zugferd->generateDraftPreviewPdf($invoice, $items, $settings);

		$this->expectRejection(ErrorCode::EINVOICE_NOT_FOUND, fn () => $this->inspector->inspect($pdf));
	}

	public function testValidXRechnungUbl(): void {
		$report = $this->inspector->inspect($this->fixture('xrechnung-ubl.xml'));
		$invoice = $report['invoice'];

		$this->assertSame([], $report['errors'], json_encode($report['errors'], JSON_UNESCAPED_UNICODE));
		$this->assertSame([], $report['warnings'], json_encode($report['warnings'], JSON_UNESCAPED_UNICODE));
		$this->assertSame('UBL', $report['syntax']);
		$this->assertSame('xrechnung', $report['profile']['kind']);
		$this->assertSame('XRechnung 3.0', $report['profile']['label']);

		$this->assertSame('LF-2026-117', $invoice['document']['number']);
		$this->assertSame('2026-11-30', $invoice['document']['issueDate']);
		$this->assertSame('2026-12-14', $invoice['document']['dueDate']);
		$this->assertSame('04011000-12345-67', $invoice['document']['buyerReference']);
		$this->assertSame('PO-4711', $invoice['document']['orderReference']);
		$this->assertSame(['Vielen Dank für Ihren Auftrag.'], $invoice['document']['notes']);
		$this->assertSame('Lieferant GmbH', $invoice['seller']['name']);
		$this->assertSame('HRB 4711', $invoice['seller']['legalId']);
		$this->assertSame('DE111222333', $invoice['seller']['vatId']);
		$this->assertSame('rechnung@lieferant.example', $invoice['seller']['electronicAddress']);
		$this->assertSame('Max Lieferant', $invoice['seller']['contactName']);
		$this->assertSame('+49 40 123456', $invoice['seller']['contactPhone']);
		$this->assertSame('max@lieferant.example', $invoice['seller']['contactEmail']);
		$this->assertSame('Kunde AG', $invoice['buyer']['name']);
		$this->assertSame('50667', $invoice['buyer']['postalCode']);
		$this->assertSame('LF-2026-117', $invoice['payment']['remittanceInformation']);
		$this->assertSame('Lieferant GmbH', $invoice['payment']['accountName']);

		$this->assertSame(85000, $invoice['totals']['lineTotalCents']);
		$this->assertSame(1000, $invoice['totals']['chargeTotalCents']);
		$this->assertNull($invoice['totals']['allowanceTotalCents']);
		$this->assertSame(86000, $invoice['totals']['taxBasisTotalCents']);
		$this->assertSame(15740, $invoice['totals']['taxTotalCents']);
		$this->assertSame(101740, $invoice['totals']['grandTotalCents']);
		$this->assertSame(1740, $invoice['totals']['prepaidCents']);
		$this->assertSame(100000, $invoice['totals']['duePayableCents']);

		$this->assertSame([[
			'charge' => true,
			'amountCents' => 1000,
			'reason' => 'Versand',
			'vatCategory' => 'S',
			'vatRateBp' => 1900,
		]], $invoice['allowancesCharges']);
		$this->assertCount(2, $invoice['vatBreakdown']);
		$this->assertSame('HUR', $invoice['lines'][0]['unitCode']);
		$this->assertSame('10', $invoice['lines'][0]['quantity']);
		$this->assertSame(700, $invoice['lines'][1]['vatRateBp']);
	}

	public function testMissingInvoiceNumber(): void {
		$xml = str_replace('<ram:ID>RE-2026-0001</ram:ID>', '<ram:ID></ram:ID>', $this->sampleXml('standard'));

		$this->assertRule('BR-02', $this->inspector->inspect($xml));
	}

	public function testLineSumMismatch(): void {
		$xml = $this->replaceOnce(
			'<ram:LineTotalAmount>200.00</ram:LineTotalAmount>',
			'<ram:LineTotalAmount>210.00</ram:LineTotalAmount>',
			$this->sampleXml('standard'),
		);

		$report = $this->inspector->inspect($xml);

		$this->assertFalse($report['valid']);
		$this->assertRule('BR-CO-10', $report);
		$this->assertRule('BR-S-08', $report);
	}

	public function testTotalsMismatch(): void {
		$xml = str_replace('<ram:GrandTotalAmount>238.00</ram:GrandTotalAmount>', '<ram:GrandTotalAmount>239.00</ram:GrandTotalAmount>', $this->sampleXml('standard'));

		$report = $this->inspector->inspect($xml);

		$this->assertRule('BR-CO-15', $report);
		$this->assertRule('BR-CO-16', $report);
	}

	public function testVatAmountMismatch(): void {
		$xml = str_replace('<ram:CalculatedAmount>38.00</ram:CalculatedAmount>', '<ram:CalculatedAmount>36.00</ram:CalculatedAmount>', $this->sampleXml('standard'));

		$report = $this->inspector->inspect($xml);

		$this->assertRule('BR-CO-14', $report);
		$this->assertRule('BR-S-09', $report);
	}

	public function testSmallVatRoundingDifferenceIsOnlyAWarning(): void {
		$xml = $this->fixture('xrechnung-ubl.xml');
		$xml = str_replace('<cbc:TaxAmount currencyID="EUR">153.90</cbc:TaxAmount>', '<cbc:TaxAmount currencyID="EUR">153.91</cbc:TaxAmount>', $xml);
		$xml = str_replace('157.40', '157.41', $xml);
		$xml = str_replace('1017.40', '1017.41', $xml);
		$xml = str_replace('17.40', '17.41', $xml);

		$report = $this->inspector->inspect($xml);

		$this->assertSame([], $report['errors'], json_encode($report['errors'], JSON_UNESCAPED_UNICODE));
		$this->assertRule('BR-S-09', $report, 'warnings');
	}

	public function testMissingDueDateAndTermsWithAmountDue(): void {
		$xml = $this->fixture('xrechnung-ubl.xml');
		$xml = str_replace('<cbc:DueDate>2026-12-14</cbc:DueDate>', '', $xml);
		$xml = preg_replace('#<cac:PaymentTerms>.*?</cac:PaymentTerms>#s', '', $xml);

		$report = $this->inspector->inspect($xml);

		$this->assertRule('BR-CO-25', $report, 'warnings');
		$this->assertSame([], $report['errors']);
	}

	public function testXRechnungNeedsBuyerReferenceAndSellerContact(): void {
		$xml = $this->fixture('xrechnung-ubl.xml');
		$xml = str_replace('<cbc:BuyerReference>04011000-12345-67</cbc:BuyerReference>', '', $xml);
		$xml = preg_replace('#<cac:Contact>.*?</cac:Contact>#s', '', $xml);

		$report = $this->inspector->inspect($xml);

		$this->assertRule('BR-DE-15', $report);
		$this->assertRule('BR-DE-2', $report);
	}

	public function testPlainEn16931DoesNotRequireLeitwegId(): void {
		$report = $this->inspector->inspect($this->sampleXml('standard'));

		$this->assertNotContains('BR-DE-15', array_column($report['errors'], 'rule'));
		$this->assertNotContains('BR-DE-15', array_column($report['warnings'], 'rule'));
	}

	public function testMissingExemptionReason(): void {
		$xml = $this->sampleXml('exempt-domestic');
		$xml = preg_replace('#<ram:ExemptionReason>.*?</ram:ExemptionReason>#s', '', $xml);
		$xml = preg_replace('#<ram:ExemptionReasonCode>.*?</ram:ExemptionReasonCode>#s', '', $xml);

		$this->assertRule('BR-E-10', $this->inspector->inspect($xml));
	}

	public function testAmountWithTooManyDecimals(): void {
		$xml = str_replace('<ram:DuePayableAmount>238.00</ram:DuePayableAmount>', '<ram:DuePayableAmount>238.001</ram:DuePayableAmount>', $this->sampleXml('standard'));

		$this->assertRule('BR-DEC', $this->inspector->inspect($xml));
	}

	public function testMinimumProfileIsNotAnEInvoice(): void {
		$xml = str_replace('<ram:ID>urn:cen.eu:en16931:2017</ram:ID>', '<ram:ID>urn:factur-x.eu:1p0:minimum</ram:ID>', $this->sampleXml('standard'));

		$report = $this->inspector->inspect($xml);

		$this->assertSame('minimum', $report['profile']['kind']);
		$this->assertRule('DE-PROFILE', $report);
	}

	public function testExtendedInformationLinesAreNotSummed(): void {
		$xml = str_replace('<ram:ID>urn:cen.eu:en16931:2017</ram:ID>', '<ram:ID>urn:cen.eu:en16931:2017#conformant#urn:factur-x.eu:1p0:extended</ram:ID>', $this->sampleXml('standard'));
		$start = (int)strpos($xml, '<ram:IncludedSupplyChainTradeLineItem>');
		$end = (int)strpos($xml, '</ram:IncludedSupplyChainTradeLineItem>') + strlen('</ram:IncludedSupplyChainTradeLineItem>');
		$info = str_replace(
			['<ram:LineID>1</ram:LineID>', '<ram:LineTotalAmount>200.00</ram:LineTotalAmount>', '<ram:RateApplicablePercent>19.00</ram:RateApplicablePercent>'],
			['<ram:LineID>2</ram:LineID><ram:LineStatusCode>1</ram:LineStatusCode><ram:LineStatusReasonCode>INFORMATION</ram:LineStatusReasonCode>', '<ram:LineTotalAmount>50.00</ram:LineTotalAmount>', '<ram:RateApplicablePercent>5.00</ram:RateApplicablePercent>'],
			substr($xml, $start, $end - $start),
		);
		$xml = substr_replace($xml, $info, $end, 0);

		$report = $this->inspector->inspect($xml);

		$this->assertSame('extended', $report['profile']['kind']);
		$this->assertCount(2, $report['invoice']['lines']);
		$this->assertSame('INFORMATION', $report['invoice']['lines'][1]['lineStatus']);
		$this->assertSame([], $report['errors'], json_encode($report['errors'], JSON_UNESCAPED_UNICODE));
	}

	public function testSchemaViolationIsReported(): void {
		$xml = str_replace('<ram:TypeCode>380</ram:TypeCode>', '<ram:TypeCode>380</ram:TypeCode><ram:Unbekannt>x</ram:Unbekannt>', $this->sampleXml('standard'));

		$this->assertRule('XSD', $this->inspector->inspect($xml));
	}

	public function testUnknownSpecificationIsAWarningAndChecksStillRun(): void {
		$xml = str_replace('<ram:ID>urn:cen.eu:en16931:2017</ram:ID>', '<ram:ID>urn:example:unbekannt</ram:ID>', $this->sampleXml('standard'));

		$report = $this->inspector->inspect($xml);

		$this->assertSame('unknown', $report['profile']['kind']);
		$this->assertRule('BR-01', $report, 'warnings');
		$this->assertSame('RE-2026-0001', $report['invoice']['document']['number']);
	}

	public function testDoctypeIsRejected(): void {
		$xml = "<?xml version=\"1.0\"?>\n<!DOCTYPE x [<!ENTITY a \"b\">]>\n<rsm:CrossIndustryInvoice xmlns:rsm=\"urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100\">&a;</rsm:CrossIndustryInvoice>";

		$this->expectRejection(ErrorCode::EINVOICE_UNREADABLE, fn () => $this->inspector->inspect($xml));
	}

	public function testBrokenXmlIsRejected(): void {
		$this->expectRejection(ErrorCode::EINVOICE_UNREADABLE, fn () => $this->inspector->inspect('<?xml version="1.0"?><a><b></a>'));
	}

	public function testOtherXmlIsRejected(): void {
		$this->expectRejection(ErrorCode::EINVOICE_NOT_FOUND, fn () => $this->inspector->inspect('<?xml version="1.0"?><note>hallo</note>'));
	}

	public function testNonXmlContentIsRejected(): void {
		$this->expectRejection(ErrorCode::EINVOICE_NOT_FOUND, fn () => $this->inspector->inspect("PK\x03\x04 kein Dokument"));
	}

	public function testEmptyContentIsRejected(): void {
		$this->expectRejection(ErrorCode::EINVOICE_NOT_FOUND, fn () => $this->inspector->inspect(''));
	}

	public function testTooLargeContentIsRejected(): void {
		$this->expectRejection(ErrorCode::EINVOICE_TOO_LARGE, fn () => $this->inspector->inspect(str_repeat(' ', EInvoiceInspector::MAX_BYTES + 1)));
	}

	/** Eine kleine PDF darf kein riesiges eingebettetes XML enthalten. */
	public function testPdfWithOversizedEmbeddedXmlIsRejected(): void {
		$inspector = new class($this->l10nStub()) extends EInvoiceInspector {
			protected function xmlFromPdf(string $pdf): string {
				return str_repeat('<a/>', EInvoiceInspector::MAX_BYTES);
			}
		};

		$this->expectRejection(ErrorCode::EINVOICE_TOO_LARGE, fn () => $inspector->inspect('%PDF-1.7'));
	}

	public function testMoreThanMaxLinesIsRejected(): void {
		$xml = $this->withExtraLines($this->sampleXml('standard'), EInvoiceInspector::MAX_LINES);

		$this->expectRejection(ErrorCode::EINVOICE_TOO_LARGE, fn () => $this->inspector->inspect($xml));
	}

	public function testExactlyMaxLinesIsAccepted(): void {
		$xml = $this->withExtraLines($this->sampleXml('standard'), EInvoiceInspector::MAX_LINES - 1);

		$report = $this->inspector->inspect($xml);

		$this->assertCount(EInvoiceInspector::MAX_LINES, $report['invoice']['lines']);
	}

	public function testFindingsAreCapped(): void {
		$xml = str_replace('<ram:ID>urn:cen.eu:en16931:2017</ram:ID>', '<ram:ID>urn:example:unbekannt</ram:ID>', $this->sampleXml('standard'));
		$emptyLines = str_repeat('<ram:IncludedSupplyChainTradeLineItem></ram:IncludedSupplyChainTradeLineItem>', 20);
		$xml = str_replace('</rsm:SupplyChainTradeTransaction>', $emptyLines . '</rsm:SupplyChainTradeTransaction>', $xml);

		$report = $this->inspector->inspect($xml);

		$this->assertFalse($report['valid']);
		$this->assertCount(BusinessRules::MAX_FINDINGS + 1, $report['errors']);
		$this->assertStringContainsString('Weitere', end($report['errors'])['message']);
	}

	private function withExtraLines(string $xml, int $extra): string {
		$start = (int)strpos($xml, '<ram:IncludedSupplyChainTradeLineItem>');
		$end = (int)strpos($xml, '</ram:IncludedSupplyChainTradeLineItem>') + strlen('</ram:IncludedSupplyChainTradeLineItem>');
		$block = substr($xml, $start, $end - $start);
		return str_replace('</rsm:SupplyChainTradeTransaction>', str_repeat($block, $extra) . '</rsm:SupplyChainTradeTransaction>', $xml);
	}

	public function testUtf8BomIsAccepted(): void {
		$report = $this->inspector->inspect("\xEF\xBB\xBF" . $this->fixture('xrechnung-ubl.xml'));

		$this->assertSame('UBL', $report['syntax']);
	}

	public function testCreditNoteUbl(): void {
		$xml = $this->fixture('xrechnung-ubl.xml');
		$xml = str_replace(
			['urn:oasis:names:specification:ubl:schema:xsd:Invoice-2', 'ubl:Invoice', '<cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>', 'cac:InvoiceLine', 'cbc:InvoicedQuantity', '<cbc:DueDate>2026-12-14</cbc:DueDate>'],
			['urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2', 'ubl:CreditNote', '<cbc:CreditNoteTypeCode>381</cbc:CreditNoteTypeCode>', 'cac:CreditNoteLine', 'cbc:CreditedQuantity', ''],
			$xml,
		);
		$xml = str_replace('<cbc:PaymentMeansCode>58</cbc:PaymentMeansCode>', '<cbc:PaymentMeansCode>58</cbc:PaymentMeansCode><cbc:PaymentDueDate>2026-12-14</cbc:PaymentDueDate>', $xml);

		$report = $this->inspector->inspect($xml);

		$this->assertSame([], $report['errors'], json_encode($report['errors'], JSON_UNESCAPED_UNICODE));
		$this->assertSame('381', $report['invoice']['document']['typeCode']);
		$this->assertSame('2026-12-14', $report['invoice']['document']['dueDate']);
		$this->assertCount(2, $report['invoice']['lines']);
		$this->assertSame('10', $report['invoice']['lines'][0]['quantity']);
	}

	/** @param array<string, string> $changes regular expression => replacement, each must match */
	#[DataProvider('ublMutations')]
	public function testEachRuleCatchesItsViolation(string $rule, array $changes): void {
		$this->assertRule($rule, $this->inspector->inspect($this->mutate($this->fixture('xrechnung-ubl.xml'), $changes)));
	}

	/** @return array<string, array{0: string, 1: array<string, string>}> */
	public static function ublMutations(): array {
		$supplier = '#(<cac:AccountingSupplierParty>.*?)';
		$customer = '#(<cac:AccountingCustomerParty>.*?)';
		$firstLine = '#(<cac:InvoiceLine>.*?)';
		$firstVat = '#(<cac:TaxSubtotal>.*?)';
		$charge = '#(<cac:AllowanceCharge>.*?)';
		$sellerTaxId = '#<cac:PartyTaxScheme>.*?</cac:PartyTaxScheme>#s';
		return [
			'issue date missing' => ['BR-03', ['#<cbc:IssueDate>.*?</cbc:IssueDate>#' => '']],
			'issue date invalid' => ['BR-03', ['#2026-11-30</cbc:IssueDate>#' => '2026-13-30</cbc:IssueDate>']],
			'type code' => ['BR-04', ['#<cbc:InvoiceTypeCode>.*?</cbc:InvoiceTypeCode>#' => '']],
			'currency missing' => ['BR-05', ['#<cbc:DocumentCurrencyCode>.*?</cbc:DocumentCurrencyCode>#' => '']],
			'currency invalid' => ['BR-CL-04', ['#>EUR</cbc:DocumentCurrencyCode>#' => '>Euro</cbc:DocumentCurrencyCode>']],
			'seller name' => ['BR-06', ['#<cbc:RegistrationName>Lieferant GmbH</cbc:RegistrationName>#' => '']],
			'buyer name' => ['BR-07', ['#<cbc:RegistrationName>Kunde AG</cbc:RegistrationName>#' => '']],
			'seller address' => ['BR-08', [$supplier . '<cac:PostalAddress>.*?</cac:PostalAddress>#s' => '$1']],
			'seller country' => ['BR-09', [$supplier . '<cac:Country>.*?</cac:Country>#s' => '$1']],
			'buyer address' => ['BR-10', [$customer . '<cac:PostalAddress>.*?</cac:PostalAddress>#s' => '$1']],
			'buyer country' => ['BR-11', [$customer . '<cac:Country>.*?</cac:Country>#s' => '$1']],
			'country code' => ['BR-CL-14', [$customer . '>DE</cbc:IdentificationCode>#s' => '$1>Deutschland</cbc:IdentificationCode>']],
			'line total missing' => ['BR-12', ['#(<cac:LegalMonetaryTotal>\s*)<cbc:LineExtensionAmount.*?</cbc:LineExtensionAmount>#s' => '$1']],
			'net total missing' => ['BR-13', ['#<cbc:TaxExclusiveAmount.*?</cbc:TaxExclusiveAmount>#' => '']],
			'gross total missing' => ['BR-14', ['#<cbc:TaxInclusiveAmount.*?</cbc:TaxInclusiveAmount>#' => '']],
			'amount due missing' => ['BR-15', ['#<cbc:PayableAmount.*?</cbc:PayableAmount>#' => '']],
			'no lines' => ['BR-16', ['#<cac:InvoiceLine>.*</cac:InvoiceLine>#s' => '']],
			'line id' => ['BR-21', [$firstLine . '<cbc:ID>1</cbc:ID>#s' => '$1']],
			'line quantity' => ['BR-22', [$firstLine . '<cbc:InvoicedQuantity.*?</cbc:InvoicedQuantity>#s' => '$1']],
			'line unit' => ['BR-23', ['# unitCode="HUR"#' => '']],
			'line net amount' => ['BR-24', [$firstLine . '<cbc:LineExtensionAmount.*?</cbc:LineExtensionAmount>#s' => '$1']],
			'line name' => ['BR-25', ['#<cbc:Name>Montage</cbc:Name>#' => '']],
			'line price' => ['BR-26', [$firstLine . '<cac:Price>.*?</cac:Price>#s' => '$1']],
			'negative price' => ['BR-27', ['#>80.00</cbc:PriceAmount>#' => '>-80.00</cbc:PriceAmount>']],
			'charge amount' => ['BR-36', [$charge . '<cbc:Amount.*?</cbc:Amount>#s' => '$1']],
			'charge category' => ['BR-37', [$charge . '<cac:TaxCategory>.*?</cac:TaxCategory>#s' => '$1']],
			'allowance amount' => ['BR-31', ['#>true</cbc:ChargeIndicator>#' => '>false</cbc:ChargeIndicator>', $charge . '<cbc:Amount.*?</cbc:Amount>#s' => '$1']],
			'allowance category' => ['BR-32', ['#>true</cbc:ChargeIndicator>#' => '>false</cbc:ChargeIndicator>', $charge . '<cac:TaxCategory>.*?</cac:TaxCategory>#s' => '$1']],
			'breakdown basis' => ['BR-45', [$firstVat . '<cbc:TaxableAmount.*?</cbc:TaxableAmount>#s' => '$1']],
			'breakdown tax' => ['BR-46', [$firstVat . '<cbc:TaxAmount.*?</cbc:TaxAmount>#s' => '$1']],
			'breakdown category' => ['BR-47', [$firstVat . '<cbc:ID>S</cbc:ID>#s' => '$1']],
			'breakdown rate' => ['BR-48', [$firstVat . '<cbc:Percent>19</cbc:Percent>#s' => '$1']],
			'breakdown category unknown' => ['BR-CL-17', [$firstVat . '<cbc:ID>S</cbc:ID>#s' => '$1<cbc:ID>XX</cbc:ID>']],
			'charge category unknown' => ['BR-CL-17', [$charge . '<cbc:ID>S</cbc:ID>#s' => '$1<cbc:ID>XX</cbc:ID>']],
			'line category unknown' => ['BR-CL-18', [$firstLine . '<cbc:ID>S</cbc:ID>#s' => '$1<cbc:ID>XX</cbc:ID>']],
			'line category missing' => ['BR-CO-04', [$firstLine . '<cac:ClassifiedTaxCategory>.*?</cac:ClassifiedTaxCategory>#s' => '$1']],
			'vat id without country' => ['BR-CO-09', ['#DE111222333#' => '111222333']],
			'sum of allowances' => ['BR-CO-11', ['#(<cbc:ChargeTotalAmount)#' => '<cbc:AllowanceTotalAmount currencyID="EUR">5.00</cbc:AllowanceTotalAmount>$1']],
			'sum of charges' => ['BR-CO-12', ['#>10.00</cbc:ChargeTotalAmount>#' => '>11.00</cbc:ChargeTotalAmount>']],
			'net total' => ['BR-CO-13', ['#>860.00</cbc:TaxExclusiveAmount>#' => '>861.00</cbc:TaxExclusiveAmount>']],
			'tax total missing although tax is due' => ['BR-CO-14', ['#<cbc:TaxAmount currencyID="EUR">157.40</cbc:TaxAmount>#' => '', '#>1017.40</cbc:TaxInclusiveAmount>#' => '>860.00</cbc:TaxInclusiveAmount>', '#>1000.00</cbc:PayableAmount>#' => '>842.60</cbc:PayableAmount>']],
			'no breakdown' => ['BR-CO-18', ['#<cac:TaxSubtotal>.*</cac:TaxSubtotal>#s' => '']],
			'seller without any id' => ['BR-CO-26', [$sellerTaxId => '', '#<cbc:CompanyID>HRB 4711</cbc:CompanyID>#' => '']],
			'charge without breakdown entry' => ['BR-S-01', [$charge . '<cbc:Percent>19</cbc:Percent>#s' => '$1<cbc:Percent>5</cbc:Percent>']],
			'line without breakdown entry' => ['BR-S-01', [$firstLine . '<cbc:Percent>19</cbc:Percent>#s' => '$1<cbc:Percent>5</cbc:Percent>']],
			'seller tax id' => ['BR-S-02', [$sellerTaxId => '']],
			'line rate zero' => ['BR-S-05', [$firstLine . '<cbc:Percent>19</cbc:Percent>#s' => '$1<cbc:Percent>0</cbc:Percent>']],
			'line rate missing' => ['BR-S-05', [$firstLine . '<cbc:Percent>19</cbc:Percent>#s' => '$1']],
			'allowance rate zero' => ['BR-S-06', ['#>true</cbc:ChargeIndicator>#' => '>false</cbc:ChargeIndicator>', $charge . '<cbc:Percent>19</cbc:Percent>#s' => '$1<cbc:Percent>0</cbc:Percent>']],
			'charge rate zero' => ['BR-S-07', [$charge . '<cbc:Percent>19</cbc:Percent>#s' => '$1<cbc:Percent>0</cbc:Percent>']],
			'zero rated line with a rate' => ['BR-Z-05', [$firstLine . '<cbc:ID>S</cbc:ID>#s' => '$1<cbc:ID>Z</cbc:ID>']],
			'exempt line with a rate' => ['BR-E-05', [$firstLine . '<cbc:ID>S</cbc:ID>#s' => '$1<cbc:ID>E</cbc:ID>']],
			'export with only a seller tax number' => ['BR-G-02', [$supplier . '<cbc:ID>VAT</cbc:ID>#s' => '$1<cbc:ID>FC</cbc:ID>', $firstLine . '<cbc:ID>S</cbc:ID>#s' => '$1<cbc:ID>G</cbc:ID>']],
			'intra-community with only a seller tax number' => ['BR-IC-02', [
				$supplier . '<cbc:ID>VAT</cbc:ID>#s' => '$1<cbc:ID>FC</cbc:ID>',
				$customer . '(<cac:PartyLegalEntity>)#s' => '$1<cac:PartyTaxScheme><cbc:CompanyID>FR12345678901</cbc:CompanyID><cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme></cac:PartyTaxScheme>$2',
				$firstLine . '<cbc:ID>S</cbc:ID>#s' => '$1<cbc:ID>K</cbc:ID>',
			]],
			'reverse charge without buyer id' => ['BR-AE-02', [$firstLine . '<cbc:ID>S</cbc:ID>#s' => '$1<cbc:ID>AE</cbc:ID>']],
			'intra-community without buyer id' => ['BR-IC-02', [$firstLine . '<cbc:ID>S</cbc:ID>#s' => '$1<cbc:ID>K</cbc:ID>']],
			'intra-community without delivery' => ['BR-IC-11', [$firstVat . '<cbc:ID>S</cbc:ID>#s' => '$1<cbc:ID>K</cbc:ID>', '#<cac:InvoicePeriod>.*?</cac:InvoicePeriod>#s' => '']],
			'intra-community without destination' => ['BR-IC-12', [$firstVat . '<cbc:ID>S</cbc:ID>#s' => '$1<cbc:ID>K</cbc:ID>']],
			'payment means' => ['BR-DE-1', ['#<cac:PaymentMeans>.*?</cac:PaymentMeans>#s' => '']],
			'seller city' => ['BR-DE-3', ['#<cbc:CityName>Hamburg</cbc:CityName>#' => '']],
			'seller post code' => ['BR-DE-4', ['#<cbc:PostalZone>20095</cbc:PostalZone>#' => '']],
			'contact name' => ['BR-DE-5', ['#<cbc:Name>Max Lieferant</cbc:Name>#' => '']],
			'contact phone' => ['BR-DE-6', ['#<cbc:Telephone>.*?</cbc:Telephone>#' => '']],
			'contact mail' => ['BR-DE-7', ['#<cbc:ElectronicMail>.*?</cbc:ElectronicMail>#' => '']],
			'buyer city' => ['BR-DE-8', ['#<cbc:CityName>Köln</cbc:CityName>#' => '']],
			'buyer post code' => ['BR-DE-9', ['#<cbc:PostalZone>50667</cbc:PostalZone>#' => '']],
			'xrechnung seller tax id' => ['BR-DE-16', [$sellerTaxId => '']],
			'buyer electronic address' => ['PEPPOL-EN16931-R010', [$customer . '<cbc:EndpointID.*?</cbc:EndpointID>#s' => '$1']],
			'seller electronic address' => ['PEPPOL-EN16931-R020', [$supplier . '<cbc:EndpointID.*?</cbc:EndpointID>#s' => '$1']],
		];
	}

	/** @param array<string, string> $changes */
	#[DataProvider('validVariants')]
	public function testValidVariantsStayFreeOfErrors(array $changes): void {
		$report = $this->inspector->inspect($this->mutate($this->fixture('xrechnung-ubl.xml'), $changes));

		$this->assertSame([], $report['errors'], json_encode($report['errors'], JSON_UNESCAPED_UNICODE));
	}

	/** @return array<string, array{0: array<string, string>}> */
	public static function validVariants(): array {
		return [
			'boolean written as 1' => [['#>true</cbc:ChargeIndicator>#' => '>1</cbc:ChargeIndicator>']],
			'document discount instead of a charge' => [[
				'#>true</cbc:ChargeIndicator>#' => '>false</cbc:ChargeIndicator>',
				'#cbc:ChargeTotalAmount#' => 'cbc:AllowanceTotalAmount',
				'#>860.00<#' => '>840.00<',
				'#>810.00<#' => '>790.00<',
				'#>153.90<#' => '>150.10<',
				'#>157.40<#' => '>153.60<',
				'#>1017.40<#' => '>993.60<',
				'#>1000.00<#' => '>976.20<',
			]],
			'decimal without fraction digits' => [['#>80.00</cbc:PriceAmount>#' => '>80.</cbc:PriceAmount>']],
			'tax representative instead of a seller tax id' => [[
				'#<cac:PartyTaxScheme>.*?</cac:PartyTaxScheme>#s' => '',
				'#</cac:AccountingCustomerParty>#' => '$0<cac:TaxRepresentativeParty><cac:PartyTaxScheme><cbc:CompanyID>DE999888777</cbc:CompanyID><cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme></cac:PartyTaxScheme></cac:TaxRepresentativeParty>',
			]],
		];
	}

	public function testOlderXRechnungOnlyWarnsAboutElectronicAddresses(): void {
		$report = $this->inspector->inspect($this->mutate($this->fixture('xrechnung-ubl.xml'), [
			'#xrechnung_3.0#' => 'xrechnung_2.3',
			'#<cbc:EndpointID.*?</cbc:EndpointID>#' => '',
		]));

		$this->assertSame([], $report['errors'], json_encode($report['errors'], JSON_UNESCAPED_UNICODE));
		$this->assertCount(2, $report['warnings']);
	}

	public function testExtendedLogisticsChargeCountsAsCharge(): void {
		$xml = $this->mutate($this->sampleXml('standard'), [
			'#<ram:ID>urn:cen.eu:en16931:2017</ram:ID>#' => '<ram:ID>urn:cen.eu:en16931:2017#conformant#urn:factur-x.eu:1p0:extended</ram:ID>',
			'#(<ram:SpecifiedTradePaymentTerms>)#' => '<ram:SpecifiedLogisticsServiceCharge><ram:Description>Fracht</ram:Description><ram:AppliedAmount>10.00</ram:AppliedAmount><ram:AppliedTradeTax><ram:TypeCode>VAT</ram:TypeCode><ram:CategoryCode>S</ram:CategoryCode><ram:RateApplicablePercent>19.00</ram:RateApplicablePercent></ram:AppliedTradeTax></ram:SpecifiedLogisticsServiceCharge>$1',
		]);

		$report = $this->inspector->inspect($xml);

		$this->assertSame([['charge' => true, 'amountCents' => 1000, 'reason' => 'Fracht', 'vatCategory' => 'S', 'vatRateBp' => 1900]], $report['invoice']['allowancesCharges']);
		$this->assertRule('BR-CO-12', $report);
	}

	#[DataProvider('oversized')]
	public function testTooManyEntriesAreRejectedBeforeTheyAreRead(string $element, int $count): void {
		$xml = $this->mutate($this->fixture('xrechnung-ubl.xml'), [
			$element === 'cac:TaxSubtotal' ? '#</cac:TaxTotal>#' : '#</ubl:Invoice>#' => str_repeat("<$element/>", $count) . '$0',
		]);

		$this->expectRejection(ErrorCode::EINVOICE_TOO_LARGE, fn () => $this->inspector->inspect($xml));
	}

	/** @return array<string, array{0: string, 1: int}> */
	public static function oversized(): array {
		return [
			'lines' => ['cac:InvoiceLine', EInvoiceInspector::MAX_LINES],
			'allowances and charges' => ['cac:AllowanceCharge', EInvoiceInspector::MAX_ALLOWANCES],
			'vat breakdown' => ['cac:TaxSubtotal', EInvoiceInspector::MAX_VAT_ENTRIES],
		];
	}

	public function testHugeNumbersAreReportedInsteadOfCrashing(): void {
		$report = $this->inspector->inspect($this->mutate($this->fixture('xrechnung-ubl.xml'), [
			'#>810.00</cbc:TaxableAmount>#' => '>999999999999999.00</cbc:TaxableAmount>',
			'#<cbc:Percent>7</cbc:Percent>#' => '<cbc:Percent>99999999999</cbc:Percent>',
		]));

		$this->assertRule('BR-DEC', $report);
	}

	public function testLargestAmountWithAnAbsurdRateDoesNotCrash(): void {
		$report = $this->inspector->inspect($this->mutate($this->fixture('xrechnung-ubl.xml'), [
			'#>810.00</cbc:TaxableAmount>#' => '>999999999999.00</cbc:TaxableAmount>',
			'#<cbc:Percent>19</cbc:Percent>#' => '<cbc:Percent>950</cbc:Percent>',
		]));

		$this->assertRule('BR-DEC', $report);
	}

	public function testMissingLineAmountDoesNotAlsoBlameTheTaxBasis(): void {
		$report = $this->inspector->inspect($this->mutate($this->fixture('xrechnung-ubl.xml'), [
			'#(<cac:InvoiceLine>.*?)<cbc:LineExtensionAmount.*?</cbc:LineExtensionAmount>#s' => '$1',
		]));

		$this->assertSame(['BR-24', 'BR-24'], array_column($report['errors'], 'rule'));
	}

	public function testCiiTaxRepresentativeReplacesTheSellerTaxId(): void {
		$representative = static fn (string $registration): string => '$0<ram:SellerTaxRepresentativeTradeParty><ram:Name>Vertreter</ram:Name>' . $registration . '</ram:SellerTaxRepresentativeTradeParty>';
		$changes = [
			'#<ram:ID>urn:cen.eu:en16931:2017</ram:ID>#' => '<ram:ID>urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0</ram:ID>',
			'#<ram:SpecifiedTaxRegistration>.*?</ram:SpecifiedTaxRegistration>#s' => '',
		];
		$rules = fn (string $registration): array => array_column($this->inspector->inspect($this->mutate(
			$this->sampleXml('standard'),
			$changes + ['#</ram:BuyerTradeParty>#' => $representative($registration)],
		))['errors'], 'rule');

		$withVatId = $rules('<ram:SpecifiedTaxRegistration><ram:ID schemeID="VA">DE999888777</ram:ID></ram:SpecifiedTaxRegistration>');
		$this->assertNotContains('BR-S-02', $withVatId);
		$this->assertNotContains('BR-DE-16', $withVatId);
		$this->assertContains('BR-S-02', $rules(''));
	}

	public function testDoctypeInUtf16IsRejected(): void {
		$xml = '<?xml version="1.0" encoding="UTF-16LE"?><!DOCTYPE x [<!ENTITY a SYSTEM "file:///etc/hostname">]><x>&a;</x>';

		$this->expectRejection(ErrorCode::EINVOICE_UNREADABLE, fn () => $this->inspector->inspect(mb_convert_encoding($xml, 'UTF-16LE', 'UTF-8')));
	}

	public function testPdfStreamsAreDecodedWithALimit(): void {
		$this->expectRejection(ErrorCode::EINVOICE_NOT_FOUND, fn () => $this->inspector->inspect('%PDF-1.7 kaputt'));

		$this->assertSame(EInvoiceInspector::PDF_DECODE_LIMIT, \horstoeko\zugferd\ZugferdSettings::getPdfParserConfig()?->getDecodeMemoryLimit());
	}

	/** @param array<string, string> $changes */
	private function mutate(string $xml, array $changes): string {
		foreach ($changes as $pattern => $replacement) {
			$xml = (string)preg_replace($pattern, $replacement, $xml, -1, $count);
			$this->assertGreaterThan(0, $count, 'Kein Treffer: ' . $pattern);
		}
		return $xml;
	}

	private function sampleXml(string $name): string {
		[$invoice, $items, $settings, $related, $relatedDate] = EInvoiceSamplesTest::samples()[$name][0]();
		return $this->zugferd->buildXml($invoice, $items, $settings, $related, $relatedDate);
	}

	private function fixture(string $name): string {
		return (string)file_get_contents(__DIR__ . '/../../fixtures/einvoice/' . $name);
	}

	private function replaceOnce(string $search, string $replace, string $subject): string {
		$pos = strpos($subject, $search);
		$this->assertNotFalse($pos);
		return substr_replace($subject, $replace, $pos, strlen($search));
	}

	/** @param array<string, mixed> $report */
	private function assertRule(string $rule, array $report, string $bucket = 'errors'): void {
		$rules = array_column($report[$bucket], 'rule');
		$this->assertContains($rule, $rules, sprintf('%s nicht in %s: %s', $rule, $bucket, json_encode($report[$bucket], JSON_UNESCAPED_UNICODE)));
		foreach ($report[$bucket] as $finding) {
			$this->assertNotSame('', $finding['message']);
		}
	}

	private function expectRejection(string $code, callable $fn): void {
		try {
			$fn();
			$this->fail('Erwartete Ablehnung ' . $code);
		} catch (EInvoiceInspectionException $e) {
			$this->assertSame($code, $e->getErrorCode());
			$this->assertNotSame('', $e->getMessage());
		}
	}
}
