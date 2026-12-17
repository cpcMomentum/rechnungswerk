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
			['<ram:LineID>1</ram:LineID>', '<ram:LineTotalAmount>200.00</ram:LineTotalAmount>'],
			['<ram:LineID>2</ram:LineID><ram:LineStatusCode>1</ram:LineStatusCode><ram:LineStatusReasonCode>INFORMATION</ram:LineStatusReasonCode>', '<ram:LineTotalAmount>50.00</ram:LineTotalAmount>'],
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

	/** Eine kleine PDF darf kein riesiges eingebettetes XML enthalten (M1). */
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

		$this->assertSame('381', $report['invoice']['document']['typeCode']);
		$this->assertSame('2026-12-14', $report['invoice']['document']['dueDate']);
		$this->assertCount(2, $report['invoice']['lines']);
		$this->assertSame('10', $report['invoice']['lines'][0]['quantity']);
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
