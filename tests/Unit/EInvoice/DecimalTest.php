<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\EInvoice;

use OCA\Rechnungswerk\Service\EInvoice\Decimal;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class DecimalTest extends TestCase {

	/** @return array<string, array{0: ?string, 1: ?int}> */
	public static function cents(): array {
		return [
			'two decimals' => ['238.00', 23800],
			'no decimals' => ['10', 1000],
			'one decimal' => ['7.5', 750],
			'negative' => ['-200.00', -20000],
			'plus sign' => ['+1.05', 105],
			'whitespace' => [" 12.34\n", 1234],
			'trailing zeros beyond scale' => ['1.2300', 123],
			'three significant decimals' => ['1.234', null],
			'comma' => ['1,50', null],
			'text' => ['abc', null],
			'empty' => ['', null],
			'null' => [null, null],
			'trailing point' => ['80.', 8000],
			'leading point' => ['.5', 50],
			'only a point' => ['.', null],
			'thirteen digits' => ['1234567890123', null],
			'too many digits' => ['12345678901234567', null],
		];
	}

	#[DataProvider('cents')]
	public function testToCents(?string $raw, ?int $expected): void {
		$this->assertSame($expected, Decimal::toCents($raw));
	}

	public function testToBasisPoints(): void {
		$this->assertSame(1900, Decimal::toBasisPoints('19.00'));
		$this->assertSame(750, Decimal::toBasisPoints('7.5'));
		$this->assertSame(0, Decimal::toBasisPoints('0'));
		$this->assertNull(Decimal::toBasisPoints('19.125'));
	}

	public function testNormalize(): void {
		$this->assertSame('2', Decimal::normalize('2.0000'));
		$this->assertSame('0.3456', Decimal::normalize('0.3456'));
		$this->assertSame('-1.5', Decimal::normalize('-1.50'));
		$this->assertSame('100', Decimal::normalize('100'));
		$this->assertNull(Decimal::normalize('x'));
	}

	public function testFractionDigits(): void {
		$this->assertSame(2, Decimal::fractionDigits('1.00'));
		$this->assertSame(0, Decimal::fractionDigits('1'));
		$this->assertSame(4, Decimal::fractionDigits('1.2345'));
		$this->assertNull(Decimal::fractionDigits('a'));
	}
}
