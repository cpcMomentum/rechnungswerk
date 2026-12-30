<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTime;
use DateTimeInterface;
use DateTimeZone;
use OCA\Rechnungswerk\Db\ApiKeyMapper;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Db\RecurringMapper;
use OCA\Rechnungswerk\Db\RecurringRun;
use OCA\Rechnungswerk\Db\RecurringRunMapper;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCP\DB\Exception as DbException;
use OCP\IDBConnection;
use OCP\IL10N;

class RecurringService {

	use IdempotencyKeyTrait;

	private const INTERVALS = [1, 3, 6, 12];
	private const MIN_DATE = '2000-01-01';
	private const MAX_DATE = '2100-12-31';
	private const MAX_END_COUNT = 1000;
	private const MAX_MAIL_BODY_LENGTH = 10000;
	/** These fix the run dates. The end and the performance period stay editable once a series has run. */
	private const DATE_FIELDS = ['intervalMonths', 'anchorDay', 'startDate'];
	private const TEMPLATE_FIELDS_EXCLUDED = [
		'name', 'intervalMonths', 'anchorDay', 'startDate', 'billingMode', 'periodType',
		'endType', 'endCount', 'endDate', 'mode', 'mailSubject', 'mailBody',
		'fromInvoiceId', 'catchUp',
	];

	public function __construct(
		private readonly RecurringMapper $mapper,
		private readonly RecurringRunMapper $runs,
		private readonly RecurrenceCalculator $calculator,
		private readonly InvoiceService $invoices,
		private readonly AuditService $audit,
		private readonly IDBConnection $db,
		private readonly CompanyClock $clock,
		private readonly IL10N $l10n,
		private readonly EntitlementService $entitlements,
		private readonly RecurringLapse $lapse,
		private readonly RecurringSchedule $schedule,
		private readonly MailService $mail,
		private readonly ApiKeyMapper $apiKeys,
	) {
	}

	/**
	 * @param array<string, mixed> $data
	 * @return array{series: array<string, mixed>, created: bool}
	 */
	public function create(string $userId, array $data, ?int $apiKeyId = null, ?string $idempotencyKey = null): array {
		$this->assertRecurringEnabled();
		$hash = $this->idempotencyHash($userId, $apiKeyId, $idempotencyKey);
		if ($hash !== null) {
			$existing = $this->mapper->findByIdempotencyKey($hash);
			if ($existing !== null) {
				return ['series' => $this->presentWithPreview($existing), 'created' => false];
			}
		}

		$values = $this->validate($data);
		$this->assertItems($data, $values['fromInvoiceId'] !== null);
		$now = new DateTime(); // tz-ok: Zeitstempel

		$this->db->beginTransaction();
		try {
			if ($values['fromInvoiceId'] !== null) {
				$template = $this->invoices->createRecurringTemplateFromInvoice(
					$values['fromInvoiceId'], $userId, $data, $apiKeyId, false,
				);
			} else {
				$template = $this->invoices->createRecurringTemplate($userId, $data, $apiKeyId, false);
			}
			$templateId = (int)($template['id'] ?? 0);
			if ($templateId < 1) {
				throw new ValidationException($this->l10n->t('Die Serienvorlage konnte nicht angelegt werden.'));
			}
			$this->assertMailable($values['mode'], $template);

			$series = new Recurring();
			$series->setOwnerUserId($userId);
			$series->setName($values['name']);
			$series->setTemplateId($templateId);
			$series->setCompanyId($this->invoices->companyIdOf($templateId));
			$series->setCustomerId(array_key_exists('customerId', $data) ? $values['customerId'] : ($template['customerId'] ?? null));
			$series->setIntervalMonths($values['intervalMonths']);
			$series->setAnchorDay($values['anchorDay']);
			$series->setStartDate($values['startDate']);
			$series->setBillingMode($values['billingMode']);
			$series->setPeriodType($values['periodType']);
			$series->setEndType($values['endType']);
			$series->setEndCount($values['endCount']);
			$series->setEndDate($values['endDate']);
			$series->setMode($values['mode']);
			$series->setMailSubject($values['mailSubject']);
			$series->setMailBody($values['mailBody']);
			$series->setStatus(Recurring::STATUS_ACTIVE);
			$this->schedule->moveTo($series, $this->firstIndex($values, $series->getCompanyId()));
			$series->setPauseReason(null);
			$series->setLastErrorCode(null);
			$series->setLastErrorAt(null);
			$series->setApiKeyId($apiKeyId);
			$series->setIdempotencyKey($hash);
			$series->setCreatedAt($now);
			$series->setUpdatedAt($now);
			$series = $this->mapper->insert($series);
			$this->audit->recordRecurring(AuditEntry::CREATE, $series);
			$this->db->commit();
			$this->audit->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->audit->discard();
			if ($hash !== null && $e instanceof DbException && $e->getReason() === DbException::REASON_UNIQUE_CONSTRAINT_VIOLATION) {
				$existing = $this->mapper->findByIdempotencyKey($hash);
				if ($existing !== null) {
					return ['series' => $this->presentWithPreview($existing), 'created' => false];
				}
			}
			throw $e;
		}

		return ['series' => $this->presentWithPreview($series) + ['warnings' => $template['warnings'] ?? []], 'created' => true];
	}

