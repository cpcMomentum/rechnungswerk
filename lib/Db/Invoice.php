<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Db;

use JsonSerializable;
use OCA\Rechnungswerk\Service\Iban;
use OCP\AppFramework\Db\Entity;
use OCP\DB\Types;

/**
 * @method string getOwnerUserId()
 * @method void setOwnerUserId(string $ownerUserId)
 * @method ?int getCompanyId()
 * @method void setCompanyId(?int $companyId)
 * @method ?string getNumber()
 * @method void setNumber(?string $number)
 * @method string getStatus()
 * @method void setStatus(string $status)
 * @method string getInvoiceType()
 * @method void setInvoiceType(string $invoiceType)
 * @method ?string getRecipientName()
 * @method void setRecipientName(?string $recipientName)
 * @method ?string getRecipientContactId()
 * @method void setRecipientContactId(?string $recipientContactId)
 * @method ?int getCustomerId()
 * @method void setCustomerId(?int $customerId)
 * @method ?string getRecipientAddressAddition()
 * @method void setRecipientAddressAddition(?string $recipientAddressAddition)
 * @method ?string getRecipientAddress()
 * @method void setRecipientAddress(?string $recipientAddress)
 * @method ?string getRecipientPostalCode()
 * @method void setRecipientPostalCode(?string $recipientPostalCode)
 * @method ?string getRecipientCity()
 * @method void setRecipientCity(?string $recipientCity)
 * @method ?string getRecipientCountry()
 * @method void setRecipientCountry(?string $recipientCountry)
 * @method ?string getRecipientEmail()
 * @method void setRecipientEmail(?string $recipientEmail)
 * @method ?string getRecipientVatId()
 * @method void setRecipientVatId(?string $recipientVatId)
 * @method ?string getSupplierNumber()
 * @method void setSupplierNumber(?string $supplierNumber)
 * @method ?string getRecipientCustomerNumber()
 * @method void setRecipientCustomerNumber(?string $recipientCustomerNumber)
 * @method ?string getRecipientContactPerson()
 * @method void setRecipientContactPerson(?string $recipientContactPerson)
 * @method ?string getRecipientPhone()
 * @method void setRecipientPhone(?string $recipientPhone)
 * @method ?string getSellerContactPerson()
 * @method void setSellerContactPerson(?string $sellerContactPerson)
 * @method ?string getSellerContactPhone()
 * @method void setSellerContactPhone(?string $sellerContactPhone)
 * @method ?string getSellerContactEmail()
 * @method void setSellerContactEmail(?string $sellerContactEmail)
 * @method ?\DateTime getIssueDate()
 * @method void setIssueDate(?\DateTime $issueDate)
 * @method ?\DateTime getPerformanceDate()
 * @method void setPerformanceDate(?\DateTime $performanceDate)
 * @method ?\DateTime getPerformancePeriodStart()
 * @method void setPerformancePeriodStart(?\DateTime $performancePeriodStart)
 * @method ?\DateTime getPerformancePeriodEnd()
 * @method void setPerformancePeriodEnd(?\DateTime $performancePeriodEnd)
 * @method ?string getReferenceNumber()
 * @method void setReferenceNumber(?string $referenceNumber)
 * @method ?string getOrderNumber()
 * @method void setOrderNumber(?string $orderNumber)
 * @method ?string getBuyerReference()
 * @method void setBuyerReference(?string $buyerReference)
 * @method ?string getContractNumber()
 * @method void setContractNumber(?string $contractNumber)
 * @method ?string getProjectReference()
 * @method void setProjectReference(?string $projectReference)
 * @method ?int getRelatedInvoiceId()
 * @method void setRelatedInvoiceId(?int $relatedInvoiceId)
 * @method ?\DateTime getValidUntil()
 * @method void setValidUntil(?\DateTime $validUntil)
 * @method ?string getQuoteStatus()
 * @method void setQuoteStatus(?string $quoteStatus)
 * @method ?int getOfferFreeform()
 * @method void setOfferFreeform(?int $offerFreeform)
 * @method ?int getSmallBusiness()
 * @method void setSmallBusiness(?int $smallBusiness)
 * @method ?string getDocumentSha256()
 * @method void setDocumentSha256(?string $documentSha256)
 * @method ?string getDocumentFileName()
 * @method void setDocumentFileName(?string $documentFileName)
 * @method ?\DateTime getDocumentFrozenAt()
 * @method void setDocumentFrozenAt(?\DateTime $documentFrozenAt)
 * @method ?int getDocumentBackfilled()
 * @method void setDocumentBackfilled(?int $documentBackfilled)
 * @method ?int getRelatedQuoteId()
 * @method void setRelatedQuoteId(?int $relatedQuoteId)
 * @method ?int getRecurringId()
 * @method void setRecurringId(?int $recurringId)
 * @method ?int getOrderId()
 * @method void setOrderId(?int $orderId)
 * @method ?string getOrderTitle()
 * @method void setOrderTitle(?string $orderTitle)
 * @method ?string getBillingKind()
 * @method void setBillingKind(?string $billingKind)
 * @method ?int getReceivedCents()
 * @method void setReceivedCents(?int $receivedCents)
 * @method int getSubtotalCents()
 * @method void setSubtotalCents(int $subtotalCents)
 * @method int getTotalCents()
 * @method void setTotalCents(int $totalCents)
 * @method int getRoundingAdjustmentCents()
 * @method void setRoundingAdjustmentCents(int $roundingAdjustmentCents)
 * @method ?string getTaxBreakdown()
 * @method void setTaxBreakdown(?string $taxBreakdown)
 * @method ?string getSpecialTaxCase()
 * @method void setSpecialTaxCase(?string $specialTaxCase)
 * @method ?string getTaxExemptionReason()
 * @method void setTaxExemptionReason(?string $taxExemptionReason)
 * @method ?string getGreeting()
 * @method void setGreeting(?string $greeting)
 * @method ?string getExtraText()
 * @method void setExtraText(?string $extraText)
 * @method ?string getCustomFields()
 * @method void setCustomFields(?string $customFields)
 * @method ?int getPaymentTermDays()
 * @method void setPaymentTermDays(?int $paymentTermDays)
 * @method ?\DateTime getDueDate()
 * @method void setDueDate(?\DateTime $dueDate)
 * @method ?string getDiscountTerms()
 * @method void setDiscountTerms(?string $discountTerms)
 * @method ?string getDatevMessageId()
 * @method void setDatevMessageId(?string $datevMessageId)
 * @method ?string getDatevStatus()
 * @method void setDatevStatus(?string $datevStatus)
 * @method ?\DateTime getDatevStatusAt()
 * @method void setDatevStatusAt(?\DateTime $datevStatusAt)
 * @method ?string getDatevResponseRaw()
 * @method void setDatevResponseRaw(?string $datevResponseRaw)
 * @method ?int getApiKeyId()
 * @method void setApiKeyId(?int $apiKeyId)
 * @method ?string getIdempotencyKey()
 * @method void setIdempotencyKey(?string $idempotencyKey)
 * @method ?\DateTime getCommittedAt()
 * @method void setCommittedAt(?\DateTime $committedAt)
 * @method ?\DateTime getPaidAt()
 * @method void setPaidAt(?\DateTime $paidAt)
 * @method ?string getPaymentMethod()
 * @method void setPaymentMethod(?string $paymentMethod)
 * @method ?int getMandateId()
 * @method void setMandateId(?int $mandateId)
 * @method ?string getSepaMandateRef()
 * @method void setSepaMandateRef(?string $sepaMandateRef)
 * @method ?string getSepaDebtorIban()
 * @method void setSepaDebtorIban(?string $sepaDebtorIban)
 * @method ?string getSepaCreditorId()
 * @method void setSepaCreditorId(?string $sepaCreditorId)
 * @method ?string getSepaScheme()
 * @method void setSepaScheme(?string $sepaScheme)
 * @method ?string getDebitStatus()
 * @method void setDebitStatus(?string $debitStatus)
 * @method ?\DateTime getCreatedAt()
 * @method void setCreatedAt(?\DateTime $createdAt)
 * @method ?\DateTime getUpdatedAt()
 * @method void setUpdatedAt(?\DateTime $updatedAt)
 */
