<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTimeImmutable;
use DateTimeZone;
use InvalidArgumentException;
use OCA\Rechnungswerk\Service\RecurrenceCalculator;
use PHPUnit\Framework\TestCase;

class RecurrenceCalculatorTest extends TestCase {

	private RecurrenceCalculator $calculator;

	protected function setUp(): void {
		$this->calculator = new RecurrenceCalculator();
	}

	public function testS11MonthlyQuarterlyHalfYearlyAndYearlyIntervals(): void {
		$start = new DateTimeImmutable('2026-01-01', new DateTimeZone('Europe/Berlin'));

		$this->assertSame('2026-01-01', $this->calculator->runDate($start, 1, 1, 0)->format('Y-m-d'));
		$this->assertSame('2026-02-01', $this->calculator->runDate($start, 1, 1, 1)->format('Y-m-d'));
		$this->assertSame('2026-03-01', $this->calculator->runDate($start, 1, 1, 2)->format('Y-m-d'));
		$this->assertSame('2026-04-01', $this->calculator->runDate($start, 1, 3, 1)->format('Y-m-d'));
		$this->assertSame('2026-07-01', $this->calculator->runDate($start, 1, 6, 1)->format('Y-m-d'));
		$this->assertSame('2027-01-01', $this->calculator->runDate($start, 1, 12, 1)->format('Y-m-d'));
	}

	public function testS11MonthEndClampsWithoutDrift(): void {
		$start = new DateTimeImmutable('2026-01-31', new DateTimeZone('Europe/Berlin'));

		$this->assertSame('2026-02-28', $this->calculator->runDate($start, 31, 1, 1)->format('Y-m-d'));
		$this->assertSame('2026-03-31', $this->calculator->runDate($start, 31, 1, 2)->format('Y-m-d'));
		$this->assertSame('2026-04-30', $this->calculator->runDate($start, 31, 1, 3)->format('Y-m-d'));
	}

	public function testS11LeapYearAndAnchorDays(): void {
		$leapStart = new DateTimeImmutable('2028-01-31', new DateTimeZone('Europe/Berlin'));
		$start = new DateTimeImmutable('2026-01-30', new DateTimeZone('Europe/Berlin'));

		$this->assertSame('2028-02-29', $this->calculator->runDate($leapStart, 31, 1, 1)->format('Y-m-d'));
		$this->assertSame('2026-02-28', $this->calculator->runDate($start, 30, 1, 1)->format('Y-m-d'));
		$this->assertSame('2026-03-30', $this->calculator->runDate($start, 30, 1, 2)->format('Y-m-d'));
	}

	public function testS11PastStartFindsFirstFutureOccurrence(): void {
		$start = new DateTimeImmutable('2026-01-31', new DateTimeZone('Europe/Berlin'));
		$today = new DateTimeImmutable('2026-03-15', new DateTimeZone('Europe/Berlin'));

		$this->assertSame(2, $this->calculator->firstIndexOnOrAfter($start, 31, 1, $today));
		$this->assertSame(3, $this->calculator->firstIndexOnOrAfter($start, 31, 1, new DateTimeImmutable('2026-04-01', new DateTimeZone('Europe/Berlin'))));
	}

	public function testS11RunDateKeepsCompanyTimezoneAndMidnight(): void {
		$start = new DateTimeImmutable('2026-01-01 15:30:00', new DateTimeZone('Europe/Berlin'));
		$runDate = $this->calculator->runDate($start, 1, 1, 1);

		$this->assertSame('Europe/Berlin', $runDate->getTimezone()->getName());
		$this->assertSame('00:00:00', $runDate->format('H:i:s'));
	}