	/**
	 * @param array<string, mixed> $query
	 * @return list<array<string, mixed>>
	 */
	public function list(array $query = []): array {
		$status = $this->optionalString($query['status'] ?? null, 'status');
		if ($status !== null && !in_array($status, Recurring::STATUSES, true)) {
			throw new ValidationException($this->l10n->t('Unbekannter Serienstatus.'));
		}
		$customerId = $this->optionalId($query['customerId'] ?? null, 'customerId');
		$limit = $this->integer($query['limit'] ?? 100, 'limit', 1, InvoiceService::LIST_LIMIT_MAX);
		$offset = $this->integer($query['offset'] ?? 0, 'offset', 0);
		$series = $this->mapper->findFiltered($this->invoices->companyOf($query), $status, $customerId, $limit, $offset);
		$templateIds = array_values(array_unique(array_map(
			static fn (Recurring $item): int => (int)$item->getTemplateId(),
			$series,
		)));
		$templates = $templateIds === [] ? [] : $this->invoices->getRecurringTemplateSummaries($templateIds);

		$series = array_values(array_filter(
			$series,
			static fn (Recurring $item): bool => isset($templates[(int)$item->getTemplateId()]),
		));

		$failures = array_column(
			$this->runs->openFailures(array_map(static fn (Recurring $item): int => (int)$item->getId(), $series)),
			'status', 'recurringId',
		);

		return array_map(
			fn (Recurring $item): array => $this->present($item, $templates[(int)$item->getTemplateId()])
				+ ['openFailure' => $failures[(int)$item->getId()] ?? null],
			$series,
		);
	}

	/** @return array<string, mixed> */
	public function get(int $id): array {
		$series = $this->find($id);
		$data = $this->present($series);
		return $data + ['unknownPlaceholders' => $this->unknownPlaceholders($series, $data['template'])];
	}

	/** Whether a series created from this invoice would take over its mandate. */
	public function sourceUsesDirectDebit(mixed $invoiceId): bool {
		$id = $this->optionalId($invoiceId, 'fromInvoiceId');
		return $id !== null && $this->invoices->get($id)['paymentMethod'] === Invoice::PAYMENT_METHOD_DIRECT_DEBIT;
	}

	/** The id under which the attachments of a series are stored. */
	public function templateId(int $id): int {
		return (int)$this->find($id)->getTemplateId();
	}

	/**
	 * Call before a session changes the attachments. Like any other edit it takes the series away from its API key,
	 * otherwise that key could redirect the files to a recipient of its own.
	 */
	public function claimTemplateForSession(int $id): int {
		$this->assertRecurringEnabled();
		$series = $this->find($id);
		$this->assertNotEnded($series);
		if ($series->getApiKeyId() !== null) {
			$this->update($id, []);
		}
		return (int)$series->getTemplateId();
	}

