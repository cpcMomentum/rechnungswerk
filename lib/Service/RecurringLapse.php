<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTime;
use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Db\RecurringMapper;
use OCP\IAppConfig;
use OCP\IDBConnection;

/** Occurrences missed without the feature flag are dropped, unlike those missed because cron did not run. */
class RecurringLapse {

	public const K_LAPSED = 'recurring_lapsed';

	public function __construct(
		private readonly IAppConfig $appConfig,
		private readonly RecurringMapper $mapper,
		private readonly RecurringSchedule $schedule,
		private readonly CompanyClock $clock,
		private readonly IDBConnection $db,
	) {
	}

	public function remember(): void {
		if (!$this->isMarked()) {
			$this->appConfig->setValueBool(Application::APP_ID, self::K_LAPSED, true);
		}
	}

	/** Call with the flag back and outside a transaction, before anything reads or changes a schedule. */
	public function settle(): void {
		if (!$this->isMarked()) {
			return;
		}
		foreach ($this->mapper->findOverdue($this->clock->latestToday()) as $overdue) {
			$today = $this->clock->today($overdue->getCompanyId());
			if ($overdue->getNextRunDate() >= $today) {
				continue;
			}
			$this->db->beginTransaction();
			try {
				$series = $this->mapper->findForUpdate((int)$overdue->getId());
				if ($series !== null && $series->getStatus() !== Recurring::STATUS_ENDED) {
					$this->schedule->skipPast($series, $today);
					$series->setUpdatedAt(new DateTime()); // tz-ok: Zeitstempel
					$this->mapper->update($series);
				}
				$this->db->commit();
			} catch (\Throwable $e) {
				$this->db->rollBack();
				throw $e;
			}
		}
		$this->appConfig->deleteKey(Application::APP_ID, self::K_LAPSED);
	}

	private function isMarked(): bool {
		return $this->appConfig->getValueBool(Application::APP_ID, self::K_LAPSED, false);
	}
}