class Invoice extends Entity implements JsonSerializable {
	public const STATUS_DRAFT = 'draft';
	public const STATUS_COMMITTED = 'committed';
	public const STATUS_CANCELLED = 'cancelled';

	public const STATUSES = [
		self::STATUS_DRAFT,
		self::STATUS_COMMITTED,
		self::STATUS_CANCELLED,
	];

	public const TYPE_INVOICE = 'invoice';
	public const TYPE_CANCELLATION = 'cancellation';
	/** Quotes (#111) live on the same table as a third document type. */
	public const TYPE_QUOTE = 'quote';
	public const TYPE_RECURRING_TEMPLATE = 'recurring_template';
	/** An agreed job that advance invoices and one final invoice are billed against. */
	public const TYPE_ORDER = 'order';

	public const TYPES = [
		self::TYPE_INVOICE,
		self::TYPE_CANCELLATION,
		self::TYPE_QUOTE,
		self::TYPE_RECURRING_TEMPLATE,
		self::TYPE_ORDER,
	];

	/** Document types that behave like real invoices (own sequential number circle). */
	public const INVOICE_TYPES = [
		self::TYPE_INVOICE,
		self::TYPE_CANCELLATION,
	];

	/**
	 * Quote lifecycle status (#111). Stored outcomes (accepted/rejected/converted)
	 * live in quote_status; draft/open/expired are derived — draft from the
	 * document status, expired from valid_until — and never stored. Only
	 * meaningful for TYPE_QUOTE documents; null otherwise.
	 */
	public const QUOTE_DRAFT = 'draft';
	public const QUOTE_OPEN = 'open';
	public const QUOTE_EXPIRED = 'expired';
	public const QUOTE_ACCEPTED = 'accepted';
	public const QUOTE_REJECTED = 'rejected';
	public const QUOTE_CONVERTED = 'converted';
	/** Superseded by a newer revision (#111 Modell B). Set on the source quote
	 *  when a revision of it is finalised; related_quote_id links the revision back. */
	public const QUOTE_SUPERSEDED = 'superseded';