	/**
	 * @param array<string, mixed> $data
	 * @return array<string, mixed>
	 */
	public function update(int $id, array $data, ?int $apiKeyId = null): array {
		$this->assertRecurringEnabled();
		$series = $this->find($id);
		$this->assertNotEnded($series);
		$this->assertKeyCanWrite($series, $apiKeyId);
		$datesChanged = $this->datesChanged($series, $data);
		$this->assertDateChangeAllowed($series, $datesChanged);
		if (array_key_exists('items', $data)) {
			$this->assertItems($data, false);
		}
		$templateData = $this->templateData($data);

		$this->db->beginTransaction();
		try {
			$series = $this->findForUpdate($id);
			$this->assertNotEnded($series);
			$this->assertKeyCanWrite($series, $apiKeyId);
			$datesChanged = $this->datesChanged($series, $data);
			$this->assertDateChangeAllowed($series, $datesChanged);
			$values = $this->validate($data, $series);
			$template = [];
			if ($templateData !== []) {
				$template = $this->invoices->updateRecurringTemplate((int)$series->getTemplateId(), $templateData, $apiKeyId, false);
			}
			if ($values['mode'] === Recurring::MODE_COMMIT_SEND) {
				$this->assertMailable($values['mode'], $this->invoices->getRecurringTemplate((int)$series->getTemplateId()));
			}
			$this->applyValues($series, $values);
			$this->schedule->moveTo($series, $datesChanged ? $this->firstIndex($values, $series->getCompanyId()) : (int)$series->getNextIndex());
			if ($apiKeyId === null) {
				$series->setApiKeyId(null);
			}
			$series->setUpdatedAt(new DateTime());
			$series = $this->mapper->update($series);
			$this->audit->recordRecurring(AuditEntry::UPDATE, $series);
			$this->db->commit();
			$this->audit->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->audit->discard();
			throw $e;
		}

		return $this->presentWithPreview($series) + ['warnings' => $template['warnings'] ?? []];
	}

	/** @return array<string, mixed> */
	public function pause(int $id, ?int $apiKeyId = null): array {
		$series = $this->find($id);
		$this->assertKeyCanWrite($series, $apiKeyId);
		$this->db->beginTransaction();
		try {
			$series = $this->findForUpdate($id);
			$this->assertKeyCanWrite($series, $apiKeyId);
			if ($series->getStatus() !== Recurring::STATUS_ACTIVE) {
				throw $this->stateError($this->l10n->t('Nur eine aktive Serie kann angehalten werden.'));
			}
			$series->setStatus(Recurring::STATUS_PAUSED);
			$series->setPauseReason(Recurring::PAUSE_MANUAL);
			// A person stopped it, so its key must not start it again; the trace to a revoked key stays, it blocks the automatic modes.
			if ($apiKeyId === null && $series->getApiKeyId() !== null && !$this->apiKeys->isRevoked($series->getApiKeyId())) {
				$series->setApiKeyId(null);
			}
			$series->setUpdatedAt(new DateTime());
			$series = $this->mapper->update($series);
			$this->audit->recordRecurring(AuditEntry::RECURRING_PAUSE, $series);
			$this->db->commit();
			$this->audit->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->audit->discard();
			throw $e;
		}

		return $this->present($series);
	}

	/**
	 * A series paused because its owner lost access passes to whoever resumes it, otherwise the next run pauses it again.
	 *
	 * @return array<string, mixed>
	 */
	public function resume(int $id, string $userId, mixed $catchUp = false, ?int $apiKeyId = null): array {
		$this->assertRecurringEnabled();
		if (!is_bool($catchUp)) {
			throw new ValidationException($this->l10n->t('Die Angabe für catchUp muss ein boolescher Wert sein.'));
		}
		$series = $this->find($id);
		$this->assertKeyCanWrite($series, $apiKeyId);
		$this->db->beginTransaction();
		try {
			$series = $this->findForUpdate($id);
			$this->assertKeyCanWrite($series, $apiKeyId);
			if ($series->getStatus() === Recurring::STATUS_ENDED) {
				throw $this->stateError($this->l10n->t('Eine beendete Serie kann nicht fortgesetzt werden.'));
			}
			if ($series->getStatus() !== Recurring::STATUS_PAUSED) {
				throw $this->stateError($this->l10n->t('Nur eine angehaltene Serie kann fortgesetzt werden.'));
			}
			$this->invoices->assertNewDocumentsAllowed($series->getCompanyId());

			$takenOver = $series->getPauseReason() === Recurring::PAUSE_OWNER_NO_ACCESS && $series->getOwnerUserId() !== $userId;
			if ($takenOver) {
				$series->setOwnerUserId($userId);
				$series->setApiKeyId($apiKeyId);
			}
			$series->setStatus(Recurring::STATUS_ACTIVE);
			if ($catchUp) {
				$this->schedule->moveTo($series, (int)$series->getNextIndex());
			} else {
				$this->schedule->skipPast($series, $this->clock->today($series->getCompanyId()));
			}
			$series->setPauseReason(null);
			$series->setUpdatedAt(new DateTime());
			$series = $this->mapper->update($series);
			$this->audit->recordRecurring(AuditEntry::RECURRING_RESUME, $series);
			if ($takenOver) {
				$this->audit->recordRecurring(AuditEntry::RECURRING_TAKEOVER, $series);
			}
			$this->db->commit();
			$this->audit->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->audit->discard();
			throw $e;
		}

		return $this->present($series);
	}

