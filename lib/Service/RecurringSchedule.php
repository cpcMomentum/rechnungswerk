<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTime;
use DateTimeInterface;
use OCA\Rechnungswerk\Db\Recurring;

/** Moves a series along its occurrences; the caller holds the row lock and persists. */
class RecurringSchedule {

	public function __construct(
		private readonly RecurrenceCalculator $calculator,
	) {
	}

	/** Sets the series to occurrence $index, or ends it when that occurrence lies past the agreed end. */
	public function moveTo(Recurring $series, int $index): void {
		$date = $this->calculator->runDate(
			$series->getStartDate(), $series->getAnchorDay(), $series->getIntervalMonths(), $index,
		);
		$series->setNextIndex($index);
		if ($this->calculator->isEnded($index, $series->getEndCount(), $series->getEndDate(), $date)) {
			$series->setStatus(Recurring::STATUS_ENDED);
			$series->setPauseReason(null);
			$series->setNextRunDate(null);
			return;
		}
		$series->setNextRunDate(DateTime::createFromInterface($date));
	}

	/** Moves to the first occurrence from $today on, never backwards. */
	public function skipPast(Recurring $series, DateTimeInterface $today): void {
		$this->moveTo($series, max((int)$series->getNextIndex(), $this->calculator->firstIndexOnOrAfter(
			$series->getStartDate(), $series->getAnchorDay(), $series->getIntervalMonths(), $today,
		)));
	}
}