	/** The outcomes that are actually persisted in the quote_status column. */
	public const QUOTE_STORED_STATUSES = [
		self::QUOTE_ACCEPTED,
		self::QUOTE_REJECTED,
		self::QUOTE_CONVERTED,
		self::QUOTE_SUPERSEDED,
	];

	/** Special VAT treatment (document level). Empty/null = regular taxation. */
	public const SPECIAL_TAX_REVERSE_CHARGE = 'reverse_charge';
	public const SPECIAL_TAX_INTRA_COMMUNITY = 'intra_community';
	public const SPECIAL_TAX_EXPORT = 'export';
	/** Domestic VAT exemption (§ 4 UStG, e.g. rental/leasing); needs a legal exemption reason (BR-E-10). */
	public const SPECIAL_TAX_EXEMPT_DOMESTIC = 'exempt_domestic';

	/** Special cases that make the whole invoice VAT-exempt (0 % tax charged). */
	public const SPECIAL_TAX_EXEMPT_CASES = [
		self::SPECIAL_TAX_REVERSE_CHARGE,
		self::SPECIAL_TAX_INTRA_COMMUNITY,
		self::SPECIAL_TAX_EXPORT,
		self::SPECIAL_TAX_EXEMPT_DOMESTIC,
	];

	/** Role of an invoice within an order; null for ordinary invoices. */
	public const BILLING_PARTIAL = 'partial';
	public const BILLING_FINAL = 'final';

	public const PAYMENT_METHOD_TRANSFER = 'transfer';
	public const PAYMENT_METHOD_DIRECT_DEBIT = 'sepa_dd';
	public const PAYMENT_METHOD_CASH = 'cash';
	public const PAYMENT_METHODS = [self::PAYMENT_METHOD_TRANSFER, self::PAYMENT_METHOD_DIRECT_DEBIT, self::PAYMENT_METHOD_CASH];

	/** Direct debit progress; null means not yet in a batch file. */
	public const DEBIT_SCHEDULED = 'scheduled';
	public const DEBIT_SUBMITTED = 'submitted';
	public const DEBIT_RETURNED = 'returned';

	/**
	 * Derived payment status (#117), not stored — computed from paidAt and the
	 * due date at read time. Only meaningful for committed, non-cancellation
	 * invoices; null otherwise.
	 */
	public const PAYMENT_UNPAID = 'unpaid';
	public const PAYMENT_OVERDUE = 'overdue';
	public const PAYMENT_PAID = 'paid';