	/** @return array<string, mixed> */
	public function end(int $id, ?int $apiKeyId = null): array {
		$this->assertRecurringEnabled();
		$series = $this->find($id);
		$this->assertKeyCanWrite($series, $apiKeyId);
		$this->db->beginTransaction();
		try {
			$series = $this->findForUpdate($id);
			$this->assertKeyCanWrite($series, $apiKeyId);
			$this->assertNotEnded($series);
			$series->setStatus(Recurring::STATUS_ENDED);
			$series->setNextRunDate(null);
			$series->setPauseReason(null);
			$series->setUpdatedAt(new DateTime());
			$series = $this->mapper->update($series);
			$this->audit->recordRecurring(AuditEntry::RECURRING_END, $series);
			$this->db->commit();
			$this->audit->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->audit->discard();
			throw $e;
		}

		return $this->present($series);
	}

	/** @return array{dates: list<string>, periods: list<array{date: string, start: string, end: string}>} */
	public function preview(int $id): array {
		return $this->previewOf($this->find($id));
	}

	/** @return array{dates: list<string>, periods: list<array{date: string, start: string, end: string}>} */
	private function previewOf(Recurring $series): array {
		$periods = [];
		if ($series->getStatus() !== Recurring::STATUS_ENDED) {
			$first = (int)$series->getNextIndex();
			for ($index = $first; $index < $first + 3; $index++) {
				$date = $this->calculator->runDate(
					$series->getStartDate(), $series->getAnchorDay(), $series->getIntervalMonths(), $index,
				);
				if ($this->calculator->isEnded($index, $series->getEndCount(), $series->getEndDate(), $date)) {
					break;
				}
				$period = $this->calculator->performancePeriod(
					$series->getStartDate(), $series->getAnchorDay(), $series->getIntervalMonths(), $index,
					$series->getBillingMode(), $series->getPeriodType(),
				);
				$periods[] = [
					'date' => $date->format('Y-m-d'),
					'start' => $period['start']->format('Y-m-d'),
					'end' => $period['end']->format('Y-m-d'),
				];
			}
		}

		return ['dates' => array_column($periods, 'date'), 'periods' => $periods];
	}

	/**
	 * @param array<string, mixed> $query
	 * @return list<array<string, mixed>>
	 */
	public function runs(int $id, array $query = []): array {
		$series = $this->find($id);
		$limit = $this->integer($query['limit'] ?? 100, 'limit', 1, InvoiceService::LIST_LIMIT_MAX);
		$offset = $this->integer($query['offset'] ?? 0, 'offset', 0);
		$runs = $this->runs->findForSeries((int)$series->getId(), $limit, $offset);
		$invoiceIds = array_values(array_unique(array_filter(
			array_map(static fn (RecurringRun $run): ?int => $run->getInvoiceId(), $runs),
			static fn (?int $invoiceId): bool => $invoiceId !== null,
		)));
		$invoices = $invoiceIds === [] ? [] : $this->invoices->recurringRunInvoices((int)$series->getId(), $invoiceIds);

		$failures = array_column($this->runs->openFailures([(int)$series->getId()]), 'status', 'id');

		return array_map(static function (RecurringRun $run) use ($invoices, $failures): array {
			$data = $run->jsonSerialize();
			$data['openFailure'] = $failures[(int)$run->getId()] ?? null;
			$invoice = $run->getInvoiceId() !== null ? $invoices[$run->getInvoiceId()] ?? null : null;
			$data['invoice'] = $invoice === null ? null : [
				'id' => (int)$invoice->getId(),
				'number' => $invoice->getNumber(),
				'status' => $invoice->getStatus(),
				'totalCents' => (int)$invoice->getTotalCents(),
			];
			return $data;
		}, $runs);
	}

