<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTimeImmutable;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\Mandate;
use OCA\Rechnungswerk\Db\MandateMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCP\IL10N;
use OCP\Security\ICrypto;

/**
 * Payment method of an invoice and, for SEPA direct debits, the link to a mandate. The invoice keeps a
 * snapshot (reference, shortened IBAN, scheme, creditor id) that is refreshed on every draft save and
 * frozen at commit; documents read only that snapshot.
 */
class DirectDebitService {

	public const FLAG = 'sepa_export';
	public const WARNING_TERM_BELOW_PRENOTICE = 'PAYMENT_TERM_BELOW_PRENOTICE';
	public const WARNING_DIRECT_DEBIT_RESET = 'DIRECT_DEBIT_RESET_TO_TRANSFER';

	/** Fields whose change can make the payment fields of a direct debit draft invalid. */
	private const TRIGGERS = ['paymentMethod', 'mandateId', 'customerId', 'discountTerms'];

	public function __construct(
		private readonly MandateMapper $mandateMapper,
		private readonly ICrypto $crypto,
		private readonly CompanyClock $clock,
		private readonly EntitlementService $entitlementService,
		private readonly IL10N $l10n,
	) {
	}

	/**
	 * Runs after the header fields of $data are already on $invoice.
	 *
	 * @param array<string, mixed> $data
	 * @throws ValidationException
	 * @throws FeatureLockedException
	 */
	public function applyToDraft(Invoice $invoice, array $data, Settings $settings): void {
		if (array_intersect(self::TRIGGERS, array_keys($data)) === []) {
			return;
		}
		$method = array_key_exists('paymentMethod', $data) ? $this->parseMethod($data['paymentMethod']) : $invoice->getPaymentMethod();

		if ($method !== Invoice::PAYMENT_METHOD_DIRECT_DEBIT) {
			if (array_key_exists('paymentMethod', $data) || array_key_exists('mandateId', $data)) {
				$invoice->setPaymentMethod($method);
				$this->clear($invoice);
			}
			return;
		}

		$this->assertUnlocked();
		if (trim((string)$invoice->getDiscountTerms()) !== '') {
			throw $this->invalid($this->l10n->t('Bei SEPA-Lastschrift gibt es kein Skonto: Eingezogen wird der volle Betrag am Fälligkeitstag. Bitte die Skonto-Angabe entfernen.'));
		}
		$invoice->setPaymentMethod($method);
		if ($invoice->getPaymentTermDays() === null) {
			$invoice->setPaymentTermDays($settings->effectivePrenoticeDays());
		}

		$mandateId = array_key_exists('mandateId', $data) ? $this->optionalId($data['mandateId']) : $invoice->getMandateId();
		if ($mandateId === null) {
			$this->clear($invoice);
			return;
		}
		$mandate = $this->mandateMapper->find($mandateId);
		if ($mandate === null || !$this->usable($mandate, $invoice) || !$this->fitsCustomer($mandate, $invoice)) {
			throw $this->invalid($this->l10n->t('Das Mandat ist nicht verwendbar: Es fehlt, ist widerrufen oder verfallen oder gehört zu einem anderen Kunden oder einer anderen Firma.'));
		}
		if (!$this->fitsDocument($mandate, $invoice)) {
			throw $this->invalid($this->l10n->t('Eine Serie braucht ein Mandat für wiederkehrende Zahlungen.'));
		}
		$invoice->setMandateId($mandateId);
		$this->snapshot($invoice, $mandate, $settings);
	}

	/**
	 * Hints for the client after saving a draft; the hard checks follow at commit.
	 *
	 * @return list<string>
	 */
	public function warnings(Invoice $invoice, Settings $settings): array {
		$days = $invoice->getPaymentTermDays();
		if ($invoice->getPaymentMethod() === Invoice::PAYMENT_METHOD_DIRECT_DEBIT
			&& $days !== null && $days < $settings->effectivePrenoticeDays()) {
			return [self::WARNING_TERM_BELOW_PRENOTICE];
		}
		return [];
	}

	/**
	 * Takes the payment method over to a duplicate. A direct debit stays only while its mandate is still usable
	 * for the copy and the license allows it; otherwise the copy falls back to a transfer.
	 *
	 * @return ?string WARNING_DIRECT_DEBIT_RESET when it fell back, else null
	 */
	public function carryOver(Invoice $original, Invoice $copy): ?string {
		$copy->setPaymentMethod($original->getPaymentMethod());
		if ($original->getPaymentMethod() !== Invoice::PAYMENT_METHOD_DIRECT_DEBIT) {
			$this->clear($copy);
			return null;
		}
		$mandateId = $original->getMandateId();
		$mandate = $mandateId !== null ? $this->mandateMapper->find($mandateId) : null;
		if (!$this->entitlementService->hasFeature(self::FLAG)
			|| $mandate === null || !$this->usable($mandate, $copy) || !$this->fitsCustomer($mandate, $copy) || !$this->fitsDocument($mandate, $copy)) {
			$copy->setPaymentMethod(Invoice::PAYMENT_METHOD_TRANSFER);
			$this->clear($copy);
			return self::WARNING_DIRECT_DEBIT_RESET;
		}
		$copy->setMandateId($mandateId);
		$copy->setSepaMandateRef($original->getSepaMandateRef());
		$copy->setSepaDebtorIban($original->getSepaDebtorIban());
		$copy->setSepaScheme($original->getSepaScheme());
		$copy->setSepaCreditorId($original->getSepaCreditorId());
		return null;
	}

