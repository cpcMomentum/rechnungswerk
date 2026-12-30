<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Db\ApiKeyMapper;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\AuditEntryMapper;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\Mandate;
use OCA\Rechnungswerk\Db\Recurring;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\EventDispatcher\IEventDispatcher;
use OCP\IUserManager;
use OCP\Log\Audit\CriticalActionPerformedEvent;
use Psr\Log\LoggerInterface;

/** record() runs inside the caller's transaction; flush() after commit, so admin_audit never logs a rolled-back action. */
class AuditService {

	public const PAGE_SIZE_MAX = 200;

	/** @var list<CriticalActionPerformedEvent> */
	private array $pending = [];

	public function __construct(
		private readonly AuditEntryMapper $mapper,
		private readonly ApiKeyMapper $apiKeyMapper,
		private readonly AuthContext $authContext,
		private readonly IUserManager $userManager,
		private readonly IEventDispatcher $eventDispatcher,
		private readonly ITimeFactory $timeFactory,
		private readonly LoggerInterface $logger,
	) {
	}

	/** @param ?int $amountCents only for admin_audit, e.g. the amount received */
	public function record(string $action, Invoice $document, ?int $amountCents = null): void {
		$this->recordEntry(
			$action,
			(int)$document->getId(),
			(string)$document->getInvoiceType(),
			$document->getNumber(),
			$document->getCompanyId(),
			$amountCents,
		);
	}

	public function recordRecurring(string $action, Recurring $series): void {
		$this->recordEntry(
			$action,
			(int)$series->getId(),
			Recurring::TYPE_SERIES,
			null,
			$series->getCompanyId(),
		);
	}

	private function recordEntry(string $action, int $documentId, string $documentType, ?string $documentNumber, ?int $companyId, ?int $amountCents = null): void {
		$entry = new AuditEntry();
		$entry->setCreatedAt($this->timeFactory->getTime());
		$entry->setUserId($this->authContext->getUserId());
		$entry->setApiKeyId($this->authContext->getApiKeyId());
		$entry->setAction($action);
		$entry->setDocumentId($documentId);
		$entry->setDocumentType($documentType);
		$entry->setDocumentNumber($documentNumber);
		$entry->setCompanyId($companyId);
		$this->mapper->insert($entry);

		// admin_audit drops the whole line when a parameter is null, hence the string casts.
		$this->pending[] = new CriticalActionPerformedEvent(
			'Rechnungswerk: %s on %s %s (number %s) by %s, API key %s' . ($amountCents !== null ? ', amount in cents %s' : ''),
			[
				'action' => $action,
				'type' => $documentType,
				'id' => (string)$documentId,
				'number' => (string)($documentNumber ?? '-'),
				'user' => (string)($entry->getUserId() ?? '-'),
				'apiKey' => (string)($entry->getApiKeyId() ?? '-'),
			] + ($amountCents !== null ? ['amount' => (string)$amountCents] : [])
		);
	}

	public function flush(): void {
		$events = $this->pending;
		$this->pending = [];
		foreach ($events as $event) {
			try {
				$this->eventDispatcher->dispatchTyped($event);
			} catch (\Throwable $e) {
				// The action is already committed; a failing listener must not turn it into an error.
				$this->logger->error('Rechnungswerk: audit event listener failed', ['exception' => $e]);
			}
		}
	}

	public function discard(): void {
		$this->pending = [];
	}

	/** For actions outside a transaction (mail sent, mailbox read): a failing entry is only logged. */
	public function recordNow(string $action, Invoice $document): void {
		try {
			$this->record($action, $document);
			$this->flush();
		} catch (\Throwable $e) {
			$this->discard();
			$this->logger->error('Rechnungswerk: audit entry failed', ['exception' => $e, 'action' => $action, 'invoice' => $document->getId()]);
		}
	}