	public function testS11EndByCountOrDate(): void {
		$next = new DateTimeImmutable('2026-12-01', new DateTimeZone('Europe/Berlin'));

		$this->assertTrue($this->calculator->isEnded(12, 12, null, $next));
		$this->assertFalse($this->calculator->isEnded(11, 12, null, $next));
		$this->assertTrue($this->calculator->isEnded(12, null, new DateTimeImmutable('2026-11-30', new DateTimeZone('Europe/Berlin')), $next));
		$this->assertFalse($this->calculator->isEnded(12, null, $next, $next));
		$this->assertFalse($this->calculator->isEnded(12, null, null, $next));
	}

	public function testInvalidIntervalIsRejected(): void {
		$this->expectException(InvalidArgumentException::class);
		$this->calculator->runDate(new DateTimeImmutable('2026-01-01'), 1, 2, 1);
	}

	public function testInvalidAnchorDayIsRejected(): void {
		$this->expectException(InvalidArgumentException::class);
		$this->calculator->runDate(new DateTimeImmutable('2026-01-01'), 32, 1, 1);
	}

	public function testNegativeIndexIsRejected(): void {
		$this->expectException(InvalidArgumentException::class);
		$this->calculator->runDate(new DateTimeImmutable('2026-01-01'), 1, 1, -1);
	}

	public function testPerformancePeriodCalendarAdvanceCoversTheRunMonth(): void {
		$start = new DateTimeImmutable('2026-03-01', new DateTimeZone('Europe/Berlin'));
		$period = $this->calculator->performancePeriod($start, 1, 1, 0, 'advance', 'calendar');

		$this->assertSame('2026-03-01', $period['start']->format('Y-m-d'));
		$this->assertSame('2026-03-31', $period['end']->format('Y-m-d'));
	}

	public function testPerformancePeriodCalendarArrearsCoversThePreviousFullMonths(): void {
		$start = new DateTimeImmutable('2026-04-05', new DateTimeZone('Europe/Berlin'));
		$period = $this->calculator->performancePeriod($start, 5, 3, 0, 'arrears', 'calendar');

		$this->assertSame('2026-01-01', $period['start']->format('Y-m-d'));
		$this->assertSame('2026-03-31', $period['end']->format('Y-m-d'));
	}

	public function testPerformancePeriodCalendarAdvanceHandlesAllIntervals(): void {
		$start = new DateTimeImmutable('2026-03-01', new DateTimeZone('Europe/Berlin'));

		foreach ([1 => '2026-03-31', 3 => '2026-05-31', 6 => '2026-08-31', 12 => '2027-02-28'] as $interval => $end) {
			$period = $this->calculator->performancePeriod($start, 1, (int)$interval, 0, 'advance', 'calendar');
			$this->assertSame('2026-03-01', $period['start']->format('Y-m-d'));
			$this->assertSame($end, $period['end']->format('Y-m-d'));
		}
	}

	public function testPerformancePeriodCalendarAdvanceUsesFebruaryOfALeapYear(): void {
		$start = new DateTimeImmutable('2028-02-15', new DateTimeZone('Europe/Berlin'));
		$period = $this->calculator->performancePeriod($start, 15, 1, 0, 'advance', 'calendar');

		$this->assertSame('2028-02-01', $period['start']->format('Y-m-d'));
		$this->assertSame('2028-02-29', $period['end']->format('Y-m-d'));
	}

	public function testPerformancePeriodCalendarAdvanceUsesFebruaryOfANonLeapYear(): void {
		$start = new DateTimeImmutable('2026-02-15', new DateTimeZone('Europe/Berlin'));
		$period = $this->calculator->performancePeriod($start, 15, 1, 0, 'advance', 'calendar');

		$this->assertSame('2026-02-01', $period['start']->format('Y-m-d'));
		$this->assertSame('2026-02-28', $period['end']->format('Y-m-d'));
	}

	public function testPerformancePeriodCalendarArrearsCrossesTheYearBoundary(): void {
		$start = new DateTimeImmutable('2026-01-15', new DateTimeZone('Europe/Berlin'));
		$period = $this->calculator->performancePeriod($start, 15, 3, 0, 'arrears', 'calendar');

		$this->assertSame('2025-10-01', $period['start']->format('Y-m-d'));
		$this->assertSame('2025-12-31', $period['end']->format('Y-m-d'));
	}