	/**
	 * Called inside the commit transaction once issue and due date are set.
	 *
	 * @throws IllegalStateException
	 * @throws FeatureLockedException
	 */
	public function prepareCommit(Invoice $invoice, Settings $settings): void {
		if ($invoice->getPaymentMethod() !== Invoice::PAYMENT_METHOD_DIRECT_DEBIT) {
			return;
		}
		$this->assertUnlocked();

		if (trim((string)$invoice->getDiscountTerms()) !== '') {
			throw $this->notReady($this->l10n->t('Bei SEPA-Lastschrift gibt es kein Skonto: Eingezogen wird der volle Betrag am Fälligkeitstag. Bitte die Skonto-Angabe entfernen.'));
		}
		$creditorId = (string)$settings->getSepaCreditorId();
		if (!Iban::isValidCreditorId($creditorId)) {
			throw $this->notReady($this->l10n->t('Für Lastschriften fehlt eine gültige Gläubiger-ID in den Einstellungen.'));
		}
		$mandateId = $invoice->getMandateId();
		if ($mandateId === null) {
			throw $this->notReady($this->l10n->t('Für eine Lastschrift-Rechnung muss ein Mandat gewählt sein.'));
		}
		$mandate = $this->mandateMapper->find($mandateId);
		if ($mandate === null || !$this->usable($mandate, $invoice) || !$this->fitsCustomer($mandate, $invoice)) {
			throw $this->notReady($this->l10n->t('Das Mandat ist nicht mehr verwendbar: Es fehlt, ist widerrufen oder verfallen oder gehört zu einem anderen Kunden oder einer anderen Firma.'));
		}

		$issue = $invoice->getIssueDate();
		$due = $invoice->getDueDate();
		$days = $settings->effectivePrenoticeDays();
		if ($issue === null || $due === null) {
			throw $this->notReady($this->l10n->t('Eine Lastschrift-Rechnung braucht ein Zahlungsziel; es ist zugleich das Einzugsdatum.'));
		}
		$earliest = DateTimeImmutable::createFromInterface($issue)->setTime(0, 0)->modify('+' . $days . ' days');
		if ($due->format('Y-m-d') < $earliest->format('Y-m-d')) {
			throw $this->notReady($this->l10n->t('Das Einzugsdatum muss mindestens %d Kalendertage nach dem Rechnungsdatum liegen (Vorabankündigung). Bitte das Zahlungsziel verlängern.', [$days]));
		}

		$this->snapshot($invoice, $mandate, $settings);
	}

	private function snapshot(Invoice $invoice, Mandate $mandate, Settings $settings): void {
		$invoice->setSepaMandateRef($mandate->getReference());
		$invoice->setSepaDebtorIban(Iban::maskForDocument($this->crypto->decrypt((string)$mandate->getIbanEnc())));
		$invoice->setSepaScheme($mandate->getScheme());
		$creditorId = (string)$settings->getSepaCreditorId();
		$invoice->setSepaCreditorId($creditorId !== '' ? $creditorId : null);
	}

	private function clear(Invoice $invoice): void {
		$invoice->setMandateId(null);
		$invoice->setSepaMandateRef(null);
		$invoice->setSepaDebtorIban(null);
		$invoice->setSepaScheme(null);
		$invoice->setSepaCreditorId(null);
	}

	private function usable(Mandate $mandate, Invoice $document): bool {
		return $mandate->belongsTo($document->getCompanyId()) && $mandate->effectiveStatus($this->clock->today($mandate->getCompanyId())) === Mandate::STATUS_ACTIVE;
	}

	/** A customer's mandate only for that customer; an invoice without customer only takes mandates without one. */
	private function fitsCustomer(Mandate $mandate, Invoice $invoice): bool {
		return $mandate->getCustomerId() === null || $mandate->getCustomerId() === $invoice->getCustomerId();
	}

	/** A one-off mandate is used up by the first collection. */
	private function fitsDocument(Mandate $mandate, Invoice $document): bool {
		return $document->getInvoiceType() !== Invoice::TYPE_RECURRING_TEMPLATE || $mandate->getRecurring() === 1;
	}

	/** @throws FeatureLockedException */
	private function assertUnlocked(): void {
		if (!$this->entitlementService->hasFeature(self::FLAG)) {
			throw new FeatureLockedException($this->l10n->t('SEPA-Lastschriften erfordern eine aktive WerkPlus-Lizenz.'), self::FLAG);
		}
	}

	/** @throws ValidationException */
	private function parseMethod(mixed $value): ?string {
		if ($value === null || $value === '') {
			return null;
		}
		if (!is_string($value) || !in_array($value, Invoice::PAYMENT_METHODS, true)) {
			throw $this->invalid($this->l10n->t('Unbekannte Zahlungsart. Erlaubt sind transfer, sepa_dd und cash.'));
		}
		return $value;
	}

	/** @throws ValidationException */
	private function optionalId(mixed $value): ?int {
		if ($value === null || $value === '') {
			return null;
		}
		if (is_int($value) && $value > 0) {
			return $value;
		}
		if (is_string($value) && preg_match('/^[1-9]\d{0,17}$/', $value) === 1) {
			return (int)$value;
		}
		throw $this->invalid($this->l10n->t('Die Mandats-ID muss eine positive Zahl sein.'));
	}

	private function invalid(string $message): ValidationException {
		return (new ValidationException($message))->withErrorCode(ErrorCode::VALIDATION_FAILED);
	}

	private function notReady(string $message): IllegalStateException {
		return (new IllegalStateException($message))->withErrorCode(ErrorCode::DIRECT_DEBIT_NOT_READY);
	}
}
