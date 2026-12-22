<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTime;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Db\RecurringMapper;
use OCA\Rechnungswerk\Db\RecurringRun;
use OCA\Rechnungswerk\Db\RecurringRunMapper;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Notification\NotificationService;
use OCP\DB\Exception as DbException;
use OCP\IDBConnection;
use OCP\IUserManager;
use Psr\Log\LoggerInterface;

/** Creates one draft per due occurrence; the run entry, the draft and the next date share one transaction. */
class RecurringRunner {

	public const MAX_PER_RUN = 50;

	public function __construct(
		private readonly RecurringMapper $mapper,
		private readonly RecurringRunMapper $runs,
		private readonly RecurringSchedule $schedule,
		private readonly RecurringDraftFactory $drafts,
		private readonly AuditService $audit,
		private readonly AuthContext $auth,
		private readonly PermissionService $permissions,
		private readonly IUserManager $users,
		private readonly EntitlementService $entitlements,
		private readonly RecurringLapse $lapse,
		private readonly NotificationService $notifications,
		private readonly CompanyClock $clock,
		private readonly IDBConnection $db,
		private readonly LoggerInterface $logger,
	) {
	}

	public function run(): void {
		if (!$this->entitlements->hasFeature('rw_recurring')) {
			$this->lapse->remember();
			return;
		}
		$this->lapse->settle();

		$today = $this->clock->today();
		$budget = self::MAX_PER_RUN;
		$skip = [];
		$created = [];
		// Each pass takes one occurrence per series, so a long backlog cannot starve the others.
		while ($budget > 0 && ($due = $this->mapper->findDue($today, $skip, $budget)) !== []) {
			foreach ($due as $series) {
				$owner = (string)$series->getOwnerUserId();
				try {
					if (!$this->ownerMayRun($owner)) {
						$skip[] = (int)$series->getId();
						$this->pause($series);
						continue;
					}
					$invoiceId = $this->auth->runAs($owner, fn (): ?int => $this->runNext((int)$series->getId(), $today));
					if ($invoiceId === null) {
						$skip[] = (int)$series->getId();
						continue;
					}
					$created[$owner][] = $invoiceId;
					$budget--;
				} catch (\Throwable $e) {
					$skip[] = (int)$series->getId();
					$this->recordFailure($series, $e);
				}
			}
		}

		foreach ($created as $owner => $invoiceIds) {
			$this->notifications->notifyRecurringDrafts((string)$owner, $invoiceIds);
		}
	}

	private function ownerMayRun(string $owner): bool {
		$user = $this->users->get($owner);
		return $user !== null && $user->isEnabled() && $this->permissions->hasAccess($owner);
	}

	/** @return ?int id of the draft, null when this occurrence is no longer ours to create */
	private function runNext(int $seriesId, DateTime $today): ?int {
		$index = null;
		$this->db->beginTransaction();
		try {
			$series = $this->mapper->findForUpdate($seriesId);
			$runDate = $series?->getNextRunDate();
			if ($series === null || $runDate === null || $runDate > $today || $series->getStatus() !== Recurring::STATUS_ACTIVE) {
				$this->db->rollBack();
				return null;
			}
			$index = (int)$series->getNextIndex();
			$invoice = null;
			if (!$this->runs->hasRun($seriesId, $index)) {
				$run = new RecurringRun();
				$run->setRecurringId($seriesId);
				$run->setRunDate($runDate);
				$run->setOccurrenceIndex($index);
				$run->setCatchUp($runDate < $today ? 1 : 0);
				$run->setStatus(RecurringRun::STATUS_CREATED);
				$run->setStatusAt(new DateTime()); // tz-ok: Zeitstempel
				$run = $this->runs->insert($run);
				$invoice = $this->drafts->create($series);
				$run->setInvoiceId((int)$invoice->getId());
				$this->runs->update($run);
				$this->audit->record(AuditEntry::RECURRING_CREATE, $invoice);
			}
			$this->schedule->moveTo($series, $index + 1);
			$series->setLastErrorCode(null);
			$series->setLastErrorAt(null);
			$this->mapper->update($series);
			if ($series->getStatus() === Recurring::STATUS_ENDED) {
				$this->audit->recordRecurring(AuditEntry::RECURRING_END, $series);
			}
			$this->db->commit();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->audit->discard();
			// Only a lost race is harmless; any other unique violation would otherwise block the series silently.
			if ($index !== null && $e instanceof DbException
				&& $e->getReason() === DbException::REASON_UNIQUE_CONSTRAINT_VIOLATION
				&& $this->runs->hasRun($seriesId, $index)) {
				return null;
			}
			throw $e;
		}
		$this->audit->flush();
		return $invoice === null ? null : (int)$invoice->getId();
	}

	private function pause(Recurring $series): void {
		$paused = $this->auth->runAs(null, fn (): bool => $this->change((int)$series->getId(), function (Recurring $current): bool {
			if ($current->getStatus() !== Recurring::STATUS_ACTIVE) {
				return false;
			}
			$current->setStatus(Recurring::STATUS_PAUSED);
			$current->setPauseReason(Recurring::PAUSE_OWNER_NO_ACCESS);
			$current->setUpdatedAt(new DateTime()); // tz-ok: Zeitstempel
			$this->audit->recordRecurring(AuditEntry::RECURRING_PAUSE, $current);
			return true;
		}));
		if ($paused) {
			$this->notifications->notifyAdminsAboutPausedSeries((int)$series->getId(), (string)$series->getName());
		}
	}

	private function recordFailure(Recurring $series, \Throwable $cause): void {
		$id = (int)$series->getId();
		$this->logger->error('RechnungsWerk: Entwurf einer Serie nicht angelegt', ['recurring' => $id, 'exception' => $cause]);
		$first = false;
		try {
			$this->change($id, static function (Recurring $current) use (&$first): bool {
				$first = $current->getLastErrorCode() === null;
				$current->setLastErrorCode(ErrorCode::RECURRING_RUN_FAILED);
				$current->setLastErrorAt(new DateTime()); // tz-ok: Zeitstempel
				return true;
			});
		} catch (\Throwable $e) {
			$this->logger->error('RechnungsWerk: Fehler an der Serie nicht vermerkt', ['recurring' => $id, 'exception' => $e]);
			return;
		}
		// The occurrence stays due and is retried every hour; only the first failure is worth a message.
		if ($first) {
			$this->notifications->notifyRecurringFailed((string)$series->getOwnerUserId(), $id, (string)$series->getName());
		}
	}

	/** @param callable(Recurring): bool $change returns whether to save */
	private function change(int $id, callable $change): bool {
		$this->db->beginTransaction();
		try {
			$series = $this->mapper->findForUpdate($id);
			$changed = $series !== null && $change($series);
			if ($changed) {
				$this->mapper->update($series);
			}
			$this->db->commit();
			$this->audit->flush();
			return $changed;
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->audit->discard();
			throw $e;
		}
	}
}