	public function destroy(int $id, ?int $apiKeyId = null): void {
		$series = $this->find($id);
		$this->assertKeyCanWrite($series, $apiKeyId);
		$this->assertNoRuns($series);

		$this->db->beginTransaction();
		try {
			$series = $this->findForUpdate($id);
			$this->assertKeyCanWrite($series, $apiKeyId);
			$this->assertNoRuns($series);
			$this->audit->recordRecurring(AuditEntry::DELETE, $series);
			$this->invoices->deleteRecurringTemplate((int)$series->getTemplateId(), null, false);
			$this->mapper->delete($series);
			$this->db->commit();
			$this->audit->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->audit->discard();
			throw $e;
		}
		$this->invoices->discardAttachments((int)$series->getTemplateId());
	}

	private function find(int $id): Recurring {
		$series = $this->mapper->find($id);
		if ($series === null) {
			throw $this->notFound();
		}
		return $series;
	}

	private function findForUpdate(int $id): Recurring {
		$series = $this->mapper->findForUpdate($id);
		if ($series === null) {
			throw $this->notFound();
		}
		return $series;
	}

	/** @param array<string, mixed>|null $template */
	private function present(Recurring $series, ?array $template = null): array {
		$data = $series->jsonSerialize();
		$data['template'] = $template ?? $this->invoices->getRecurringTemplate((int)$series->getTemplateId());
		return $data;
	}

	/** @return array<string, mixed> */
	private function presentWithPreview(Recurring $series): array {
		$data = $this->present($series);
		return $data + [
			'preview' => $this->previewOf($series),
			'unknownPlaceholders' => $this->unknownPlaceholders($series, $data['template']),
		];
	}

	/**
	 * @param array<string, mixed> $template as presented by InvoiceService, items are entities
	 * @return list<string>
	 */
	private function unknownPlaceholders(Recurring $series, array $template): array {
		$texts = [$template['greeting'] ?? '', $template['extraText'] ?? ''];
		foreach ($template['items'] ?? [] as $item) {
			array_push($texts, (string)$item->getName(), (string)$item->getDescription());
		}
		return array_values(array_unique([
			...RecurringPlaceholders::unknown(implode("\n", $texts)),
			...RecurringPlaceholders::unknown($series->getMailSubject() . "\n" . $series->getMailBody(), true),
		]));
	}

	private function assertRecurringEnabled(): void {
		if (!$this->entitlements->hasFeature('rw_recurring')) {
			throw new FeatureLockedException(
				$this->l10n->t('Serienrechnungen sind Teil von WerkPlus.'),
				'rw_recurring',
				ErrorCode::RECURRING_FEATURE_LOCKED,
			);
		}
		$this->lapse->settle();
	}

	/** @param array<string, mixed> $template */
	private function assertMailable(string $mode, array $template): void {
		if ($mode === Recurring::MODE_COMMIT_SEND && !$this->mail->isValidAddress(trim((string)($template['recipientEmail'] ?? '')))) {
			throw new ValidationException($this->l10n->t('Zum automatischen Senden braucht die Serie eine gültige E-Mail-Adresse des Empfängers.'));
		}
	}

	private function notFound(): NotFoundException {
		return (new NotFoundException($this->l10n->t('Serie nicht gefunden.')))
			->withErrorCode(ErrorCode::RECURRING_NOT_FOUND);
	}

	private function stateError(string $message): IllegalStateException {
		return (new IllegalStateException($message))->withErrorCode(ErrorCode::RECURRING_STATE_INVALID);
	}

	/** @param array<string, mixed> $data */
	private function datesChanged(Recurring $series, array $data): bool {
		foreach (self::DATE_FIELDS as $field) {
			if (!array_key_exists($field, $data)) {
				continue;
			}
			$getter = 'get' . ucfirst($field);
			if ($this->scheduleValue($series->{$getter}()) !== $this->scheduleValue($data[$field])) {
				return true;
			}
		}
		return false;
	}

