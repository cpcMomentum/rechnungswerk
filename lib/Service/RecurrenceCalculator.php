<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTimeImmutable;
use DateTimeInterface;
use InvalidArgumentException;
use OCA\Rechnungswerk\Db\Recurring;

class RecurrenceCalculator {

	private const INTERVAL_MONTHS = [1, 3, 6, 12];

	public function runDate(DateTimeInterface $startDate, int $anchorDay, int $intervalMonths, int $index): DateTimeImmutable {
		$this->validateIntervalAndAnchor($intervalMonths, $anchorDay);
		if ($index < 0) {
			throw new InvalidArgumentException('Occurrence index must not be negative.');
		}

		$start = DateTimeImmutable::createFromInterface($startDate)->setTime(0, 0);
		if ($index === 0) {
			return $start;
		}

		$monthIndex = (int)$start->format('Y') * 12 + (int)$start->format('n') - 1 + $index * $intervalMonths;
		$year = intdiv($monthIndex, 12);
		$month = $monthIndex % 12 + 1;
		$firstOfMonth = new DateTimeImmutable(sprintf('%04d-%02d-01', $year, $month), $start->getTimezone());
		$day = min($anchorDay, (int)$firstOfMonth->format('t'));

		return new DateTimeImmutable(sprintf('%04d-%02d-%02d', $year, $month, $day), $start->getTimezone());
	}

	public function firstIndexOnOrAfter(DateTimeInterface $startDate, int $anchorDay, int $intervalMonths, DateTimeInterface $date): int {
		$this->validateIntervalAndAnchor($intervalMonths, $anchorDay);
		$start = DateTimeImmutable::createFromInterface($startDate)->setTime(0, 0);
		$today = DateTimeImmutable::createFromInterface($date)->setTime(0, 0);
		if ($this->runDate($start, $anchorDay, $intervalMonths, 0) >= $today) {
			return 0;
		}

		$startMonth = (int)$start->format('Y') * 12 + (int)$start->format('n') - 1;
		$todayMonth = (int)$today->format('Y') * 12 + (int)$today->format('n') - 1;
		$index = max(0, intdiv($todayMonth - $startMonth, $intervalMonths) - 1);
		while ($this->runDate($start, $anchorDay, $intervalMonths, $index) < $today) {
			$index++;
		}
		while ($index > 0 && $this->runDate($start, $anchorDay, $intervalMonths, $index - 1) >= $today) {
			$index--;
		}

		return $index;
	}

	public function isEnded(int $nextIndex, ?int $endCount, ?DateTimeInterface $endDate, DateTimeInterface $nextRunDate): bool {
		if ($nextIndex < 0) {
			throw new InvalidArgumentException('Occurrence index must not be negative.');
		}
		if ($endCount !== null && $endCount < 0) {
			throw new InvalidArgumentException('End count must not be negative.');
		}
		if ($endCount !== null && $nextIndex >= $endCount) {
			return true;
		}
		if ($endDate !== null) {
			$end = DateTimeImmutable::createFromInterface($endDate)->setTime(0, 0);
			$next = DateTimeImmutable::createFromInterface($nextRunDate)->setTime(0, 0);
			if ($next > $end) {
				return true;
			}
		}

		return false;
	}

	/**
	 * @return array{start: DateTimeImmutable, end: DateTimeImmutable}
	 */
	public function performancePeriod(DateTimeInterface $startDate, int $anchorDay, int $intervalMonths, int $index, string $billingMode, string $periodType): array {
		$this->validateIntervalAndAnchor($intervalMonths, $anchorDay);
		if ($index < 0) {
			throw new InvalidArgumentException('Occurrence index must not be negative.');
		}
		if (!in_array($billingMode, Recurring::BILLING_MODES, true)) {
			throw new InvalidArgumentException('Billing mode must be advance or arrears.');
		}
		if (!in_array($periodType, Recurring::PERIOD_TYPES, true)) {
			throw new InvalidArgumentException('Period type must be calendar or from_run.');
		}

		$run = $this->runDate($startDate, $anchorDay, $intervalMonths, $index);
		if ($periodType === Recurring::PERIOD_CALENDAR) {
			$first = $this->firstOfMonth($run);
			if ($billingMode === Recurring::BILLING_ADVANCE) {
				return [
					'start' => $first,
					'end' => $this->lastOfMonth($first->modify('+' . ($intervalMonths - 1) . ' months')),
				];
			}
			return [
				'start' => $first->modify('-' . $intervalMonths . ' months'),
				'end' => $this->lastOfMonth($first->modify('-1 month')),
			];
		}

		if ($billingMode === Recurring::BILLING_ADVANCE) {
			$next = $this->runDate($startDate, $anchorDay, $intervalMonths, $index + 1);
			return ['start' => $run, 'end' => $next->modify('-1 day')];
		}

		$previous = $index === 0
			? $this->computedRunDate($run, $anchorDay, $intervalMonths, -$intervalMonths)
			: $this->runDate($startDate, $anchorDay, $intervalMonths, $index - 1);
		return ['start' => $previous, 'end' => $run->modify('-1 day')];
	}

	private function firstOfMonth(DateTimeImmutable $date): DateTimeImmutable {
		return $date->modify('first day of this month')->setTime(0, 0);
	}

	private function lastOfMonth(DateTimeImmutable $date): DateTimeImmutable {
		return $date->modify('last day of this month')->setTime(0, 0);
	}

	private function computedRunDate(DateTimeImmutable $reference, int $anchorDay, int $intervalMonths, int $offsetMonths): DateTimeImmutable {
		$monthIndex = (int)$reference->format('Y') * 12 + (int)$reference->format('n') - 1 + $offsetMonths;
		$year = intdiv($monthIndex, 12);
		$month = $monthIndex % 12 + 1;
		$firstOfMonth = new DateTimeImmutable(sprintf('%04d-%02d-01', $year, $month), $reference->getTimezone());
		$day = min($anchorDay, (int)$firstOfMonth->format('t'));
		return new DateTimeImmutable(sprintf('%04d-%02d-%02d', $year, $month, $day), $reference->getTimezone());
	}

	private function validateIntervalAndAnchor(int $intervalMonths, int $anchorDay): void {
		if (!in_array($intervalMonths, self::INTERVAL_MONTHS, true)) {
			throw new InvalidArgumentException('Interval must be 1, 3, 6 or 12 months.');
		}
		if ($anchorDay < 1 || $anchorDay > 31) {
			throw new InvalidArgumentException('Anchor day must be between 1 and 31.');
		}
	}
}
