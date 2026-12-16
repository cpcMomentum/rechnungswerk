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
}