	public function testPerformancePeriodFromRunAdvanceEndsBeforeTheNextRun(): void {
		$start = new DateTimeImmutable('2026-03-15', new DateTimeZone('Europe/Berlin'));
		$period = $this->calculator->performancePeriod($start, 15, 12, 0, 'advance', 'from_run');

		$this->assertSame('2026-03-15', $period['start']->format('Y-m-d'));
		$this->assertSame('2027-03-14', $period['end']->format('Y-m-d'));
	}

	public function testPerformancePeriodFromRunAdvanceCrossesTheYearBoundary(): void {
		$start = new DateTimeImmutable('2026-12-15', new DateTimeZone('Europe/Berlin'));
		$period = $this->calculator->performancePeriod($start, 15, 1, 0, 'advance', 'from_run');

		$this->assertSame('2026-12-15', $period['start']->format('Y-m-d'));
		$this->assertSame('2027-01-14', $period['end']->format('Y-m-d'));
	}

	public function testPerformancePeriodFromRunArrearsStartsAtThePreviousRun(): void {
		$start = new DateTimeImmutable('2026-01-05', new DateTimeZone('Europe/Berlin'));
		$period = $this->calculator->performancePeriod($start, 5, 3, 1, 'arrears', 'from_run');

		$this->assertSame('2026-01-05', $period['start']->format('Y-m-d'));
		$this->assertSame('2026-04-04', $period['end']->format('Y-m-d'));
	}

	public function testPerformancePeriodFromRunArrearsAtTheFirstRunUsesTheComputedPreviousDate(): void {
		$start = new DateTimeImmutable('2026-04-05', new DateTimeZone('Europe/Berlin'));
		$period = $this->calculator->performancePeriod($start, 5, 3, 0, 'arrears', 'from_run');

		$this->assertSame('2026-01-05', $period['start']->format('Y-m-d'));
		$this->assertSame('2026-04-04', $period['end']->format('Y-m-d'));
	}

	public function testPerformancePeriodClampsAnchorDaysAndKeepsMidnightTimezone(): void {
		$leap = new DateTimeImmutable('2028-01-31 14:00:00', new DateTimeZone('Europe/Berlin'));
		$period = $this->calculator->performancePeriod($leap, 31, 1, 1, 'advance', 'from_run');

		$this->assertSame('2028-02-29', $period['start']->format('Y-m-d'));
		$this->assertSame('2028-03-30', $period['end']->format('Y-m-d'));
		$this->assertSame('00:00:00', $period['start']->format('H:i:s'));
		$this->assertSame('Europe/Berlin', $period['start']->getTimezone()->getName());

		$period = $this->calculator->performancePeriod($leap, 29, 1, 1, 'advance', 'from_run');
		$this->assertSame('2028-02-29', $period['start']->format('Y-m-d'));

		$period = $this->calculator->performancePeriod($leap, 30, 1, 1, 'advance', 'from_run');
		$this->assertSame('2028-02-29', $period['start']->format('Y-m-d'));
	}

	public function testPerformancePeriodRejectsUnknownModes(): void {
		$start = new DateTimeImmutable('2026-03-01', new DateTimeZone('Europe/Berlin'));

		$this->expectException(InvalidArgumentException::class);
		$this->calculator->performancePeriod($start, 1, 1, 0, 'later', 'calendar');
	}

	public function testPerformancePeriodRejectsUnknownPeriodType(): void {
		$start = new DateTimeImmutable('2026-03-01', new DateTimeZone('Europe/Berlin'));

		$this->expectException(InvalidArgumentException::class);
		$this->calculator->performancePeriod($start, 1, 1, 0, 'advance', 'invoice');
	}
}