	private function scheduleValue(mixed $value): ?string {
		if ($value instanceof DateTimeInterface) {
			return $value->format('Y-m-d');
		}
		if ($value === null) {
			return null;
		}
		if (!is_scalar($value)) {
			return "\0invalid";
		}
		if (is_int($value) || (is_string($value) && preg_match('/^\d+$/', $value) === 1)) {
			$normalized = ltrim((string)$value, '0');
			return $normalized === '' ? '0' : $normalized;
		}
		return (string)$value;
	}

	private function assertDateChangeAllowed(Recurring $series, bool $datesChanged): void {
		if (!$datesChanged) {
			return;
		}
		if ($this->runs->countByRecurringId((int)$series->getId()) > 0) {
			throw $this->stateError($this->l10n->t('Intervall, Ankertag und erster Termin einer Serie mit bereits erzeugten Rechnungen können nicht geändert werden.'));
		}
	}

	private function assertNotEnded(Recurring $series): void {
		if ($series->getStatus() === Recurring::STATUS_ENDED) {
			throw $this->stateError($this->l10n->t('Eine beendete Serie kann nicht mehr geändert werden.'));
		}
	}

	private function assertKeyCanWrite(Recurring $series, ?int $apiKeyId): void {
		if ($apiKeyId !== null && $series->getApiKeyId() !== $apiKeyId) {
			throw $this->notFound();
		}
	}

	private function assertNoRuns(Recurring $series): void {
		if ($this->runs->countByRecurringId((int)$series->getId()) > 0) {
			throw $this->stateError($this->l10n->t('Eine Serie mit bereits erzeugten Läufen kann nicht gelöscht werden. Beende sie stattdessen.'));
		}
	}

	/**
	 * @param array<string, mixed> $data
	 * @return array<string, mixed>
	 */
	private function validate(array $data, ?Recurring $existing = null): array {
		$catchUp = $data['catchUp'] ?? false;
		if (!is_bool($catchUp)) {
			throw new ValidationException($this->l10n->t('Die Angabe für catchUp muss ein boolescher Wert sein.'));
		}

		$name = array_key_exists('name', $data) ? $data['name'] : $existing?->getName();
		if (!is_scalar($name) && $name !== null) {
			throw new ValidationException($this->l10n->t('Der Serienname ist ungültig.'));
		}
		$name = trim((string)$name);
		if ($name === '') {
			throw new ValidationException($this->l10n->t('Bitte einen Namen für die Serie angeben.'));
		}
		if (mb_strlen($name) > 255) {
			throw new ValidationException($this->l10n->t('Der Serienname darf höchstens 255 Zeichen lang sein.'));
		}
		if (!mb_check_encoding($name, 'UTF-8') || preg_match('/[\x00-\x1F\x7F]/', $name) === 1) {
			throw new ValidationException($this->l10n->t('Der Serienname enthält ungültige Zeichen.'));
		}

		$interval = $this->integer(
			array_key_exists('intervalMonths', $data) ? $data['intervalMonths'] : $existing?->getIntervalMonths(),
			'intervalMonths', 1, 12,
		);
		if (!in_array($interval, self::INTERVALS, true)) {
			throw new ValidationException($this->l10n->t('Das Intervall muss 1, 3, 6 oder 12 Monate betragen.'));
		}
		$anchor = $this->integer(
			array_key_exists('anchorDay', $data) ? $data['anchorDay'] : $existing?->getAnchorDay(),
			'anchorDay', 1, 31,
		);
		$startValue = array_key_exists('startDate', $data) ? $data['startDate'] : $existing?->getStartDate();
		$start = $this->date($startValue, 'startDate');
		if ((int)$start->format('j') !== min($anchor, (int)$start->format('t'))) {
			throw new ValidationException($this->l10n->t('Der Ankertag muss zum ersten Termin passen.'));
		}

		$billingMode = $this->enum(
			array_key_exists('billingMode', $data) ? $data['billingMode'] : ($existing?->getBillingMode() ?? Recurring::BILLING_ADVANCE),
			'billingMode', Recurring::BILLING_MODES,
		);
		$periodType = $this->enum(
			array_key_exists('periodType', $data) ? $data['periodType'] : ($existing?->getPeriodType() ?? Recurring::PERIOD_CALENDAR),
			'periodType', Recurring::PERIOD_TYPES,
		);
		$endType = $this->enum(
			array_key_exists('endType', $data) ? $data['endType'] : ($existing?->getEndType() ?? Recurring::END_NONE),
			'endType', Recurring::END_TYPES,
		);
		$endCount = null;
		if ($endType === Recurring::END_COUNT) {
			$endCount = $this->integer(
				array_key_exists('endCount', $data) ? $data['endCount'] : $existing?->getEndCount(),
				'endCount', 1, self::MAX_END_COUNT,
			);
		}
		$endDate = null;
		if ($endType === Recurring::END_DATE) {
			$endValue = array_key_exists('endDate', $data) ? $data['endDate'] : $existing?->getEndDate();
			$endDate = $this->date($endValue, 'endDate');
			if ($endDate < $start) {
				throw new ValidationException($this->l10n->t('Das Enddatum darf nicht vor dem ersten Termin liegen.'));
			}
		}

		$mode = $this->enum(
			array_key_exists('mode', $data) ? $data['mode'] : ($existing?->getMode() ?? Recurring::MODE_DRAFT),
			'mode', Recurring::MODES,
		);
		$mailSubject = $this->optionalString(
			array_key_exists('mailSubject', $data) ? $data['mailSubject'] : $existing?->getMailSubject(),
			'mailSubject', 255,
		);
		if ($mailSubject !== null && (!mb_check_encoding($mailSubject, 'UTF-8') || preg_match('/[\x00-\x1F\x7F]/', $mailSubject) === 1)) {
			throw new ValidationException($this->l10n->t('Der Mail-Betreff enthält ungültige Zeichen.'));
		}
		$mailBodyValue = array_key_exists('mailBody', $data) ? $data['mailBody'] : $existing?->getMailBody();
		if ($mailBodyValue !== null && !is_scalar($mailBodyValue)) {
			throw new ValidationException($this->l10n->t('Der Mailtext ist ungültig.'));
		}
		$mailBody = trim((string)$mailBodyValue) === '' ? null : (string)$mailBodyValue;
		if ($mailBody !== null && (!mb_check_encoding($mailBody, 'UTF-8')
			|| mb_strlen($mailBody) > self::MAX_MAIL_BODY_LENGTH
			|| preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $mailBody) === 1)) {
			throw new ValidationException($this->l10n->t('Der Mailtext ist zu lang oder enthält ungültige Zeichen.'));
		}
		$customerId = array_key_exists('customerId', $data)
			? $this->optionalId($data['customerId'], 'customerId')
			: $existing?->getCustomerId();
		$fromInvoiceId = array_key_exists('fromInvoiceId', $data)
			? $this->optionalId($data['fromInvoiceId'], 'fromInvoiceId')
			: null;

