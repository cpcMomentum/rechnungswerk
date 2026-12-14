<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Mcp;

use OCA\Rechnungswerk\Db\Product;
use OCA\Rechnungswerk\Mcp\InvoiceAccess;
use OCA\Rechnungswerk\Mcp\InvoiceWriter;
use OCA\Rechnungswerk\Service\NumberInput;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

/** Gegen den echten Parser des Service, nicht gegen eine Zeichenkette im Mock. */
class InvoiceWriterTest extends TestCase {

	/** @return array<string, array{0: string, 1: int}> */
	public static function prices(): array {
		return [
			'decimal' => ['1234.5', 12345000],
			'four decimals' => ['0.0005', 5],
			'integer' => ['100', 1000000],
			'thousand' => ['1000', 10000000],
		];
	}

	#[DataProvider('prices')]
	public function testPricesReachTheServiceParserUnchanged(string $input, int $e4): void {
		$row = $this->row(['name' => 'X', 'unit_price_net' => $input, 'tax_rate' => '19']);

		$this->assertSame($e4, NumberInput::parsePrice($row['unitPriceInput']));
	}

	/** @return array<string, array{0: string, 1: string}> */
	public static function quantities(): array {
		return [
			'decimal' => ['2.5', '2.5'],
			'negative' => ['-2.5', '-2.5'],
			'thousand' => ['1000', '1000'],
		];
	}

	#[DataProvider('quantities')]
	public function testQuantitiesReachTheServiceParserUnchanged(string $input, string $expected): void {
		$row = $this->row(['name' => 'X', 'quantity' => $input, 'unit_price_net' => '1', 'tax_rate' => '19']);

		$this->assertEquals((float)$expected, (float)NumberInput::parseQuantity($row['quantity']));
	}

	/** @return array<string, array{0: int}> */
	public static function productPrices(): array {
		return ['zero' => [0], 'tiny' => [5], 'large' => [1205000], 'nine digits' => [123456789]];
	}

	#[DataProvider('productPrices')]
	public function testProductPricesSurviveTheRoundTrip(int $e4): void {
		$row = $this->row(['product_id' => 3], $this->product($e4));

		$this->assertSame($e4, NumberInput::parsePrice($row['unitPriceInput']));
	}

	public function testGivenFieldsOverrideTheProduct(): void {
		$row = $this->row(['product_id' => 3, 'unit_price_net' => '80', 'unit' => 'Std.', 'tax_rate' => '7'], $this->product(955000));

		$this->assertSame(800000, NumberInput::parsePrice($row['unitPriceInput']));
		$this->assertSame('Std.', $row['unitLabel']);
		$this->assertSame(700, $row['taxRateBp']);
		$this->assertSame('Wartung', $row['name']);
		$this->assertSame(3, $row['productId']);
	}

	/** @return array<string, mixed> */
	private function row(array $item, ?Product $product = null): array {
		$access = $this->createStub(InvoiceAccess::class);
		$access->method('product')->willReturn($product);
		[$data, $errors] = (new InvoiceWriter($access))->toServiceData('vera', ['items' => [$item]]);
		$this->assertSame([], $errors);

		return $data['items'][0];
	}

	private function product(int $e4): Product {
		$product = new Product();
		$product->setId(3);
		$product->setName('Wartung');
		$product->setDefaultUnitCode('MON');
		$product->setDefaultUnitLabel('Monat');
		$product->setDefaultPriceE4($e4);
		$product->setDefaultTaxRateBp(1900);

		return $product;
	}
}