	/**
	 * Mandates are not documents, so only admin_audit gets the line. Id, user and key, never bank data
	 * or the holder's name.
	 */
	public function recordMandate(string $action, Mandate $mandate): void {
		$event = $this->mandateEvent($action, $mandate);
		try {
			$this->eventDispatcher->dispatchTyped($event);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: audit event listener failed', ['exception' => $e, 'action' => $action, 'mandate' => $mandate->getId()]);
		}
	}

	/** Like recordMandate(), but sent with flush() after the commit and dropped by discard(). */
	public function queueMandate(string $action, Mandate $mandate): void {
		$this->pending[] = $this->mandateEvent($action, $mandate);
	}

	/** Batch files are no documents either: only admin_audit, with id and user, never bank data. */
	public function recordSepaBatch(string $action, int $batchId): void {
		$event = new CriticalActionPerformedEvent(
			'Rechnungswerk: %s on SEPA batch %s by %s',
			[
				'action' => $action,
				'id' => (string)$batchId,
				'user' => (string)($this->authContext->getUserId() ?? '-'),
			]
		);
		try {
			$this->eventDispatcher->dispatchTyped($event);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: audit event listener failed', ['exception' => $e, 'action' => $action, 'batch' => $batchId]);
		}
	}

	private function mandateEvent(string $action, Mandate $mandate): CriticalActionPerformedEvent {
		return new CriticalActionPerformedEvent(
			'Rechnungswerk: %s on mandate %s by %s, API key %s',
			[
				'action' => $action,
				'id' => (string)$mandate->getId(),
				'user' => (string)($this->authContext->getUserId() ?? '-'),
				'apiKey' => (string)($this->authContext->getApiKeyId() ?? '-'),
			]
		);
	}

	/** @return list<array<string, mixed>> */
	public function forDocument(int $documentId, string $documentType): array {
		return $this->present($this->mapper->findByDocument($documentId, $documentType));
	}

	/** @return list<array<string, mixed>> */
	public function list(int $companyId, ?string $number, int $limit, int $offset): array {
		$limit = max(1, min(self::PAGE_SIZE_MAX, $limit));
		return $this->present($this->mapper->findPage($companyId, $number, $limit, max(0, $offset)));
	}

	/**
	 * @param AuditEntry[] $entries
	 * @return list<array<string, mixed>>
	 */
	private function present(array $entries): array {
		$invoiceIds = [];
		$recurringIds = [];
		foreach ($entries as $entry) {
			if ($entry->getDocumentType() === Recurring::TYPE_SERIES) {
				$recurringIds[] = (int)$entry->getDocumentId();
			} else {
				$invoiceIds[] = (int)$entry->getDocumentId();
			}
		}
		$existing = $this->mapper->existingDocumentIds($invoiceIds);
		$recurringExisting = $recurringIds === []
			? []
			: $this->mapper->existingDocumentIds($recurringIds, Recurring::TYPE_SERIES);
		$userNames = [];
		$keyNames = [];
		$result = [];
		foreach ($entries as $entry) {
			$userId = $entry->getUserId();
			if ($userId !== null && !array_key_exists($userId, $userNames)) {
				$userNames[$userId] = $this->userManager->getDisplayName($userId) ?? $userId;
			}
			$keyId = $entry->getApiKeyId();
			if ($keyId !== null && !array_key_exists($keyId, $keyNames)) {
				$keyNames[$keyId] = $this->apiKeyMapper->find($keyId)?->getName();
			}
			$existingIds = $entry->getDocumentType() === Recurring::TYPE_SERIES ? $recurringExisting : $existing;
			$result[] = [
				'id' => $entry->getId(),
				'createdAt' => $entry->getCreatedAt(),
				'action' => $entry->getAction(),
				'documentId' => $entry->getDocumentId(),
				'documentType' => $entry->getDocumentType(),
				'documentNumber' => $entry->getDocumentNumber(),
				'documentExists' => isset($existingIds[(int)$entry->getDocumentId()]),
				'userId' => $userId,
				'userDisplayName' => $userId !== null ? $userNames[$userId] : null,
				'apiKeyId' => $keyId,
				'apiKeyName' => $keyId !== null ? $keyNames[$keyId] : null,
			];
		}
		return $result;
	}
}
