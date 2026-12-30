<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTime;
use DateTimeInterface;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\Customer;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItem;
use OCA\Rechnungswerk\Db\InvoiceItemMapper;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Db\TextSnippet;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\NumberFormatException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\DB\Exception as DbException;
use OCP\IDBConnection;
use OCP\IL10N;
use Psr\Log\LoggerInterface;

class InvoiceService {

	use IdempotencyKeyTrait;

	public const LIST_LIMIT_MAX = ListPaging::LIMIT_MAX;
	public const IDEMPOTENCY_KEY_MAX = 255;
	public const DATEV_SEND_LEASE_SECONDS = 1200;
	public const MAX_ROUNDING_ADJUSTMENT_CENTS = 99;
	public const LIST_FILTERS = ['companyId', 'orderNumber', 'referenceNumber', 'status', 'from', 'to', 'limit', 'offset', 'search', 'customerId', 'paymentStatus', 'recurringId'];
	private const RECIPIENT_FIELDS = [
		'recipientName', 'recipientContactId', 'recipientAddressAddition', 'recipientAddress', 'recipientPostalCode',
		'recipientCity', 'recipientCountry', 'recipientEmail', 'recipientVatId', 'recipientCustomerNumber',
		'recipientContactPerson', 'recipientPhone', 'supplierNumber',
	];
	/** Set by the order; changing them on an advance would break the final invoice. */
	private const ADVANCE_LOCKED_FIELDS = [
		'items', 'customerId', 'specialTaxCase', 'taxExemptionReason', 'roundingAdjustmentCents', 'discountTerms',
	];
	/** Same reason; the deduction lines are set by the server on top. */
	private const FINAL_LOCKED_FIELDS = ['customerId', 'specialTaxCase', 'taxExemptionReason'];
	private const MAX_TAX_RATE_BP = 9990;
	private const ORDER_TITLE_MAX = 255;
	public const SEARCH_MAX_LENGTH = 100;
	public const WARNING_IDEMPOTENT_REPLAY = 'IDEMPOTENT_REPLAY';
	public const WARNING_TAX_RATE_OVERRIDDEN = 'TAX_RATE_OVERRIDDEN_SMALL_BUSINESS';

	public function __construct(
		private readonly InvoiceMapper $invoiceMapper,
		private readonly InvoiceItemMapper $itemMapper,
		private readonly SettingsService $settingsService,
		private readonly ZugferdService $zugferdService,
		private readonly ArchiveService $archiveService,
		private readonly DocumentStore $documentStore,
		private readonly MailService $mailService,
		private readonly CountryService $countryService,
		private readonly IDBConnection $db,
		private readonly LoggerInterface $logger,
		private readonly NumberFormatMessage $numberFormatMessage,
		private readonly IL10N $l10n,
		private readonly AuditService $auditService,
		private readonly CompanyClock $clock,
		private readonly AttachmentService $attachmentService,
		private readonly DirectDebitService $directDebitService,
		private readonly TextSnippetService $textSnippetService,
		private readonly EntitlementService $entitlementService,
	) {
	}

	/**
	 * Only new business is locked: a started order can still be edited, paid and settled without WerkPlus.
	 *
	 * @throws FeatureLockedException
	 */
	public function assertAdvancesEnabled(): void {
		if (!$this->entitlementService->hasFeature(OrderService::FLAG)) {
			throw new FeatureLockedException($this->l10n->t('Abschlagsrechnungen sind Teil von WerkPlus.'), OrderService::FLAG, ErrorCode::ORDER_FEATURE_LOCKED);
		}
	}

	/**
	 * @param array<string, mixed> $query Rohwerte der Filter; ohne Filter der ganze Bestand
	 * @return array<int, array<string, mixed>> serialized invoices, each with a
	 *   "relatedNumber" (the original invoice number a storno refers to, or null)
	 * @throws ValidationException
	 */
	public function list(array $query = []): array {
		$filter = $this->listFilter($query);
		$invoices = $this->invoiceMapper->findFiltered($filter);
		// Build an id -> number lookup from the same result set so resolving the
		// storno's original number needs no extra query (no N+1).
		$numbersById = [];
		foreach ($invoices as $invoice) {
			$numbersById[(int)$invoice->getId()] = $invoice->getNumber();
		}
		// Im gefilterten Ausschnitt fehlt das Original eines Stornos oft: gesammelt nachladen statt je Zeile.
		$missing = [];
		foreach ($invoices as $invoice) {
			$relatedId = $invoice->getRelatedInvoiceId();
			if ($relatedId !== null && !array_key_exists($relatedId, $numbersById)) {
				$missing[] = $relatedId;
			}
		}
		if ($missing !== []) {
			$numbersById += $this->invoiceMapper->findNumbersByIds($missing);
		}
		return array_map(function (Invoice $invoice) use ($numbersById): array {
			$data = $invoice->jsonSerialize();
			$relatedId = $invoice->getRelatedInvoiceId();
			$data['relatedNumber'] = $relatedId !== null ? ($numbersById[$relatedId] ?? null) : null;
			// The list feeds the payment-status column/filter (#117); the derived
			// status is not stored, so compute it here just like present() does.
			$data['paymentStatus'] = $this->derivePaymentStatus($invoice);
			$data['quoteStatus'] = $this->deriveQuoteStatus($invoice);
			return $data;
		}, $invoices);
	}

	/**
	 * @param array<string, mixed> $query
	 * @return array{companyId: int, orderNumber?: string, referenceNumber?: string, search?: string, customerId?: int, recurringId?: int, paymentStatus?: string, today?: DateTime, status?: string, from?: DateTime, to?: DateTime, limit?: int, offset?: int}
	 * @throws ValidationException
	 */
	private function listFilter(array $query): array {
		$given = static fn (string $key): bool => isset($query[$key]) && is_scalar($query[$key]) && trim((string)$query[$key]) !== '';
		$filter = ['companyId' => $this->companyOf($query)];
		foreach (['orderNumber', 'referenceNumber'] as $key) {
			if ($given($key)) {
				$filter[$key] = trim((string)$query[$key]);
			}
		}
		if ($given('search')) {
			$filter['search'] = mb_substr(trim((string)$query['search']), 0, self::SEARCH_MAX_LENGTH);
		}
		$customerId = $this->customerFilter($query);
		if ($customerId !== null) {
			$filter['customerId'] = $customerId;
		}
		$recurringId = $this->recurringFilter($query);
		if ($recurringId !== null) {
			$filter['recurringId'] = $recurringId;
		}
		if (isset($query['paymentStatus']) && !is_scalar($query['paymentStatus'])) {
			throw new ValidationException($this->l10n->t('Unbekannter Zahlungsstatus "%1$s". Erlaubt sind paid, unpaid und overdue.', ['…']));
		}
		if ($given('paymentStatus')) {
			$paymentStatus = trim((string)$query['paymentStatus']);
			if (!in_array($paymentStatus, [Invoice::PAYMENT_PAID, Invoice::PAYMENT_UNPAID, Invoice::PAYMENT_OVERDUE], true)) {
				throw new ValidationException($this->l10n->t('Unbekannter Zahlungsstatus "%1$s". Erlaubt sind paid, unpaid und overdue.', [$paymentStatus]));
			}
			$filter['paymentStatus'] = $paymentStatus;
			$filter['today'] = $this->clock->today($filter['companyId']);
		}
		if ($given('status')) {
			$status = trim((string)$query['status']);
			if (!in_array($status, Invoice::STATUSES, true)) {
				throw new ValidationException($this->l10n->t('Unbekannter Status "%1$s". Erlaubt sind draft, committed und cancelled.', [$status]));
			}
			$filter['status'] = $status;
		}
		foreach (['from', 'to'] as $key) {
			if (!$given($key)) {
				continue;
			}
			$raw = trim((string)$query[$key]);
			$date = DateTime::createFromFormat('!Y-m-d', $raw);
			if ($date === false || $date->format('Y-m-d') !== $raw) {
				throw new ValidationException($this->l10n->t('"%1$s" ist kein gültiges Datum. Erwartet wird JJJJ-MM-TT, zum Beispiel 2026-01-31.', [$raw]));
			}
			$filter[$key] = $date;
		}
		return $filter + ListPaging::parse($query, $this->l10n);
	}

	/**
	 * @param array<string, mixed> $request
	 * @throws ValidationException
	 */
	private function company(array $request): Settings {
		return CompanyChoice::of($request['companyId'] ?? null, $this->settingsService, $this->l10n);
	}

	/**
	 * @param array<string, mixed> $query
	 * @throws ValidationException
	 */
	private function customerFilter(array $query): ?int {
		$value = $query['customerId'] ?? null;
		if ($value === null || (is_scalar($value) && trim((string)$value) === '')) {
			return null;
		}
		return $this->positiveInt(is_scalar($value) ? (string)$value : '…', 'customerId');
	}

	/**
	 * @param array<string, mixed> $query
	 * @throws ValidationException
	 */
	private function recurringFilter(array $query): ?int {
		$value = $query['recurringId'] ?? null;
		if ($value === null || (is_scalar($value) && trim((string)$value) === '')) {
			return null;
		}
		return $this->positiveInt(is_scalar($value) ? (string)$value : '…', 'recurringId');
	}

	/** @throws ValidationException */
	private function positiveInt(string $raw, string $name): int {
		$raw = trim($raw);
		if (!ctype_digit($raw) || (int)$raw < 1) {
			throw new ValidationException($this->l10n->t('"%1$s" ist keine gültige Angabe für %2$s. Erwartet wird eine ganze Zahl ab %3$s.', [$raw, $name, '1']));
		}
		return (int)$raw;
	}

	/**
	 * Gesamtzahl der Treffer ohne limit/offset, für Blätterlisten.
	 *
	 * @param array<string, mixed> $query dieselben Filter wie list()
	 * @throws ValidationException
	 */
	public function count(array $query = []): int {
		$filter = $this->listFilter($query);
		unset($filter['limit'], $filter['offset']);
		return $this->invoiceMapper->countFiltered($filter);
	}

	/** @return ?string null once the invoice is gone */
	public function statusOf(int $id): ?string {
		try {
			return $this->findById($id)->getStatus();
		} catch (NotFoundException) {
			return null;
		}
	}

	/**
	 * @param array<string, mixed> $request
	 * @throws ValidationException
	 * @throws FeatureLockedException
	 */
	private function companyForNew(array $request): Settings {
		$company = $this->company($request);
		CompanyChoice::assertNewDocuments($company, $this->entitlementService, $this->l10n);
		return $company;
	}

	/**
	 * @throws ValidationException
	 * @throws FeatureLockedException
	 */
	public function assertFollowUpAllowed(Invoice $source): void {
		$this->assertNewDocumentsAllowed($source->getCompanyId());
	}

	/**
	 * @throws ValidationException
	 * @throws FeatureLockedException
	 */
	public function assertNewDocumentsAllowed(?int $companyId): void {
		CompanyChoice::assertNewDocuments($this->settingsService->getCompany($companyId), $this->entitlementService, $this->l10n);
	}

	/**
	 * @param array<string, mixed> $request
	 * @throws ValidationException
	 */
	public function companyOf(array $request): int {
		return (int)$this->company($request)->getId();
	}

	/** @throws NotFoundException */
	public function companyIdOf(int $id): ?int {
		return $this->findById($id)->getCompanyId();
	}

	/**
	 * @param int[] $invoiceIds
	 * @return array<int, Invoice> keyed by invoice id
	 */
	public function recurringRunInvoices(int $recurringId, array $invoiceIds): array {
		return $this->invoiceMapper->findByRecurringRunIds($recurringId, $invoiceIds);
	}

	/**
	 * Offene und überfällige Rechnungen zum Firmentag: festgeschrieben, nicht bezahlt, keine Stornos.
	 *
	 * @param array<string, mixed> $query optional customerId
	 * @return array{openCount: int, openTotalCents: int, overdueCount: int, overdueTotalCents: int, asOf: string, currency: string}
	 * @throws ValidationException
	 */
	public function openSummary(array $query = []): array {
		$customerId = $this->customerFilter($query);
		$companyId = $this->companyOf($query);
		$today = $this->clock->today($companyId);
		return $this->invoiceMapper->openTotals($today, $companyId, $customerId) + [
			'asOf' => $today->format('Y-m-d'),
			'currency' => 'EUR',
		];
	}

	/**
	 * @return array<string, mixed> invoice fields plus an "items" list
	 * @throws NotFoundException
	 */
	public function get(int $id): array {
		$invoice = $this->assertInvoiceType($this->findById($id));
		return $this->present($invoice);
	}

	/**
	 * @param array<string, mixed> $data
	 * @param ?string $idempotencyKey Wiederholt ein Klient denselben Schluessel, bekommt er die schon angelegte Rechnung
	 * @return array<string, mixed>
	 * @throws ValidationException
	 */
	public function create(string $userId, array $data, ?int $apiKeyId = null, ?string $idempotencyKey = null): array {
		$idempotencyHash = $this->idempotencyHash($userId, $apiKeyId, $idempotencyKey);
		$now = new DateTime(); // tz-ok: Zeitstempel, Kalendertage kommen aus CompanyClock
		$invoice = new Invoice();
		$invoice->setOwnerUserId($userId);
		$invoice->setApiKeyId($apiKeyId);
		$invoice->setIdempotencyKey($idempotencyHash);
		$invoice->setStatus(Invoice::STATUS_DRAFT);
		$invoice->setInvoiceType(Invoice::TYPE_INVOICE);
		$invoice->setCreatedAt($now);
		$invoice->setUpdatedAt($now);
		$this->applyHeader($invoice, $data);
		$settings = $this->companyForNew($data);
		$invoice->setCompanyId($settings->getId());
		$this->directDebitService->applyToDraft($invoice, $data, $settings);
		// Positionen VOR der Transaktion auswerten: eine unlesbare Menge oder ein
		// unlesbarer Preis soll die Datenbank gar nicht erst anfassen, so wie es
		// beim Empfaengerland in applyHeader() schon der Fall ist (#180).
		// Nebeneffekt: der Settings-Zugriff darin kann eine Zeile anlegen, und ein
		// fehlschlagender INSERT wuerde die Transaktion auf PostgreSQL abbrechen —
		// dieselbe Ueberlegung wie in commit().
		$warnings = [];
		$items = $this->extractItems($data, $invoice->getCompanyId(), $warnings);
		array_push($warnings, ...$this->directDebitService->warnings($invoice, $settings));

		$existing = $idempotencyHash !== null ? $this->invoiceMapper->findByIdempotencyKey($idempotencyHash) : null;
		if ($existing !== null) {
			return $this->present($existing) + ['warnings' => [...$warnings, self::WARNING_IDEMPOTENT_REPLAY]];
		}

		$this->db->beginTransaction();
		try {
			$invoice = $this->invoiceMapper->insert($invoice);
			$this->replaceItems($invoice, $items);
			$this->recomputeTotals($invoice);
			$this->invoiceMapper->update($invoice);
			$this->auditService->record(AuditEntry::CREATE, $invoice);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			// Zwei gleichzeitige Aufrufe mit demselben Schluessel: der zweite verliert am Unique-Index.
			if ($idempotencyHash !== null && $e instanceof DbException && $e->getReason() === DbException::REASON_UNIQUE_CONSTRAINT_VIOLATION) {
				$existing = $this->invoiceMapper->findByIdempotencyKey($idempotencyHash);
				if ($existing !== null) {
					return $this->present($existing) + ['warnings' => [...$warnings, self::WARNING_IDEMPOTENT_REPLAY]];
				}
			}
			throw $e;
		}

		return $this->present($invoice) + ['warnings' => $warnings];
	}

	/**
	 * Type-guarded entry point for InvoiceController: rejects a quote id before
	 * reusing the shared update() transaction (see assertInvoiceType()).
	 *
	 * @param array<string, mixed> $data
	 * @return array<string, mixed>
	 * @throws NotFoundException
	 * @throws IllegalStateException
	 */
	public function updateInvoice(int $id, array $data): array {
		$this->assertInvoiceType($this->findById($id));
		return $this->update($id, $data);
	}

	/**
	 * @param array<string, mixed> $data
	 * @return array<string, mixed>
	 * @throws NotFoundException
	 * @throws IllegalStateException
	 */
	public function update(int $id, array $data): array {
		// Fast 404/409 outside the transaction for a quick user-visible error.
		$invoice = $this->findById($id);
		$this->assertNotRecurringTemplate($invoice);
		$this->assertDraft($invoice);
		$this->assertOrderFieldsUntouched($invoice, $data);
		if ($invoice->isFinalInvoice() && is_array($data['items'] ?? null)) {
			$data['items'] = $this->withoutDeductions($invoice, $data['items']);
		}
		// Wie in create(): Eingaben auswerten, bevor die Transaktion aufgeht (#180).
		$warnings = [];
		$items = array_key_exists('items', $data) ? $this->extractItems($data, $invoice->getCompanyId(), $warnings, $this->fixedTaxation($invoice, $this->billedInvoices($invoice))) : null;
		$settings = $this->settingsService->getCompany($invoice->getCompanyId());

		$this->db->beginTransaction();
		try {
			// Re-read under a row lock so a concurrent commit() cannot slip
			// between our pre-check and this write and leave a committed
			// invoice with its status overwritten back to draft.
			$this->lockOrderOf($invoice);
			$invoice = $this->findByIdForUpdate($id);
			$this->assertNotRecurringTemplate($invoice);
			$this->assertDraft($invoice);
			$billed = $this->billedInvoices($invoice);
			$this->assertNotSettled($billed);
			$recipient = $this->recipientIdentity($invoice);
			$this->applyHeader($invoice, $data);
			if ($invoice->getOrderId() !== null || $billed !== []) {
				$this->assertSameRecipient($invoice, $recipient);
			}
			if (in_array($invoice->getInvoiceType(), [Invoice::TYPE_INVOICE, Invoice::TYPE_ORDER], true)) {
				$this->directDebitService->applyToDraft($invoice, $data, $settings);
				array_push($warnings, ...$this->directDebitService->warnings($invoice, $settings));
			}
			if ($items !== null) {
				$this->replaceItems($invoice, $items);
			}
			if ($invoice->isFinalInvoice()) {
				$this->replaceDeductions($invoice);
			}
			$this->recomputeTotals($invoice, $this->fixedTaxation($invoice, $billed));
			$this->assertOrderCoversInvoices($invoice, $billed);
			$invoice->setUpdatedAt(new DateTime());
			// Edited by a person, so the creating key may no longer delete it.
			$invoice->setApiKeyId(null);
			$this->invoiceMapper->update($invoice);
			$this->auditService->record(AuditEntry::UPDATE, $invoice);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}

		return $this->present($invoice) + ['warnings' => $warnings];
	}

