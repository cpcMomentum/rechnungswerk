<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTimeImmutable;
use OCA\Rechnungswerk\Service\TargetCalendar;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class TargetCalendarTest extends TestCase {

	/** @return array<string, array{int, string}> */
	public static function easterSundays(): array {
		return [
			'2024' => [2024, '2024-03-31'],
			'2025' => [2025, '2025-04-20'],
			'2026' => [2026, '2026-04-05'],
			'2027' => [2027, '2027-03-28'],
			'2028' => [2028, '2028-04-16'],
			'2029' => [2029, '2029-04-01'],
			'2038' => [2038, '2038-04-25'],
			'earliest possible' => [2285, '2285-03-22'],
			'latest possible' => [2190, '2190-04-25'],
		];
	}

	#[DataProvider('easterSundays')]
	public function testEasterSunday(int $year, string $expected): void {
		$this->assertSame($expected, TargetCalendar::easterSunday($year)->format('Y-m-d'));
	}

	/** @return array<string, array{string}> ECB: TARGET closing days 2026 to 2028 besides weekends */
	public static function closingDays(): array {
		return [
			'2026 new year' => ['2026-01-01'],
			'2026 good friday' => ['2026-04-03'],
			'2026 easter monday' => ['2026-04-06'],
			'2026 labour day' => ['2026-05-01'],
			'2026 christmas' => ['2026-12-25'],
			'2026 boxing day' => ['2026-12-26'],
			'2027 good friday' => ['2027-03-26'],
			'2027 easter monday' => ['2027-03-29'],
			'2028 good friday' => ['2028-04-14'],
			'2028 easter monday' => ['2028-04-17'],
			'2028 labour day' => ['2028-05-01'],
			'saturday' => ['2026-12-19'],
			'sunday' => ['2026-12-20'],
		];
	}

	#[DataProvider('closingDays')]
	public function testClosingDays(string $date): void {
		$this->assertFalse((new TargetCalendar())->isBusinessDay(new DateTimeImmutable($date)));
	}

	/** @return array<string, array{string}> */
	public static function openDays(): array {
		return [
			'national holiday in Germany only' => ['2025-10-03'],
			'ascension day' => ['2026-05-14'],
			'whit monday' => ['2026-05-25'],
			'christmas eve' => ['2026-12-24'],
			'new year eve' => ['2026-12-31'],
			'maundy thursday' => ['2026-04-02'],
			'ordinary tuesday' => ['2026-12-15'],
		];
	}

	#[DataProvider('openDays')]
	public function testOpenDays(string $date): void {
		$this->assertTrue((new TargetCalendar())->isBusinessDay(new DateTimeImmutable($date)));
	}

	/** @return array<string, array{string, int, string}> */
	public static function additions(): array {
		return [
			'plain week' => ['2026-12-15', 2, '2026-12-17'],
			'over the weekend' => ['2026-12-18', 1, '2026-12-21'],
			'over christmas' => ['2026-12-24', 2, '2026-12-29'],
			'over easter 2027' => ['2027-03-25', 1, '2027-03-30'],
			'from a closing day' => ['2026-12-25', 1, '2026-12-29'],
			'zero days stays on a business day' => ['2026-12-15', 0, '2026-12-15'],
			'zero days from a closing day moves on' => ['2026-12-26', 0, '2026-12-28'],
		];
	}

	#[DataProvider('additions')]
	public function testAddBusinessDays(string $from, int $days, string $expected): void {
		$result = (new TargetCalendar())->addBusinessDays(new DateTimeImmutable($from . ' 15:30:00'), $days);

		$this->assertSame($expected, $result->format('Y-m-d'));
		$this->assertSame('00:00:00', $result->format('H:i:s'));
	}

	public function testOnOrAfterKeepsABusinessDayAndMovesAClosingDay(): void {
		$calendar = new TargetCalendar();

		$this->assertSame('2026-12-30', $calendar->onOrAfter(new DateTimeImmutable('2026-12-30'))->format('Y-m-d'));
		$this->assertSame('2027-01-04', $calendar->onOrAfter(new DateTimeImmutable('2027-01-01'))->format('Y-m-d'));
	}
}
