<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use InvalidArgumentException;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItem;

/** Restrechnung (UStAE 14.8 Abs. 11): received advances are deducted net, VAT is only shown on the remainder. */
final class ProgressBilling {

	/** Keeps the products in allocate() within 64 bits. */
	public const MAX_CENTS = 3_000_000_000;

	/**
	 * Spread the net amount of an advance over the tax rates of the order.
	 *
	 * @param list<array{rateBp: int, netCents: int}> $orderGroups
	 * @return list<array{rateBp: int, netCents: int}>
	 * @throws InvalidArgumentException
	 */
	public static function splitNet(array $orderGroups, int $netCents): array {
		$weights = array_map(static fn (array $group): int => (int)$group['netCents'], $orderGroups);
		if ($netCents < 1 || $netCents > array_sum($weights)) {
			throw new InvalidArgumentException('The advance must be positive and within the order total.');
		}
		$parts = [];
		foreach (self::allocate($netCents, $weights) as $i => $share) {
			if ($share > 0) {
				$parts[] = ['rateBp' => (int)$orderGroups[$i]['rateBp'], 'netCents' => $share];
			}
		}
		return $parts;
	}

	/**
	 * What is still to be billed per tax rate; negative when the invoices exceed the order.
	 *
	 * @param list<Invoice> $advances
	 * @return list<array{rateBp: int, netCents: int}>
	 */
	public static function remaining(Invoice $order, array $advances): array {
		$net = [];
		foreach ($order->getTaxBreakdownArray() as $group) {
			$net[(int)$group['rateBp']] = (int)$group['netCents'];
		}
		foreach ($advances as $advance) {
			if (!$advance->isAdvance()) {
				continue;
			}
			foreach ($advance->getTaxBreakdownArray() as $group) {
				$net[(int)$group['rateBp']] = ($net[(int)$group['rateBp']] ?? 0) - (int)$group['netCents'];
			}
		}
		$groups = [];
		foreach ($net as $rateBp => $cents) {
			$groups[] = ['rateBp' => $rateBp, 'netCents' => $cents];
		}
		return $groups;
	}

	/** @param Invoice[] $invoices of one order */
	public static function settledBy(array $invoices): ?Invoice {
		foreach ($invoices as $invoice) {
			if ($invoice->isFinalInvoice() && $invoice->getStatus() === Invoice::STATUS_COMMITTED) {
				return $invoice;
			}
		}
		return null;
	}

	/**
	 * Net and tax per rate of the money received; received_cents is null when the advance was paid in full.
	 *
	 * @return list<array{rateBp: int, netCents: int, taxCents: int}>
	 * @throws InvalidArgumentException
	 */
	public static function received(Invoice $advance): array {
		if ($advance->getPaidAt() === null) {
			throw new InvalidArgumentException('An unpaid advance has not been received.');
		}
		if ((int)$advance->getRoundingAdjustmentCents() !== 0) {
			throw new InvalidArgumentException('An advance must not carry a rounding adjustment.');
		}
		$invoiced = array_map(static fn (array $group): array => [
			'rateBp' => (int)$group['rateBp'],
			'netCents' => (int)$group['netCents'],
			'taxCents' => (int)$group['taxCents'],
		], $advance->getTaxBreakdownArray());
		$total = (int)$advance->getTotalCents();
		$received = $advance->getReceivedCents() ?? $total;
		if ($received < 1 || $received > $total) {
			throw new InvalidArgumentException('The received amount must be positive and within the invoiced total.');
		}
		$gross = array_map(static fn (array $group): int => $group['netCents'] + $group['taxCents'], $invoiced);
		self::assertSplittable($gross);
		if ($received === $total) {
			return array_values(array_filter($invoiced, static fn (array $group): bool => $group['netCents'] !== 0));
		}

		$parts = [];
		foreach (self::allocate($received, $gross) as $i => $share) {
			if ($share === 0) {
				continue;
			}
			$rateBp = $invoiced[$i]['rateBp'];
			$net = $advance->isTaxExempt() ? $share : (int)round($share * 10000 / (10000 + $rateBp));
			$parts[] = ['rateBp' => $rateBp, 'netCents' => $net, 'taxCents' => $share - $net];
		}
		return $parts;
	}

	/**
	 * The lines that deduct one advance from the final invoice, one per tax rate.
	 *
	 * @return list<InvoiceItem>
	 * @throws InvalidArgumentException
	 */
	public static function deductionItems(Invoice $advance, int $sortOrder): array {
		if (!$advance->isAdvance() || $advance->getStatus() !== Invoice::STATUS_COMMITTED) {
			throw new InvalidArgumentException('Only a committed advance invoice can be deducted.');
		}
		$inFull = in_array($advance->getReceivedCents(), [null, $advance->getTotalCents()], true);
		$label = ($inFull ? 'Abzüglich ' : 'Abzüglich erhaltene Zahlung auf ')
			. 'Abschlagsrechnung ' . $advance->getNumber() . ' vom ' . $advance->getIssueDate()?->format('d.m.Y');
		$items = [];
		foreach (self::received($advance) as $part) {
			$item = new InvoiceItem();
			$item->setName($label);
			$item->setQuantity('-1');
			$item->setUnitCode(InvoiceItem::UNIT_PIECE);
			$item->setUnitPriceE4($part['netCents'] * 100);
			$item->setTaxRateBp($part['rateBp']);
			$item->setLineTotalCents(-$part['netCents']);
			$item->setSortOrder($sortOrder++);
			$item->setAdvanceInvoiceId((int)$advance->getId());
			$item->setAdvanceNumber($advance->getNumber());
			$item->setAdvanceDate($advance->getIssueDate());
			$items[] = $item;
		}
		return $items;
	}

	/**
	 * Largest remainder method: the shares always add up to the amount.
	 *
	 * @param list<int> $weights
	 * @return list<int>
	 * @throws InvalidArgumentException
	 */
	private static function allocate(int $amount, array $weights): array {
		self::assertSplittable($weights);
		$sum = array_sum($weights);
		$shares = [];
		$remainders = [];
		foreach ($weights as $i => $weight) {
			$shares[$i] = intdiv($amount * $weight, $sum);
			$remainders[$i] = ($amount * $weight) % $sum;
		}
		arsort($remainders);
		foreach (array_slice(array_keys($remainders), 0, $amount - array_sum($shares)) as $i) {
			$shares[$i]++;
		}
		return $shares;
	}

	/**
	 * @param list<int> $amounts
	 * @throws InvalidArgumentException
	 */
	private static function assertSplittable(array $amounts): void {
		$sum = array_sum($amounts);
		if ($sum < 1 || $sum > self::MAX_CENTS || min($amounts) < 0) {
			throw new InvalidArgumentException('Amounts per tax rate must not be negative and must stay within the supported range.');
		}
	}
}
