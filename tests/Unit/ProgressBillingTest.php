<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use InvalidArgumentException;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItem;
use OCA\Rechnungswerk\Service\InvoiceCalculator;
use OCA\Rechnungswerk\Service\ProgressBilling;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class ProgressBillingTest extends TestCase {

	/** @param array<int, int> $netByRate */
	private static function advance(array $netByRate, ?int $receivedCents = null, bool $exempt = false): Invoice {
		$lines = [];
		foreach ($netByRate as $rateBp => $netCents) {
			$lines[] = ['taxRateBp' => $rateBp, 'lineTotalCents' => $netCents];
		}
		$totals = InvoiceCalculator::computeTotals($lines, $exempt);
		$advance = new Invoice();
		$advance->setId(5);
		$advance->setInvoiceType(Invoice::TYPE_INVOICE);
		$advance->setStatus(Invoice::STATUS_COMMITTED);
		$advance->setBillingKind(Invoice::BILLING_PARTIAL);
		$advance->setNumber('RE-2026-0005');
		$advance->setIssueDate(new DateTime('2026-05-16'));
		$advance->setPaidAt(new DateTime('2026-05-20'));
		$advance->setSmallBusiness($exempt ? 1 : 0);
		$advance->setSubtotalCents($totals['subtotalCents']);
		$advance->setTotalCents($totals['totalCents']);
		$advance->setTaxBreakdown(json_encode($totals['taxBreakdown'], JSON_THROW_ON_ERROR));
		$advance->setReceivedCents($receivedCents);
		return $advance;
	}

	public function testAdvanceNetIsSplitOverTheTaxRatesOfTheOrder(): void {
		$order = [
			['rateBp' => 700, 'netCents' => 100000],
			['rateBp' => 1900, 'netCents' => 200000],
		];

		$this->assertSame([
			['rateBp' => 700, 'netCents' => 33333],
			['rateBp' => 1900, 'netCents' => 66667],
		], ProgressBilling::splitNet($order, 100000));
	}

	public function testSplitNeverLosesACent(): void {
		$order = [
			['rateBp' => 0, 'netCents' => 3333],
			['rateBp' => 700, 'netCents' => 3333],
			['rateBp' => 1900, 'netCents' => 3334],
		];
		foreach ([1, 2, 99, 1000, 9999] as $net) {
			$this->assertSame($net, array_sum(array_column(ProgressBilling::splitNet($order, $net), 'netCents')));
		}
	}

	public function testRatesWithoutAShareAreLeftOut(): void {
		$order = [['rateBp' => 700, 'netCents' => 0], ['rateBp' => 1900, 'netCents' => 5000]];

		$this->assertSame([['rateBp' => 1900, 'netCents' => 1000]], ProgressBilling::splitNet($order, 1000));
	}

	/** @return array<string, array{0: list<array{rateBp: int, netCents: int}>, 1: int}> */
	public static function impossibleSplits(): array {
		$order = [['rateBp' => 1900, 'netCents' => 5000]];
		return [
			'zero' => [$order, 0],
			'negative' => [$order, -1],
			'more than the order' => [$order, 5001],
			'negative tax group' => [[['rateBp' => 700, 'netCents' => -100], ['rateBp' => 1900, 'netCents' => 5000]], 1000],
			'empty order' => [[], 100],
		];
	}

	/** @param list<array{rateBp: int, netCents: int}> $order */
	#[DataProvider('impossibleSplits')]
	public function testImpossibleSplitIsRefused(array $order, int $net): void {
		$this->expectException(InvalidArgumentException::class);
		ProgressBilling::splitNet($order, $net);
	}

	public function testFullyPaidAdvanceIsReceivedAsInvoiced(): void {
		$this->assertSame([
			['rateBp' => 700, 'netCents' => 10000, 'taxCents' => 700],
			['rateBp' => 1900, 'netCents' => 20000, 'taxCents' => 3800],
		], ProgressBilling::received(self::advance([700 => 10000, 1900 => 20000])));
	}

	public function testPartlyPaidAdvanceCountsWithTheMoneyReceived(): void {
		$this->assertSame(
			[['rateBp' => 1900, 'netCents' => 168067, 'taxCents' => 31933]],
			ProgressBilling::received(self::advance([1900 => 180000], 200000)),
		);
	}

	public function testPartPaymentOverTwoRatesAddsUpToTheMoneyReceived(): void {
		$this->assertSame([
			['rateBp' => 700, 'netCents' => 5000, 'taxCents' => 350],
			['rateBp' => 1900, 'netCents' => 10001, 'taxCents' => 1900],
		], ProgressBilling::received(self::advance([700 => 10000, 1900 => 20000], 17251)));
	}

	public function testExemptAdvanceHasNoTax(): void {
		$this->assertSame(
			[['rateBp' => 1900, 'netCents' => 5000, 'taxCents' => 0]],
			ProgressBilling::received(self::advance([1900 => 10000], 5000, true)),
		);
	}

	public function testUnpaidAdvanceCannotBeDeducted(): void {
		$advance = self::advance([1900 => 10000]);
		$advance->setPaidAt(null);

		$this->expectException(InvalidArgumentException::class);
		ProgressBilling::received($advance);
	}

	/** @return array<string, array{0: int}> */
	public static function impossiblePayments(): array {
		return ['nothing' => [0], 'negative' => [-1], 'more than invoiced' => [11901]];
	}

	#[DataProvider('impossiblePayments')]
	public function testImpossiblePaymentIsRefused(int $receivedCents): void {
		$this->expectException(InvalidArgumentException::class);
		ProgressBilling::received(self::advance([1900 => 10000], $receivedCents));
	}

	public function testDeductionIsOneNegativeLinePerTaxRate(): void {
		$items = ProgressBilling::deductionItems(self::advance([700 => 10000, 1900 => 20000]), 7);

		$this->assertCount(2, $items);
		$this->assertSame([-10000, -20000], array_map(static fn (InvoiceItem $i): int => $i->getLineTotalCents(), $items));
		$this->assertSame([700, 1900], array_map(static fn (InvoiceItem $i): int => $i->getTaxRateBp(), $items));
		$this->assertSame([7, 8], array_map(static fn (InvoiceItem $i): int => $i->getSortOrder(), $items));
		foreach ($items as $item) {
			$this->assertSame('-1', $item->getQuantity());
			$this->assertSame(5, $item->getAdvanceInvoiceId());
			$this->assertSame('RE-2026-0005', $item->getAdvanceNumber());
			$this->assertSame('2026-05-16', $item->getAdvanceDate()?->format('Y-m-d'));
			$this->assertSame('Abzüglich Abschlagsrechnung RE-2026-0005 vom 16.05.2026', $item->getName());
			$this->assertSame($item->getLineTotalCents(), InvoiceCalculator::lineTotalCents($item->getQuantity(), $item->getUnitPriceE4()));
		}
	}

	public function testOnlyACommittedAdvanceCanBeDeducted(): void {
		$advance = self::advance([1900 => 10000]);
		$advance->setBillingKind(null);

		$this->expectException(InvalidArgumentException::class);
		ProgressBilling::deductionItems($advance, 0);
	}

	public function testACancelledAdvanceCannotBeDeducted(): void {
		$advance = self::advance([1900 => 10000]);
		$advance->setStatus(Invoice::STATUS_CANCELLED);

		$this->expectException(InvalidArgumentException::class);
		ProgressBilling::deductionItems($advance, 0);
	}

	public function testAdvancesAndFinalInvoiceAddUpToTheOrder(): void {
		$paid = 0;
		$lines = [['taxRateBp' => 1900, 'lineTotalCents' => 1000001]];
		foreach ([self::advance([1900 => 333333]), self::advance([1900 => 333334], 300000), self::advance([1900 => 111111])] as $advance) {
			$paid += $advance->getReceivedCents() ?? $advance->getTotalCents();
			foreach (ProgressBilling::deductionItems($advance, 0) as $item) {
				$lines[] = ['taxRateBp' => $item->getTaxRateBp(), 'lineTotalCents' => $item->getLineTotalCents()];
			}
		}
		$order = InvoiceCalculator::computeTotals([['taxRateBp' => 1900, 'lineTotalCents' => 1000001]]);
		$final = InvoiceCalculator::computeTotals($lines);

		$this->assertLessThanOrEqual(3, abs($order['totalCents'] - $paid - $final['totalCents']), 'at most one cent of rounding per advance');
	}

	public function testPartlyPaidReverseChargeAdvanceIsDeductedInFull(): void {
		$advance = self::advance([1900 => 10000], 5000, true);
		$advance->setSmallBusiness(0);
		$advance->setSpecialTaxCase(Invoice::SPECIAL_TAX_REVERSE_CHARGE);

		$this->assertSame([['rateBp' => 1900, 'netCents' => 5000, 'taxCents' => 0]], ProgressBilling::received($advance));
	}

	public function testAdvanceWithARoundingAdjustmentIsRefused(): void {
		$advance = self::advance([1900 => 10000]);
		$advance->setRoundingAdjustmentCents(10);
		$advance->setTotalCents(11910);

		$this->expectException(InvalidArgumentException::class);
		ProgressBilling::received($advance);
	}

	public function testFullyPaidAdvanceWithANegativeTaxGroupIsRefused(): void {
		$this->expectException(InvalidArgumentException::class);
		ProgressBilling::received(self::advance([700 => -1000, 1900 => 20000]));
	}

	public function testTaxGroupsWithoutAnAmountAreNotDeducted(): void {
		$this->assertCount(1, ProgressBilling::deductionItems(self::advance([700 => 0, 1900 => 20000]), 0));
	}

	public function testAmountsBeyondTheCalculationLimitAreRefused(): void {
		$this->expectException(InvalidArgumentException::class);
		ProgressBilling::splitNet([['rateBp' => 1900, 'netCents' => 8000000000]], 4000000000);
	}

	public function testTheLargestSupportedAmountIsSplitExactly(): void {
		$limit = ProgressBilling::MAX_CENTS;

		$this->assertSame([['rateBp' => 1900, 'netCents' => $limit]], ProgressBilling::splitNet([['rateBp' => 1900, 'netCents' => $limit]], $limit));
	}

	public function testPartPaymentIsNamedOnTheDeduction(): void {
		$items = ProgressBilling::deductionItems(self::advance([1900 => 180000], 200000), 0);

		$this->assertSame('Abzüglich erhaltene Zahlung auf Abschlagsrechnung RE-2026-0005 vom 16.05.2026', $items[0]->getName());
	}
}
