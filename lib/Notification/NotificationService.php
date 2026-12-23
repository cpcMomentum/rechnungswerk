<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Notification;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Service\RecurringSummary;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\IGroupManager;
use OCP\Notification\IManager as INotificationManager;
use Psr\Log\LoggerInterface;

class NotificationService {

	public function __construct(
		private readonly INotificationManager $notificationManager,
		private readonly IGroupManager $groupManager,
		private readonly ITimeFactory $timeFactory,
		private readonly LoggerInterface $logger,
	) {
	}

	/** Nur Nextcloud-Admins koennen den Schluessel eintragen, deshalb erinnern wir nur sie. */
	public function notifyAdminsAboutTrial(string $stage, int $trialEnd): void {
		foreach ($this->adminUserIds() as $userId) {
			try {
				$notification = $this->notificationManager->createNotification();
				$notification->setApp(Application::APP_ID)
					->setUser($userId)
					->setDateTime(new \DateTime('@' . $this->timeFactory->getTime()))
					->setObject(Notifier::OBJECT_TRIAL, $stage)
					->setSubject(Notifier::SUBJECT_TRIAL, ['stage' => $stage, 'trialEnd' => $trialEnd]);
				$this->notificationManager->notify($notification);
			} catch (\Throwable $e) {
				$this->logger->warning('RechnungsWerk: Erinnerung zum Testzeitraum nicht zugestellt', ['reason' => get_class($e) . ': ' . $e->getMessage()]);
			}
		}
	}

	/** An die Gruppe `admin` laut Vertrag; `until` ist das gemeldete Laufzeitende. */
	public function notifyAdminsAboutWerkPlusEnd(int $until): void {
		foreach ($this->adminUserIds() as $userId) {
			try {
				$notification = $this->notificationManager->createNotification();
				$notification->setApp(Application::APP_ID)
					->setUser($userId)
					->setDateTime(new \DateTime('@' . $this->timeFactory->getTime()))
					->setObject(Notifier::OBJECT_WERKPLUS_END, (string)$until)
					->setSubject(Notifier::SUBJECT_WERKPLUS_END, ['until' => $until]);
				$this->notificationManager->notify($notification);
			} catch (\Throwable $e) {
				$this->logger->warning('RechnungsWerk: Meldung zum Ende von WerkPlus nicht zugestellt', ['reason' => get_class($e) . ': ' . $e->getMessage()]);
			}
		}
	}

	public function notifyRecurringSummary(string $userId, RecurringSummary $summary): void {
		$this->notifyRecurring($userId, Notifier::OBJECT_RECURRING_SUMMARY, (string)$summary->invoiceIds[0], Notifier::SUBJECT_RECURRING_SUMMARY, [
			'invoiceId' => $summary->invoiceIds[0],
			'drafts' => $summary->drafts,
			'caughtUp' => $summary->caughtUp,
			'committed' => $summary->committed,
			'sent' => $summary->sent,
			'handoverFailed' => $summary->handoverFailed,
		]);
	}

	/** Committing or sending one occurrence failed; $reason is empty for technical errors. */
	public function notifyRecurringInvoiceFailed(string $userId, int $invoiceId, string $name, string $runDate, string $status, string $errorCode, string $reason): void {
		$this->notifyRecurring($userId, Notifier::OBJECT_RECURRING_INVOICE, (string)$invoiceId, Notifier::SUBJECT_RECURRING_INVOICE_FAILED, [
			'invoiceId' => $invoiceId,
			'name' => $name,
			'runDate' => $runDate,
			'status' => $status,
			'errorCode' => $errorCode,
			'reason' => $reason,
		]);
	}

	public function notifyRecurringDirectDebitReset(string $userId, int $invoiceId, string $name, string $runDate): void {
		$this->notifyRecurring($userId, Notifier::OBJECT_RECURRING_INVOICE, (string)$invoiceId, Notifier::SUBJECT_RECURRING_DIRECT_DEBIT_RESET, [
			'invoiceId' => $invoiceId,
			'name' => $name,
			'runDate' => $runDate,
		]);
	}

	public function notifyRecurringKeyRevoked(string $userId, int $invoiceId, string $name, string $runDate): void {
		$this->notifyRecurring($userId, Notifier::OBJECT_RECURRING_INVOICE, (string)$invoiceId, Notifier::SUBJECT_RECURRING_KEY_REVOKED, [
			'invoiceId' => $invoiceId,
			'name' => $name,
			'runDate' => $runDate,
		]);
	}

	public function notifyRecurringFailed(string $userId, int $recurringId, string $name, string $runDate, string $reason): void {
		$this->notifyRecurring($userId, Notifier::OBJECT_RECURRING, (string)$recurringId, Notifier::SUBJECT_RECURRING_FAILED, [
			'recurringId' => $recurringId,
			'name' => $name,
			'runDate' => $runDate,
			'reason' => $reason,
		]);
	}

	public function notifyAdminsAboutPausedSeries(int $recurringId, string $name): void {
		foreach ($this->adminUserIds() as $userId) {
			$this->notifyRecurring($userId, Notifier::OBJECT_RECURRING, (string)$recurringId, Notifier::SUBJECT_RECURRING_PAUSED, [
				'recurringId' => $recurringId,
				'name' => $name,
			]);
		}
	}

	/** @param array<string, int|string> $params */
	private function notifyRecurring(string $userId, string $objectType, string $objectId, string $subject, array $params): void {
		try {
			$notification = $this->notificationManager->createNotification();
			$notification->setApp(Application::APP_ID)
				->setUser($userId)
				->setDateTime(new \DateTime('@' . $this->timeFactory->getTime()))
				->setObject($objectType, $objectId)
				->setSubject($subject, $params);
			$this->notificationManager->notify($notification);
		} catch (\Throwable $e) {
			$this->logger->warning('RechnungsWerk: Meldung zu einer Serie nicht zugestellt', ['reason' => get_class($e) . ': ' . $e->getMessage()]);
		}
	}

	/** @return string[] */
	private function adminUserIds(): array {
		$adminGroup = $this->groupManager->get('admin');
		if ($adminGroup === null) {
			return [];
		}
		return array_map(static fn ($user) => $user->getUID(), $adminGroup->getUsers());
	}
}