	/** DATEV hand-off status (fed by the upload-mail confirmation channel, #36). */
	public const DATEV_PENDING = 'pending';
	public const DATEV_CONFIRMED = 'confirmed';
	public const DATEV_FAILED = 'failed';
	public const DATEV_UNKNOWN = 'unknown';
	/** The hand-off mail itself could not be sent; the document can be resent manually. */
	public const DATEV_SEND_FAILED = 'send_failed';
	/** Claimed for a hand-off whose mail is not confirmed out yet; resendable once stale. */
	public const DATEV_SENDING = 'sending';

	protected ?string $ownerUserId = null;
	protected ?int $companyId = null;
	protected ?string $number = null;
	protected ?string $status = null;
	protected ?string $invoiceType = null;
	protected ?string $recipientName = null;
	protected ?string $recipientContactId = null;
	protected ?int $customerId = null;
	/** Beim Festschreiben eingefrorener Adresszusatz des Empfaengers (#304). */
	protected ?string $recipientAddressAddition = null;
	protected ?string $recipientAddress = null;
	protected ?string $recipientPostalCode = null;
	protected ?string $recipientCity = null;
	protected ?string $recipientCountry = null;
	protected ?string $recipientEmail = null;
	protected ?string $recipientVatId = null;
	protected ?string $supplierNumber = null;
	protected ?string $recipientCustomerNumber = null;
	protected ?string $recipientContactPerson = null;
	protected ?string $recipientPhone = null;
	protected ?string $sellerContactPerson = null;
	protected ?string $sellerContactPhone = null;
	protected ?string $sellerContactEmail = null;
	protected ?\DateTime $issueDate = null;
	protected ?\DateTime $performanceDate = null;
	protected ?\DateTime $performancePeriodStart = null;
	protected ?\DateTime $performancePeriodEnd = null;
	protected ?string $referenceNumber = null;
	protected ?string $orderNumber = null;
	protected ?string $buyerReference = null;
	protected ?string $contractNumber = null;
	protected ?string $projectReference = null;
	protected ?int $relatedInvoiceId = null;
	protected ?\DateTime $validUntil = null;
	protected ?string $quoteStatus = null;
	protected ?int $offerFreeform = null;

	/**
	 * Ob diese Rechnung unter der Kleinunternehmerregelung entstanden ist (#181).
	 *
	 * Steht an der Rechnung und nicht in den Einstellungen, weil die Beleg-
	 * Erzeugung sie sonst bei jedem Zugriff neu bewertet: ein spaeterer Wechsel
	 * der Besteuerungsform machte damit rueckwirkend aus einer 19-%-Rechnung
	 * eine steuerfreie, bei unveraendert ausgewiesenem Steuerbetrag.
	 */
	protected ?int $smallBusiness = null;

	/**
	 * Der eingefrorene Beleg (#181, Schritt 2). Die Datei liegt im app-eigenen
	 * Speicher (DocumentStore); hier stehen Pruefsumme, Dateiname zum Zeitpunkt
	 * des Festschreibens und wann eingefroren wurde.
	 */
	protected ?string $documentSha256 = null;
	protected ?string $documentFileName = null;
	protected ?\DateTime $documentFrozenAt = null;

