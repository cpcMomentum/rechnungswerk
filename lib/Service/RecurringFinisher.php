<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Db\RecurringMapper;
use OCA\Rechnungswerk\Db\RecurringRun;
use OCA\Rechnungswerk\Db\RecurringRunMapper;
use OCA\Rechnungswerk\Exception\CodedException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Notification\NotificationService;
use Psr\Log\LoggerInterface;

/** Commits and sends the draft of one occurrence. Each step is tried once; whatever fails or breaks off is left to a person. */
class RecurringFinisher {

	private const LEASE_SECONDS = 1200;

	public function __construct(
		private readonly InvoiceService $invoices,
		private readonly RecurringMapper $series,
		private readonly RecurringRunMapper $runs,
		private readonly NotificationService $notifications,
		private readonly LoggerInterface $logger,
	) {
	}

	/** @return array{status: string, handoverFailed: bool} */
	public function finish(Recurring $series, RecurringRun $run): array {
		$runId = (int)$run->getId();
		$invoiceId = (int)$run->getInvoiceId();
		try {
			$result = $this->invoices->commit($invoiceId);
			$handoverFailed = $result['datevMailSent'] === null || $result['archived'] === null;
		} catch (\Throwable $e) {
			$this->logger->error('RechnungsWerk: automatisches Festschreiben mit Fehler', ['invoice' => $invoiceId, 'exception' => $e]);
			if ($this->invoices->statusOf($invoiceId) !== Invoice::STATUS_COMMITTED) {
				$this->fail($series, $run, RecurringRun::STATUS_COMMITTING, RecurringRun::STATUS_COMMIT_FAILED, self::codeOf($e, ErrorCode::RECURRING_COMMIT_FAILED), self::reasonOf($e));
				return ['status' => RecurringRun::STATUS_COMMIT_FAILED, 'handoverFailed' => false];
			}
			if ($e instanceof IllegalStateException) {
				// Somebody else committed it first and decides about sending, too.
				$this->runs->advance($runId, RecurringRun::STATUS_COMMITTING, RecurringRun::STATUS_COMMITTED);
				return ['status' => RecurringRun::STATUS_COMMITTED, 'handoverFailed' => false];
			}
			$handoverFailed = true;
		}

		if ($series->getMode() !== Recurring::MODE_COMMIT_SEND) {
			$this->runs->advance($runId, RecurringRun::STATUS_COMMITTING, RecurringRun::STATUS_COMMITTED);
			return ['status' => RecurringRun::STATUS_COMMITTED, 'handoverFailed' => $handoverFailed];
		}
		// The claim comes before the mail: a crash in between leaves an unsent invoice, never a second mail.
		if (!$this->runs->advance($runId, RecurringRun::STATUS_COMMITTING, RecurringRun::STATUS_SENDING)) {
			return ['status' => RecurringRun::STATUS_COMMITTED, 'handoverFailed' => $handoverFailed];
		}
		try {
			$invoice = $this->invoices->get($invoiceId);
			$mail = RecurringMailText::render($series->getMailSubject(), $series->getMailBody(), $invoice);
			$this->invoices->sendToCustomer($invoiceId, (string)$invoice['recipientEmail'], $mail['subject'], $mail['body']);
		} catch (\Throwable $e) {
			$this->logger->error('RechnungsWerk: automatischer Versand gescheitert', ['invoice' => $invoiceId, 'exception' => $e]);
			$this->fail($series, $run, RecurringRun::STATUS_SENDING, RecurringRun::STATUS_SEND_FAILED, self::codeOf($e, ErrorCode::MAIL_SEND_FAILED), self::reasonOf($e));
			return ['status' => RecurringRun::STATUS_SEND_FAILED, 'handoverFailed' => $handoverFailed];
		}
		$this->runs->advance($runId, RecurringRun::STATUS_SENDING, RecurringRun::STATUS_SENT);
		return ['status' => RecurringRun::STATUS_SENT, 'handoverFailed' => $handoverFailed];
	}

	/** Closes runs whose process died. Nothing is repeated, because nobody knows how far it got. */
	public function closeInterrupted(): void {
		foreach ($this->runs->findStale(new \DateTime('-' . self::LEASE_SECONDS . ' seconds')) as $run) { // tz-ok: Zeitstempel
			$series = $this->series->find((int)$run->getRecurringId());
			if ($series === null) {
				continue;
			}
			if ($run->getStatus() === RecurringRun::STATUS_SENDING) {
				$this->fail($series, $run, RecurringRun::STATUS_SENDING, RecurringRun::STATUS_SEND_FAILED, ErrorCode::RECURRING_SEND_UNCLEAR);
				continue;
			}
			$status = $this->invoices->statusOf((int)$run->getInvoiceId());
			if ($status === null) {
				$this->runs->advance((int)$run->getId(), RecurringRun::STATUS_COMMITTING, RecurringRun::STATUS_COMMIT_FAILED, ErrorCode::RECURRING_INTERRUPTED);
			} elseif ($status === Invoice::STATUS_DRAFT) {
				$this->fail($series, $run, RecurringRun::STATUS_COMMITTING, RecurringRun::STATUS_COMMIT_FAILED, ErrorCode::RECURRING_INTERRUPTED);
			} elseif ($series->getMode() === Recurring::MODE_COMMIT_SEND) {
				$this->fail($series, $run, RecurringRun::STATUS_COMMITTING, RecurringRun::STATUS_SEND_FAILED, ErrorCode::RECURRING_INTERRUPTED);
			} else {
				$this->fail($series, $run, RecurringRun::STATUS_COMMITTING, RecurringRun::STATUS_COMMITTED, ErrorCode::RECURRING_INTERRUPTED);
			}
		}
	}

	private function fail(Recurring $series, RecurringRun $run, string $from, string $to, string $errorCode, string $reason = ''): void {
		if (!$this->runs->advance((int)$run->getId(), $from, $to, $errorCode)) {
			return;
		}
		$this->notifications->notifyRecurringInvoiceFailed(
			(string)$series->getOwnerUserId(), (int)$run->getInvoiceId(), (string)$series->getName(),
			(string)$run->getRunDate()?->format('Y-m-d'), $to, $errorCode, $reason,
		);
	}

	private static function codeOf(\Throwable $e, string $technical): string {
		return $e instanceof CodedException ? $e->getErrorCode() ?? ErrorCode::VALIDATION_FAILED : $technical;
	}

	/** Only our own messages are meant for users; anything else may name hosts or accounts. */
	private static function reasonOf(\Throwable $e): string {
		return $e instanceof CodedException ? $e->getMessage() : '';
	}
}
