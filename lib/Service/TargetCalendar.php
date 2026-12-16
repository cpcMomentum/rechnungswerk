<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTimeImmutable;
use DateTimeInterface;

/** TARGET closing days per ECB decision of 14 Dec 2000; Easter computed here, so ext-calendar is not needed. */
class TargetCalendar {

	private const FIXED_CLOSING_DAYS = ['01-01', '05-01', '12-25', '12-26'];

	public static function easterSunday(int $year): DateTimeImmutable {
		$a = $year % 19;
		$b = intdiv($year, 100);
		$c = $year % 100;
		$h = (19 * $a + $b - intdiv($b, 4) - intdiv($b - intdiv($b + 8, 25) + 1, 3) + 15) % 30;
		$l = (32 + 2 * ($b % 4) + 2 * intdiv($c, 4) - $h - $c % 4) % 7;
		$m = intdiv($a + 11 * $h + 22 * $l, 451);
		$month = intdiv($h + $l - 7 * $m + 114, 31);
		$day = ($h + $l - 7 * $m + 114) % 31 + 1;
		return new DateTimeImmutable(sprintf('%04d-%02d-%02d', $year, $month, $day));
	}

	public function isBusinessDay(DateTimeInterface $date): bool {
		if ((int)$date->format('N') >= 6 || in_array($date->format('m-d'), self::FIXED_CLOSING_DAYS, true)) {
			return false;
		}
		$easter = self::easterSunday((int)$date->format('Y'));
		$day = $date->format('Y-m-d');
		return $day !== $easter->modify('-2 days')->format('Y-m-d') && $day !== $easter->modify('+1 day')->format('Y-m-d');
	}

	/** The date itself when it is a business day, else the next one; always at midnight. */
	public function onOrAfter(DateTimeInterface $date): DateTimeImmutable {
		$day = DateTimeImmutable::createFromInterface($date)->setTime(0, 0);
		while (!$this->isBusinessDay($day)) {
			$day = $day->modify('+1 day');
		}
		return $day;
	}

	/** A closing day counts as the next business day, as the bank only processes the file then. */
	public function addBusinessDays(DateTimeInterface $from, int $days): DateTimeImmutable {
		$day = $this->onOrAfter($from);
		for ($added = 0; $added < $days;) {
			$day = $day->modify('+1 day');
			if ($this->isBusinessDay($day)) {
				$added++;
			}
		}
		return $day;
	}
}