	/**
	 * Ob der Beleg erst nachtraeglich erzeugt wurde (#181, Schritt 3).
	 *
	 * 0 heisst: beim Festschreiben entstanden, also das Dokument, das der Kunde
	 * bekommen hat. 1 heisst: vom Hintergrundauftrag nachgezogen — inhaltlich
	 * korrekt, aber im Aussehen der heutige Stand, nicht der damalige. NULL sind
	 * Rechnungen, bei denen noch gar nichts eingefroren ist.
	 */
	protected ?int $documentBackfilled = null;
	protected ?int $relatedQuoteId = null;
	protected ?int $recurringId = null;
	protected ?int $orderId = null;
	protected ?string $orderTitle = null;
	protected ?string $billingKind = null;
	/** Money received for a paid advance; null when it was paid in full. */
	protected ?int $receivedCents = null;
	protected ?int $subtotalCents = null;
	protected ?int $totalCents = null;
	protected ?int $roundingAdjustmentCents = null;
	protected ?string $taxBreakdown = null;
	protected ?string $specialTaxCase = null;
	protected ?string $taxExemptionReason = null;
	protected ?string $greeting = null;
	protected ?string $extraText = null;
	protected ?string $customFields = null;
	protected ?int $paymentTermDays = null;
	protected ?\DateTime $dueDate = null;
	protected ?string $discountTerms = null;
	protected ?string $datevMessageId = null;
	protected ?string $datevStatus = null;
	protected ?\DateTime $datevStatusAt = null;
	protected ?string $datevResponseRaw = null;
	protected ?int $apiKeyId = null;
	protected ?string $idempotencyKey = null;
	protected ?\DateTime $committedAt = null;
	protected ?\DateTime $paidAt = null;
	/** null means transfer (invoices from before payment methods existed). */
	protected ?string $paymentMethod = null;
	protected ?int $mandateId = null;
	/** Snapshot taken from the mandate and settings; frozen at commit, so a later revocation never changes the document. */
	protected ?string $sepaMandateRef = null;
	/** Already shortened (Iban::maskForDocument), never the full IBAN. */
	protected ?string $sepaDebtorIban = null;
	protected ?string $sepaCreditorId = null;
	protected ?string $sepaScheme = null;
	protected ?string $debitStatus = null;
	protected ?\DateTime $createdAt = null;
	protected ?\DateTime $updatedAt = null;

	public function __construct() {
		$this->addType('ownerUserId', Types::STRING);
		$this->addType('companyId', Types::INTEGER);
		$this->addType('apiKeyId', Types::INTEGER);
		$this->addType('idempotencyKey', Types::STRING);
		$this->addType('number', Types::STRING);
		$this->addType('status', Types::STRING);
		$this->addType('invoiceType', Types::STRING);
		$this->addType('recipientName', Types::STRING);
		$this->addType('recipientContactId', Types::STRING);
		$this->addType('customerId', Types::INTEGER);
		$this->addType('recipientAddressAddition', Types::STRING);
		$this->addType('recipientAddress', Types::TEXT);
		$this->addType('recipientPostalCode', Types::STRING);
		$this->addType('recipientCity', Types::STRING);
		$this->addType('recipientCountry', Types::STRING);
		$this->addType('recipientEmail', Types::STRING);
		$this->addType('recipientVatId', Types::STRING);
		$this->addType('supplierNumber', Types::STRING);
		$this->addType('recipientCustomerNumber', Types::STRING);
		$this->addType('recipientContactPerson', Types::STRING);
		$this->addType('recipientPhone', Types::STRING);
		$this->addType('sellerContactPerson', Types::STRING);
		$this->addType('sellerContactPhone', Types::STRING);
		$this->addType('sellerContactEmail', Types::STRING);
		$this->addType('issueDate', Types::DATE);
		$this->addType('performanceDate', Types::DATE);
		$this->addType('performancePeriodStart', Types::DATE);
		$this->addType('performancePeriodEnd', Types::DATE);
		$this->addType('referenceNumber', Types::STRING);
		$this->addType('orderNumber', Types::STRING);
		$this->addType('buyerReference', Types::STRING);
		$this->addType('contractNumber', Types::STRING);
		$this->addType('projectReference', Types::STRING);
		$this->addType('relatedInvoiceId', Types::INTEGER);
		$this->addType('validUntil', Types::DATE);
		$this->addType('quoteStatus', Types::STRING);
		$this->addType('offerFreeform', Types::SMALLINT);
		$this->addType('smallBusiness', Types::SMALLINT);
		$this->addType('documentSha256', Types::STRING);
		$this->addType('documentFileName', Types::STRING);
		$this->addType('documentFrozenAt', Types::DATETIME);
		$this->addType('documentBackfilled', Types::SMALLINT);
		$this->addType('relatedQuoteId', Types::INTEGER);
		$this->addType('recurringId', Types::INTEGER);
		$this->addType('orderId', Types::INTEGER);
		$this->addType('orderTitle', Types::STRING);
		$this->addType('billingKind', Types::STRING);
		$this->addType('receivedCents', Types::INTEGER);
		$this->addType('subtotalCents', Types::INTEGER);
		$this->addType('totalCents', Types::INTEGER);
		$this->addType('roundingAdjustmentCents', Types::INTEGER);
		$this->addType('taxBreakdown', Types::TEXT);
		$this->addType('specialTaxCase', Types::STRING);
		$this->addType('taxExemptionReason', Types::STRING);
		$this->addType('greeting', Types::TEXT);
		$this->addType('extraText', Types::TEXT);
		$this->addType('customFields', Types::TEXT);
		$this->addType('paymentTermDays', Types::INTEGER);
		$this->addType('dueDate', Types::DATE);
		$this->addType('discountTerms', Types::STRING);
		$this->addType('datevMessageId', Types::STRING);
		$this->addType('datevStatus', Types::STRING);
		$this->addType('datevStatusAt', Types::DATETIME);
		$this->addType('datevResponseRaw', Types::TEXT);
		$this->addType('committedAt', Types::DATETIME);
		$this->addType('paidAt', Types::DATETIME);
		$this->addType('paymentMethod', Types::STRING);
		$this->addType('mandateId', Types::INTEGER);
		$this->addType('sepaMandateRef', Types::STRING);
		$this->addType('sepaDebtorIban', Types::STRING);
		$this->addType('sepaCreditorId', Types::STRING);
		$this->addType('sepaScheme', Types::STRING);
		$this->addType('debitStatus', Types::STRING);
		$this->addType('createdAt', Types::DATETIME);
		$this->addType('updatedAt', Types::DATETIME);
	}

