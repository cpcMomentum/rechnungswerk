<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTime;
use OCA\Rechnungswerk\Db\ApiKeyMapper;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Db\RecurringMapper;
use OCA\Rechnungswerk\Db\RecurringRun;
use OCA\Rechnungswerk\Db\RecurringRunMapper;
use OCA\Rechnungswerk\Exception\CodedException;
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
		private readonly RecurringFinisher $finisher,
		private readonly AuditService $audit,
		private readonly AuthContext $auth,
		private readonly PermissionService $permissions,
		private readonly IUserManager $users,
		private readonly EntitlementService $entitlements,
		private readonly RecurringLapse $lapse,
		private readonly NotificationService $notifications,
		private readonly CompanyClock $clock,
		private readonly SettingsService $settings,
		private readonly ApiKeyMapper $apiKeys,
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
		$this->finisher->closeInterrupted();

		$latest = $this->clock->latestToday();
		$budget = self::MAX_PER_RUN;
		$skip = [];
		$summaries = [];
		// Each pass takes one occurrence per series, so a long backlog cannot starve the others.
		while ($budget > 0 && ($due = $this->mapper->findDue($latest, $skip, $budget)) !== []) {
			foreach ($due as $series) {
				$owner = (string)$series->getOwnerUserId();
				try {
					$today = $this->clock->today($series->getCompanyId());
					if ($series->getNextRunDate() > $today) {
						$skip[] = (int)$series->getId();
						continue;
					}
					if (!CompanyChoice::allowsNewDocuments($this->settings->getCompany($series->getCompanyId()), $this->entitlements)) {
						$skip[] = (int)$series->getId();
						$this->dropMissed($series, $today);
						continue;
					}
					if (!$this->ownerMayRun($owner)) {
						$skip[] = (int)$series->getId();
						$this->pause($series);
						continue;
					}
					$summary = $summaries[$owner] ??= new RecurringSummary();
					if (!$this->auth->runAs($owner, fn (): bool => $this->runNext((int)$series->getId(), $today, $summary))) {
						$skip[] = (int)$series->getId();
						continue;
					}
					$budget--;
				} catch (\Throwable $e) {
					$skip[] = (int)$series->getId();
					$this->recordFailure($series, $e);
				}
			}
		}

		foreach ($summaries as $owner => $summary) {
			if ($summary->invoiceIds !== []) {
				$this->notifications->notifyRecurringSummary((string)$owner, $summary);
			}
		}
	}

	/** What fell due while the company was locked is never caught up. */
	private function dropMissed(Recurring $series, DateTime $today): void {
		$this->change((int)$series->getId(), function (Recurring $current) use ($today): bool {
			if ($current->getStatus() !== Recurring::STATUS_ACTIVE || $current->getNextRunDate() === null || $current->getNextRunDate() >= $today) {
				return false;
			}
			$missed = $current->getNextRunDate()->format('Y-m-d');
			$this->schedule->skipPast($current, $today);
			$current->setUpdatedAt(new DateTime()); // tz-ok: Zeitstempel
			if ($current->getStatus() === Recurring::STATUS_ENDED) {
				$this->audit->recordRecurring(AuditEntry::RECURRING_END, $current);
			}
			$this->logger->warning('RechnungsWerk: Serientermine einer gesperrten oder archivierten Firma entfallen', ['recurring' => $current->getId(), 'from' => $missed]);
			return true;
		});
	}

	private function ownerMayRun(string $owner): bool {
		$user = $this->users->get($owner);
		return $user !== null && $user->isEnabled() && $this->permissions->hasAccess($owner);
	}

	/** @return bool false when this occurrence is no longer ours to create */
	private function runNext(int $seriesId, DateTime $today, RecurringSummary $summary): bool {
		$index = null;
		$run = null;
		$invoice = null;
		$automatic = false;
		$directDebitReset = false;
		$keyRevoked = false;
		$this->db->beginTransaction();
		try {
			$series = $this->mapper->findForUpdate($seriesId);
			$runDate = $series?->getNextRunDate();
			if ($series === null || $runDate === null || $runDate > $today || $series->getStatus() !== Recurring::STATUS_ACTIVE) {
				$this->db->rollBack();
				return false;
			}
			$index = (int)$series->getNextIndex();
			if (!$this->runs->hasRun($seriesId, $index)) {
				$caughtUp = $runDate < $today;
				// What was committed cannot be corrected, so a missed occurrence always waits for a person.
				$automatic = !$caughtUp && $series->getMode() !== Recurring::MODE_DRAFT;
				$keyRevoked = $automatic && $this->keyRevoked($series);
				$automatic = $automatic && !$keyRevoked;
				$run = new RecurringRun();
				$run->setRecurringId($seriesId);
				$run->setRunDate($runDate);
				$run->setOccurrenceIndex($index);
				$run->setCatchUp($caughtUp ? 1 : 0);
				$run->setStatus($automatic ? RecurringRun::STATUS_COMMITTING : RecurringRun::STATUS_CREATED);
				$run->setStatusAt(new DateTime()); // tz-ok: Zeitstempel
				$run = $this->runs->insert($run);
				$draft = $this->drafts->create($series);
				$invoice = $draft->invoice;
				if ($draft->directDebitReset) {
					$directDebitReset = true;
					$automatic = false;
					$run->setStatus(RecurringRun::STATUS_CREATED);
				}
				$run->setInvoiceId((int)$invoice->getId());
				$this->runs->update($run);
				$this->audit->record(AuditEntry::RECURRING_CREATE, $invoice);
				if ($automatic) {
					$this->audit->record(AuditEntry::RECURRING_AUTOMATIC, $invoice);
				}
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
			// Before the rollback, because the file index is rolled back with it.
			if ($invoice !== null) {
				$this->drafts->discard($invoice);
			}
			$this->db->rollBack();
			$this->audit->discard();
			// Only a lost race is harmless; any other unique violation would otherwise block the series silently.
			if ($index !== null && $e instanceof DbException
				&& $e->getReason() === DbException::REASON_UNIQUE_CONSTRAINT_VIOLATION
				&& $this->runs->hasRun($seriesId, $index)) {
				return false;
			}
			throw $e;
		}
		$this->audit->flush();
		if ($run === null) {
			return false;
		}
		$invoiceId = (int)$run->getInvoiceId();
		if ($directDebitReset) {
			$this->notifications->notifyRecurringDirectDebitReset(
				(string)$series->getOwnerUserId(), $invoiceId, (string)$series->getName(), (string)$run->getRunDate()?->format('Y-m-d'),
			);
		}
		if ($keyRevoked) {
			$this->notifications->notifyRecurringKeyRevoked(
				(string)$series->getOwnerUserId(), $invoiceId, (string)$series->getName(), (string)$run->getRunDate()?->format('Y-m-d'),
			);
		}
		if ($automatic) {
			$this->finish($series, $run, $summary);
		} else {
			$summary->addDraft($invoiceId, $run->getCatchUp() === 1 && $series->getMode() !== Recurring::MODE_DRAFT);
		}
		return true;
	}

	/** Nobody can vouch for what a revoked key set up, so a person has to look at the invoice. */
	private function keyRevoked(Recurring $series): bool {
		return $series->getApiKeyId() !== null && $this->apiKeys->isRevoked($series->getApiKeyId());
	}

	/** The draft exists by now, so an error here must not count as a failed occurrence; the run stays open and is closed later. */
	private function finish(Recurring $series, RecurringRun $run, RecurringSummary $summary): void {
		try {
			$result = $this->finisher->finish($series, $run);
			$summary->addFinished((int)$run->getInvoiceId(), $result['status'], $result['handoverFailed']);
		} catch (\Throwable $e) {
			$this->logger->error('RechnungsWerk: Serienrechnung nicht fertiggestellt', ['invoice' => $run->getInvoiceId(), 'exception' => $e]);
		}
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
			$this->notifications->notifyRecurringFailed(
				(string)$series->getOwnerUserId(), $id, (string)$series->getName(),
				(string)$series->getNextRunDate()?->format('Y-m-d'), $cause instanceof CodedException ? $cause->getMessage() : '',
			);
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