	/**
	 * Type-guarded entry point for InvoiceController: rejects a quote id before
	 * reusing the shared delete() transaction (see assertInvoiceType()).
	 * With $apiKeyId set, only drafts created by that key are deletable.
	 *
	 * @throws NotFoundException
	 * @throws IllegalStateException
	 */
	public function deleteInvoice(int $id, ?int $apiKeyId = null): void {
		$this->assertInvoiceType($this->findById($id));
		$this->delete($id, $apiKeyId);
	}

	/**
	 * @throws NotFoundException
	 * @throws IllegalStateException
	 */
	public function delete(int $id, ?int $apiKeyId = null): void {
		$this->assertNotRecurringTemplate($this->findById($id)); // Fast 404 before opening a transaction.

		$this->db->beginTransaction();
		try {
			// Re-read under a row lock to prevent a concurrent commit() from
			// slipping through: without this a committed (GoBD-relevant)
			// invoice could be deleted by a concurrent in-flight delete call.
			$this->lockOrderOf($this->findById($id));
			$invoice = $this->findByIdForUpdate($id);
			$this->assertNotRecurringTemplate($invoice);
			$this->assertCreatedByKey($invoice, $apiKeyId);
			$this->assertDraft($invoice);
			if ($invoice->getInvoiceType() === Invoice::TYPE_ORDER && $this->invoicesOfOrder($invoice) !== []) {
				throw $this->orderState($this->l10n->t('Zu diesem Auftrag gibt es schon Rechnungen. Er lässt sich deshalb nicht löschen.'));
			}
			$this->itemMapper->deleteByInvoice((int)$invoice->getId());
			$this->invoiceMapper->delete($invoice);
			$this->auditService->record(AuditEntry::DELETE, $invoice);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}
		// Die Anhang-Ablage mit aufräumen, damit eine wiederverwendete ID
		// keine fremden Anhänge an einen neuen Beleg hängen kann. Ein Fehler
		// beim Aufräumen darf das Löschen des Belegs nicht abwürgen.
		try {
			$this->attachmentService->removeAll($invoice);
		} catch (\Throwable $e) {
			$this->logger->warning('Rechnungswerk: Anhang-Ablage konnte nicht bereinigt werden', [
				'invoice' => $invoice->getId(),
				'exception' => $e,
			]);
		}
	}

	/**
	 * Festschreibung: assign the final sequential number and lock the invoice.
	 *
	 * @return array<string, mixed>
	 * @throws NotFoundException
	 * @throws IllegalStateException
	 * @throws ValidationException
	 */
	public function commit(int $id): array {
		$invoice = $this->assertInvoiceType($this->findById($id));
		$this->assertDraft($invoice);
		if ($invoice->isAdvance()) {
			$this->assertAdvancesEnabled();
		}

		$items = $this->itemMapper->findByInvoice((int)$invoice->getId());
		if (count($items) === 0) {
			throw new ValidationException($this->l10n->t('Eine Rechnung ohne Positionen kann nicht festgeschrieben werden.'));
		}
		if (($invoice->getRecipientName() ?? '') === '') {
			throw new ValidationException($this->l10n->t('Ein Empfänger ist zum Festschreiben erforderlich.'));
		}

		$settings = $this->settingsService->getCompany($invoice->getCompanyId());
		$this->assertSellerNameSet($settings);
		$this->assertIntraCommunityComplete($invoice, $settings);

		$now = new DateTime(); // tz-ok: Zeitstempel, Kalendertage kommen aus CompanyClock

		$this->db->beginTransaction();
		try {
			// Re-read under a row lock and re-check the status inside the
			// transaction. Two concurrent commits on the same draft would
			// otherwise both pass the pre-check and each reserve a number,
			// leaving a gap in the sequence (GoBD violation).
			$order = $this->lockOrderOf($invoice);
			$invoice = $this->findByIdForUpdate($id);
			$this->assertInvoiceType($invoice);
			$this->assertDraft($invoice);
			if ($order !== null) {
				$this->assertOrderTaxation($order, $settings);
			}
			if ($invoice->isFinalInvoice()) {
				$this->settleAdvances($invoice);
			}

			$today = $this->clock->today($invoice->getCompanyId());
			$number = $this->settingsService->reserveNextNumber($today, $settings->getId());
			// The unique index ignores numbers without a company.
			$invoice->setCompanyId($settings->getId());
			$invoice->setNumber($number);
			$invoice->setStatus(Invoice::STATUS_COMMITTED);
			$invoice->setIssueDate($today);
			if ($invoice->getPaymentTermDays() !== null) {
				$due = (clone $today);
				$due->modify('+' . (int)$invoice->getPaymentTermDays() . ' days');
				$invoice->setDueDate($due);
			}
			if ($invoice->isFinalInvoice() && (int)$invoice->getTotalCents() === 0) {
				// Nothing is left to collect, so it must neither need a mandate nor become overdue.
				$invoice->setPaymentMethod(Invoice::PAYMENT_METHOD_TRANSFER);
				$invoice->setMandateId(null);
				$invoice->setPaidAt($today);
				$invoice->setDueDate(null);
			}
			$this->directDebitService->prepareCommit($invoice, $settings);
			$invoice->setCommittedAt($now);
			$invoice->setUpdatedAt($now);
			$this->recomputeTotals($invoice);
			$this->invoiceMapper->update($invoice);
			$this->auditService->record(AuditEntry::COMMIT, $invoice);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}

		// Fire-and-forget DATEV hand-off AFTER the invoice is committed: the
		// invoice is already legally finalised, so a mail failure must never
		// roll it back — it is only logged. The result is surfaced to the UI.
		// Beleg einfrieren, BEVOR er irgendwohin geht (#181, Schritt 2). Ab hier
		// wird er nur noch gelesen, nie neu erzeugt: DATEV, Kundenversand,
		// Download und Ablage bekommen damit garantiert dieselbe Datei.
		//
		// Ausserhalb der Transaktion, weil ein Dateisystem-Schreibvorgang sich
		// nicht zurueckrollen laesst — und weil die Rechnungsnummer erst in der
		// Transaktion entsteht, vorher gaebe es gar nichts zu rendern.
		$this->freezeDocument($invoice);

		$result = $this->present($invoice);
		$result['datevMailSent'] = $this->maybeSendToDatev($invoice);
		$result['archived'] = $this->maybeArchive($invoice);
		return $result;
	}

