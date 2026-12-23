<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Db\RecurringRun;

/** What one run did for one owner. Failures are missing here because each gets its own message. */
final class RecurringSummary {

	/** @var list<int> */
	public array $invoiceIds = [];
	public int $drafts = 0;
	public int $caughtUp = 0;
	public int $committed = 0;
	public int $sent = 0;
	public int $handoverFailed = 0;

	public function addDraft(int $invoiceId, bool $caughtUp): void {
		$this->invoiceIds[] = $invoiceId;
		$this->drafts++;
		$this->caughtUp += $caughtUp ? 1 : 0;
	}

	public function addFinished(int $invoiceId, string $status, bool $handoverFailed): void {
		if ($status === RecurringRun::STATUS_COMMIT_FAILED) {
			return;
		}
		$this->invoiceIds[] = $invoiceId;
		$this->committed++;
		$this->sent += $status === RecurringRun::STATUS_SENT ? 1 : 0;
		$this->handoverFailed += $handoverFailed ? 1 : 0;
	}
}