		return [
			'name' => $name,
			'intervalMonths' => $interval,
			'anchorDay' => $anchor,
			'startDate' => $start,
			'billingMode' => $billingMode,
			'periodType' => $periodType,
			'endType' => $endType,
			'endCount' => $endCount,
			'endDate' => $endDate,
			'mode' => $mode,
			'mailSubject' => $mailSubject,
			'mailBody' => $mailBody,
			'customerId' => $customerId,
			'fromInvoiceId' => $fromInvoiceId,
			'catchUp' => $catchUp,
		];
	}

	/** @param array<string, mixed> $data */
	private function assertItems(array $data, bool $fromInvoice): void {
		if (!array_key_exists('items', $data)) {
			if (!$fromInvoice) {
				throw new ValidationException($this->l10n->t('Die Serie benötigt mindestens eine Position.'));
			}
			return;
		}
		if (!is_array($data['items']) || $data['items'] === []) {
			throw new ValidationException($this->l10n->t('Die Serie benötigt mindestens eine Position.'));
		}
		foreach ($data['items'] as $item) {
			if (!is_array($item)) {
				throw new ValidationException($this->l10n->t('Die Positionen sind ungültig.'));
			}
		}
	}

	/** @param array<string, mixed> $data
	 *  @return array<string, mixed>
	 */
	private function templateData(array $data): array {
		return array_diff_key($data, array_flip(self::TEMPLATE_FIELDS_EXCLUDED));
	}

	/** @param array<string, mixed> $values */
	private function applyValues(Recurring $series, array $values): void {
		$series->setName($values['name']);
		$series->setCustomerId($values['customerId']);
		$series->setIntervalMonths($values['intervalMonths']);
		$series->setAnchorDay($values['anchorDay']);
		$series->setStartDate($values['startDate']);
		$series->setBillingMode($values['billingMode']);
		$series->setPeriodType($values['periodType']);
		$series->setEndType($values['endType']);
		$series->setEndCount($values['endCount']);
		$series->setEndDate($values['endDate']);
		$series->setMode($values['mode']);
		$series->setMailSubject($values['mailSubject']);
		$series->setMailBody($values['mailBody']);
	}

	/** @param array<string, mixed> $values */
	private function firstIndex(array $values, ?int $companyId): int {
		return $values['catchUp'] ? 0 : $this->calculator->firstIndexOnOrAfter(
			$values['startDate'], $values['anchorDay'], $values['intervalMonths'], $this->clock->today($companyId),
		);
	}

	private function date(mixed $value, string $field): DateTime {
		if ($value instanceof DateTimeInterface) {
			$value = $value->format('Y-m-d');
		}
		if (!is_string($value)) {
			throw new ValidationException($this->l10n->t('Bitte ein gültiges Datum für %1$s angeben.', [$field]));
		}
		$date = DateTime::createFromFormat('!Y-m-d', $value, new DateTimeZone('UTC'));
		$errors = DateTime::getLastErrors();
		if ($date === false || $date->format('Y-m-d') !== $value
			|| ($errors !== false && ($errors['warning_count'] > 0 || $errors['error_count'] > 0))) {
			throw new ValidationException($this->l10n->t('Bitte ein gültiges Datum für %1$s im Format JJJJ-MM-TT angeben.', [$field]));
		}
		if ($date < new DateTime(self::MIN_DATE, new DateTimeZone('UTC'))
			|| $date > new DateTime(self::MAX_DATE, new DateTimeZone('UTC'))) {
			throw new ValidationException($this->l10n->t('Das Datum für %1$s liegt außerhalb des erlaubten Bereichs.', [$field]));
		}
		return $date;
	}

	private function integer(mixed $value, string $field, int $minimum, ?int $maximum = null): int {
		if (is_int($value)) {
			$number = $value;
		} elseif (is_string($value) && preg_match('/^\d+$/', $value) === 1) {
			$normalized = ltrim($value, '0');
			$normalized = $normalized === '' ? '0' : $normalized;
			$maximumInteger = (string)PHP_INT_MAX;
			if (strlen($normalized) > strlen($maximumInteger)
				|| (strlen($normalized) === strlen($maximumInteger) && strcmp($normalized, $maximumInteger) > 0)) {
				throw new ValidationException($this->l10n->t('Der Wert für %1$s liegt außerhalb des erlaubten Bereichs.', [$field]));
			}
			$number = (int)$normalized;
		} else {
			throw new ValidationException($this->l10n->t('Bitte eine ganze Zahl für %1$s angeben.', [$field]));
		}
		if ($number < $minimum || ($maximum !== null && $number > $maximum)) {
			throw new ValidationException($this->l10n->t('Der Wert für %1$s liegt außerhalb des erlaubten Bereichs.', [$field]));
		}
		return $number;
	}

	private function optionalId(mixed $value, string $field): ?int {
		if ($value === null || $value === '') {
			return null;
		}
		return $this->integer($value, $field, 1);
	}

	private function optionalString(mixed $value, string $field, ?int $maximum = null): ?string {
		if ($value === null || $value === '') {
			return null;
		}
		if (!is_scalar($value)) {
			throw new ValidationException($this->l10n->t('Der Wert für %1$s ist ungültig.', [$field]));
		}
		$value = trim((string)$value);
		if ($value === '') {
			return null;
		}
		if ($maximum !== null && mb_strlen($value) > $maximum) {
			throw new ValidationException($this->l10n->t('Der Wert für %1$s ist zu lang.', [$field]));
		}
		return $value;
	}

	/** @param list<string> $allowed */
	private function enum(mixed $value, string $field, array $allowed): string {
		if (!is_scalar($value)) {
			throw new ValidationException($this->l10n->t('Der Wert für %1$s ist ungültig.', [$field]));
		}
		$value = (string)$value;
		if (!in_array($value, $allowed, true)) {
			throw new ValidationException($this->l10n->t('Der Wert für %1$s ist ungültig.', [$field]));
		}
		return $value;
	}
}