	/**
	 * Beleg ablegen (#181, Schritt 2), regulaer beim Festschreiben.
	 *
	 * Ein Fehlschlag darf die bereits festgeschriebene Rechnung nicht kippen —
	 * sie ist rechtlich fertig. Er wird protokolliert; die Rechnung bleibt dann
	 * ohne eingefrorenen Beleg und faellt beim Abruf auf Neuerzeugung zurueck.
	 * Der Hintergrundauftrag aus Schritt 3 nimmt sie beim naechsten Lauf mit.
	 *
	 * Oeffentlich, weil der Nachzieh-Auftrag (DocumentBackfillService) genau
	 * diesen Weg gehen muss: wuerde er die Erzeugung nachbauen, koennten sich
	 * nachgezogene und regulaer eingefrorene Belege auseinanderentwickeln, sobald
	 * sich an einer der beiden Stellen etwas aendert.
	 *
	 * @param bool $backfilled true, wenn der Beleg nicht beim Festschreiben,
	 *   sondern nachtraeglich entsteht — das gehoert an den Datensatz, weil ein
	 *   nachgezogener Beleg inhaltlich stimmt, im Aussehen aber der heutige Stand ist
	 * @return bool ob am Ende ein eingefrorener Beleg vorliegt
	 */
	public function freezeDocument(Invoice $invoice, bool $backfilled = false): bool {
		try {
			$settings = $this->settingsService->getCompany($invoice->getCompanyId());

			// Liegt die eigene Datei schon, wird nie neu gerendert: die Ablage ist nur
			// einmal beschreibbar. Fehlen dann noch die Angaben am Datensatz — die
			// Datei war geschrieben, das Update danach scheiterte —, werden sie aus
			// dem abgelegten Inhalt nachgezogen. Ohne das bliebe document_frozen_at
			// leer und der Hintergrundauftrag griffe dieselbe Rechnung endlos auf.
			$existing = $this->documentStore->read($invoice);
			if ($existing !== null) {
				if ($invoice->getDocumentFrozenAt() !== null) {
					return true;
				}
				if ($this->zugferdService->isDocumentOf($invoice, $existing)) {
					$this->stampDocument($invoice, hash('sha256', $existing), $settings, $backfilled);
					return true;
				}
				// After a database restore without the app data, ids are reused and the file belongs to another invoice.
				$this->logger->warning('Rechnungswerk: abgelegter Beleg einer anderen Rechnung beiseitegelegt', [
					'invoice' => $invoice->getId(),
					'number' => $invoice->getNumber(),
					'keptAs' => $this->documentStore->setAside($invoice),
				]);
			}

			$items = $this->itemMapper->findByInvoice((int)$invoice->getId());
			[$relatedNumber, $relatedIssueDate] = $this->relatedReference($invoice);
			$pdf = $this->zugferdService->generatePdf($invoice, $items, $settings, $relatedNumber, $relatedIssueDate);

			$this->stampDocument($invoice, $this->documentStore->freeze($invoice, $pdf), $settings, $backfilled);
			return true;
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: Beleg konnte nicht eingefroren werden', [
				'invoice' => $invoice->getId(),
				'number' => $invoice->getNumber(),
				'exception' => $e,
			]);
			return false;
		}
	}

	/**
	 * Die Angaben zum eingefrorenen Beleg an die Rechnung schreiben.
	 *
	 * Der Dateiname entsteht aus dem aktuellen Namensschema. Beim Festschreiben
	 * ist das genau der Name, den der Kunde bekommt; beim Nachziehen ist es der
	 * beste verfuegbare Stand — welchen Namen die Datei damals trug, steht
	 * nirgends im Datensatz.
	 */
	private function stampDocument(Invoice $invoice, string $hash, Settings $settings, bool $backfilled): void {
		$invoice->setDocumentSha256($hash);
		$invoice->setDocumentFileName(InvoiceCalculator::buildPdfFileName($invoice, $settings));
		$invoice->setDocumentFrozenAt(new DateTime());
		$invoice->setDocumentBackfilled($backfilled ? 1 : 0);
		$this->invoiceMapper->update($invoice);
	}

	/**
	 * Der auszuliefernde Beleg: der eingefrorene, wenn es einen gibt.
	 *
	 * Der Rueckfall auf Neuerzeugung gilt Rechnungen aus der Zeit vor dieser
	 * Aenderung und dem seltenen Fall, dass das Einfrieren fehlschlug. Er ist
	 * bewusst still, aber am Datensatz erkennbar: ohne documentFrozenAt ist der
	 * Beleg nicht der urspruengliche.
	 *
	 * @return array{filename: string, content: string}
	 */
	private function documentFor(Invoice $invoice): array {
		$frozen = $this->documentStore->read($invoice);
		if ($frozen !== null && ($invoice->getDocumentFrozenAt() !== null || $this->zugferdService->isDocumentOf($invoice, $frozen))) {
			$name = (string)$invoice->getDocumentFileName();
			if ($name === '') {
				$name = InvoiceCalculator::buildPdfFileName($invoice, $this->settingsService->getCompany($invoice->getCompanyId()));
			}
			return ['filename' => $name, 'content' => $frozen];
		}

		$items = $this->itemMapper->findByInvoice((int)$invoice->getId());
		$settings = $this->settingsService->getCompany($invoice->getCompanyId());
		[$relatedNumber, $relatedIssueDate] = $this->relatedReference($invoice);
		return [
			'filename' => InvoiceCalculator::buildPdfFileName($invoice, $settings),
			'content' => $this->zugferdService->generatePdf($invoice, $items, $settings, $relatedNumber, $relatedIssueDate),
		];
	}

	/** Auto hand-off after commit: true sent, false skipped, null mail failed. */
	private function maybeSendToDatev(Invoice $invoice): ?bool {
		try {
			$settings = $this->settingsService->getCompany($invoice->getCompanyId());
			$target = $settings->getDatevUploadMail();
			if ($settings->getDatevAutoSend() !== 1 || $target === null || $target === '') {
				return false;
			}
			return $this->sendToDatev($invoice) ? true : null;
		} catch (\Throwable $e) {
			// Ein DATEV-Problem darf den fertig festgeschriebenen Beleg nie kippen.
			$this->logger->error('Rechnungswerk: DATEV-Versand fehlgeschlagen', [
				'exception' => $e,
				'invoice' => $invoice->getId(),
			]);
			return null;
		}
	}

	/** Hands the frozen document over by upload mail: pending on success, send_failed when the mail never went out. */
	private function sendToDatev(Invoice $invoice): bool {
		$settings = $this->settingsService->getCompany($invoice->getCompanyId());
		$target = (string)$settings->getDatevUploadMail();
		$locked = $this->claimDatevSend($invoice);
		if ($locked === null) {
			return false;
		}
		$mailSent = false;
		try {
			// Derselbe eingefrorene Beleg, den auch Kunde und Download bekommen.
			$document = $this->documentFor($invoice);
			$pdf = $document['content'];
			$number = (string)$invoice->getNumber();
			$messageId = $this->mailService->sendInvoicePdf(
				$target,
				'ZUGFeRD-Rechnung ' . $number,
				"Automatische DATEV-Übergabe aus RechnungsWerk.\n\nRechnung: " . $number
					. "\n\nDie E-Rechnung (ZUGFeRD-PDF) ist als Anhang beigefügt.",
				$pdf,
				$document['filename'],
				$settings,
				$this->settingsService->getSmtpConfig($invoice->getCompanyId()),
			);
			$mailSent = true;
			$locked->setDatevStatus(Invoice::DATEV_PENDING);
			$locked->setDatevStatusAt(new \DateTime());
			// Die Message-ID erlaubt dem Bestaetigungskanal, die Antwort zuzuordnen.
			if ($messageId !== null && $messageId !== '') {
				$locked->setDatevMessageId($messageId);
			}
			$this->invoiceMapper->update($locked);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: DATEV-Versand fehlgeschlagen', [
				'exception' => $e,
				'invoice' => $invoice->getId(),
			]);
			// Once the mail is out, report it as sent: a "failed" notice would invite a duplicate upload.
			if (!$mailSent) {
				$this->markSendFailed($locked);
			}
			$this->auditService->recordNow($mailSent ? AuditEntry::DATEV_SEND : AuditEntry::DATEV_SEND_FAILED, $invoice);
			return $mailSent;
		}
		$this->auditService->recordNow(AuditEntry::DATEV_SEND, $invoice);
		return true;
	}

	/** Row-locked claim: "sending" goes on the record before the mail, so parallel sends cannot duplicate. */
	private function claimDatevSend(Invoice $invoice): ?Invoice {
		$this->db->beginTransaction();
		try {
			$locked = $this->invoiceMapper->findOneForUpdate($invoice->getId());
			if ($this->datevSendBlocked($locked)) {
				throw (new IllegalStateException($this->l10n->t('Diese Rechnung wurde bereits an DATEV gesendet. Ein erneuter Versand ist nicht nötig.')))
					->withErrorCode(ErrorCode::INVOICE_STATE_INVALID);
			}
			$locked->setDatevStatus(Invoice::DATEV_SENDING);
			$locked->setDatevStatusAt(new \DateTime());
			$locked->setDatevMessageId(null);
			$this->invoiceMapper->update($locked);
			$this->db->commit();
			return $locked;
		} catch (IllegalStateException $e) {
			$this->rollBackQuietly($invoice);
			throw $e;
		} catch (\Throwable $e) {
			$this->rollBackQuietly($invoice);
			$this->logger->error('Rechnungswerk: DATEV-Claim fehlgeschlagen', [
				'exception' => $e,
				'invoice' => $invoice->getId(),
			]);
			return null;
		}
	}

	/** A "sending" claim older than the lease belongs to a request that died before the mail went out. */
	private function datevSendBlocked(Invoice $invoice): bool {
		$status = $invoice->getDatevStatus();
		if ($status === Invoice::DATEV_PENDING || $status === Invoice::DATEV_CONFIRMED) {
			return true;
		}
		if ($status !== Invoice::DATEV_SENDING) {
			return false;
		}
		$claimedAt = $invoice->getDatevStatusAt();
		return $claimedAt !== null && $claimedAt->getTimestamp() > time() - self::DATEV_SEND_LEASE_SECONDS;
	}

	private function rollBackQuietly(Invoice $invoice): void {
		try {
			$this->db->rollBack();
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: DATEV-Claim konnte nicht zurückgerollt werden', [
				'exception' => $e,
				'invoice' => $invoice->getId(),
			]);
		}
	}

	private function markSendFailed(Invoice $invoice): void {
		try {
			$invoice->setDatevStatus(Invoice::DATEV_SEND_FAILED);
			$invoice->setDatevStatusAt(new \DateTime());
			$this->invoiceMapper->update($invoice);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: DATEV-Status konnte nicht gespeichert werden', [
				'exception' => $e,
				'invoice' => $invoice->getId(),
			]);
		}
	}

	/** Only pending/confirmed and a fresh "sending" claim are refused: the document must not reach DATEV twice. */
	public function resendToDatev(int $id): bool {
		$invoice = $this->assertInvoiceType($this->findById($id));
		if ($invoice->getStatus() !== Invoice::STATUS_COMMITTED) {
			throw $this->notCommitted($invoice, $this->l10n->t('Nur festgeschriebene Rechnungen können an DATEV gesendet werden.'));
		}
		if (($this->settingsService->getCompany($invoice->getCompanyId())->getDatevUploadMail() ?? '') === '') {
			throw new ValidationException($this->l10n->t('Bitte zuerst die DATEV-Upload-Adresse hinterlegen. Zu finden unter Verwaltung (nur für Administratoren).'));
		}
		return $this->sendToDatev($invoice);
	}

	/**
	 * Send a committed invoice to a recipient as a ZUGFeRD-PDF mail attachment.
	 *
	 * @throws NotFoundException
	 * @throws IllegalStateException
	 * @throws ValidationException
	 * @return list<string> die Namen der mitversendeten Anhänge
	 */
	public function sendToCustomer(int $id, string $to, string $subject, string $body): array {
		$invoice = $this->assertInvoiceType($this->findById($id));
		if ($invoice->getStatus() !== Invoice::STATUS_COMMITTED) {
			throw $this->notCommitted($invoice, $this->l10n->t('Nur festgeschriebene Rechnungen können versendet werden.'));
		}
		if (trim($subject) === '') {
			throw new ValidationException($this->l10n->t('Ein Betreff ist erforderlich.'));
		}
		$settings = $this->settingsService->getCompany($invoice->getCompanyId());
		// Der Kunde bekommt exakt den eingefrorenen Beleg (#181). Vorher wurde er
		// zum Sendezeitpunkt neu erzeugt und konnte sich damit von dem
		// unterscheiden, was beim Festschreiben ins Archiv ging.
		$document = $this->documentFor($invoice);
		// Die hinterlegten Anhänge ziehen bei jedem Kundenversand mit.
		$attachments = $this->attachmentService->forMail($invoice, $document['filename']);
		$this->mailService->sendInvoicePdf($to, $subject, $body, $document['content'], $document['filename'], $settings, $this->settingsService->getSmtpConfig($invoice->getCompanyId()), $attachments);
		// The mail is out; an audit error here must not invite a second send.
		$this->auditService->recordNow(AuditEntry::SEND, $invoice);
		return array_map(static fn (MailAttachment $attachment): string => $attachment->name, $attachments);
	}

	/**
	 * Storno: cancel a committed invoice by creating a correction document
	 * (EN16931 corrected invoice / typeCode 384, own number, negative amounts)
	 * and marking the original as cancelled. The reversal is expressed by a
	 * negative quantity per line (net price stays positive, BR-27) plus the
	 * mandatory reference to the original invoice.
	 *
	 * @return array<string, mixed> the cancellation document
	 * @throws NotFoundException
	 * @throws IllegalStateException
	 * @throws ValidationException
	 */
	public function cancel(int $id, string $userId): array {
		$original = $this->assertCancellable($this->assertInvoiceType($this->findById($id)));

		$settings = $this->settingsService->getCompany($original->getCompanyId());
		$this->assertSellerNameSet($settings);

		$now = new DateTime(); // tz-ok: Zeitstempel, Kalendertage kommen aus CompanyClock

		$this->db->beginTransaction();
		try {
			// Lock the original and re-check inside the transaction so a double
			// cancel cannot create two storno documents for the same invoice.
			$this->lockOrderOf($this->findById($id));
			$original = $this->assertCancellable($this->assertInvoiceType($this->findByIdForUpdate($id)));
			$originalItems = $this->itemMapper->findByInvoice((int)$original->getId());

			$storno = new Invoice();
			$storno->setOwnerUserId($userId);
			$storno->setStatus(Invoice::STATUS_COMMITTED);
			$storno->setInvoiceType(Invoice::TYPE_CANCELLATION);
			$storno->setRelatedInvoiceId((int)$original->getId());
			$storno->setCompanyId($settings->getId());
			$this->copyRecipient($original, $storno);
			$storno->setSellerContactPerson($original->getSellerContactPerson());
			$storno->setSellerContactPhone($original->getSellerContactPhone());
			$storno->setSellerContactEmail($original->getSellerContactEmail());
			$storno->setSpecialTaxCase($original->getSpecialTaxCase());
			$storno->setTaxExemptionReason($original->getTaxExemptionReason());
			$storno->setRoundingAdjustmentCents(-(int)$original->getRoundingAdjustmentCents());
			// Same supply as the original; an intra-community storno is invalid without it (BR-IC-11).
			// An advance only names an expected period, which must not read as performed.
			if (!$original->isAdvance() || $original->getSpecialTaxCase() === Invoice::SPECIAL_TAX_INTRA_COMMUNITY) {
				$storno->setPerformanceDate($original->getPerformanceDate());
				$storno->setPerformancePeriodStart($original->getPerformancePeriodStart());
				$storno->setPerformancePeriodEnd($original->getPerformancePeriodEnd());
			}
			$storno->setGreeting($original->getGreeting());
			$storno->setCustomFields($original->getCustomFields());
			// The storno corrects the original, so it carries the same business
			// references (order, our reference, Leitweg, contract, project).
			$storno->setReferenceNumber($original->getReferenceNumber());
			$storno->setOrderNumber($original->getOrderNumber());
			$storno->setBuyerReference($original->getBuyerReference());
			$storno->setContractNumber($original->getContractNumber());
			$storno->setProjectReference($original->getProjectReference());
			$today = $this->clock->today($storno->getCompanyId());
			$storno->setIssueDate($today);
			$storno->setCommittedAt($now);
			$storno->setCreatedAt($now);
			$storno->setUpdatedAt($now);
			$storno->setNumber($this->settingsService->reserveNextNumber($today, $storno->getCompanyId()));
			$storno = $this->invoiceMapper->insert($storno);

			foreach ($originalItems as $item) {
				$copy = new InvoiceItem();
				$copy->setInvoiceId((int)$storno->getId());
				$copy->setProductId($item->getProductId());
				$copy->setName($item->getName());
				$copy->setDescription($item->getDescription());
				// Reverse via a negative quantity (BT-129); the net price stays
				// positive (BR-27) so the line net amount — and thus subtotal and
				// VAT — become negative.
				$copy->setQuantity(InvoiceCalculator::negateQuantity($item->getQuantity()));
				$copy->setUnitCode($item->getUnitCode());
				$copy->setUnitLabel($item->getUnitLabel());
				$copy->setUnitPriceE4($item->getUnitPriceE4());
				$copy->setTaxRateBp($item->getTaxRateBp());
				$copy->setLineTotalCents(-$item->getLineTotalCents());
				$copy->setSortOrder($item->getSortOrder());
				$copy->setAdvanceInvoiceId($item->getAdvanceInvoiceId());
				$copy->setAdvanceNumber($item->getAdvanceNumber());
				$copy->setAdvanceDate($item->getAdvanceDate());
				$this->itemMapper->insert($copy);
			}
			// Der Storno korrigiert das Original und muss dessen Steuerfall fort-
			// fuehren, nicht den heutigen Einstellungsstand — sonst kann sich der
			// Fall zwischen Original und Storno unterscheiden (#181).
			$this->recomputeTotals($storno, (int)$original->getSmallBusiness() === 1, $this->labelsFromBreakdown($original->getTaxBreakdown()));
			$this->invoiceMapper->update($storno);

			$original->setStatus(Invoice::STATUS_CANCELLED);
			$original->setUpdatedAt($now);
			$this->invoiceMapper->update($original);

			$this->auditService->record(AuditEntry::CANCEL, $original);
			$this->auditService->record(AuditEntry::CANCEL_DOCUMENT, $storno);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}

		// Auch der Storno ist ab hier festgeschrieben und muss seinen Beleg
		// einfrieren (#181, Schritt 2) — sonst wuerde jeder DATEV-/Kunden-/
		// Download-Zugriff auf ihn weiterhin neu erzeugen, waehrend das fuer die
		// Originalrechnung bereits ausgeschlossen ist.
		$this->freezeDocument($storno);

		// Hand the cancellation document to DATEV as well (same fire-and-forget
		// rule as commit): the original was already transmitted, so the storno
		// must follow to keep the DATEV beleg state consistent. A mail failure is
		// only logged, never rolls back the (legally final) storno.
		$result = $this->present($storno);
		$result['datevMailSent'] = $this->maybeSendToDatev($storno);
		$result['archived'] = $this->maybeArchive($storno);
		return $result;
	}

	/**
	 * Duplicate any invoice into a fresh, editable DRAFT (#124): recurring
	 * invoices differ only in a few fields, so we clone the source (recipient,
	 * seller contact, references, notes, content texts and all positions) but
	 * reset everything lifecycle-bound. Reuses the same copy mechanics as
	 * cancel() — but as a normal invoice, with positive amounts and no number.
	 *
	 * @return array<string, mixed> the new draft
	 * @throws NotFoundException
	 * @throws IllegalStateException
	 */
	public function duplicate(int $id, string $userId): array {
		$original = $this->assertInvoiceType($this->findById($id));
		// Storno documents carry negative line amounts; cloning one into a normal
		// invoice would yield a nonsensical negative draft. Cancelled *invoices*
		// keep their positive amounts and stay duplicable.
		if ($original->getInvoiceType() === Invoice::TYPE_CANCELLATION) {
			throw new IllegalStateException($this->l10n->t('Stornobelege können nicht dupliziert werden.'));
		}
		$this->companyForNew(['companyId' => $original->getCompanyId()]);
		$originalItems = $this->itemMapper->findByInvoice((int)$original->getId());

		$now = new DateTime(); // tz-ok: Zeitstempel, Kalendertage kommen aus CompanyClock

		$this->db->beginTransaction();
		try {
			$copy = new Invoice();
			$copy->setOwnerUserId($userId);
			// A duplicate starts life as a fresh draft: no final number, no
			// commit/issue/due dates, no DATEV state, not linked to the source.
			$copy->setStatus(Invoice::STATUS_DRAFT);
			$copy->setInvoiceType(Invoice::TYPE_INVOICE);
			$copy->setCreatedAt($now);
			$copy->setUpdatedAt($now);
			$reset = $this->copyDocumentHeader($original, $copy);
			if ($original->isAdvance()) {
				$copy->setPerformanceDate(null);
				$copy->setPerformancePeriodStart(null);
				$copy->setPerformancePeriodEnd(null);
			}
			$copy = $this->invoiceMapper->insert($copy);
			$this->copyDocumentItems($copy, $originalItems);
			$this->recomputeTotals($copy, null, $this->labelsFromBreakdown($original->getTaxBreakdown()));
			$this->invoiceMapper->update($copy);

			$this->auditService->record(AuditEntry::DUPLICATE, $copy);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}

		return $this->present($copy) + ['warnings' => $reset !== null ? [$reset] : []];
	}

	public function createRecurringTemplate(string $userId, array $data, ?int $apiKeyId = null, bool $manageTransaction = true): array {
		$now = new DateTime(); // tz-ok: Zeitstempel
		$template = new Invoice();
		$template->setOwnerUserId($userId);
		$template->setApiKeyId($apiKeyId);
		$template->setStatus(Invoice::STATUS_DRAFT);
		$template->setInvoiceType(Invoice::TYPE_RECURRING_TEMPLATE);
		$template->setCreatedAt($now);
		$template->setUpdatedAt($now);
		$this->applyHeader($template, $data);
		$settings = $this->companyForNew($data);
		$template->setCompanyId($settings->getId());
		$this->directDebitService->applyToDraft($template, $data, $settings);
		$warnings = [];
		$items = $this->extractItems($data, $template->getCompanyId(), $warnings);
		if ($items === []) {
			throw new ValidationException($this->l10n->t('Die Serie benötigt mindestens eine Position.'));
		}
		array_push($warnings, ...$this->directDebitService->warnings($template, $settings));

		if ($manageTransaction) {
			$this->db->beginTransaction();
		}
		try {
			$template = $this->invoiceMapper->insert($template);
			$this->replaceItems($template, $items);
			$this->recomputeTotals($template);
			$this->invoiceMapper->update($template);
			$this->auditService->record(AuditEntry::CREATE, $template);
			if ($manageTransaction) {
				$this->db->commit();
				$this->auditService->flush();
			}
		} catch (\Throwable $e) {
			if ($manageTransaction) {
				$this->db->rollBack();
			}
			$this->auditService->discard();
			throw $e;
		}

		return $this->present($template) + ['warnings' => $warnings];
	}

	public function createRecurringTemplateFromInvoice(int $id, string $userId, array $data, ?int $apiKeyId = null, bool $manageTransaction = true): array {
		$source = $this->assertRecurringSource($this->findById($id));
		$this->companyForNew(['companyId' => $source->getCompanyId()]);
		$sourceItems = $this->itemMapper->findByInvoice((int)$source->getId());
		$warnings = [];
		$requestedItems = array_key_exists('items', $data) ? $this->extractItems($data, $source->getCompanyId(), $warnings) : null;
		if (($requestedItems ?? $sourceItems) === []) {
			throw new ValidationException($this->l10n->t('Die Serie benötigt mindestens eine Position.'));
		}
		$settings = $this->settingsService->getCompany($source->getCompanyId());
		$now = new DateTime(); // tz-ok: Zeitstempel
		$template = new Invoice();
		$template->setOwnerUserId($userId);
		$template->setApiKeyId($apiKeyId);
		$template->setStatus(Invoice::STATUS_DRAFT);
		$template->setInvoiceType(Invoice::TYPE_RECURRING_TEMPLATE);
		$template->setCreatedAt($now);
		$template->setUpdatedAt($now);
		if ($manageTransaction) {
			$this->db->beginTransaction();
		}
		try {
			$source = $this->assertRecurringSource($this->findByIdForUpdate($id));
			$sourceItems = $this->itemMapper->findByInvoice((int)$source->getId());
			if (($requestedItems ?? $sourceItems) === []) {
				throw new ValidationException($this->l10n->t('Die Serie benötigt mindestens eine Position.'));
			}
			$reset = $this->copyDocumentHeader($source, $template);
			$this->applyHeader($template, $this->withoutPreviousRecipient($source, $data));
			$this->directDebitService->applyToDraft($template, $data, $settings);
			$template = $this->invoiceMapper->insert($template);
			if ($requestedItems === null) {
				$this->copyDocumentItems($template, $sourceItems);
			} else {
				$this->replaceItems($template, $requestedItems);
			}
			$this->recomputeTotals($template, null, $this->labelsFromBreakdown($source->getTaxBreakdown()));
			$this->invoiceMapper->update($template);
			$this->auditService->record(AuditEntry::CREATE, $template);
			if ($manageTransaction) {
				$this->db->commit();
				$this->auditService->flush();
			}
		} catch (\Throwable $e) {
			if ($manageTransaction) {
				$this->db->rollBack();
			}
			$this->auditService->discard();
			throw $e;
		}

		if ($reset !== null && !array_key_exists('paymentMethod', $data)) {
			$warnings[] = $reset;
		}
		array_push($warnings, ...$this->directDebitService->warnings($template, $settings));
		return $this->present($template) + ['warnings' => $warnings];
	}

	/**
	 * Runs in the caller's transaction, so a draft never exists without its run entry.
	 *
	 * @param callable(string): string $render resolves placeholders in document texts
	 */
	public function createFromRecurringTemplate(
		Recurring $series,
		?Customer $customer,
		callable $render,
		DateTimeInterface $periodStart,
		DateTimeInterface $periodEnd,
	): RecurringDraft {
		$template = $this->assertRecurringTemplate($this->findById((int)$series->getTemplateId()));
		$now = new DateTime(); // tz-ok: Zeitstempel
		$draft = new Invoice();
		$draft->setOwnerUserId($series->getOwnerUserId());
		$draft->setRecurringId((int)$series->getId());
		$draft->setStatus(Invoice::STATUS_DRAFT);
		$draft->setInvoiceType(Invoice::TYPE_INVOICE);
		$draft->setCreatedAt($now);
		$draft->setUpdatedAt($now);
		$reset = $this->copyDocumentHeader($template, $draft);
		if ($customer !== null) {
			$this->refreshRecipient($draft, $customer);
		}
		$draft->setPerformanceDate(null);
		$draft->setPerformancePeriodStart(DateTime::createFromInterface($periodStart));
		$draft->setPerformancePeriodEnd(DateTime::createFromInterface($periodEnd));
		$draft->setGreeting($this->renderText($draft->getGreeting(), $render));
		$draft->setExtraText($this->renderText($draft->getExtraText(), $render));

		$items = array_map(function (InvoiceItem $item) use ($render): InvoiceItem {
			$copy = clone $item;
			$copy->setName(mb_substr((string)$this->renderText($item->getName(), $render), 0, 255));
			$copy->setDescription($this->renderText($item->getDescription(), $render));
			return $copy;
		}, $this->itemMapper->findByInvoice((int)$template->getId()));

		$draft = $this->invoiceMapper->insert($draft);
		$this->copyDocumentItems($draft, $items);
		$this->recomputeTotals($draft, null, $this->labelsFromBreakdown($template->getTaxBreakdown()));
		$draft = $this->invoiceMapper->update($draft);
		// Files know no transaction: a draft that is not kept must not leave them behind for a reused id.
		try {
			$this->attachmentService->copyAll($template, $draft);
		} catch (\Throwable $e) {
			$this->discardAttachments((int)$draft->getId());
			throw $e;
		}
		return new RecurringDraft($draft, $reset !== null);
	}

	/** Removes the files of a document whose row is gone; a failure is only logged. */
	public function discardAttachments(int $documentId): void {
		$document = new Invoice();
		$document->setId($documentId);
		try {
			$this->attachmentService->removeAll($document);
		} catch (\Throwable $e) {
			$this->logger->warning('Rechnungswerk: Anhang-Ablage konnte nicht bereinigt werden', [
				'invoice' => $documentId,
				'exception' => $e,
			]);
		}
	}

	/**
	 * With a different customer, recipient fields the caller left out must not keep the previous customer's values.
	 *
	 * @param array<string, mixed> $data
	 * @return array<string, mixed>
	 */
	private function withoutPreviousRecipient(Invoice $previous, array $data): array {
		$customerId = $data['customerId'] ?? '';
		if ($customerId === '' || (int)$customerId === $previous->getCustomerId()) {
			return $data;
		}
		return $data + array_fill_keys(self::RECIPIENT_FIELDS, null);
	}

	/** @param callable(string): string $render */
	private function renderText(?string $text, callable $render): ?string {
		return $text === null ? null : $render($text);
	}

	/** Empty customer fields keep the template's value; the address moves as a whole, never mixed from two sources. */
	private function refreshRecipient(Invoice $draft, Customer $customer): void {
		if (trim((string)$customer->getAddress()) !== '' || trim((string)$customer->getCity()) !== '') {
			$draft->setRecipientAddressAddition($customer->getAddressAddition());
			$draft->setRecipientAddress($customer->getAddress());
			$draft->setRecipientPostalCode($customer->getPostalCode());
			$draft->setRecipientCity($customer->getCity());
			$draft->setRecipientCountry($customer->getCountry() ?? 'DE');
		}
		$fields = [
			'recipientName' => $customer->getName(),
			'recipientVatId' => $customer->getVatId(),
			'recipientCustomerNumber' => $customer->getCustomerNumber(),
			'supplierNumber' => $customer->getSupplierNumber(),
			'recipientContactPerson' => $customer->getContactPerson(),
			'recipientPhone' => $customer->getPhone(),
			'recipientEmail' => $customer->getEmail(),
		];
		foreach ($fields as $field => $value) {
			if (trim((string)$value) !== '') {
				$draft->{'set' . ucfirst($field)}($value);
			}
		}
	}

	/** @return array<string, mixed> */
	public function getRecurringTemplate(int $id): array {
		return $this->present($this->assertRecurringTemplate($this->findById($id)));
	}

	/**
	 * @param int[] $ids
	 * @return array<int, array<string, mixed>> templates indexed by id
	 */
	public function getRecurringTemplateSummaries(array $ids): array {
		$ids = array_values(array_unique(array_map('intval', $ids)));
		if ($ids === []) {
			return [];
		}
		$templates = $this->invoiceMapper->findRecurringTemplatesByIds($ids);
		$itemsByInvoice = $this->itemMapper->findByInvoiceIds(array_map(
			static fn (Invoice $template): int => (int)$template->getId(),
			$templates,
		));
		$relatedIds = [];
		foreach ($templates as $template) {
			foreach ([$template->getRelatedInvoiceId(), $template->getRelatedQuoteId()] as $relatedId) {
				if ($relatedId !== null) {
					$relatedIds[] = (int)$relatedId;
				}
			}
		}
		$numbersById = $relatedIds === [] ? [] : $this->invoiceMapper->findNumbersByIds($relatedIds);
		$result = [];
		foreach ($templates as $template) {
			$id = (int)$template->getId();
			$data = $template->jsonSerialize();
			$data['items'] = $itemsByInvoice[$id] ?? [];
			$relatedInvoiceId = $template->getRelatedInvoiceId();
			$relatedQuoteId = $template->getRelatedQuoteId();
			$data['relatedNumber'] = $relatedInvoiceId === null ? null : ($numbersById[(int)$relatedInvoiceId] ?? null);
			$data['relatedQuoteNumber'] = $relatedQuoteId === null ? null : ($numbersById[(int)$relatedQuoteId] ?? null);
			$data['paymentStatus'] = $this->derivePaymentStatus($template);
			$data['quoteStatus'] = $this->deriveQuoteStatus($template);
			$result[$id] = $data;
		}
		return $result;
	}

	public function updateRecurringTemplate(int $id, array $data, ?int $apiKeyId = null, bool $manageTransaction = true): array {
		$template = $this->assertRecurringTemplate($this->findById($id));
		$this->assertDraft($template);
		$warnings = [];
		$items = array_key_exists('items', $data) ? $this->extractItems($data, $template->getCompanyId(), $warnings) : null;
		if ($items !== null && $items === []) {
			throw new ValidationException($this->l10n->t('Die Serie benötigt mindestens eine Position.'));
		}
		$settings = $this->settingsService->getCompany($template->getCompanyId());

		if ($manageTransaction) {
			$this->db->beginTransaction();
		}
		try {
			$template = $this->assertRecurringTemplate($this->findByIdForUpdate($id));
			$this->assertDraft($template);
			if ($items === null && $this->itemMapper->findByInvoice((int)$template->getId()) === []) {
				throw new ValidationException($this->l10n->t('Die Serie benötigt mindestens eine Position.'));
			}
			$this->applyHeader($template, $this->withoutPreviousRecipient($template, $data));
			$this->directDebitService->applyToDraft($template, $data, $settings);
			array_push($warnings, ...$this->directDebitService->warnings($template, $settings));
			if ($items !== null) {
				$this->replaceItems($template, $items);
			}
			$this->recomputeTotals($template);
			$template->setUpdatedAt(new DateTime());
			if ($apiKeyId === null) {
				$template->setApiKeyId(null);
			}
			$this->invoiceMapper->update($template);
			$this->auditService->record(AuditEntry::UPDATE, $template);
			if ($manageTransaction) {
				$this->db->commit();
				$this->auditService->flush();
			}
		} catch (\Throwable $e) {
			if ($manageTransaction) {
				$this->db->rollBack();
			}
			$this->auditService->discard();
			throw $e;
		}

		return $this->present($template) + ['warnings' => $warnings];
	}

	public function deleteRecurringTemplate(int $id, ?int $apiKeyId = null, bool $manageTransaction = true): void {
		$template = $this->assertRecurringTemplate($this->findById($id));
		$this->assertCreatedByKey($template, $apiKeyId);
		$this->assertDraft($template);

		if ($manageTransaction) {
			$this->db->beginTransaction();
		}
		try {
			$template = $this->assertRecurringTemplate($this->findByIdForUpdate($id));
			$this->assertCreatedByKey($template, $apiKeyId);
			$this->assertDraft($template);
			$this->itemMapper->deleteByInvoice((int)$template->getId());
			$this->invoiceMapper->delete($template);
			$this->auditService->record(AuditEntry::DELETE, $template);
			if ($manageTransaction) {
				$this->db->commit();
				$this->auditService->flush();
			}
		} catch (\Throwable $e) {
			if ($manageTransaction) {
				$this->db->rollBack();
			}
			$this->auditService->discard();
			throw $e;
		}

		if ($manageTransaction) {
			$this->discardAttachments($id);
		}
	}

	/**
	 * Fire-and-forget Nextcloud filing of a freshly committed document (#38);
	 * mirrors the DATEV hand-off contract (true/false/null, never throws).
	 */
	private function maybeArchive(Invoice $invoice): ?bool {
		try {
			$settings = $this->settingsService->getCompany($invoice->getCompanyId());
			// Vorpruefen statt den Beleg (documentFor) unbedingt an ArchiveService
			// zu uebergeben: PHP wertet Funktionsargumente vor dem Aufruf aus, das
			// wuerde bei jedem Festschreiben lesen/erzeugen, auch wenn die Ablage
			// gar nicht aktiviert ist.
			if ($settings->getArchiveEnabled() !== 1 || $settings->getArchiveFolderId() === null) {
				return false;
			}
			$items = $this->itemMapper->findByInvoice((int)$invoice->getId());
			[$relatedNumber, $relatedIssueDate] = $this->relatedReference($invoice);
			return $this->archiveService->maybeArchive($invoice, $items, $settings, $relatedNumber, $relatedIssueDate, $this->documentFor($invoice));
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: Ablage-Aufruf fehlgeschlagen', [
				'exception' => $e,
				'invoice' => $invoice->getId(),
			]);
			return null;
		}
	}

	/**
	 * Render a committed invoice as a ZUGFeRD PDF/A-3 (visible layout plus the
	 * embedded EN16931 CII-XML). Drafts have no final number and are rejected.
	 *
	 * @return array{filename: string, content: string}
	 * @throws NotFoundException
	 * @throws IllegalStateException
	 */
	public function generatePdf(int $id): array {
		$invoice = $this->assertInvoiceType($this->findById($id));
		if ($invoice->getStatus() === Invoice::STATUS_DRAFT) {
			throw (new IllegalStateException($this->l10n->t('Nur festgeschriebene Rechnungen können als PDF heruntergeladen werden.')))->withErrorCode(ErrorCode::INVOICE_NOT_COMMITTED);
		}
		// Der eingefrorene Beleg, nicht ein neu erzeugter (#181, Schritt 2).
		return $this->documentFor($invoice);
	}

	/**
	 * Render a DRAFT invoice as a watermarked preview PDF (visible layout
	 * only, no embedded e-invoice XML). Committed invoices already have the
	 * real ZUGFeRD download and are rejected here — the two must not mix.
	 *
	 * @return array{filename: string, content: string}
	 * @throws NotFoundException
	 * @throws IllegalStateException
	 */
	public function generatePreviewPdf(int $id): array {
		$invoice = $this->assertInvoiceType($this->findById($id));
		if ($invoice->getStatus() !== Invoice::STATUS_DRAFT) {
			throw $this->notDraft($invoice, $this->l10n->t('Die Vorschau ist nur für Entwürfe verfügbar. Festgeschriebene Rechnungen können als PDF heruntergeladen werden.'));
		}
		$items = $this->itemMapper->findByInvoice((int)$invoice->getId());
		$settings = $this->settingsService->getCompany($invoice->getCompanyId());
		$content = $this->zugferdService->generateDraftPreviewPdf($invoice, $items, $settings);
		return ['filename' => 'entwurf-' . $invoice->getId() . '.pdf', 'content' => $content];
	}

	// --- internals -------------------------------------------------------

	/**
	 * Resolve the number of the invoice a storno/credit note refers to, so it
	 * can be printed and embedded as the preceding-invoice reference (BG-3).
	 */
	private function relatedInvoice(Invoice $invoice): ?Invoice {
		$relatedId = $invoice->getRelatedInvoiceId();
		if ($relatedId === null) {
			return null;
		}
		try {
			return $this->invoiceMapper->findOne($relatedId);
		} catch (DoesNotExistException) {
			return null;
		}
	}

	private function relatedNumber(Invoice $invoice): ?string {
		return $this->relatedInvoice($invoice)?->getNumber();
	}

	/**
	 * Number of the quote this document derives from via related_quote_id — for a
	 * revision, its source quote (#111 Modell B); for a converted invoice, the
	 * source quote. Null if unlinked or the source is gone.
	 */
	private function relatedQuoteNumber(Invoice $invoice): ?string {
		$rid = $invoice->getRelatedQuoteId();
		if ($rid === null) {
			return null;
		}
		try {
			return $this->invoiceMapper->findOne($rid)->getNumber();
		} catch (DoesNotExistException) {
			return null;
		}
	}

	/**
	 * @return array{0: ?string, 1: ?\DateTime} [number, issueDate] of the related invoice, or [null, null].
	 */
	private function relatedReference(Invoice $invoice): array {
		$related = $this->relatedInvoice($invoice);
		return [$related?->getNumber(), $related?->getIssueDate()];
	}

	/**
	 * @throws NotFoundException
	 */
	private function findById(int $id): Invoice {
		try {
			return $this->invoiceMapper->findOne($id);
		} catch (DoesNotExistException) {
			throw new NotFoundException($this->l10n->t('Rechnung nicht gefunden.'));
		}
	}

	/**
	 * Foreign documents answer like missing ones, so a key cannot probe which ids exist.
	 *
	 * @throws NotFoundException
	 */
	private function assertCreatedByKey(Invoice $invoice, ?int $apiKeyId): void {
		if ($apiKeyId !== null && $invoice->getApiKeyId() !== $apiKeyId) {
			throw new NotFoundException($this->l10n->t('Rechnung nicht gefunden.'));
		}
	}

	/**
	 * Quotes (#111) share this table's id space with invoices/cancellations, so
	 * every invoice-only entry point (the generic findById()/findByIdForUpdate()
	 * do not filter by type) must reject a quote id here — otherwise a quote
	 * could be committed/sent/downloaded through the invoice endpoints and, most
	 * critically, consume a real sequential invoice number.
	 *
	 * @throws NotFoundException
	 */
	private function assertInvoiceType(Invoice $invoice): Invoice {
		if (!in_array($invoice->getInvoiceType(), Invoice::INVOICE_TYPES, true)) {
			throw new NotFoundException($this->l10n->t('Rechnung nicht gefunden.'));
		}
		return $invoice;
	}

	/** @throws NotFoundException */
	private function assertNotRecurringTemplate(Invoice $invoice): Invoice {
		if ($invoice->getInvoiceType() === Invoice::TYPE_RECURRING_TEMPLATE) {
			throw new NotFoundException($this->l10n->t('Rechnung nicht gefunden.'));
		}
		return $invoice;
	}

	private function assertRecurringSource(Invoice $invoice): Invoice {
		$invoice = $this->assertInvoiceType($invoice);
		if ($invoice->getInvoiceType() !== Invoice::TYPE_INVOICE) {
			throw new IllegalStateException($this->l10n->t('Nur Rechnungen können als Serienvorlage übernommen werden.'));
		}
		if ($invoice->getStatus() !== Invoice::STATUS_COMMITTED) {
			throw (new IllegalStateException($this->l10n->t('Nur festgeschriebene Rechnungen können als Serienvorlage übernommen werden.')))
				->withErrorCode(ErrorCode::RECURRING_STATE_INVALID);
		}
		return $invoice;
	}

	/** @throws NotFoundException */
	private function assertRecurringTemplate(Invoice $invoice): Invoice {
		if ($invoice->getInvoiceType() !== Invoice::TYPE_RECURRING_TEMPLATE) {
			throw new NotFoundException($this->l10n->t('Serienvorlage nicht gefunden.'));
		}
		return $invoice;
	}

	/**
	 * @throws NotFoundException
	 */
	private function findByIdForUpdate(int $id): Invoice {
		try {
			return $this->invoiceMapper->findOneForUpdate($id);
		} catch (DoesNotExistException) {
			throw new NotFoundException($this->l10n->t('Rechnung nicht gefunden.'));
		}
	}

	/** Without these the e-invoice breaks BR-IC-02/BR-IC-11 and is no valid EN 16931 invoice. */
	private function assertIntraCommunityComplete(Invoice $invoice, Settings $settings): void {
		if ($invoice->getSpecialTaxCase() !== Invoice::SPECIAL_TAX_INTRA_COMMUNITY) {
			return;
		}
		if (trim((string)$settings->getVatId()) === '') {
			throw new ValidationException($this->l10n->t('Für eine innergemeinschaftliche Lieferung muss die eigene USt-IdNr. hinterlegt sein. Zu finden unter Verwaltung (nur für Administratoren).'));
		}
		if (trim((string)$invoice->getRecipientVatId()) === '') {
			throw new ValidationException($this->l10n->t('Für eine innergemeinschaftliche Lieferung ist die USt-IdNr. des Kunden erforderlich.'));
		}
		if ($invoice->getPerformanceDate() === null
			&& ($invoice->getPerformancePeriodStart() === null || $invoice->getPerformancePeriodEnd() === null)) {
			throw new ValidationException($this->l10n->t('Für eine innergemeinschaftliche Lieferung ist ein Leistungsdatum oder ein Leistungszeitraum erforderlich.'));
		}
	}

	/**
	 * Ohne Firmennamen entsteht kein Beleg: der ZUGFeRD-Anteil der PDF braucht
	 * den Verkaeufer als Metadatum, und die Bibliothek bricht ohne ihn ab. Die
	 * Nummer waere dann aber schon vergeben und der Beleg nach § 14 UStG
	 * unveraenderlich — eine nummerierte Rechnung ohne PDF, die sich nur noch
	 * stornieren liesse (#313). Deshalb VOR der Transaktion pruefen, damit gar
	 * keine Nummer verbraucht wird.
	 *
	 * @throws ValidationException
	 */
	private function assertSellerNameSet(Settings $settings): void {
		if (($settings->getCompanyName() ?? '') !== '') {
			return;
		}

		throw new ValidationException($this->l10n->t('Bitte zuerst den Firmennamen hinterlegen. Ohne ihn entsteht kein gültiger Beleg. Zu finden unter Verwaltung (nur für Administratoren).'));
	}

	/**
	 * @throws IllegalStateException
	 */
	private function assertDraft(Invoice $invoice): void {
		if ($invoice->getStatus() !== Invoice::STATUS_DRAFT) {
			throw $this->notDraft($invoice, $this->l10n->t('Festgeschriebene oder stornierte Rechnungen können nicht mehr geändert werden.'));
		}
	}

	/** Fuer Vorgaenge, die einen Entwurf verlangen. */
	private function notDraft(Invoice $invoice, string $message): IllegalStateException {
		$code = $invoice->getStatus() === Invoice::STATUS_CANCELLED
			? ErrorCode::INVOICE_CANCELLED
			: ErrorCode::INVOICE_ALREADY_COMMITTED;
		return (new IllegalStateException($message))->withErrorCode($code);
	}

	/** Fuer Vorgaenge, die eine festgeschriebene Rechnung verlangen. */
	private function notCommitted(Invoice $invoice, string $message): IllegalStateException {
		$code = match (true) {
			$invoice->getStatus() === Invoice::STATUS_DRAFT => ErrorCode::INVOICE_NOT_COMMITTED,
			$invoice->getStatus() === Invoice::STATUS_CANCELLED => ErrorCode::INVOICE_CANCELLED,
			default => ErrorCode::INVOICE_STATE_INVALID,
		};
		return (new IllegalStateException($message))->withErrorCode($code);
	}

	/**
	 * @param array<string, mixed> $data
	 */
	private function applyHeader(Invoice $invoice, array $data): void {
		$strings = [
			'recipientName', 'recipientContactId', 'recipientAddressAddition', 'recipientAddress', 'recipientPostalCode',
			'recipientCity', 'recipientEmail', 'recipientVatId', 'recipientContactPerson',
			'recipientPhone', 'sellerContactPerson', 'sellerContactPhone', 'sellerContactEmail',
			'referenceNumber',
			'orderNumber', 'buyerReference', 'contractNumber', 'projectReference',
			'greeting', 'extraText',
			'discountTerms',
		];
		// Der Steuerfall wird gegen die bekannten Faelle geprueft; der
		// Befreiungsgrund gehoert nur zum Inlands-Steuerfall (BR-E-10 verlangt
		// ihn bei Kategorie E) und wird sonst verworfen.
		if (array_key_exists('specialTaxCase', $data)) {
			$rawCase = $data['specialTaxCase'];
			$case = $rawCase !== null && $rawCase !== '' ? (string)$rawCase : '';
			if ($case !== '' && !in_array($case, Invoice::SPECIAL_TAX_EXEMPT_CASES, true)) {
				throw new ValidationException($this->l10n->t('Unbekannter Steuerfall.'));
			}
			$invoice->setSpecialTaxCase($case !== '' ? $case : null);
			// Ohne taxExemptionReason-Schluessel im Request bleibt sonst der alte Grund hängen.
			if ($invoice->getSpecialTaxCase() !== Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC
				&& !array_key_exists('taxExemptionReason', $data)) {
				$invoice->setTaxExemptionReason(null);
			}
		}
		if ($invoice->getSpecialTaxCase() === Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC
			|| array_key_exists('taxExemptionReason', $data)) {
			$reason = array_key_exists('taxExemptionReason', $data)
				? trim((string)($data['taxExemptionReason'] ?? ''))
				: trim((string)($invoice->getTaxExemptionReason() ?? ''));
			if (mb_strlen($reason) > 255) {
				throw new ValidationException($this->l10n->t('Der Befreiungsgrund darf höchstens 255 Zeichen lang sein.'));
			}
			// C0-Steuersonden überleben trim und würden sonst nach XML und PDF eingereicht.
			if (!mb_check_encoding($reason, 'UTF-8')
				|| preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $reason) === 1) {
				throw new ValidationException($this->l10n->t('Der Befreiungsgrund enthält ungültige Zeichen.'));
			}
			if ($invoice->getSpecialTaxCase() === Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC) {
				if ($reason === '') {
					throw new ValidationException($this->l10n->t('Bitte einen Befreiungsgrund angeben.'));
				}
				$invoice->setTaxExemptionReason($reason);
			} else {
				$invoice->setTaxExemptionReason(null);
			}
		}
		if (array_key_exists('supplierNumber', $data)) {
			$supplierNumber = trim((string)($data['supplierNumber'] ?? ''));
			if (mb_strlen($supplierNumber) > 255) {
				throw new ValidationException($this->l10n->t('Die Lieferantennummer darf höchstens 255 Zeichen lang sein.'));
			}
			$invoice->setSupplierNumber($supplierNumber !== '' ? $supplierNumber : null);
		}
		if (array_key_exists('recipientCustomerNumber', $data)) {
			$customerNumber = trim((string)($data['recipientCustomerNumber'] ?? ''));
			if (mb_strlen($customerNumber) > 64) {
				throw new ValidationException($this->l10n->t('Die Kundennummer darf höchstens 64 Zeichen lang sein.'));
			}
			$invoice->setRecipientCustomerNumber($customerNumber !== '' ? $customerNumber : null);
		}
		if (array_key_exists('roundingAdjustmentCents', $data)) {
			$raw = $data['roundingAdjustmentCents'];
			if ($raw === null || $raw === '') {
				$invoice->setRoundingAdjustmentCents(0);
			} else {
				$cents = null;
				if (is_int($raw) && abs($raw) < 1.0E15) {
					$cents = $raw;
				} elseif (is_float($raw) && floor($raw) === $raw && abs($raw) < 1.0E15) {
					$cents = (int)$raw;
				} elseif (is_string($raw) && preg_match('/^-?\d{1,15}\z/', $raw)) {
					$cents = (int)$raw;
				}
				if ($cents === null) {
					throw new ValidationException($this->l10n->t('Der Rundungsausgleich muss eine ganze Zahl in Cent sein.'));
				}
				// Ein Ausgleich dieser Groesse macht den Zahlbetrag negativ oder laesst die Rechnung nicht wiedererkennbar.
				if (abs($cents) > self::MAX_ROUNDING_ADJUSTMENT_CENTS) {
					throw new ValidationException($this->l10n->t('Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.'));
				}
				$invoice->setRoundingAdjustmentCents($cents);
			}
		}
		foreach ($strings as $field) {
			if (array_key_exists($field, $data)) {
				$value = $data[$field];
				$invoice->{'set' . ucfirst($field)}($value !== null && $value !== '' ? (string)$value : null);
			}
		}
		if (array_key_exists('paymentTermDays', $data)) {
			$days = $data['paymentTermDays'];
			$invoice->setPaymentTermDays($days !== null && $days !== '' ? max(0, (int)$days) : null);
		}
		if (array_key_exists('customerId', $data)) {
			$customerId = $data['customerId'];
			$invoice->setCustomerId($customerId !== null && $customerId !== '' ? (int)$customerId : null);
		}
		if (array_key_exists('recipientCountry', $data)) {
			$invoice->setRecipientCountry($this->countryService->resolveForStorage($data['recipientCountry']));
		} elseif ($invoice->getRecipientCountry() === null) {
			$invoice->setRecipientCountry('DE');
		}
		foreach (['performanceDate', 'performancePeriodStart', 'performancePeriodEnd', 'validUntil'] as $dateField) {
			if (array_key_exists($dateField, $data)) {
				$invoice->{'set' . ucfirst($dateField)}($this->parseDate($data[$dateField]));
			}
		}
		if ($invoice->getInvoiceType() === Invoice::TYPE_ORDER && array_key_exists('orderTitle', $data)) {
			$invoice->setOrderTitle($this->parseOrderTitle($data['orderTitle']));
		}
		// Quote-only fields (#111); harmless no-ops for invoices, which never send them.
		if (array_key_exists('offerFreeform', $data)) {
			$invoice->setOfferFreeform(!empty($data['offerFreeform']) ? 1 : 0);
		}
		if (array_key_exists('notes', $data)) {
			$invoice->setCustomFields($this->encodeNotes($data['notes']));
		}
	}

	private function copyRecipient(Invoice $from, Invoice $to): void {
		$to->setRecipientName($from->getRecipientName());
		$to->setRecipientContactId($from->getRecipientContactId());
		$to->setCustomerId($from->getCustomerId());
		$to->setRecipientAddressAddition($from->getRecipientAddressAddition());
		$to->setRecipientAddress($from->getRecipientAddress());
		$to->setRecipientPostalCode($from->getRecipientPostalCode());
		$to->setRecipientCity($from->getRecipientCity());
		$to->setRecipientCountry($from->getRecipientCountry());
		$to->setRecipientEmail($from->getRecipientEmail());
		$to->setRecipientVatId($from->getRecipientVatId());
		$to->setSupplierNumber($from->getSupplierNumber());
		$to->setRecipientCustomerNumber($from->getRecipientCustomerNumber());
		$to->setRecipientContactPerson($from->getRecipientContactPerson());
		$to->setRecipientPhone($from->getRecipientPhone());
	}

	private function copyDocumentHeader(Invoice $from, Invoice $to): ?string {
		$to->setCompanyId($from->getCompanyId());
		$this->copyRecipient($from, $to);
		$to->setSellerContactPerson($from->getSellerContactPerson());
		$to->setSellerContactPhone($from->getSellerContactPhone());
		$to->setSellerContactEmail($from->getSellerContactEmail());
		$to->setSpecialTaxCase($from->getSpecialTaxCase());
		$to->setTaxExemptionReason($from->getTaxExemptionReason());
		$to->setRoundingAdjustmentCents((int)$from->getRoundingAdjustmentCents());
		$to->setGreeting($from->getGreeting());
		$to->setCustomFields($from->getCustomFields());
		$to->setReferenceNumber($from->getReferenceNumber());
		$to->setOrderNumber($from->getOrderNumber());
		$to->setBuyerReference($from->getBuyerReference());
		$to->setContractNumber($from->getContractNumber());
		$to->setProjectReference($from->getProjectReference());
		$to->setExtraText($from->getExtraText());
		$to->setPaymentTermDays($from->getPaymentTermDays());
		$to->setDiscountTerms($from->getDiscountTerms());
		$to->setPerformanceDate($from->getPerformanceDate());
		$to->setPerformancePeriodStart($from->getPerformancePeriodStart());
		$to->setPerformancePeriodEnd($from->getPerformancePeriodEnd());
		return $this->directDebitService->carryOver($from, $to);
	}

	/**
	 * Deductions belong to one final invoice only and are left out.
	 *
	 * @param InvoiceItem[] $items
	 */
	private function copyDocumentItems(Invoice $copy, array $items): void {
		foreach ($items as $item) {
			if ($item->getAdvanceInvoiceId() !== null) {
				continue;
			}
			$line = new InvoiceItem();
			$line->setInvoiceId((int)$copy->getId());
			$line->setProductId($item->getProductId());
			$line->setName($item->getName());
			$line->setDescription($item->getDescription());
			$line->setQuantity($item->getQuantity());
			$line->setUnitCode($item->getUnitCode());
			$line->setUnitLabel($item->getUnitLabel());
			$line->setUnitPriceE4($item->getUnitPriceE4());
			$line->setTaxRateBp($item->getTaxRateBp());
			$line->setLineTotalCents($item->getLineTotalCents());
			$line->setSortOrder($item->getSortOrder());
			$this->itemMapper->insert($line);
		}
	}

	/**
	 * Build (but do not persist) InvoiceItem entities from request data.
	 * For small-business owners (§19) the effective tax rate is forced to 0.
	 *
	 * @param array<string, mixed> $data
	 * @param list<string> $warnings Hinweise an den Klienten, siehe WARNING_*
	 * @return InvoiceItem[]
	 */
	private function extractItems(array $data, ?int $companyId, array &$warnings = [], ?bool $smallBusiness = null): array {
		$raw = $data['items'] ?? [];
		if (!is_array($raw)) {
			return [];
		}
		$smallBusiness ??= $this->settingsService->getCompany($companyId)->getSmallBusiness() === 1;

		$items = [];
		$sort = 0;
		foreach ($raw as $row) {
			if (!is_array($row)) {
				continue;
			}
			// Ungeprueft lief die Menge frueher als Rohtext in eine numeric-Spalte:
			// "99.999.999" brach mit einem 500er ab, "1.000" wurde still zu 1 und
			// machte die Rechnung um Faktor 1000 falsch (#157).
			//
			// Der Preis kommt ebenfalls als Rohtext und wird HIER umgerechnet (#180).
			// Vorher rechnete allein der Browser und schickte die fertige Zahl; der
			// Server konnte sie nicht pruefen, weil einer blossen Zahl nicht anzusehen
			// ist, ob 95 als 0,0095 € oder als 95 € gemeint war.
			//
			// NumberInput wirft ohne Prosa, damit es statisch bleiben kann; den
			// uebersetzten Satz macht NumberFormatMessage daraus (#235).
			try {
				$quantity = NumberInput::parseQuantity($row['quantity'] ?? null);
				$unitPriceE4 = NumberInput::parsePrice($row['unitPriceInput'] ?? null);
			} catch (NumberFormatException $e) {
				throw $this->numberFormatMessage->asValidationException($e);
			}
			$taxRateBp = $smallBusiness ? 0 : (int)($row['taxRateBp'] ?? 0);
			if ($taxRateBp < 0 || $taxRateBp > self::MAX_TAX_RATE_BP) {
				throw new ValidationException($this->l10n->t('Der Steuersatz einer Position ist ungültig.'));
			}
			if ($smallBusiness && (int)($row['taxRateBp'] ?? 0) !== 0 && !in_array(self::WARNING_TAX_RATE_OVERRIDDEN, $warnings, true)) {
				$warnings[] = self::WARNING_TAX_RATE_OVERRIDDEN;
			}

			$name = (string)($row['name'] ?? '');
			if (mb_strlen($name) > 255) {
				throw new ValidationException($this->l10n->t('Positionsname darf maximal 255 Zeichen lang sein.'));
			}
			$unitLabel = isset($row['unitLabel']) && trim((string)$row['unitLabel']) !== '' ? trim((string)$row['unitLabel']) : null;
			if ($unitLabel !== null && mb_strlen($unitLabel) > 64) {
				throw new ValidationException($this->l10n->t('Die eigene Einheit darf höchstens 64 Zeichen lang sein.'));
			}

			$item = new InvoiceItem();
			$item->setProductId(isset($row['productId']) && $row['productId'] !== null ? (int)$row['productId'] : null);
			$item->setName($name);
			$item->setDescription(isset($row['description']) && $row['description'] !== '' ? (string)$row['description'] : null);
			$item->setQuantity($quantity);
			$item->setUnitCode((string)($row['unitCode'] ?? InvoiceItem::UNIT_PIECE));
			$item->setUnitLabel($unitLabel);
			$item->setUnitPriceE4($unitPriceE4);
			$item->setTaxRateBp($taxRateBp);
			$item->setLineTotalCents(InvoiceCalculator::lineTotalCents($quantity, $unitPriceE4));
			$item->setSortOrder($sort++);
			$items[] = $item;
		}
		return $items;
	}

	/**
	 * @param InvoiceItem[] $items
	 */
	private function replaceItems(Invoice $invoice, array $items): void {
		$invoiceId = (int)$invoice->getId();
		$this->itemMapper->deleteByInvoice($invoiceId);
		foreach ($items as $item) {
			$item->setInvoiceId($invoiceId);
			$this->itemMapper->insert($item);
		}
	}

	/**
	 * @param bool|null $smallBusinessOverride Erzwingt den Kleinunternehmer-Fall
	 *  statt ihn aus den aktuellen Einstellungen zu lesen. Fuer eine Korrektur
	 *  (Storno), die den Steuerfall der Original-Rechnung fortfuehren muss —
	 *  sonst faellt genau der mit #181 behobene Fehler fuer Storno-Belege wieder
	 *  an, wenn zwischen Original und Storno die Einstellung gewechselt wurde.
	 */
	private function recomputeTotals(Invoice $invoice, ?bool $smallBusinessOverride = null, ?array $labelsByRate = null): void {
		$items = $this->itemMapper->findByInvoice((int)$invoice->getId());
		$lines = array_map(
			static fn (InvoiceItem $i): array => [
				'taxRateBp' => (int)$i->getTaxRateBp(),
				'lineTotalCents' => (int)$i->getLineTotalCents(),
			],
			$items,
		);
		// VAT is dropped to 0 for §19 small businesses and for special tax cases
		// (reverse charge / intra-community / export) — see ZugferdService for the
		// matching EN16931 category codes and exemption reasons.
		$smallBusiness = $smallBusinessOverride ?? ($this->settingsService->getCompany($invoice->getCompanyId())->getSmallBusiness() === 1);
		// Den Fall an der Rechnung festhalten (#181). Hier und nicht anderswo,
		// weil an dieser Stelle ohnehin die Summen daraus entstehen — so koennen
		// gespeicherter Schalter und gespeicherte Betraege nicht auseinanderlaufen.
		// Solange die Rechnung ein Entwurf ist, folgt sie damit dem aktuellen
		// Stand; ab dem Festschreiben ist sie unveraenderlich.
		$invoice->setSmallBusiness($smallBusiness ? 1 : 0);
		$taxExempt = $smallBusiness || $invoice->isTaxExemptCase();
		$totals = InvoiceCalculator::computeTotals($lines, $taxExempt, (int)$invoice->getRoundingAdjustmentCents());
		// Beschriftungen aus den Einstellungen frieren mit ein; Kopien
		// behalten die Beschriftung ihres Originals (labelsByRate).
		$labels = $labelsByRate ?? $this->settingsLabelsByRate($invoice->getCompanyId());
		if ($labels !== []) {
			foreach ($totals['taxBreakdown'] as &$group) {
				if (isset($labels[$group['rateBp']])) {
					$group['label'] = $labels[$group['rateBp']];
				}
			}
			unset($group);
		}
		$invoice->setSubtotalCents($totals['subtotalCents']);
		$invoice->setTotalCents($totals['totalCents']);
		$invoice->setTaxBreakdown(json_encode($totals['taxBreakdown']) ?: '[]');
	}

	/** @return array<int, string> */
	private function settingsLabelsByRate(?int $companyId): array {
		$map = [];
		foreach ($this->settingsService->getCompany($companyId)->taxRatesList() as $entry) {
			if (($entry['label'] ?? null) !== null && $entry['label'] !== '') {
				$map[$entry['rateBp']] = $entry['label'];
			}
		}
		return $map;
	}

	/** @return array<int, string> */
	private function labelsFromBreakdown(?string $breakdownJson): array {
		$map = [];
		$decoded = json_decode((string)$breakdownJson, true);
		if (!is_array($decoded)) {
			return $map;
		}
		foreach ($decoded as $group) {
			if (is_array($group) && ($group['label'] ?? null) !== null && $group['label'] !== '') {
				$map[(int)$group['rateBp']] = $group['label'];
			}
		}
		return $map;
	}

	/**
	 * @return array<string, mixed>
	 */
	private function present(Invoice $invoice): array {
		$data = $invoice->jsonSerialize();
		$data['items'] = $this->itemMapper->findByInvoice((int)$invoice->getId());
		$data['relatedNumber'] = $this->relatedNumber($invoice);
		$data['relatedQuoteNumber'] = $this->relatedQuoteNumber($invoice);
		$data['paymentStatus'] = $this->derivePaymentStatus($invoice);
		$data['quoteStatus'] = $this->deriveQuoteStatus($invoice);
		return $data;
	}

	/**
	 * Derive the effective quote status (#111). Only quotes have one; every other
	 * document type returns null. draft/open/expired are computed (a draft from
	 * the document status, expired from valid_until once committed and still
	 * open); accepted/rejected/converted are read from the stored outcome.
	 */
	private function deriveQuoteStatus(Invoice $quote): ?string {
		if ($quote->getInvoiceType() !== Invoice::TYPE_QUOTE) {
			return null;
		}
		if ($quote->getStatus() === Invoice::STATUS_DRAFT) {
			return Invoice::QUOTE_DRAFT;
		}
		$stored = $quote->getQuoteStatus();
		if ($stored !== null && $stored !== '') {
			return $stored;
		}
		$validUntil = $quote->getValidUntil();
		if ($validUntil !== null) {
			$today = $this->clock->today($quote->getCompanyId());
			if ($validUntil < $today) {
				return Invoice::QUOTE_EXPIRED;
			}
		}
		return Invoice::QUOTE_OPEN;
	}

	/**
	 * Derive the payment status (#117). Only regular, committed invoices can be
	 * paid; drafts and cancellation documents return null. paid = a payment date
	 * is set; overdue = still open and past the due date; otherwise unpaid.
	 */
	private function derivePaymentStatus(Invoice $invoice): ?string {
		if ($invoice->getStatus() !== Invoice::STATUS_COMMITTED
			|| $invoice->getInvoiceType() !== Invoice::TYPE_INVOICE) {
			return null;
		}
		if ($invoice->getPaidAt() !== null) {
			return Invoice::PAYMENT_PAID;
		}
		$due = $invoice->getDueDate();
		if ($due !== null) {
			$today = $this->clock->today($invoice->getCompanyId());
			if ($due < $today) {
				return Invoice::PAYMENT_OVERDUE;
			}
		}
		return Invoice::PAYMENT_UNPAID;
	}

	/**
	 * Record a payment (#117): mark a committed invoice as paid on the given date
	 * (default today). Only regular committed invoices are payable — drafts and
	 * cancellation documents are rejected.
	 *
	 * @param ?string $received amount in euro as typed, only for advances; without it a recorded amount stays
	 * @return array<string, mixed>
	 * @throws NotFoundException
	 * @throws IllegalStateException
	 * @throws ValidationException
	 */
	public function markPaid(int $id, ?string $date = null, ?string $received = null): array {
		$invoice = $this->assertNotScheduled($this->assertPayable($this->assertInvoiceType($this->findById($id))));
		$paidAt = $this->parseDate($date) ?? $this->clock->today($invoice->getCompanyId());

		$this->db->beginTransaction();
		try {
			$this->lockOrderOf($invoice);
			$invoice = $this->assertNotScheduled($this->assertPayable($this->assertInvoiceType($this->findByIdForUpdate($id))));
			if ($received !== null && trim($received) !== '') {
				$cents = $this->receivedCents($invoice, $received);
				if ($invoice->getPaidAt() !== null && $cents !== $invoice->getReceivedCents()) {
					throw $this->orderState($this->l10n->t('Für diese Abschlagsrechnung ist schon eine Zahlung erfasst. Nimm sie zuerst zurück, um den Betrag zu ändern.'));
				}
				$invoice->setReceivedCents($cents);
			}
			$invoice->setPaidAt($paidAt);
			$invoice->setUpdatedAt(new DateTime());
			$this->invoiceMapper->update($invoice);
			$this->refreshFinalDraft($invoice);
			$this->auditService->record(AuditEntry::PAY, $invoice, $invoice->isAdvance() ? $invoice->getReceivedCents() ?? $invoice->getTotalCents() : null);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}
		return $this->present($invoice);
	}

	/**
	 * Undo a recorded payment (#117): clear the payment date so the invoice is
	 * open again (and derives overdue as usual).
	 *
	 * @return array<string, mixed>
	 * @throws NotFoundException
	 * @throws IllegalStateException
	 */
	public function markUnpaid(int $id): array {
		$invoice = $this->assertPayable($this->assertInvoiceType($this->findById($id)));

		$this->db->beginTransaction();
		try {
			$this->lockOrderOf($invoice);
			$invoice = $this->assertPayable($this->assertInvoiceType($this->findByIdForUpdate($id)));
			if ($invoice->isFinalInvoice() && (int)$invoice->getTotalCents() === 0) {
				throw $this->orderState($this->l10n->t('Auf dieser Schlussrechnung ist nichts mehr offen, deshalb gibt es keine Zahlung zum Zurücknehmen.'));
			}
			$invoice->setPaidAt(null);
			$invoice->setReceivedCents(null);
			$invoice->setUpdatedAt(new DateTime());
			$this->invoiceMapper->update($invoice);
			$this->refreshFinalDraft($invoice);
			$this->auditService->record(AuditEntry::UNPAY, $invoice);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}
		return $this->present($invoice);
	}

	/**
	 * @throws IllegalStateException
	 */
	private function assertCancellable(Invoice $invoice): Invoice {
		if ($invoice->getInvoiceType() === Invoice::TYPE_CANCELLATION) {
			throw new IllegalStateException($this->l10n->t('Ein Stornobeleg kann nicht storniert werden.'));
		}
		if ($invoice->getStatus() !== Invoice::STATUS_COMMITTED
			|| $invoice->getInvoiceType() !== Invoice::TYPE_INVOICE) {
			throw $this->notCommitted($invoice, $this->l10n->t('Nur festgeschriebene Rechnungen können storniert werden.'));
		}
		if ($invoice->getDebitStatus() === Invoice::DEBIT_SCHEDULED) {
			throw (new IllegalStateException($this->l10n->t('Die Rechnung steckt in einer offenen Sammeldatei. Erst die Sammeldatei verwerfen, dann stornieren.')))
				->withErrorCode(ErrorCode::DIRECT_DEBIT_SCHEDULED);
		}
		$this->assertNotDeducted($invoice);
		if ($invoice->isAdvance() && $invoice->getPaidAt() !== null) {
			throw $this->orderState($this->l10n->t('Diese Abschlagsrechnung ist bezahlt. Nimm zuerst die Zahlung zurück, dann lässt sie sich stornieren.'));
		}
		return $invoice;
	}

	/** A payment recorded while the collection is still pending would end in a double collection. */
	private function assertNotScheduled(Invoice $invoice): Invoice {
		if ($invoice->getDebitStatus() === Invoice::DEBIT_SCHEDULED) {
			throw (new IllegalStateException($this->l10n->t('Die Rechnung steckt in einer offenen Sammeldatei und wird eingezogen. Als bezahlt markieren lässt sie sich erst nach dem Einreichen oder Verwerfen der Datei.')))
				->withErrorCode(ErrorCode::DIRECT_DEBIT_SCHEDULED);
		}
		return $invoice;
	}

	/**
	 * @throws IllegalStateException
	 */
	private function assertPayable(Invoice $invoice): Invoice {
		if ($invoice->getStatus() !== Invoice::STATUS_COMMITTED
			|| $invoice->getInvoiceType() !== Invoice::TYPE_INVOICE) {
			throw $this->notCommitted($invoice, $this->l10n->t('Nur festgeschriebene Rechnungen können als bezahlt markiert werden.'));
		}
		$this->assertNotDeducted($invoice);
		return $invoice;
	}

	/** @return ?int null when the advance was paid in full */
	private function receivedCents(Invoice $invoice, string $received): ?int {
		if (!$invoice->isAdvance()) {
			throw new ValidationException($this->l10n->t('Ein erhaltener Betrag lässt sich nur bei Abschlagsrechnungen angeben.'));
		}
		$cents = $this->parseEuroCents($received);
		$total = (int)$invoice->getTotalCents();
		if ($cents < 1 || $cents > $total) {
			throw new ValidationException($this->l10n->t('Der erhaltene Betrag muss zwischen 0,01 € und %1$s € liegen.', [self::euro($total)]));
		}
		return $cents === $total ? null : $cents;
	}

	/** @throws ValidationException */
	public function parseEuroCents(mixed $value): int {
		try {
			$e4 = NumberInput::parsePrice($value);
		} catch (NumberFormatException $e) {
			throw $this->numberFormatMessage->asValidationException($e);
		}
		if ($e4 % 100 !== 0) {
			throw new ValidationException($this->l10n->t('Bitte einen Betrag mit höchstens zwei Nachkommastellen angeben.'));
		}
		return intdiv($e4, 100);
	}

	public static function euro(int $cents): string {
		return number_format($cents / 100, 2, ',', '.');
	}

	// --- Orders ---------------------------------------------------------

	/**
	 * @param array<string, mixed> $data
	 * @return array<string, mixed>
	 * @throws ValidationException
	 */
	public function createOrder(string $userId, array $data): array {
		$order = $this->newOrder($userId);
		$this->applyHeader($order, $data + ['orderTitle' => null]);
		$settings = $this->companyForNew($data);
		$order->setCompanyId($settings->getId());
		$this->directDebitService->applyToDraft($order, $data, $settings);
		$warnings = [];
		$items = $this->extractItems($data, $order->getCompanyId(), $warnings);

		$this->db->beginTransaction();
		try {
			$order = $this->invoiceMapper->insert($order);
			$this->replaceItems($order, $items);
			$this->recomputeTotals($order);
			$this->invoiceMapper->update($order);
			$this->auditService->record(AuditEntry::CREATE, $order);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}
		return $this->present($order) + ['warnings' => $warnings];
	}

	/**
	 * @return array<string, mixed>
	 * @throws FeatureLockedException|ValidationException|NotFoundException|IllegalStateException
	 */
	public function createOrderFromQuote(int $quoteId, string $userId, mixed $title): array {
		$source = $this->assertCommittedQuote($this->findById($quoteId));
		$this->assertQuoteConvertible($source);
		$this->assertFollowUpAllowed($source);
		$title = $this->parseOrderTitle($title);
		$opening = $this->textSnippetService->defaultContent(TextSnippet::DOC_TYPE_INVOICE, TextSnippet::SLOT_OPENING);
		$closing = $this->textSnippetService->defaultContent(TextSnippet::DOC_TYPE_INVOICE, TextSnippet::SLOT_CLOSING);
		$quoteOpening = $this->textSnippetService->defaultContent(TextSnippet::DOC_TYPE_QUOTE, TextSnippet::SLOT_OPENING);
		$quoteClosing = $this->textSnippetService->defaultContent(TextSnippet::DOC_TYPE_QUOTE, TextSnippet::SLOT_CLOSING);

		$this->db->beginTransaction();
		try {
			$quote = $this->assertCommittedQuote($this->findByIdForUpdate($quoteId));
			$this->assertQuoteConvertible($quote);
			$order = $this->newOrder($userId);
			$this->copyDocumentHeader($quote, $order);
			$order->setOrderTitle($title);
			$order->setGreeting($this->convertedQuoteText($quote->getGreeting(), $quoteOpening, $opening));
			$order->setExtraText($this->convertedQuoteText($quote->getExtraText(), $quoteClosing, $closing));
			$order->setReferenceNumber($quote->getNumber());
			$order->setRelatedQuoteId((int)$quote->getId());
			$order = $this->invoiceMapper->insert($order);
			$this->copyDocumentItems($order, $this->itemMapper->findByInvoice((int)$quote->getId()));
			$this->recomputeTotals($order, null, $this->labelsFromBreakdown($quote->getTaxBreakdown()));
			$this->invoiceMapper->update($order);

			$quote->setQuoteStatus(Invoice::QUOTE_CONVERTED);
			$quote->setUpdatedAt(new DateTime());
			$this->invoiceMapper->update($quote);
			$this->auditService->record(AuditEntry::CONVERT, $quote);
			$this->auditService->record(AuditEntry::CONVERT_DOCUMENT, $order);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}
		return $this->present($order);
	}

	/** @return array<string, mixed> */
	public function getOrder(int $id): array {
		return $this->present($this->findOrder($id));
	}

	/**
	 * @param array<string, mixed> $data
	 * @return array<string, mixed>
	 * @throws NotFoundException|IllegalStateException|ValidationException
	 */
	public function updateOrder(int $id, array $data): array {
		$this->findOrder($id);
		return $this->update($id, $data);
	}

	/** @throws NotFoundException|IllegalStateException */
	public function deleteOrder(int $id): void {
		$this->findOrder($id);
		$this->delete($id);
	}

	/**
	 * @param Invoice[] $invoices
	 * @return list<array<string, mixed>>
	 */
	public function withPaymentStatus(array $invoices): array {
		return array_values(array_map(
			fn (Invoice $invoice): array => $invoice->jsonSerialize() + ['paymentStatus' => $this->derivePaymentStatus($invoice)],
			$invoices,
		));
	}

	/** Runs in the caller's transaction and serialises everything that is billed against the order. */
	public function lockOrder(int $id): Invoice {
		$this->findOrder($id);
		return $this->findByIdForUpdate($id);
	}

	/**
	 * Runs in the caller's transaction, which holds the lock on the order.
	 *
	 * @param list<array{rateBp: int, netCents: int}> $parts one line per tax rate
	 * @return array{invoice: Invoice, warnings: list<string>}
	 * @throws FeatureLockedException|ValidationException
	 */
	public function insertAdvance(Invoice $order, string $userId, string $label, array $parts): array {
		$this->assertFollowUpAllowed($order);
		$now = new DateTime(); // tz-ok: Zeitstempel
		$advance = new Invoice();
		$advance->setOwnerUserId($userId);
		$advance->setStatus(Invoice::STATUS_DRAFT);
		$advance->setInvoiceType(Invoice::TYPE_INVOICE);
		$advance->setCreatedAt($now);
		$advance->setUpdatedAt($now);
		$reset = $this->copyDocumentHeader($order, $advance);
		$advance->setRoundingAdjustmentCents(0);
		$advance->setDiscountTerms(null);
		$advance->setOrderId((int)$order->getId());
		$advance->setOrderTitle($order->getOrderTitle());
		$advance->setBillingKind(Invoice::BILLING_PARTIAL);
		$advance = $this->invoiceMapper->insert($advance);
		foreach ($parts as $i => $part) {
			$line = new InvoiceItem();
			$line->setInvoiceId((int)$advance->getId());
			$line->setName($label);
			$line->setQuantity('1');
			$line->setUnitCode(InvoiceItem::UNIT_PIECE);
			$line->setUnitPriceE4($part['netCents'] * 100);
			$line->setTaxRateBp($part['rateBp']);
			$line->setLineTotalCents($part['netCents']);
			$line->setSortOrder($i);
			$this->itemMapper->insert($line);
		}
		$this->recomputeTotals($advance, null, $this->labelsFromBreakdown($order->getTaxBreakdown()));
		$this->invoiceMapper->update($advance);
		$this->auditService->record(AuditEntry::CREATE, $advance);
		return ['invoice' => $advance, 'warnings' => $reset === null ? [] : [$reset]];
	}

	/**
	 * Runs in the caller's transaction, which holds the lock on the order.
	 *
	 * @param list<Invoice> $advances not cancelled
	 * @return array{invoice: Invoice, warnings: list<string>}
	 */
	public function insertFinal(Invoice $order, string $userId, array $advances): array {
		$now = new DateTime(); // tz-ok: Zeitstempel
		$final = new Invoice();
		$final->setOwnerUserId($userId);
		$final->setStatus(Invoice::STATUS_DRAFT);
		$final->setInvoiceType(Invoice::TYPE_INVOICE);
		$final->setCreatedAt($now);
		$final->setUpdatedAt($now);
		$reset = $this->copyDocumentHeader($order, $final);
		foreach ($advances as $advance) {
			if (trim((string)$final->getRecipientVatId()) === '') {
				$final->setRecipientVatId($advance->getRecipientVatId());
			}
		}
		$final->setOrderId((int)$order->getId());
		$final->setOrderTitle($order->getOrderTitle());
		$final->setBillingKind(Invoice::BILLING_FINAL);
		$final = $this->invoiceMapper->insert($final);
		$this->copyDocumentItems($final, $this->itemMapper->findByInvoice((int)$order->getId()));
		$this->replaceDeductions($final);
		$this->recomputeTotals($final, null, $this->labelsFromBreakdown($order->getTaxBreakdown()));
		$this->invoiceMapper->update($final);
		$this->auditService->record(AuditEntry::CREATE, $final);
		return ['invoice' => $final, 'warnings' => $reset === null ? [] : [$reset]];
	}

	/** Every change to an invoice of an order takes this lock first, so payments and the final invoice cannot overtake each other. */
	private function lockOrderOf(Invoice $invoice): ?Invoice {
		return $invoice->getOrderId() === null ? null : $this->findByIdForUpdate((int)$invoice->getOrderId());
	}

	/** @return list<Invoice> the advances of the same order that are not cancelled */
	private function advancesFor(Invoice $final): array {
		$id = (int)$final->getOrderId();
		return array_values(array_filter(
			$this->invoiceMapper->findByOrderIds([$id])[$id] ?? [],
			static fn (Invoice $i): bool => $i->isAdvance() && $i->getStatus() !== Invoice::STATUS_CANCELLED,
		));
	}

	/**
	 * Drops deductions a client sends back, also those that lost their mark on the way.
	 *
	 * @param array<mixed> $rows
	 * @return array<mixed>
	 */
	private function withoutDeductions(Invoice $final, array $rows): array {
		$names = [];
		foreach ($this->itemMapper->findByInvoice((int)$final->getId()) as $item) {
			if ($item->getAdvanceInvoiceId() !== null) {
				$names[] = $item->getName();
			}
		}
		return array_filter($rows, static fn (mixed $row): bool => !is_array($row)
			|| (($row['advanceInvoiceId'] ?? null) === null && !in_array($row['name'] ?? null, $names, true)));
	}

	/** The deductions always come from the recorded payments, never from the client. */
	private function replaceDeductions(Invoice $final): void {
		$sort = 0;
		foreach ($this->itemMapper->findByInvoice((int)$final->getId()) as $item) {
			if ($item->getAdvanceInvoiceId() !== null) {
				$this->itemMapper->delete($item);
				continue;
			}
			$sort = max($sort, (int)$item->getSortOrder() + 1);
		}
		foreach ($this->advancesFor($final) as $advance) {
			if ($advance->getStatus() !== Invoice::STATUS_COMMITTED || $advance->getPaidAt() === null) {
				continue;
			}
			foreach (ProgressBilling::deductionItems($advance, $sort) as $line) {
				$line->setInvoiceId((int)$final->getId());
				$this->itemMapper->insert($line);
				$sort++;
			}
		}
	}

	/**
	 * Received money must be deducted (§ 14 Abs. 5 UStG), so every advance has to be settled one way or the other.
	 *
	 * @throws IllegalStateException
	 */
	private function settleAdvances(Invoice $final): void {
		$open = [];
		foreach ($this->advancesFor($final) as $advance) {
			if ($advance->getStatus() === Invoice::STATUS_DRAFT) {
				throw $this->orderState($this->l10n->t('Zu diesem Auftrag gibt es noch einen Abschlag im Entwurf. Schreibe ihn fest oder lösche ihn, bevor du die Schlussrechnung festschreibst.'));
			}
			if ($advance->getPaidAt() === null) {
				$open[] = (string)$advance->getNumber();
			}
		}
		if ($open !== []) {
			throw $this->orderState($this->l10n->t('Diese Abschläge sind noch offen: %1$s. Erfasse zuerst die Zahlung oder storniere sie.', [implode(', ', $open)]));
		}
		$this->replaceDeductions($final);
		$this->recomputeTotals($final);
		$total = (int)$final->getTotalCents();
		if ($total < 0 && (int)$final->getSubtotalCents() >= 0 && $total >= (int)$final->getRoundingAdjustmentCents()) {
			throw $this->orderState($this->l10n->t('Der Rundungsausgleich ist höher als der Rest. Setze ihn auf 0, dann lässt sich die Schlussrechnung festschreiben.'));
		}
		if ($total < 0 || (int)$final->getSubtotalCents() < 0) {
			throw $this->orderState($this->l10n->t('Die erhaltenen Abschläge sind höher als die Endsumme. So lässt sich die Schlussrechnung nicht festschreiben.'));
		}
	}

	/** Keeps an open final invoice in step with the payment just recorded or taken back; needs the lock on the order. */
	public function refreshFinalDraft(Invoice $advance): void {
		if (!$advance->isAdvance()) {
			return;
		}
		$id = (int)$advance->getOrderId();
		foreach ($this->invoiceMapper->findByOrderIds([$id])[$id] ?? [] as $invoice) {
			if ($invoice->isFinalInvoice() && $invoice->getStatus() === Invoice::STATUS_DRAFT) {
				$final = $this->findByIdForUpdate((int)$invoice->getId());
				$this->replaceDeductions($final);
				$this->recomputeTotals($final, $this->fixedTaxation($final, []));
				$this->invoiceMapper->update($final);
			}
		}
	}

	/**
	 * @param Invoice[] $invoices of one order
	 * @throws IllegalStateException
	 */
	public function assertNotSettled(array $invoices): void {
		if (ProgressBilling::settledBy($invoices) !== null) {
			throw $this->orderState($this->l10n->t('Dieser Auftrag ist schon abgerechnet.'));
		}
	}

	/** @throws IllegalStateException */
	private function assertNotDeducted(Invoice $invoice): void {
		if (!$invoice->isAdvance()) {
			return;
		}
		$id = (int)$invoice->getOrderId();
		$final = ProgressBilling::settledBy($this->invoiceMapper->findByOrderIds([$id])[$id] ?? []);
		if ($final !== null) {
			throw $this->orderState($this->l10n->t('Dieser Abschlag ist in der Schlussrechnung %1$s abgezogen. Storniere zuerst die Schlussrechnung.', [(string)$final->getNumber()]));
		}
	}

	/**
	 * All advances and the final invoice must share one tax case, or the deductions no longer match.
	 *
	 * @throws IllegalStateException
	 */
	public function assertOrderTaxation(Invoice $order, Settings $settings): void {
		if ((int)$order->getSmallBusiness() !== (int)$settings->getSmallBusiness()) {
			throw $this->orderState($this->l10n->t('Seit dem Anlegen des Auftrags wurde die Einstellung zur Kleinunternehmerregelung geändert. Alle Rechnungen eines Auftrags brauchen dieselbe Besteuerung.'));
		}
	}

	private function newOrder(string $userId): Invoice {
		$now = new DateTime(); // tz-ok: Zeitstempel
		$order = new Invoice();
		$order->setOwnerUserId($userId);
		$order->setStatus(Invoice::STATUS_DRAFT);
		$order->setInvoiceType(Invoice::TYPE_ORDER);
		$order->setCreatedAt($now);
		$order->setUpdatedAt($now);
		return $order;
	}

	/** @throws NotFoundException */
	private function findOrder(int $id): Invoice {
		try {
			$order = $this->invoiceMapper->findOne($id);
		} catch (DoesNotExistException) {
			$order = null;
		}
		if ($order?->getInvoiceType() !== Invoice::TYPE_ORDER) {
			throw new NotFoundException($this->l10n->t('Auftrag nicht gefunden.'));
		}
		return $order;
	}

	/** @throws ValidationException */
	private function parseOrderTitle(mixed $value): string {
		$title = is_scalar($value) ? trim((string)$value) : '';
		if ($title === '') {
			throw new ValidationException($this->l10n->t('Bitte eine Bezeichnung für den Auftrag angeben.'));
		}
		if (mb_strlen($title) > self::ORDER_TITLE_MAX) {
			throw new ValidationException($this->l10n->t('Die Bezeichnung des Auftrags darf höchstens 255 Zeichen lang sein.'));
		}
		return $title;
	}

	/** @return Invoice[] */
	private function invoicesOfOrder(Invoice $order): array {
		$id = (int)$order->getId();
		return $this->invoiceMapper->findByOrderIds([$id])[$id] ?? [];
	}

	/** @return list<Invoice> */
	private function billedInvoices(Invoice $order): array {
		if ($order->getInvoiceType() !== Invoice::TYPE_ORDER) {
			return [];
		}
		return array_values(array_filter($this->invoicesOfOrder($order), static fn (Invoice $i): bool => $i->getStatus() !== Invoice::STATUS_CANCELLED));
	}

	/**
	 * A billed order and its invoices keep the taxation of the order, whatever the settings say today.
	 *
	 * @param list<Invoice> $billed
	 */
	private function fixedTaxation(Invoice $invoice, array $billed): ?bool {
		if ($invoice->getOrderId() !== null) {
			return (int)$this->findOrder((int)$invoice->getOrderId())->getSmallBusiness() === 1;
		}
		return $billed === [] ? null : (int)$invoice->getSmallBusiness() === 1;
	}

	/**
	 * @param list<Invoice> $invoices
	 * @throws IllegalStateException
	 */
	private function assertOrderCoversInvoices(Invoice $order, array $invoices): void {
		if ($invoices === []) {
			return;
		}
		foreach ($invoices as $invoice) {
			if ($invoice->getCustomerId() !== $order->getCustomerId()
				|| $invoice->getSpecialTaxCase() !== $order->getSpecialTaxCase()) {
				throw $this->orderState($this->l10n->t('Kunde und Steuerfall lassen sich nicht mehr ändern, weil es zu diesem Auftrag schon Rechnungen gibt.'));
			}
		}
		foreach (ProgressBilling::remaining($order, $invoices) as $group) {
			if ($group['netCents'] < 0) {
				throw $this->orderState($this->l10n->t('Mit diesen Positionen wäre der Auftrag kleiner als die schon angelegten Abschläge.'));
			}
		}
	}

	/**
	 * @param array<string, mixed> $data
	 * @throws ValidationException
	 */
	private function assertOrderFieldsUntouched(Invoice $invoice, array $data): void {
		if ($invoice->isFinalInvoice() && array_intersect(self::FINAL_LOCKED_FIELDS, array_keys($data)) !== []) {
			throw new ValidationException($this->l10n->t('Kunde und Steuerfall einer Schlussrechnung kommen aus dem Auftrag und lassen sich hier nicht ändern.'));
		}
		if ($invoice->isAdvance() && array_intersect(self::ADVANCE_LOCKED_FIELDS, array_keys($data)) !== []) {
			throw new ValidationException($this->l10n->t('Betrag, Kunde und Steuerfall einer Abschlagsrechnung kommen aus dem Auftrag. Für einen anderen Betrag den Entwurf löschen und neu anlegen.'));
		}
	}

	/** @return list<string> */
	private function recipientIdentity(Invoice $invoice): array {
		$country = (string)$invoice->getRecipientCountry();
		return [
			(string)$invoice->getRecipientName(),
			(string)$invoice->getRecipientVatId(),
			$this->countryService->resolve($country) ?? $country,
		];
	}

	/**
	 * The final invoice deducts the advance, so both must go to the same recipient; gaps may be filled in.
	 *
	 * @param list<string> $before
	 * @throws ValidationException|IllegalStateException
	 */
	private function assertSameRecipient(Invoice $invoice, array $before): void {
		foreach ($this->recipientIdentity($invoice) as $i => $value) {
			if ($before[$i] === '' || $value === $before[$i]) {
				continue;
			}
			if ($invoice->getOrderId() === null) {
				throw $this->orderState($this->l10n->t('Kunde und Steuerfall lassen sich nicht mehr ändern, weil es zu diesem Auftrag schon Rechnungen gibt.'));
			}
			throw new ValidationException($this->l10n->t('Name, USt-IdNr. und Land des Empfängers kommen aus dem Auftrag und lassen sich auf seinen Rechnungen nicht ändern.'));
		}
	}

	private function orderState(string $message): IllegalStateException {
		return (new IllegalStateException($message))->withErrorCode(ErrorCode::ORDER_STATE_INVALID);
	}

	// --- Quotes (#111) ---------------------------------------------------

	/**
	 * @param array<string, mixed> $query optional limit/offset
	 * @return array<int, array<string, mixed>> serialized quotes, each with the
	 *   derived quoteStatus (open/expired/…)
	 * @throws ValidationException
	 */
	public function listQuotes(array $query = []): array {
		$paging = ListPaging::parse($query, $this->l10n);
		$quotes = $this->invoiceMapper->findByTypes([Invoice::TYPE_QUOTE], $this->companyOf($query), $paging['limit'] ?? null, $paging['offset'] ?? 0);
		return array_map(function (Invoice $quote): array {
			$data = $quote->jsonSerialize();
			$data['quoteStatus'] = $this->deriveQuoteStatus($quote);
			return $data;
		}, $quotes);
	}

	/** @param array<string, mixed> $query */
	public function countQuotes(array $query = []): int {
		return $this->invoiceMapper->countByTypes([Invoice::TYPE_QUOTE], $this->companyOf($query));
	}

	/**
	 * @return array<string, mixed>
	 * @throws NotFoundException
	 */
	public function getQuote(int $id): array {
		return $this->present($this->assertQuoteType($this->findById($id)));
	}

	/**
	 * Create a quote draft (#111): same header/positions/totals mechanics as an
	 * invoice, only stamped TYPE_QUOTE so it lives in the quote list and number
	 * circle. Freibleibend defaults to off.
	 *
	 * @param array<string, mixed> $data
	 * @return array<string, mixed>
	 * @throws ValidationException
	 */
	public function createQuote(string $userId, array $data): array {
		$now = new DateTime(); // tz-ok: Zeitstempel, Kalendertage kommen aus CompanyClock
		$quote = new Invoice();
		$quote->setOwnerUserId($userId);
		$quote->setStatus(Invoice::STATUS_DRAFT);
		$quote->setInvoiceType(Invoice::TYPE_QUOTE);
		$quote->setOfferFreeform(0);
		$quote->setCreatedAt($now);
		$quote->setUpdatedAt($now);
		$this->applyHeader($quote, $data);
		$quote->setCompanyId($this->companyForNew($data)->getId());
		// Wie in create(): Eingaben auswerten, bevor die Transaktion aufgeht (#180).
		$items = $this->extractItems($data, $quote->getCompanyId());

		$this->db->beginTransaction();
		try {
			$quote = $this->invoiceMapper->insert($quote);
			$this->replaceItems($quote, $items);
			$this->recomputeTotals($quote);
			$this->invoiceMapper->update($quote);
			$this->auditService->record(AuditEntry::CREATE, $quote);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}
		return $this->present($quote);
	}

	/**
	 * Update a quote draft. Type-guards first (a non-quote id yields a 404) so
	 * the quote endpoints can only ever touch quotes, then reuses the shared
	 * invoice update transaction (row lock, header + positions, totals).
	 *
	 * @param array<string, mixed> $data
	 * @return array<string, mixed>
	 * @throws NotFoundException|IllegalStateException|ValidationException
	 */
	public function updateQuote(int $id, array $data): array {
		$this->assertQuoteType($this->findById($id));
		$quote = $this->update($id, $data);
		unset($quote['warnings']);
		return $quote;
	}

	/**
	 * @throws NotFoundException|IllegalStateException
	 */
	public function deleteQuote(int $id): void {
		$this->assertQuoteType($this->findById($id));
		$this->delete($id);
	}

	/**
	 * Festschreibung of a quote (#111): reserve the final quote number from the
	 * independent circle and lock the document. Unlike an invoice commit there is
	 * no due date, no DATEV hand-off and no archiving — a quote is not a
	 * booking-relevant beleg.
	 *
	 * @return array<string, mixed>
	 * @throws NotFoundException|IllegalStateException|ValidationException
	 */
	public function commitQuote(int $id): array {
		$quote = $this->assertQuoteDraft($this->findById($id));

		$items = $this->itemMapper->findByInvoice((int)$quote->getId());
		if (count($items) === 0) {
			throw new ValidationException($this->l10n->t('Ein Angebot ohne Positionen kann nicht festgeschrieben werden.'));
		}
		if (($quote->getRecipientName() ?? '') === '') {
			throw new ValidationException($this->l10n->t('Ein Empfänger ist zum Festschreiben erforderlich.'));
		}

		$companyId = $this->settingsService->getCompany($quote->getCompanyId())->getId();

		$now = new DateTime(); // tz-ok: Zeitstempel, Kalendertage kommen aus CompanyClock
		$today = $this->clock->today($quote->getCompanyId());

		$this->db->beginTransaction();
		try {
			// Re-read under a row lock and re-check inside the transaction so two
			// concurrent commits cannot both reserve a quote number.
			$quote = $this->assertQuoteDraft($this->findByIdForUpdate($id));
			// A revision (#111 Modell B) carries a link to its source quote; it gets
			// a "{base}-{n}" number from its family instead of a fresh AN number, and
			// supersedes its source. A normal quote pulls from the AN counter.
			if ($quote->getRelatedQuoteId() !== null) {
				$quote->setNumber($this->reserveNextRevisionNumber($quote));
				$this->markSourceSuperseded((int)$quote->getRelatedQuoteId(), $now);
			} else {
				$quote->setNumber($this->settingsService->reserveNextQuoteNumber($today, $companyId));
			}
			$quote->setCompanyId($companyId);
			$quote->setStatus(Invoice::STATUS_COMMITTED);
			$quote->setIssueDate($today);
			$quote->setCommittedAt($now);
			$quote->setUpdatedAt($now);
			$this->recomputeTotals($quote);
			$this->invoiceMapper->update($quote);
			$this->auditService->record(AuditEntry::COMMIT, $quote);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}
		return $this->present($quote);
	}

	/**
	 * Compute the next revision number for a revision quote (#111 Modell B). The
	 * base is the family's root number (walked via related_quote_id), never
	 * derived from the string — quote numbers contain their own hyphens.
	 *
	 * @throws ValidationException
	 */
	private function reserveNextRevisionNumber(Invoice $revision): string {
		$root = $this->rootQuote($revision);
		// Serialise concurrent revision commits of the same family: lock the root
		// quote row FOR UPDATE for the rest of the caller's transaction, then read
		// the family numbers. Without this, two revisions of one family could read
		// the same set and both compute the same "-n" suffix — the unique index on
		// `number` would reject one with a raw DB error instead of the clean
		// serialisation the regular AN counter already gets from the settings lock.
		// The root is always the family anchor and is acquired before the source
		// row (markSourceSuperseded), so the lock order stays consistent (no
		// deadlock). A vanished root (never for a committed source) falls back to
		// the already-walked instance.
		try {
			$root = $this->invoiceMapper->findOneForUpdate((int)$root->getId());
		} catch (DoesNotExistException) {
			// keep the unlocked root resolved above
		}
		$base = (string)$root->getNumber();
		if ($base === '') {
			throw new ValidationException($this->l10n->t('Das Ursprungsangebot hat keine Nummer und kann nicht revidiert werden.'));
		}
		$existing = $this->invoiceMapper->findQuoteNumbersInFamily($base, $root->getCompanyId());
		return InvoiceCalculator::nextRevisionNumber($base, $existing);
	}

	/**
	 * Walk related_quote_id up to the family root — the original quote committed
	 * with a plain AN number (related_quote_id null). A missing/cyclic link stops
	 * the walk and returns the last resolved quote.
	 */
	private function rootQuote(Invoice $quote): Invoice {
		$current = $quote;
		$seen = [(int)$quote->getId() => true];
		while (($parentId = $current->getRelatedQuoteId()) !== null) {
			if (isset($seen[$parentId])) {
				break;
			}
			$seen[$parentId] = true;
			try {
				$parent = $this->invoiceMapper->findOne($parentId);
			} catch (DoesNotExistException) {
				break;
			}
			if ($parent->getInvoiceType() !== Invoice::TYPE_QUOTE) {
				break;
			}
			$current = $parent;
		}
		return $current;
	}

	/** Mark a revision's source quote as superseded (best-effort; source may be gone). */
	private function markSourceSuperseded(int $sourceId, DateTime $now): void {
		try {
			$source = $this->invoiceMapper->findOneForUpdate($sourceId);
		} catch (DoesNotExistException) {
			return;
		}
		if ($source->getInvoiceType() !== Invoice::TYPE_QUOTE) {
			return;
		}
		$source->setQuoteStatus(Invoice::QUOTE_SUPERSEDED);
		$source->setUpdatedAt($now);
		$this->invoiceMapper->update($source);
		$this->auditService->record(AuditEntry::SUPERSEDE, $source);
	}

	/**
	 * Revise a committed quote (#111 Modell B): clone its content into a fresh,
	 * editable quote draft linked to the source (related_quote_id). Allowed from
	 * any live state except converted/superseded (assertQuoteRevisable) — both
	 * are already terminal. The source is only marked "superseded" once the
	 * revision is itself festgeschrieben (commitQuote) — a discarded revision
	 * draft must leave the original untouched. On commit the revision receives a
	 * "{Ursprung}-{n}" number (AN-2026-0007-1, -2, …).
	 *
	 * @return array<string, mixed> the new revision draft
	 * @throws FeatureLockedException|ValidationException|NotFoundException|IllegalStateException
	 */
	public function reviseQuote(int $id, string $userId): array {
		$original = $this->assertCommittedQuote($this->findById($id));
		$this->assertQuoteRevisable($original);
		$this->assertFollowUpAllowed($original);
		$now = new DateTime(); // tz-ok: Zeitstempel, Kalendertage kommen aus CompanyClock

		$this->db->beginTransaction();
		try {
			// Re-read under a row lock and re-check inside the transaction so a
			// concurrent convert/revise cannot slip through the pre-check.
			$source = $this->assertCommittedQuote($this->findByIdForUpdate($id));
			$this->assertQuoteRevisable($source);
			$sourceItems = $this->itemMapper->findByInvoice((int)$source->getId());

			$revision = new Invoice();
			$revision->setOwnerUserId($userId);
			$revision->setStatus(Invoice::STATUS_DRAFT);
			$revision->setInvoiceType(Invoice::TYPE_QUOTE);
			$revision->setOfferFreeform($source->getOfferFreeform() ?? 0);
			$revision->setCreatedAt($now);
			$revision->setUpdatedAt($now);
			$revision->setCompanyId($source->getCompanyId());
			$this->copyRecipient($source, $revision);
			$revision->setSellerContactPerson($source->getSellerContactPerson());
			$revision->setSellerContactPhone($source->getSellerContactPhone());
			$revision->setSellerContactEmail($source->getSellerContactEmail());
			$revision->setSpecialTaxCase($source->getSpecialTaxCase());
			$revision->setTaxExemptionReason($source->getTaxExemptionReason());
			$revision->setRoundingAdjustmentCents((int)$source->getRoundingAdjustmentCents());
			$revision->setGreeting($source->getGreeting());
			$revision->setCustomFields($source->getCustomFields());
			$revision->setExtraText($source->getExtraText());
			$revision->setReferenceNumber($source->getReferenceNumber());
			$revision->setOrderNumber($source->getOrderNumber());
			$revision->setBuyerReference($source->getBuyerReference());
			$revision->setContractNumber($source->getContractNumber());
			$revision->setProjectReference($source->getProjectReference());
			$revision->setPerformanceDate($source->getPerformanceDate());
			$revision->setPerformancePeriodStart($source->getPerformancePeriodStart());
			$revision->setPerformancePeriodEnd($source->getPerformancePeriodEnd());
			$revision->setValidUntil($source->getValidUntil());
			// The link that both marks this as a revision (drives the "-n" numbering
			// and source supersession on commit) and preserves the family chain.
			$revision->setRelatedQuoteId((int)$source->getId());
			$revision = $this->invoiceMapper->insert($revision);

			foreach ($sourceItems as $item) {
				$line = new InvoiceItem();
				$line->setInvoiceId((int)$revision->getId());
				$line->setProductId($item->getProductId());
				$line->setName($item->getName());
				$line->setDescription($item->getDescription());
				$line->setQuantity($item->getQuantity());
				$line->setUnitCode($item->getUnitCode());
				$line->setUnitLabel($item->getUnitLabel());
				$line->setUnitPriceE4($item->getUnitPriceE4());
				$line->setTaxRateBp($item->getTaxRateBp());
				$line->setLineTotalCents($item->getLineTotalCents());
				$line->setSortOrder($item->getSortOrder());
				$this->itemMapper->insert($line);
			}
			$this->recomputeTotals($revision, null, $this->labelsFromBreakdown($source->getTaxBreakdown()));
			$this->invoiceMapper->update($revision);

			$this->auditService->record(AuditEntry::REVISE, $revision);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}
		return $this->present($revision);
	}

	/**
	 * Record the outcome of a committed quote (#111): accepted or rejected. A
	 * converted quote is terminal and cannot be changed.
	 *
	 * @return array<string, mixed>
	 * @throws NotFoundException|IllegalStateException
	 */
	public function markQuoteAccepted(int $id): array {
		return $this->setQuoteOutcome($id, Invoice::QUOTE_ACCEPTED);
	}

	/**
	 * @return array<string, mixed>
	 * @throws NotFoundException|IllegalStateException
	 */
	public function markQuoteRejected(int $id): array {
		return $this->setQuoteOutcome($id, Invoice::QUOTE_REJECTED);
	}

	/**
	 * @return array<string, mixed>
	 * @throws NotFoundException|IllegalStateException
	 */
	private function setQuoteOutcome(int $id, string $outcome): array {
		$this->assertCommittedQuote($this->findById($id));

		$this->db->beginTransaction();
		try {
			$quote = $this->assertCommittedQuote($this->findByIdForUpdate($id));
			if ($quote->getQuoteStatus() === Invoice::QUOTE_CONVERTED) {
				throw new IllegalStateException($this->l10n->t('Ein übernommenes Angebot kann nicht mehr geändert werden.'));
			}
			$quote->setQuoteStatus($outcome);
			$quote->setUpdatedAt(new DateTime());
			$this->invoiceMapper->update($quote);
			$this->auditService->record($outcome === Invoice::QUOTE_ACCEPTED ? AuditEntry::ACCEPT : AuditEntry::REJECT, $quote);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}
		return $this->present($quote);
	}

	/**
	 * Convert a committed quote into a fresh invoice draft (#111): clone all
	 * content (recipient, seller contact, references, notes, texts, positions)
	 * into a new TYPE_INVOICE draft that only gets its own sequential number when
	 * committed. The invoice links back to the quote (related_quote_id) and
	 * carries the quote number as its reference; the quote flips to 'converted'.
	 *
	 * @return array<string, mixed> the new invoice draft
	 * @throws FeatureLockedException|ValidationException|NotFoundException|IllegalStateException
	 */
	public function convertToInvoice(int $id, string $userId): array {
		$source = $this->assertCommittedQuote($this->findById($id));
		$this->assertQuoteConvertible($source);
		$this->assertFollowUpAllowed($source);
		$now = new DateTime(); // tz-ok: Zeitstempel, Kalendertage kommen aus CompanyClock
		$openingDefault = $this->textSnippetService->defaultContent(TextSnippet::DOC_TYPE_INVOICE, TextSnippet::SLOT_OPENING);
		$closingDefault = $this->textSnippetService->defaultContent(TextSnippet::DOC_TYPE_INVOICE, TextSnippet::SLOT_CLOSING);
		$quoteOpeningDefault = $this->textSnippetService->defaultContent(TextSnippet::DOC_TYPE_QUOTE, TextSnippet::SLOT_OPENING);
		$quoteClosingDefault = $this->textSnippetService->defaultContent(TextSnippet::DOC_TYPE_QUOTE, TextSnippet::SLOT_CLOSING);

		$this->db->beginTransaction();
		try {
			// Lock and re-check so a double convert cannot create two invoices and
			// so a concurrent reject/convert cannot slip through the pre-check.
			$quote = $this->assertCommittedQuote($this->findByIdForUpdate($id));
			$this->assertQuoteConvertible($quote);
			$quoteItems = $this->itemMapper->findByInvoice((int)$quote->getId());

			$invoice = new Invoice();
			$invoice->setOwnerUserId($userId);
			$invoice->setStatus(Invoice::STATUS_DRAFT);
			$invoice->setInvoiceType(Invoice::TYPE_INVOICE);
			$invoice->setCreatedAt($now);
			$invoice->setUpdatedAt($now);
			$invoice->setCompanyId($quote->getCompanyId());
			$this->copyRecipient($quote, $invoice);
			$invoice->setSellerContactPerson($quote->getSellerContactPerson());
			$invoice->setSellerContactPhone($quote->getSellerContactPhone());
			$invoice->setSellerContactEmail($quote->getSellerContactEmail());
			$invoice->setSpecialTaxCase($quote->getSpecialTaxCase());
			$invoice->setTaxExemptionReason($quote->getTaxExemptionReason());
			$invoice->setRoundingAdjustmentCents((int)$quote->getRoundingAdjustmentCents());
			$invoice->setGreeting($this->convertedQuoteText($quote->getGreeting(), $quoteOpeningDefault, $openingDefault));
			$invoice->setCustomFields($quote->getCustomFields());
			$invoice->setExtraText($this->convertedQuoteText($quote->getExtraText(), $quoteClosingDefault, $closingDefault));
			// Carry the agreed payment/discount conditions into the invoice draft
			// (mirrors duplicate()); the user can still adjust them before commit.
			$invoice->setPaymentTermDays($quote->getPaymentTermDays());
			$invoice->setDiscountTerms($quote->getDiscountTerms());
			// Carry the business references over; our own reference points at the
			// source quote so the link is visible on the invoice (BT-25-ish).
			$invoice->setReferenceNumber($quote->getNumber());
			$invoice->setOrderNumber($quote->getOrderNumber());
			$invoice->setBuyerReference($quote->getBuyerReference());
			$invoice->setContractNumber($quote->getContractNumber());
			$invoice->setProjectReference($quote->getProjectReference());
			$invoice->setPerformanceDate($quote->getPerformanceDate());
			$invoice->setPerformancePeriodStart($quote->getPerformancePeriodStart());
			$invoice->setPerformancePeriodEnd($quote->getPerformancePeriodEnd());
			$invoice->setRelatedQuoteId((int)$quote->getId());
			$invoice = $this->invoiceMapper->insert($invoice);

			foreach ($quoteItems as $item) {
				$line = new InvoiceItem();
				$line->setInvoiceId((int)$invoice->getId());
				$line->setProductId($item->getProductId());
				$line->setName($item->getName());
				$line->setDescription($item->getDescription());
				$line->setQuantity($item->getQuantity());
				$line->setUnitCode($item->getUnitCode());
				$line->setUnitLabel($item->getUnitLabel());
				$line->setUnitPriceE4($item->getUnitPriceE4());
				$line->setTaxRateBp($item->getTaxRateBp());
				$line->setLineTotalCents($item->getLineTotalCents());
				$line->setSortOrder($item->getSortOrder());
				$this->itemMapper->insert($line);
			}
			$this->recomputeTotals($invoice, null, $this->labelsFromBreakdown($quote->getTaxBreakdown()));
			$this->invoiceMapper->update($invoice);

			$quote->setQuoteStatus(Invoice::QUOTE_CONVERTED);
			$quote->setUpdatedAt($now);
			$this->invoiceMapper->update($quote);

			$this->auditService->record(AuditEntry::CONVERT, $quote);
			$this->auditService->record(AuditEntry::CONVERT_DOCUMENT, $invoice);
			$this->db->commit();
			$this->auditService->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->auditService->discard();
			throw $e;
		}
		return $this->present($invoice);
	}

	private function convertedQuoteText(?string $quoteText, ?string $quoteDefault, ?string $invoiceDefault): ?string {
		$text = (string)$quoteText;
		if (trim($text) === '') {
			return $invoiceDefault ?? $quoteText;
		}
		if ($quoteDefault !== null && $this->sameText($text, $quoteDefault)) {
			return $invoiceDefault ?? $quoteText;
		}
		return $quoteText;
	}

	private function sameText(string $a, string $b): bool {
		$normalize = static fn (string $value): string => trim(str_replace(["\r\n", "\r"], "\n", $value));
		return $normalize($a) === $normalize($b);
	}

	/**
	 * Render a committed quote as a plain PDF — visible layout only, no ZUGFeRD
	 * XML (a quote is not an e-invoice).
	 *
	 * @return array{filename: string, content: string}
	 * @throws NotFoundException|IllegalStateException
	 */
	public function generateQuotePdf(int $id): array {
		$quote = $this->assertCommittedQuote($this->findById($id));
		$items = $this->itemMapper->findByInvoice((int)$quote->getId());
		$settings = $this->settingsService->getCompany($quote->getCompanyId());
		$content = $this->zugferdService->generateQuotePdf($quote, $items, $settings);
		return ['filename' => $this->quoteFileName($quote), 'content' => $content];
	}

	/**
	 * Render a DRAFT quote as a watermarked preview PDF.
	 *
	 * @return array{filename: string, content: string}
	 * @throws NotFoundException|IllegalStateException
	 */
	public function generateQuotePreviewPdf(int $id): array {
		$quote = $this->assertQuoteType($this->findById($id));
		if ($quote->getStatus() !== Invoice::STATUS_DRAFT) {
			throw new IllegalStateException($this->l10n->t('Die Vorschau ist nur für Angebots-Entwürfe verfügbar. Festgeschriebene Angebote können als PDF heruntergeladen werden.'));
		}
		$items = $this->itemMapper->findByInvoice((int)$quote->getId());
		$settings = $this->settingsService->getCompany($quote->getCompanyId());
		$content = $this->zugferdService->generateQuotePreviewPdf($quote, $items, $settings);
		return ['filename' => 'angebot-entwurf-' . $quote->getId() . '.pdf', 'content' => $content];
	}

	/**
	 * Send a committed quote to a recipient as a PDF mail attachment.
	 *
	 * @throws NotFoundException|IllegalStateException|ValidationException
	 * @return list<string> die Namen der mitversendeten Anhänge
	 */
	public function sendQuoteToCustomer(int $id, string $to, string $subject, string $body): array {
		$quote = $this->assertCommittedQuote($this->findById($id));
		if (trim($subject) === '') {
			throw new ValidationException($this->l10n->t('Ein Betreff ist erforderlich.'));
		}
		$settings = $this->settingsService->getCompany($quote->getCompanyId());
		$items = $this->itemMapper->findByInvoice((int)$quote->getId());
		$pdf = $this->zugferdService->generateQuotePdf($quote, $items, $settings);
		$fileName = $this->quoteFileName($quote);
		// Die hinterlegten Anhänge ziehen bei jedem Kundenversand mit.
		$attachments = $this->attachmentService->forMail($quote, $fileName);
		$this->mailService->sendInvoicePdf($to, $subject, $body, $pdf, $fileName, $settings, $this->settingsService->getSmtpConfig($quote->getCompanyId()), $attachments);
		$this->auditService->recordNow(AuditEntry::SEND, $quote);
		return array_map(static fn (MailAttachment $attachment): string => $attachment->name, $attachments);
	}

	private function quoteFileName(Invoice $quote): string {
		$number = trim((string)$quote->getNumber());
		$base = $number !== '' ? 'Angebot-' . $number : 'angebot-' . $quote->getId();
		$base = InvoiceCalculator::sanitizeFileName($base);
		if ($base === '') {
			$base = 'angebot-' . $quote->getId();
		}
		return $base . '.pdf';
	}

	/**
	 * @throws NotFoundException
	 */
	private function assertQuoteType(Invoice $quote): Invoice {
		if ($quote->getInvoiceType() !== Invoice::TYPE_QUOTE) {
			throw new NotFoundException($this->l10n->t('Angebot nicht gefunden.'));
		}
		return $quote;
	}

	/**
	 * @throws NotFoundException|IllegalStateException
	 */
	private function assertQuoteDraft(Invoice $quote): Invoice {
		$this->assertQuoteType($quote);
		if ($quote->getStatus() !== Invoice::STATUS_DRAFT) {
			throw new IllegalStateException($this->l10n->t('Festgeschriebene Angebote können nicht mehr geändert werden.'));
		}
		return $quote;
	}

	/**
	 * @throws NotFoundException|IllegalStateException
	 */
	private function assertCommittedQuote(Invoice $quote): Invoice {
		$this->assertQuoteType($quote);
		if ($quote->getStatus() !== Invoice::STATUS_COMMITTED) {
			throw new IllegalStateException($this->l10n->t('Diese Aktion ist nur für festgeschriebene Angebote möglich.'));
		}
		return $quote;
	}

	/**
	 * A quote can only be turned into an invoice while it is still live — open,
	 * expired or accepted. A rejected quote was declined and a converted one has
	 * already produced an invoice; both are terminal for conversion. Accepting or
	 * rejecting an offer stays freely reversible (a customer may reconsider), but
	 * a rejected offer must be re-accepted before it can become an invoice.
	 *
	 * @throws IllegalStateException
	 */
	private function assertQuoteConvertible(Invoice $quote): void {
		$status = $quote->getQuoteStatus();
		if ($status === Invoice::QUOTE_CONVERTED) {
			throw new IllegalStateException($this->l10n->t('Dieses Angebot wurde bereits in eine Rechnung oder einen Auftrag übernommen.'));
		}
		if ($status === Invoice::QUOTE_REJECTED) {
			throw new IllegalStateException($this->l10n->t('Ein abgelehntes Angebot kann nicht in eine Rechnung übernommen werden.'));
		}
	}

	/**
	 * A quote can be revised from any live state, but not once it is already
	 * terminal for this purpose: a converted quote already produced an invoice
	 * (revising it would let the source's 'converted' status be silently
	 * overwritten with 'superseded' once the revision commits), and a superseded
	 * quote already has a newer revision.
	 *
	 * @throws IllegalStateException
	 */
	private function assertQuoteRevisable(Invoice $quote): void {
		$status = $quote->getQuoteStatus();
		if ($status === Invoice::QUOTE_CONVERTED) {
			throw new IllegalStateException($this->l10n->t('Ein übernommenes Angebot kann nicht mehr revidiert werden.'));
		}
		if ($status === Invoice::QUOTE_SUPERSEDED) {
			throw new IllegalStateException($this->l10n->t('Dieses Angebot wurde bereits revidiert.'));
		}
	}

	private function parseDate(mixed $value): ?DateTime {
		if (!is_string($value) || trim($value) === '') {
			return null;
		}
		$date = DateTime::createFromFormat('Y-m-d', substr($value, 0, 10));
		if ($date === false) {
			return null;
		}
		$date->setTime(0, 0, 0);
		return $date;
	}

	/**
	 * Encode the plain-text invoice notes (BT-22) as a JSON list of strings
	 * for the custom_fields column. Empty entries are dropped.
	 */
	private function encodeNotes(mixed $value): ?string {
		if (!is_array($value)) {
			return null;
		}
		$clean = [];
		foreach ($value as $entry) {
			if (is_string($entry) && trim($entry) !== '') {
				$clean[] = trim($entry);
			}
		}
		return $clean === [] ? null : json_encode($clean, JSON_UNESCAPED_UNICODE);
	}
}
