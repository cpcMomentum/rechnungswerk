<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Service\Iban;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class IbanTest extends TestCase {

	public function testNormalizeStripsSpacesAndDashesAndUppercases(): void {
		$this->assertSame('DE89370400440532013000', Iban::normalize(' de89 3704-0044 0532 0130 00 '));
	}

	/** @return array<string, array{string, bool}> */
	public static function checksumCases(): array {
		return [
			'valid DE' => ['DE89370400440532013000', true],
			'valid with spaces' => ['DE89 3704 0044 0532 0130 00', true],
			'valid AT' => ['AT611904300234573201', true],
			'wrong check digits' => ['DE88370400440532013000', false],
			'too short' => ['DE89', false],
			'letters in check digits' => ['DEAB370400440532013000', false],
			'empty' => ['', false],
		];
	}

	#[DataProvider('checksumCases')]
	public function testIsValidChecksTheMod97Checksum(string $iban, bool $expected): void {
		$this->assertSame($expected, Iban::isValid($iban));
	}

	public function testSepaCountriesFollowTheEpcList(): void {
		$this->assertTrue(Iban::isSepa('DE89370400440532013000'));
		$this->assertTrue(Iban::isSepa('CH9300762011623852957'));
		$this->assertTrue(Iban::isSepa('GB29NWBK60161331926819'));
		$this->assertFalse(Iban::isSepa('BR1800360305000010009795493C1'));
	}

	public function testMaskKeepsOnlyCountryCheckDigitsAndLastFour(): void {
		$masked = Iban::mask('DE89370400440532013000');

		$this->assertSame('DE89 •••• 3000', $masked);
		$this->assertStringNotContainsString('3704004405320', str_replace(' ', '', $masked));
	}

	/** @return array<string, array{string, bool}> */
	public static function bicCases(): array {
		return [
			'8 chars' => ['COBADEFF', true],
			'11 chars' => ['COBADEFFXXX', true],
			'lowercase is normalized' => ['cobadeffxxx', true],
			'9 chars' => ['COBADEFFX', false],
			'digit in bank code' => ['C0BADEFF', false],
		];
	}

	#[DataProvider('bicCases')]
	public function testIsValidBic(string $bic, bool $expected): void {
		$this->assertSame($expected, Iban::isValidBic($bic));
	}

	/** @return array<string, array{string, bool}> */
	public static function creditorIdCases(): array {
		return [
			'Bundesbank test id' => ['DE98ZZZ09999999999', true],
			'business code is not part of the checksum' => ['DE98ABC09999999999', true],
			'lowercase and spaces are normalized' => [' de98 zzz 0999 9999 999 ', true],
			'wrong check digits' => ['DE97ZZZ09999999999', false],
			'German id must have 18 characters' => ['DE98ZZZ0999999999', false],
			'German national part has digits only' => ['DE' . self::germanCheck('0999999999A') . 'ZZZ0999999999A', false],
			'umlaut in business code' => ['DE98ZÄZ09999999999', false],
			'missing business code' => ['DE9809999999999', false],
			'empty' => ['', false],
			'longer than 35' => ['NL' . str_repeat('1', 34), false],
		];
	}

	#[DataProvider('creditorIdCases')]
	public function testCreditorIdChecksumFollowsIso7064WithoutTheBusinessCode(string $id, bool $expected): void {
		$this->assertSame($expected, Iban::isValidCreditorId($id));
	}

	public function testCreditorIdOfAnotherCountryIsCheckedByChecksumOnly(): void {
		$national = 'K123456789';
		$digits = '';
		foreach (str_split($national . 'NL00') as $ch) {
			$digits .= ctype_alpha($ch) ? (string)(ord($ch) - 55) : $ch;
		}
		$remainder = 0;
		foreach (str_split($digits) as $d) {
			$remainder = ($remainder * 10 + (int)$d) % 97;
		}
		$check = 98 - $remainder;
		$id = sprintf('NL%02dZZZ%s', $check, $national);

		$this->assertTrue(Iban::isValidCreditorId($id));
	}

	/** Check digits that are right for the given national part, so only the digits-only rule can reject it. */
	private static function germanCheck(string $national): string {
		$digits = '';
		foreach (str_split($national . 'DE00') as $ch) {
			$digits .= ctype_alpha($ch) ? (string)(ord($ch) - 55) : $ch;
		}
		$remainder = 0;
		foreach (str_split($digits) as $d) {
			$remainder = ($remainder * 10 + (int)$d) % 97;
		}
		return sprintf('%02d', 98 - $remainder);
	}

	public function testNormalizeCreditorId(): void {
		$this->assertSame('DE98ZZZ09999999999', Iban::normalizeCreditorId(' de98 zzz 09999999999 '));
	}

	public function testDocumentMaskKeepsTheLengthAndIsPlainAscii(): void {
		$masked = Iban::maskForDocument('DE89 3704 0044 0532 0130 00');

		$this->assertSame('DE89XXXXXXXXXXXXXX3000', $masked);
		$this->assertSame(22, strlen($masked));
		$this->assertMatchesRegularExpression('/^[A-Z0-9]+$/', $masked);
	}

	public function testDisplayMaskOfADocumentMaskEqualsTheMandateMask(): void {
		$this->assertSame(Iban::mask('DE89370400440532013000'), Iban::mask(Iban::maskForDocument('DE89370400440532013000')));
	}
}