	public function effectivePaymentMethod(): string {
		return $this->paymentMethod ?? self::PAYMENT_METHOD_TRANSFER;
	}

	/** @return list<array{rateBp: int, netCents: int, taxCents: int}> */
	public function getTaxBreakdownArray(): array {
		if ($this->taxBreakdown === null || $this->taxBreakdown === '') {
			return [];
		}
		$decoded = json_decode($this->taxBreakdown, true);
		return is_array($decoded) ? $decoded : [];
	}

	/**
	 * Whether this invoice carries a VAT-exempt special case (reverse charge,
	 * intra-community supply, export or domestic exemption) and therefore
	 * charges no VAT.
	 */
	public function isTaxExemptCase(): bool {
		return in_array($this->getSpecialTaxCase(), self::SPECIAL_TAX_EXEMPT_CASES, true);
	}

	/** No VAT is charged at all: small business (§ 19 UStG) or one of the special tax cases. */
	public function isTaxExempt(): bool {
		return (int)$this->getSmallBusiness() === 1 || $this->isTaxExemptCase();
	}

	public function isAdvance(): bool {
		return $this->getInvoiceType() === self::TYPE_INVOICE && $this->getBillingKind() === self::BILLING_PARTIAL;
	}

	public function isFinalInvoice(): bool {
		return $this->getInvoiceType() === self::TYPE_INVOICE && $this->getBillingKind() === self::BILLING_FINAL;
	}

	/**
	 * Plain-text invoice notes (BT-22), stored as a JSON list of strings in the
	 * custom_fields column. Legacy rows may still hold the abandoned
	 * label/value custom-field shape (#41) — those read as "label: value".
	 *
	 * @return list<string>
	 */
	public function getNotesArray(): array {
		if ($this->customFields === null || $this->customFields === '') {
			return [];
		}
		$decoded = json_decode($this->customFields, true);
		if (!is_array($decoded)) {
			return [];
		}
		$notes = [];
		foreach ($decoded as $entry) {
			if (is_string($entry)) {
				$note = trim($entry);
			} elseif (is_array($entry)) {
				$label = trim((string)($entry['label'] ?? ''));
				$value = trim((string)($entry['value'] ?? ''));
				$note = $label !== '' && $value !== '' ? $label . ': ' . $value : ($label . $value);
			} else {
				continue;
			}
			if ($note !== '') {
				$notes[] = $note;
			}
		}
		return $notes;
	}

	private function formatDate(?\DateTime $date): ?string {
		return $date?->format('Y-m-d');
	}

	private function formatDateTime(?\DateTime $date): ?string {
		return $date?->format(\DateTimeInterface::ATOM);
	}

