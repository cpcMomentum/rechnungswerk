<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTime;
use DateTimeImmutable;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Mandate;
use OCA\Rechnungswerk\Db\MandateMapper;
use OCA\Rechnungswerk\Db\SepaBatch;
use OCA\Rechnungswerk\Db\SepaBatchMapper;
use OCA\Rechnungswerk\Db\SepaItem;
use OCA\Rechnungswerk\Db\SepaItemMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\IDBConnection;
use OCP\IL10N;
use OCP\IUserManager;
use OCP\Security\ICrypto;
use OCP\Security\ISecureRandom;
use Psr\Log\LoggerInterface;

/** SEPA batch files: every invoice and mandate is re-checked when the file is made, and an invoice never sits in two. */
class SepaBatchService {

	/** EPC: no submission earlier than 14 calendar days before the due date. */
	public const MAX_DAYS_AHEAD = 14;
	public const LIST_LIMIT = 100;
	public const RETURN_REASON_MAX = 140;

	/** The EEA; other SEPA countries need the debtor's town and country in the file (EPC SDD rulebook). */
	private const EEA = ['AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'HU', 'IE', 'IS', 'IT',
		'LI', 'LT', 'LU', 'LV', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK'];

	public function __construct(
		private readonly InvoiceMapper $invoiceMapper,
		private readonly MandateMapper $mandateMapper,
		private readonly SepaBatchMapper $batchMapper,
		private readonly SepaItemMapper $itemMapper,
		private readonly SettingsService $settingsService,
		private readonly ICrypto $crypto,
		private readonly CompanyClock $clock,
		private readonly TargetCalendar $calendar,
		private readonly Pain008Builder $builder,
		private readonly SepaFileStore $store,
		private readonly EntitlementService $entitlementService,
		private readonly AuditService $auditService,
		private readonly IDBConnection $db,
		private readonly ISecureRandom $random,
		private readonly ITimeFactory $timeFactory,
		private readonly IL10N $l10n,
		private readonly LoggerInterface $logger,
		private readonly IUserManager $userManager,
		private readonly InvoiceService $invoiceService,
	) {
	}

	/** @return array{until: string, earliestCollection: string, blocking: list<string>, items: list<array<string, mixed>>} */
	public function due(?string $until, mixed $companyId = null): array {
		$this->assertUnlocked();
		$settings = $this->company($companyId);
		$today = $this->today($settings->getId());
		$limit = $until === null || $until === '' ? $today->modify('+' . self::MAX_DAYS_AHEAD . ' days') : $this->parseDate($until);
		$earliest = $this->calendar->addBusinessDays($today, $settings->effectiveLeadDays());

		$latest = $this->latestCollection($today);
		$invoices = $this->invoiceMapper->findDirectDebitDue(new DateTime($limit->format('Y-m-d')), (int)$settings->getId());
		$mandates = $this->mandatesOf($invoices);
		$queued = $this->singleUseQueued($mandates);
		$items = [];
		foreach ($invoices as $invoice) {
			$mandate = $mandates[(int)$invoice->getMandateId()] ?? null;
			$collection = $this->collectionDate($invoice, $earliest);
			$problem = $this->mandateProblem($invoice, $mandate, $collection, $queued)
				?? ($collection->format('Y-m-d') > $latest ? 'TOO_EARLY' : null);
			$items[] = [
				'invoiceId' => (int)$invoice->getId(),
				'number' => $invoice->getNumber(),
				'recipientName' => $invoice->getRecipientName(),
				'totalCents' => (int)$invoice->getTotalCents(),
				'dueDate' => $invoice->getDueDate()?->format('Y-m-d'),
				'collectionDate' => $collection->format('Y-m-d'),
				'scheme' => $mandate?->getScheme() ?? $invoice->getSepaScheme(),
				'sequenceType' => $mandate?->sequenceType(),
				'mandateId' => $invoice->getMandateId(),
				'mandateReference' => $mandate?->getReference() ?? $invoice->getSepaMandateRef(),
				'problem' => $problem === null ? null : ['code' => $problem, 'message' => $this->problemText($problem)],
			];
		}

		return [
			'until' => $limit->format('Y-m-d'),
			'earliestCollection' => $earliest->format('Y-m-d'),
			'blocking' => $this->blocking($settings),
			'items' => $items,
		];
	}

	/** @return array{batch: array<string, mixed>, skipped: list<array{invoiceId: int, number: ?string, code: string, message: string}>} */
	public function create(array $invoiceIds, string $scheme, string $userId, mixed $companyId = null): array {
		$this->assertUnlocked();
		if (!in_array($scheme, Mandate::SCHEMES, true)) {
			throw $this->invalid($this->l10n->t('Die Lastschriftart muss CORE oder B2B sein.'));
		}
		$ids = $this->parseIds($invoiceIds);
		$settings = $this->company($companyId);
		$blocking = $this->blocking($settings);
		if ($blocking !== []) {
			throw $this->invalid(implode(' ', $blocking));
		}
		$today = $this->today($settings->getId());
		$earliest = $this->calendar->addBusinessDays($today, $settings->effectiveLeadDays());
		$latest = $this->latestCollection($today);
		$frozen = null;

		$this->db->beginTransaction();
		try {
			$skipped = [];
			$accepted = [];
			$usedSingle = [];
			// Invoices first, then mandates, each in ascending id order: overlapping requests never lock in a cycle.
			$invoices = [];
			foreach ($ids as $id) {
				$invoices[$id] = $this->lockInvoice($id);
			}
			$mandates = $this->lockMandates(array_map(
				static fn (Invoice $i): ?int => $i->getMandateId(),
				array_filter($invoices, static fn (?Invoice $i): bool => $i !== null),
			));
			foreach ($invoices as $id => $invoice) {
				if ($invoice === null) {
					$skipped[] = $this->skip($id, null, 'NOT_FOUND');
					continue;
				}
				$collection = $this->collectionDate($invoice, $earliest);
				$code = $this->invoiceProblem($invoice, $settings->getId());
				if ($code === null && $collection->format('Y-m-d') > $latest) {
					$code = 'TOO_EARLY';
				}
				$mandate = $invoice->getMandateId() !== null ? ($mandates[(int)$invoice->getMandateId()] ?? null) : null;
				if ($code === null) {
					$code = $this->mandateProblem($invoice, $mandate, $collection, $this->singleUseQueued($mandate !== null ? [(int)$mandate->getId() => $mandate] : []));
				}
				if ($code === null && $mandate?->getScheme() !== $scheme) {
					$code = 'SCHEME_MISMATCH';
				}
				if ($code === null && $this->singleUse($mandate) && isset($usedSingle[(int)$mandate?->getId()])) {
					$code = 'MANDATE_IN_OPEN_BATCH';
				}
				if ($code !== null || $mandate === null) {
					$skipped[] = $this->skip($id, $invoice->getNumber(), $code ?? 'MANDATE_MISSING');
					continue;
				}
				if ($this->singleUse($mandate)) {
					$usedSingle[(int)$mandate->getId()] = true;
				}
				$accepted[] = [$invoice, $mandate, $collection];
			}

			if ($accepted === []) {
				throw $this->invalid($this->l10n->t('Keine der gewählten Rechnungen lässt sich jetzt einziehen.'));
			}

			$batch = $this->storeBatch($scheme, $userId, $settings, $accepted, $today, $frozen);
			$this->db->commit();
		} catch (\Throwable $e) {
			// The file carries full IBANs; it goes first, so a failing rollback cannot leave it behind.
			if ($frozen !== null) {
				$this->store->delete($frozen);
			}
			$this->rollBack($e);
			throw $e;
		}
		$this->auditService->flush();

		return ['batch' => $batch->jsonSerialize(), 'skipped' => $skipped];
	}

	/** @return list<array<string, mixed>> newest first */
	public function list(mixed $companyId = null): array {
		$company = (int)$this->company($companyId)->getId();
		return array_map(fn (SepaBatch $b): array => $this->presentBatch($b), $this->batchMapper->findRecent(self::LIST_LIMIT, $company));
	}

	/** @return array<string, mixed> */
	public function get(int $id): array {
		$batch = $this->batchMapper->find($id) ?? throw $this->notFound();
		$today = $this->today($batch->getCompanyId());
		$items = [];
		foreach ($this->itemMapper->findByBatch($id) as $item) {
			$mandate = $this->mandateMapper->find($item->getMandateId());
			$items[] = $item->jsonSerialize() + [
				'mandateUsable' => $mandate !== null && $mandate->effectiveStatus($today) === Mandate::STATUS_ACTIVE,
			];
		}
		return $this->presentBatch($batch) + ['items' => $items];
	}

	/** @return array{filename: string, content: string} */
	public function file(int $id): array {
		$batch = $this->batchMapper->find($id) ?? throw $this->notFound();
		if ($batch->getStatus() === SepaBatch::STATUS_DISCARDED) {
			throw $this->stateInvalid($this->l10n->t('Eine verworfene Sammeldatei wird nicht mehr ausgeliefert.'));
		}
		$content = $this->store->read($batch->getMsgId(), $batch->getFileSha256());
		if ($content === null) {
			throw $this->notFound();
		}
		$this->auditService->recordSepaBatch('sepa_batch_download', (int)$batch->getId());
		return ['filename' => 'Lastschriften-' . $batch->getScheme() . '-' . $batch->getMsgId() . '.xml', 'content' => $content];
	}

	/** @return array{batch: array<string, mixed>, warnings: array<string, list<string>>} a final or one-off collection ends its mandate */
	public function submit(int $id, string $userId): array {
		$revoked = [];
		$this->db->beginTransaction();
		try {
			$batch = $this->openBatch($id);
			$today = $this->today($batch->getCompanyId());
			$items = $this->itemMapper->findByBatch($id);
			$invoices = [];
			foreach ($this->sortedIds(array_map(static fn (SepaItem $i): int => $i->getInvoiceId(), $items)) as $invoiceId) {
				$invoices[$invoiceId] = $this->lockInvoice($invoiceId);
			}
			$mandates = $this->lockMandates(array_map(static fn (SepaItem $i): int => $i->getMandateId(), $items));
			foreach ($items as $item) {
				$invoice = $invoices[$item->getInvoiceId()] ?? null;
				if ($invoice !== null && $invoice->getDebitStatus() === Invoice::DEBIT_SCHEDULED) {
					$invoice->setDebitStatus(Invoice::DEBIT_SUBMITTED);
					$this->invoiceMapper->update($invoice);
					$this->auditService->record(AuditEntry::DEBIT_SUBMITTED, $invoice);
				}
				$mandate = $mandates[$item->getMandateId()] ?? null;
				if ($mandate === null) {
					$revoked[] = $item->getMandateReference();
					continue;
				}
				if ($mandate->effectiveStatus($today) !== Mandate::STATUS_ACTIVE) {
					$revoked[] = $mandate->getReference();
				}
				$this->countCollection($mandate, $item);
			}
			$batch->setStatus(SepaBatch::STATUS_SUBMITTED);
			$batch->setSubmittedAt($this->timeFactory->getTime());
			$batch->setSubmittedBy($userId);
			$this->batchMapper->update($batch);
			$this->db->commit();
		} catch (\Throwable $e) {
			$this->rollBack($e);
			throw $e;
		}
		$this->auditService->flush();

		return ['batch' => $batch->jsonSerialize(), 'warnings' => $revoked === [] ? [] : ['revokedMandates' => array_values(array_unique($revoked))]];
	}

	/**
	 * A collection came back from the bank. The invoice is due again and a recorded payment is undone; the mandate
	 * stays as it is, because only the debtor revokes it. Needs no license, like finishing a file.
	 *
	 * @return array{invoiceId: int, number: ?string, debitStatus: string, paymentCleared: bool, cancelled: bool}
	 */
	public function recordReturn(int $invoiceId, mixed $reason, string $userId): array {
		$reason = $this->parseReason($reason);
		$this->db->beginTransaction();
		try {
			$invoice = $this->lockInvoiceAfterItsOrder($invoiceId);
			if ($invoice === null || $invoice->getInvoiceType() !== Invoice::TYPE_INVOICE) {
				throw (new NotFoundException($this->l10n->t('Rechnung nicht gefunden.')))->withErrorCode(ErrorCode::INVOICE_NOT_FOUND);
			}
			$item = $invoice->getDebitStatus() === Invoice::DEBIT_SUBMITTED ? $this->itemMapper->findSubmittedForInvoice($invoiceId) : null;
			if ($item === null) {
				throw (new IllegalStateException($this->l10n->t('Eine Rücklastschrift lässt sich nur für eine eingereichte Lastschrift erfassen, die noch nicht zurückgekommen ist.')))
					->withErrorCode(ErrorCode::DIRECT_DEBIT_NOT_SUBMITTED);
			}
			$this->assertNotDeducted($invoice);
			$item->setStatus(SepaItem::STATUS_RETURNED);
			$item->setReturnReason($reason);
			$item->setReturnedAt($this->timeFactory->getTime());
			$item->setReturnedBy($userId);
			$this->itemMapper->update($item);

			// A cancelled invoice keeps its payment: the money goes back by the cancellation, not by reopening it.
			$paymentCleared = $invoice->getPaidAt() !== null && $invoice->getStatus() === Invoice::STATUS_COMMITTED;
			$invoice->setDebitStatus(Invoice::DEBIT_RETURNED);
			if ($paymentCleared) {
				$invoice->setPaidAt(null);
				$invoice->setReceivedCents(null);
				$invoice->setUpdatedAt(new DateTime()); // tz-ok: change timestamp, not a calendar day
			}
			$this->invoiceMapper->update($invoice);
			if ($paymentCleared) {
				$this->invoiceService->refreshFinalDraft($invoice);
				$this->auditService->record(AuditEntry::UNPAY, $invoice);
			}
			$this->auditService->record(AuditEntry::DEBIT_RETURNED, $invoice);
			$this->db->commit();
		} catch (\Throwable $e) {
			$this->rollBack($e);
			throw $e;
		}
		$this->auditService->flush();

		return [
			'invoiceId' => $invoiceId,
			'number' => $invoice->getNumber(),
			'debitStatus' => Invoice::DEBIT_RETURNED,
			'paymentCleared' => $paymentCleared,
			'cancelled' => $invoice->getStatus() === Invoice::STATUS_CANCELLED,
		];
	}

	/** @return array{batch: array<string, mixed>} */
	public function discard(int $id, string $userId): array {
		$this->db->beginTransaction();
		try {
			$batch = $this->openBatch($id);
			foreach ($this->itemMapper->findByBatch($id) as $item) {
				$invoice = $this->lockInvoice($item->getInvoiceId());
				if ($invoice !== null && $invoice->getDebitStatus() === Invoice::DEBIT_SCHEDULED) {
					$invoice->setDebitStatus(null);
					$this->invoiceMapper->update($invoice);
					$this->auditService->record(AuditEntry::DEBIT_DISCARDED, $invoice);
				}
			}
			$batch->setStatus(SepaBatch::STATUS_DISCARDED);
			$batch->setDiscardedAt($this->timeFactory->getTime());
			$batch->setDiscardedBy($userId);
			$this->batchMapper->update($batch);
			$this->db->commit();
		} catch (\Throwable $e) {
			$this->rollBack($e);
			throw $e;
		}
		$this->auditService->flush();
		// The row with its checksum stays as proof; the bytes with the full IBANs are no longer needed.
		$this->store->delete($batch->getMsgId());

		return ['batch' => $batch->jsonSerialize()];
	}

	/** @param list<array{Invoice, Mandate, DateTimeImmutable}> $accepted */
	private function storeBatch(string $scheme, string $userId, Settings $settings, array $accepted, DateTimeImmutable $today, ?string &$frozen): SepaBatch {
		// tz-ok: unique message id from the creation instant, not a calendar day
		$msgId = 'RW' . gmdate('YmdHis', $this->timeFactory->getTime()) . $this->random->generate(6, ISecureRandom::CHAR_UPPER . ISecureRandom::CHAR_DIGITS);
		$transactions = [];
		$total = 0;
		$dates = [];
		foreach ($accepted as [$invoice, $mandate, $date]) {
			$transactions[] = new Pain008Transaction(
				endToEndId: (string)$invoice->getNumber(),
				amountCents: (int)$invoice->getTotalCents(),
				mandateReference: $mandate->getReference(),
				mandateSignedAt: $mandate->getSignedAt() ?? DateTime::createFromInterface($today),
				debtorName: $mandate->getAccountHolder(),
				debtorIban: $this->crypto->decrypt($mandate->getIbanEnc()),
				debtorBic: $mandate->getBic(),
				remittance: $this->l10n->t('Rechnung %1$s vom %2$s', [(string)$invoice->getNumber(), $invoice->getIssueDate()?->format('d.m.Y') ?? '']),
				sequenceType: $mandate->sequenceType(),
				collectionDate: $date,
				street: $mandate->getDebtorStreet(),
				postalCode: $mandate->getDebtorPostalCode(),
				city: $mandate->getDebtorCity(),
				country: $mandate->getDebtorCountry(),
			);
			$total += (int)$invoice->getTotalCents();
			$dates[] = $date->format('Y-m-d');
		}
		$xml = $this->builder->build($msgId, $scheme, new Pain008Creditor(
			(string)$settings->getCompanyName(),
			Iban::normalize((string)$settings->getIban()),
			($settings->getBic() ?? '') !== '' ? Iban::normalizeBic((string)$settings->getBic()) : null,
			Iban::normalizeCreditorId((string)$settings->getSepaCreditorId()),
		), $transactions);

		sort($dates);
		$batch = new SepaBatch();
		$batch->setCompanyId($settings->getId());
		$batch->setMsgId($msgId);
		$batch->setScheme($scheme);
		$batch->setStatus(SepaBatch::STATUS_CREATED);
		$batch->setTxCount(count($accepted));
		$batch->setTotalCents($total);
		$batch->setCollectionDateMin(new DateTime($dates[0]));
		$batch->setCollectionDateMax(new DateTime($dates[count($dates) - 1]));
		$batch->setCreatedAt($this->timeFactory->getTime());
		$batch->setCreatedBy($userId);
		$batch = $this->batchMapper->insert($batch);

		foreach ($accepted as $index => [$invoice, $mandate, $date]) {
			$item = new SepaItem();
			$item->setBatchId((int)$batch->getId());
			$item->setInvoiceId((int)$invoice->getId());
			$item->setInvoiceNumber($invoice->getNumber());
			$item->setMandateId((int)$mandate->getId());
			$item->setMandateReference($mandate->getReference());
			$item->setDebtorName(mb_substr($mandate->getAccountHolder(), 0, 70));
			$item->setAmountCents((int)$invoice->getTotalCents());
			$item->setSequenceType($transactions[$index]->sequenceType);
			$item->setCollectionDate(new DateTime($date->format('Y-m-d')));
			$item->setEndToEndId(Pain008Builder::sanitizeId((string)$invoice->getNumber()));
			$item->setStatus(SepaItem::STATUS_INCLUDED);
			$this->itemMapper->insert($item);

			$invoice->setDebitStatus(Invoice::DEBIT_SCHEDULED);
			$this->invoiceMapper->update($invoice);
			$this->auditService->record(AuditEntry::DEBIT_SCHEDULED, $invoice);
		}

		$batch->setFileSha256($this->store->freeze($msgId, $xml));
		$frozen = $msgId;
		return $this->batchMapper->update($batch);
	}

	private function countCollection(Mandate $mandate, SepaItem $item): void {
		$date = $item->getCollectionDate();
		if ($date === null) {
			return;
		}
		$day = $date->format('Y-m-d');
		if ($mandate->getFirstCollectedAt() === null || $mandate->getFirstCollectedAt()->format('Y-m-d') > $day) {
			$mandate->setFirstCollectedAt(new DateTime($day));
		}
		if ($mandate->getLastCollectedAt() === null || $mandate->getLastCollectedAt()->format('Y-m-d') < $day) {
			$mandate->setLastCollectedAt(new DateTime($day));
		}
		$ends = in_array($item->getSequenceType(), [Mandate::SEQ_FNAL, Mandate::SEQ_OOFF], true);
		if ($ends && $mandate->getStatus() === Mandate::STATUS_ACTIVE) {
			$mandate->setStatus(Mandate::STATUS_COMPLETED);
			$this->mandateMapper->update($mandate);
			$this->auditService->queueMandate('complete_after_final_collection', $mandate);
			return;
		}
		$this->mandateMapper->update($mandate);
	}

	/** @throws NotFoundException|IllegalStateException */
	private function openBatch(int $id): SepaBatch {
		$batch = $this->batchMapper->findForUpdate($id) ?? throw $this->notFound();
		if ($batch->getStatus() !== SepaBatch::STATUS_CREATED) {
			throw $this->stateInvalid($this->l10n->t('Diese Sammeldatei ist schon eingereicht oder verworfen.'));
		}
		return $batch;
	}

	/** @return array<string, mixed> */
	private function presentBatch(SepaBatch $batch): array {
		$names = [];
		$name = function (?string $uid) use (&$names): ?string {
			if ($uid === null || $uid === '') {
				return null;
			}
			return $names[$uid] ??= ($this->userManager->getDisplayName($uid) ?? $uid);
		};
		return $batch->jsonSerialize() + [
			'createdByName' => $name($batch->getCreatedBy()),
			'submittedByName' => $name($batch->getSubmittedBy()),
			'discardedByName' => $name($batch->getDiscardedBy()),
		];
	}

	/** @return array<int, Mandate> locked in ascending id order */
	private function lockMandates(array $ids): array {
		$mandates = [];
		foreach ($this->sortedIds($ids) as $id) {
			$mandate = $this->mandateMapper->findForUpdate($id);
			if ($mandate !== null) {
				$mandates[$id] = $mandate;
			}
		}
		return $mandates;
	}

	/** @return list<int> */
	private function sortedIds(array $ids): array {
		$ids = array_values(array_unique(array_filter($ids, static fn (?int $id): bool => $id !== null)));
		sort($ids);
		return $ids;
	}

	/** A failing rollback is logged; the error that caused it is the one the caller needs. */
	private function rollBack(\Throwable $cause): void {
		$this->auditService->discard();
		try {
			$this->db->rollBack();
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: rollback after a SEPA batch error failed', ['exception' => $e, 'cause' => $cause->getMessage()]);
		}
	}

	private function lockInvoiceAfterItsOrder(int $id): ?Invoice {
		try {
			$orderId = $this->invoiceMapper->findOne($id)->getOrderId();
		} catch (DoesNotExistException) {
			return null;
		}
		if ($orderId !== null) {
			$this->lockInvoice($orderId);
		}
		return $this->lockInvoice($id);
	}

	/** @throws IllegalStateException */
	private function assertNotDeducted(Invoice $invoice): void {
		if (!$invoice->isAdvance() || $invoice->getStatus() === Invoice::STATUS_CANCELLED) {
			return;
		}
		$id = (int)$invoice->getOrderId();
		$final = ProgressBilling::settledBy($this->invoiceMapper->findByOrderIds([$id])[$id] ?? []);
		if ($final !== null) {
			throw (new IllegalStateException($this->l10n->t('Dieser Abschlag ist in der Schlussrechnung %1$s abgezogen. Storniere zuerst die Schlussrechnung.', [(string)$final->getNumber()])))
				->withErrorCode(ErrorCode::ORDER_STATE_INVALID);
		}
	}

	private function lockInvoice(int $id): ?Invoice {
		try {
			return $this->invoiceMapper->findOneForUpdate($id);
		} catch (DoesNotExistException) {
			return null;
		}
	}

	/** EPC: a collection may be submitted at most 14 calendar days before it is collected. */
	private function latestCollection(DateTimeImmutable $today): string {
		return $today->modify('+' . self::MAX_DAYS_AHEAD . ' days')->format('Y-m-d');
	}

	private function collectionDate(Invoice $invoice, DateTimeImmutable $earliest): DateTimeImmutable {
		$due = $invoice->getDueDate() !== null ? DateTimeImmutable::createFromMutable($invoice->getDueDate())->setTime(0, 0) : $earliest;
		return $this->calendar->onOrAfter($due > $earliest ? $due : $earliest);
	}

	/** @throws ValidationException */
	private function company(mixed $companyId): Settings {
		return CompanyChoice::of($companyId, $this->settingsService, $this->l10n);
	}

	private function today(?int $companyId): DateTimeImmutable {
		return DateTimeImmutable::createFromMutable($this->clock->today($companyId));
	}

	private function invoiceProblem(Invoice $invoice, ?int $companyId): ?string {
		if ($invoice->getCompanyId() !== $companyId && $invoice->getCompanyId() !== null) {
			return 'OTHER_COMPANY';
		}
		if ($invoice->getDebitStatus() === Invoice::DEBIT_SCHEDULED || $invoice->getDebitStatus() === Invoice::DEBIT_SUBMITTED) {
			return 'ALREADY_SCHEDULED';
		}
		if ($invoice->getInvoiceType() !== Invoice::TYPE_INVOICE
			|| $invoice->getStatus() !== Invoice::STATUS_COMMITTED
			|| $invoice->getPaymentMethod() !== Invoice::PAYMENT_METHOD_DIRECT_DEBIT
			|| $invoice->getPaidAt() !== null
			|| (int)$invoice->getTotalCents() <= 0) {
			return 'NOT_COLLECTABLE';
		}
		return null;
	}

	/** @param array<int, true> $queued single-use mandates already in an open file */
	private function mandateProblem(Invoice $invoice, ?Mandate $mandate, DateTimeImmutable $collection, array $queued): ?string {
		if ($mandate === null) {
			return 'MANDATE_MISSING';
		}
		// The 36 months count up to the day of the collection, not up to today.
		$status = $mandate->effectiveStatus($collection);
		if ($status === Mandate::STATUS_REVOKED) {
			return 'MANDATE_REVOKED';
		}
		if ($status === Mandate::STATUS_COMPLETED) {
			return 'MANDATE_COMPLETED';
		}
		if ($status === Mandate::STATUS_EXPIRED) {
			return 'MANDATE_EXPIRED';
		}
		if ($mandate->getCustomerId() !== null && $mandate->getCustomerId() !== $invoice->getCustomerId()) {
			return 'MANDATE_FOREIGN';
		}
		if (!$mandate->belongsTo($invoice->getCompanyId())) {
			return 'MANDATE_OTHER_COMPANY';
		}
		if ($this->singleUse($mandate) && isset($queued[(int)$mandate->getId()])) {
			return 'MANDATE_IN_OPEN_BATCH';
		}
		$iban = $this->crypto->decrypt($mandate->getIbanEnc());
		if (!Iban::isSepa($iban)) {
			return 'IBAN_NOT_SEPA';
		}
		if (!in_array(substr(Iban::normalize($iban), 0, 2), self::EEA, true)) {
			if (trim((string)$mandate->getDebtorCity()) === '' || trim((string)$mandate->getDebtorCountry()) === '') {
				return 'ADDRESS_REQUIRED';
			}
		}
		return null;
	}

	private function singleUse(?Mandate $mandate): bool {
		return $mandate !== null && in_array($mandate->sequenceType(), [Mandate::SEQ_OOFF, Mandate::SEQ_FNAL], true);
	}

	/** @return array<int, true> keyed by the single-use mandates of $mandates that sit in an open file */
	private function singleUseQueued(array $mandates): array {
		$ids = [];
		foreach ($mandates as $id => $mandate) {
			if ($this->singleUse($mandate)) {
				$ids[] = $id;
			}
		}
		return array_fill_keys($this->itemMapper->findMandatesInOpenBatches($ids), true);
	}

	/** @return array<int, Mandate> */
	private function mandatesOf(array $invoices): array {
		$mandates = [];
		foreach ($invoices as $invoice) {
			$id = $invoice->getMandateId();
			if ($id !== null && !array_key_exists($id, $mandates)) {
				$found = $this->mandateMapper->find($id);
				if ($found !== null) {
					$mandates[$id] = $found;
				}
			}
		}
		return $mandates;
	}

	/** @return list<string> */
	private function blocking(Settings $settings): array {
		$reasons = [];
		if (!Iban::isValidCreditorId((string)$settings->getSepaCreditorId())) {
			$reasons[] = $this->l10n->t('In den Einstellungen fehlt eine gültige Gläubiger-ID.');
		}
		if (!Iban::isValid((string)$settings->getIban())) {
			$reasons[] = $this->l10n->t('In den Einstellungen fehlt eine gültige IBAN für das Einzugskonto.');
		}
		return $reasons;
	}

	private function problemText(string $code): string {
		return match ($code) {
			'MANDATE_MISSING' => $this->l10n->t('Das Mandat fehlt.'),
			'MANDATE_REVOKED' => $this->l10n->t('Das Mandat ist widerrufen.'),
			'MANDATE_COMPLETED' => $this->l10n->t('Das Mandat ist beendet: Der letztmalige oder einmalige Einzug ist eingereicht. Ein erneuter Einzug ist nicht möglich; es bleiben eine Überweisung durch den Kunden oder der Storno.'),
			'MANDATE_EXPIRED' => $this->l10n->t('Das Mandat ist verfallen (36 Monate ohne Einzug).'),
			'MANDATE_FOREIGN' => $this->l10n->t('Das Mandat gehört zu einem anderen Kunden.'),
			'MANDATE_OTHER_COMPANY' => $this->l10n->t('Das Mandat wurde einer anderen Firma erteilt.'),
			'OTHER_COMPANY' => $this->l10n->t('Die Rechnung gehört zu einer anderen Firma.'),
			'MANDATE_IN_OPEN_BATCH' => $this->l10n->t('Das Mandat gilt nur für einen Einzug, und der steckt schon in einer Sammeldatei.'),
			'ADDRESS_REQUIRED' => $this->l10n->t('Das Konto liegt außerhalb des EWR; das Mandat braucht Ort und Land des Zahlers.'),
			'IBAN_NOT_SEPA' => $this->l10n->t('Das Konto liegt außerhalb des SEPA-Raums.'),
			'ALREADY_SCHEDULED' => $this->l10n->t('Die Rechnung steckt schon in einer Sammeldatei.'),
			'NOT_COLLECTABLE' => $this->l10n->t('Die Rechnung ist nicht (mehr) per Lastschrift einzuziehen, etwa weil sie bezahlt oder storniert ist.'),
			'TOO_EARLY' => $this->l10n->t('Die Rechnung ist erst in mehr als 14 Tagen fällig; so früh darf sie nicht eingereicht werden.'),
			'SCHEME_MISMATCH' => $this->l10n->t('Das Mandat gehört zur anderen Lastschriftart; dafür gibt es eine eigene Datei.'),
			'NOT_FOUND' => $this->l10n->t('Die Rechnung gibt es nicht.'),
			default => $code,
		};
	}

	/** @return array{invoiceId: int, number: ?string, code: string, message: string} */
	private function skip(int $id, ?string $number, string $code): array {
		return ['invoiceId' => $id, 'number' => $number, 'code' => $code, 'message' => $this->problemText($code)];
	}

	/** @return list<int> */
	private function parseIds(array $ids): array {
		$parsed = [];
		foreach ($ids as $id) {
			if (is_int($id) && $id > 0) {
				$parsed[] = $id;
			} elseif (is_string($id) && preg_match('/^[1-9]\d{0,17}$/', $id) === 1) {
				$parsed[] = (int)$id;
			} else {
				throw $this->invalid($this->l10n->t('Die Rechnungs-IDs müssen positive Zahlen sein.'));
			}
		}
		$parsed = array_values(array_unique($parsed));
		// Always the same lock order, so two overlapping requests cannot deadlock.
		sort($parsed);
		if ($parsed === [] || count($parsed) > 1000) {
			throw $this->invalid($this->l10n->t('Bitte zwischen 1 und 1000 Rechnungen wählen.'));
		}
		return $parsed;
	}

	/** @throws ValidationException */
	private function parseReason(mixed $reason): ?string {
		if ($reason === null) {
			return null;
		}
		if (!is_string($reason) || !mb_check_encoding($reason, 'UTF-8')) {
			throw $this->invalid($this->l10n->t('Der Grund der Rücklastschrift muss ein Text sein.'));
		}
		$reason = preg_replace('/\s+/u', ' ', $reason) ?? '';
		// NUL, other control characters, bidi overrides and zero-width characters would hide or reorder text.
		if (preg_match('/[\p{Cc}\p{Cf}]/u', $reason) !== 0) {
			throw $this->invalid($this->l10n->t('Der Grund der Rücklastschrift enthält unzulässige Steuerzeichen.'));
		}
		$reason = trim($reason);
		if (mb_strlen($reason) > self::RETURN_REASON_MAX) {
			throw $this->invalid($this->l10n->t('Der Grund der Rücklastschrift darf höchstens %d Zeichen lang sein.', [self::RETURN_REASON_MAX]));
		}
		return $reason === '' ? null : $reason;
	}

	/** @throws ValidationException */
	private function parseDate(string $value): DateTimeImmutable {
		$date = DateTimeImmutable::createFromFormat('!Y-m-d', $value);
		if ($date === false || $date->format('Y-m-d') !== $value) {
			throw $this->invalid($this->l10n->t('Das Datum muss im Format JJJJ-MM-TT angegeben sein.'));
		}
		return $date;
	}

	/** @throws FeatureLockedException */
	private function assertUnlocked(): void {
		if (!$this->entitlementService->hasFeature(DirectDebitService::FLAG)) {
			throw new FeatureLockedException($this->l10n->t('SEPA-Lastschriften erfordern eine aktive WerkPlus-Lizenz.'), DirectDebitService::FLAG);
		}
	}

	private function invalid(string $message): ValidationException {
		return (new ValidationException($message))->withErrorCode(ErrorCode::VALIDATION_FAILED);
	}

	private function stateInvalid(string $message): IllegalStateException {
		return (new IllegalStateException($message))->withErrorCode(ErrorCode::SEPA_BATCH_STATE_INVALID);
	}

	private function notFound(): NotFoundException {
		return (new NotFoundException($this->l10n->t('Die Sammeldatei gibt es nicht.')))->withErrorCode(ErrorCode::SEPA_BATCH_NOT_FOUND);
	}
}
