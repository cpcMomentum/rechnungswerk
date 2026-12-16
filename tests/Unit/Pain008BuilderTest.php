<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTimeImmutable;
use DOMDocument;
use DOMXPath;
use OCA\Rechnungswerk\Service\Pain008Builder;
use OCA\Rechnungswerk\Service\Pain008Creditor;
use OCA\Rechnungswerk\Service\Pain008Transaction;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class Pain008BuilderTest extends TestCase {

	private const NS = 'urn:iso:std:iso:20022:tech:xsd:pain.008.001.08';

	private function creditor(?string $bic = 'COBADEFFXXX'): Pain008Creditor {
		return new Pain008Creditor('Muster GmbH', 'DE89370400440532013000', $bic, 'DE98ZZZ09999999999');
	}

	private static function tx(
		string $e2e = 'RE-2026-0001',
		int $cents = 11900,
		string $seq = 'RCUR',
		string $date = '2026-12-30',
		string $name = 'Erika Mustermann',
		?string $bic = null,
		?string $city = null,
		?string $country = null,
		?string $street = null,
		?string $postalCode = null,
	): Pain008Transaction {
		return new Pain008Transaction(
			endToEndId: $e2e,
			amountCents: $cents,
			mandateReference: 'M-2026-0001',
			mandateSignedAt: new DateTimeImmutable('2026-12-01'),
			debtorName: $name,
			debtorIban: 'DE02120300000000202051',
			debtorBic: $bic,
			remittance: 'Rechnung ' . $e2e . ' vom 16.12.2026',
			sequenceType: $seq,
			collectionDate: new DateTimeImmutable($date),
			street: $street,
			postalCode: $postalCode,
			city: $city,
			country: $country,
		);
	}

	private function xpath(string $xml): DOMXPath {
		$dom = new DOMDocument();
		$this->assertTrue($dom->loadXML($xml));
		$xpath = new DOMXPath($dom);
		$xpath->registerNamespace('p', self::NS);
		return $xpath;
	}

	/** @param list<Pain008Transaction> $transactions */
	private function build(array $transactions, string $scheme = 'CORE', ?Pain008Creditor $creditor = null): string {
		return (new Pain008Builder())->build('RW20261216120000ABCD', $scheme, $creditor ?? $this->creditor(), $transactions);
	}

	public function testUsesFormat08AndTheSchemeAsLocalInstrument(): void {
		$x = $this->xpath($this->build([$this->tx()], 'B2B'));

		$this->assertSame(1, $x->query('/p:Document/p:CstmrDrctDbtInitn')->length, 'pain.008.001.08 namespace');
		$this->assertSame('RW20261216120000ABCD', $x->evaluate('string(//p:GrpHdr/p:MsgId)'));
		$this->assertSame('B2B', $x->evaluate('string(//p:PmtInf/p:PmtTpInf/p:LclInstrm/p:Cd)'));
		$this->assertSame('SEPA', $x->evaluate('string(//p:PmtInf/p:PmtTpInf/p:SvcLvl/p:Cd)'));
		$this->assertSame('DE98ZZZ09999999999', $x->evaluate('string(//p:PmtInf/p:CdtrSchmeId/p:Id/p:PrvtId/p:Othr/p:Id)'));
		$this->assertSame('DE89370400440532013000', $x->evaluate('string(//p:PmtInf/p:CdtrAcct/p:Id/p:IBAN)'));
	}

	public function testOnePaymentBlockPerSequenceAndCollectionDate(): void {
		$x = $this->xpath($this->build([
			$this->tx('RE-1', 1000, 'RCUR', '2026-12-30'),
			$this->tx('RE-2', 2000, 'RCUR', '2026-12-30'),
			$this->tx('RE-3', 3000, 'RCUR', '2027-01-04'),
			$this->tx('RE-4', 4000, 'FNAL', '2026-12-30'),
			$this->tx('RE-5', 500, 'OOFF', '2026-12-30'),
		]));

		$this->assertSame('5', $x->evaluate('string(//p:GrpHdr/p:NbOfTxs)'));
		$this->assertSame('105.00', $x->evaluate('string(//p:GrpHdr/p:CtrlSum)'));
		$blocks = [];
		foreach ($x->query('//p:PmtInf') as $block) {
			$blocks[] = $x->evaluate('string(p:PmtTpInf/p:SeqTp)', $block) . ' ' . $x->evaluate('string(p:ReqdColltnDt)', $block)
				. ' ' . $x->evaluate('string(p:NbOfTxs)', $block) . ' ' . $x->evaluate('string(p:CtrlSum)', $block);
		}
		sort($blocks);
		$this->assertSame([
			'FNAL 2026-12-30 1 40.00',
			'OOFF 2026-12-30 1 5.00',
			'RCUR 2026-12-30 2 30.00',
			'RCUR 2027-01-04 1 30.00',
		], $blocks);
	}

	public function testTransactionCarriesMandateAmountAndReference(): void {
		$x = $this->xpath($this->build([$this->tx()]));
		$tx = '//p:DrctDbtTxInf';

		$this->assertSame('RE-2026-0001', $x->evaluate("string($tx/p:PmtId/p:EndToEndId)"));
		$this->assertSame('119.00', $x->evaluate("string($tx/p:InstdAmt)"));
		$this->assertSame('EUR', $x->evaluate("string($tx/p:InstdAmt/@Ccy)"));
		$this->assertSame('M-2026-0001', $x->evaluate("string($tx/p:DrctDbtTx/p:MndtRltdInf/p:MndtId)"));
		$this->assertSame('2026-12-01', $x->evaluate("string($tx/p:DrctDbtTx/p:MndtRltdInf/p:DtOfSgntr)"));
		$this->assertSame('DE02120300000000202051', $x->evaluate("string($tx/p:DbtrAcct/p:Id/p:IBAN)"));
		$this->assertSame('Erika Mustermann', $x->evaluate("string($tx/p:Dbtr/p:Nm)"));
		$this->assertSame('Rechnung RE-2026-0001 vom 16.12.2026', $x->evaluate("string($tx/p:RmtInf/p:Ustrd)"));
	}

	public function testIdsAreCutToTheSepaCharacterSetAndNamesToSeventyCharacters(): void {
		$x = $this->xpath($this->build([$this->tx('RE_2026#0001/ä', name: str_repeat('Langer Name ', 10))]));

		$this->assertSame('RE-2026-0001/-', $x->evaluate('string(//p:DrctDbtTxInf/p:PmtId/p:EndToEndId)'));
		$this->assertSame(70, mb_strlen($x->evaluate('string(//p:DrctDbtTxInf/p:Dbtr/p:Nm)')));
	}

	public function testDebtorAddressAppearsWhenKnown(): void {
		$x = $this->xpath($this->build([$this->tx(city: 'Zürich', country: 'CH', street: 'Hauptstraße 1', postalCode: '8001')]));

		// The library transliterates to the SEPA Latin set.
		$this->assertSame('Zuerich', $x->evaluate('string(//p:DrctDbtTxInf/p:Dbtr/p:PstlAdr/p:TwnNm)'));
		$this->assertSame('CH', $x->evaluate('string(//p:DrctDbtTxInf/p:Dbtr/p:PstlAdr/p:Ctry)'));
	}

	/** @return array<string, array{?string, ?string, ?string, ?string}> street, postal code, town, country */
	public static function partialAddresses(): array {
		return [
			'country only' => [null, null, null, 'DE'],
			'street without town' => ['Hauptstraße 1', null, null, null],
			'postal code and country' => [null, '10115', null, 'DE'],
			'town without country' => ['Hauptstraße 1', '10115', 'Berlin', null],
		];
	}

	#[DataProvider('partialAddresses')]
	public function testAnAddressWithoutTownAndCountryIsLeftOut(?string $street, ?string $postal, ?string $city, ?string $country): void {
		$x = $this->xpath($this->build([$this->tx(city: $city, country: $country, street: $street, postalCode: $postal)]));

		$this->assertSame(0, $x->query('//p:DrctDbtTxInf/p:Dbtr/p:PstlAdr')->length);
	}

	public function testAFullAddressKeepsEveryPart(): void {
		$x = $this->xpath($this->build([$this->tx(city: 'Berlin', country: 'DE', street: 'Hauptstraße 1', postalCode: '10115')]));

		$this->assertSame('Berlin', $x->evaluate('string(//p:Dbtr/p:PstlAdr/p:TwnNm)'));
		$this->assertSame('DE', $x->evaluate('string(//p:Dbtr/p:PstlAdr/p:Ctry)'));
		$this->assertSame('10115', $x->evaluate('string(//p:Dbtr/p:PstlAdr/p:PstCd)'));
		$this->assertSame('Hauptstrasse 1', $x->evaluate('string(//p:Dbtr/p:PstlAdr/p:StrtNm)'));
	}

	public function testNamesAreTransliteratedBeforeTheyAreCut(): void {
		$name = str_repeat('ü', 40) . str_repeat('ł', 30);
		$x = $this->xpath($this->build([$this->tx(name: $name)]));

		$nm = $x->evaluate('string(//p:DrctDbtTxInf/p:Dbtr/p:Nm)');
		$this->assertLessThanOrEqual(70, strlen($nm));
		$this->assertStringStartsWith('ueueue', $nm);
	}

	public function testRejectsAMixtureOfNothing(): void {
		$this->expectException(\InvalidArgumentException::class);
		$this->build([]);
	}

	public function testRejectsAnUnknownScheme(): void {
		$this->expectException(\InvalidArgumentException::class);
		$this->build([$this->tx()], 'COR1');
	}

	/** @return array<string, array{string, list<Pain008Transaction>, ?string}> */
	public static function schemaSamples(): array {
		return [
			'CORE RCUR with BICs' => ['CORE', [self::tx(bic: 'BYLADEM1001')], 'COBADEFFXXX'],
			'CORE OOFF and FNAL without BICs' => ['CORE', [self::tx('RE-2', seq: 'OOFF'), self::tx('RE-3', seq: 'FNAL', date: '2027-01-04')], null],
			'B2B RCUR' => ['B2B', [self::tx('RE-4')], 'COBADEFFXXX'],
			'non-EEA debtor with address' => ['CORE', [self::tx('RE-5', city: 'Zürich', country: 'CH', street: 'Hauptstraße 1', postalCode: '8001')], null],
			'address with country only' => ['CORE', [self::tx('RE-6', country: 'DE')], null],
			'street without town' => ['CORE', [self::tx('RE-7', street: 'Hauptstraße 1')], null],
			'postal code and country' => ['CORE', [self::tx('RE-8', country: 'DE', postalCode: '10115')], null],
			'full address' => ['CORE', [self::tx('RE-9', city: 'Berlin', country: 'DE', street: 'Hauptstraße 1', postalCode: '10115')], null],
			'seventy characters with umlauts' => ['CORE', [self::tx('RE-10', name: str_repeat('Müller-Łukasz ', 5))], null],
		];
	}

	/** @param list<Pain008Transaction> $transactions validated only when RW_PAIN008_XSD points to the DK schema */
	#[DataProvider('schemaSamples')]
	public function testMatchesTheDkSchema(string $scheme, array $transactions, ?string $creditorBic): void {
		$xml = $this->build($transactions, $scheme, $this->creditor($creditorBic));
		$dir = getenv('RW_PAIN008_SAMPLES_DIR');
		if (is_string($dir) && $dir !== '') {
			@mkdir($dir, 0777, true);
			file_put_contents($dir . '/' . preg_replace('/[^a-z0-9]+/i', '-', $this->dataName()) . '.xml', $xml);
		}
		$xsd = getenv('RW_PAIN008_XSD');
		if (!is_string($xsd) || $xsd === '' || !is_file($xsd)) {
			$this->markTestSkipped('RW_PAIN008_XSD is not set.');
		}
		$dom = new DOMDocument();
		$dom->loadXML($xml);
		libxml_use_internal_errors(true);
		// The app blocks external entities after rendering an e-invoice; the schema file needs the default loader.
		$loader = libxml_get_external_entity_loader();
		libxml_set_external_entity_loader(null);
		try {
			$valid = $dom->schemaValidate($xsd);
		} finally {
			libxml_set_external_entity_loader($loader);
		}
		$errors = array_map(static fn (\LibXMLError $e) => trim($e->message), libxml_get_errors());
		libxml_clear_errors();
		$this->assertTrue($valid, implode("\n", $errors));
	}
}