	public function jsonSerialize(): array {
		return [
			'id' => $this->getId(),
			'companyId' => $this->getCompanyId(),
			'number' => $this->getNumber(),
			'status' => $this->getStatus(),
			'invoiceType' => $this->getInvoiceType(),
			'recipientName' => $this->getRecipientName(),
			'recipientContactId' => $this->getRecipientContactId(),
			'customerId' => $this->getCustomerId(),
			'recipientAddressAddition' => $this->getRecipientAddressAddition(),
			'recipientAddress' => $this->getRecipientAddress(),
			'recipientPostalCode' => $this->getRecipientPostalCode(),
			'recipientCity' => $this->getRecipientCity(),
			'recipientCountry' => $this->getRecipientCountry(),
			'recipientEmail' => $this->getRecipientEmail(),
			'recipientVatId' => $this->getRecipientVatId(),
			'supplierNumber' => $this->getSupplierNumber(),
			'recipientCustomerNumber' => $this->getRecipientCustomerNumber(),
			'recipientContactPerson' => $this->getRecipientContactPerson(),
			'recipientPhone' => $this->getRecipientPhone(),
			'sellerContactPerson' => $this->getSellerContactPerson(),
			'sellerContactPhone' => $this->getSellerContactPhone(),
			'sellerContactEmail' => $this->getSellerContactEmail(),
			'issueDate' => $this->formatDate($this->getIssueDate()),
			'performanceDate' => $this->formatDate($this->getPerformanceDate()),
			'performancePeriodStart' => $this->formatDate($this->getPerformancePeriodStart()),
			'performancePeriodEnd' => $this->formatDate($this->getPerformancePeriodEnd()),
			'referenceNumber' => $this->getReferenceNumber(),
			'orderNumber' => $this->getOrderNumber(),
			'buyerReference' => $this->getBuyerReference(),
			'contractNumber' => $this->getContractNumber(),
			'projectReference' => $this->getProjectReference(),
			'relatedInvoiceId' => $this->getRelatedInvoiceId(),
			// Quote fields (#111). The effective quote status (open/expired/…) is
			// derived and added by the service layer, just like paymentStatus.
			'validUntil' => $this->formatDate($this->getValidUntil()),
			'offerFreeform' => (bool)$this->getOfferFreeform(),
			'smallBusiness' => (bool)$this->getSmallBusiness(),
			'documentFrozenAt' => $this->getDocumentFrozenAt()?->format(DATE_ATOM),
			'documentBackfilled' => (bool)$this->getDocumentBackfilled(),
			'relatedQuoteId' => $this->getRelatedQuoteId(),
			'recurringId' => $this->getRecurringId(),
			'orderId' => $this->getOrderId(),
			'orderTitle' => $this->getOrderTitle(),
			'billingKind' => $this->getBillingKind(),
			'receivedCents' => $this->getReceivedCents(),
			'subtotalCents' => $this->getSubtotalCents(),
			'totalCents' => $this->getTotalCents(),
			'roundingAdjustmentCents' => (int)$this->getRoundingAdjustmentCents(),
			'taxBreakdown' => $this->getTaxBreakdownArray(),
			'specialTaxCase' => $this->getSpecialTaxCase(),
			'taxExemptionReason' => $this->getTaxExemptionReason(),
			'greeting' => $this->getGreeting(),
			'extraText' => $this->getExtraText(),
			'notes' => $this->getNotesArray(),
			'paymentTermDays' => $this->getPaymentTermDays(),
			'dueDate' => $this->formatDate($this->getDueDate()),
			'discountTerms' => $this->getDiscountTerms(),
			'datevStatus' => $this->getDatevStatus(),
			'datevStatusAt' => $this->formatDateTime($this->getDatevStatusAt()),
			'committedAt' => $this->formatDateTime($this->getCommittedAt()),
			'paidAt' => $this->formatDateTime($this->getPaidAt()),
			'paymentMethod' => $this->effectivePaymentMethod(),
			'mandateId' => $this->getMandateId(),
			'directDebit' => $this->effectivePaymentMethod() === self::PAYMENT_METHOD_DIRECT_DEBIT ? [
				'mandateReference' => $this->getSepaMandateRef(),
				'ibanMasked' => ($this->getSepaDebtorIban() ?? '') !== '' ? Iban::mask((string)$this->getSepaDebtorIban()) : null,
				'creditorId' => $this->getSepaCreditorId(),
				'scheme' => $this->getSepaScheme(),
				'status' => $this->getDebitStatus(),
			] : null,
			'createdAt' => $this->formatDateTime($this->getCreatedAt()),
			'updatedAt' => $this->formatDateTime($this->getUpdatedAt()),
		];
	}
}
