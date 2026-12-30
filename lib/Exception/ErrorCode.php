<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Exception;

/** Geschlossene Menge: Klienten verzweigen ueber den Code, der Text darf sich aendern. */
final class ErrorCode {
	public const NOT_AUTHENTICATED = 'NOT_AUTHENTICATED';
	public const FORBIDDEN = 'FORBIDDEN';
	public const SCOPE_MISSING = 'SCOPE_MISSING';

	public const INVOICE_NOT_FOUND = 'INVOICE_NOT_FOUND';
	public const INVOICE_NOT_COMMITTED = 'INVOICE_NOT_COMMITTED';
	public const INVOICE_ALREADY_COMMITTED = 'INVOICE_ALREADY_COMMITTED';
	public const INVOICE_CANCELLED = 'INVOICE_CANCELLED';
	/** Der Vorgang passt nicht zum Beleg, ohne dass einer der drei Codes darueber zutrifft. */
	public const INVOICE_STATE_INVALID = 'INVOICE_STATE_INVALID';

	public const RECURRING_NOT_FOUND = 'RECURRING_NOT_FOUND';
	public const RECURRING_STATE_INVALID = 'RECURRING_STATE_INVALID';
	public const RECURRING_FEATURE_LOCKED = 'RECURRING_FEATURE_LOCKED';
	/** Steht nur an der Serie: Der Entwurf zum Termin ließ sich nicht anlegen, der nächste Lauf versucht es erneut. */
	public const RECURRING_RUN_FAILED = 'RECURRING_RUN_FAILED';
	/** Die folgenden drei stehen nur am Lauf: technischer Fehler beim Festschreiben, Lauf abgebrochen, Versand unbestätigt. */
	public const RECURRING_COMMIT_FAILED = 'RECURRING_COMMIT_FAILED';
	public const RECURRING_INTERRUPTED = 'RECURRING_INTERRUPTED';
	public const RECURRING_SEND_UNCLEAR = 'RECURRING_SEND_UNCLEAR';

	/** Lastschrift-Rechnung ohne aktives Mandat, Gläubiger-ID oder eingehaltene Vorabankündigung. */
	public const DIRECT_DEBIT_NOT_READY = 'DIRECT_DEBIT_NOT_READY';
	/** Die Rechnung liegt in einer offenen Sammeldatei; erst verwerfen, dann stornieren. */
	public const DIRECT_DEBIT_SCHEDULED = 'DIRECT_DEBIT_SCHEDULED';
	/** Rücklastschrift nur für eine Lastschrift, die eingereicht und noch nicht zurückgekommen ist. */
	public const DIRECT_DEBIT_NOT_SUBMITTED = 'DIRECT_DEBIT_NOT_SUBMITTED';
	public const QUOTE_NOT_FOUND = 'QUOTE_NOT_FOUND';
	/** Das Angebot ist in einem Zustand, der den Vorgang nicht erlaubt (z. B. schon angenommen). */
	public const QUOTE_STATE_INVALID = 'QUOTE_STATE_INVALID';
	public const ORDER_NOT_FOUND = 'ORDER_NOT_FOUND';
	/** The order or one of its advances is in a state that does not allow the action. */
	public const ORDER_STATE_INVALID = 'ORDER_STATE_INVALID';
	public const ORDER_FEATURE_LOCKED = 'ORDER_FEATURE_LOCKED';
	public const COMPANY_FEATURE_LOCKED = 'COMPANY_FEATURE_LOCKED';
	public const COMPANY_STATE_INVALID = 'COMPANY_STATE_INVALID';
	public const CUSTOMER_NOT_FOUND = 'CUSTOMER_NOT_FOUND';

	public const VALIDATION_FAILED = 'VALIDATION_FAILED';
	public const NUMBER_FORMAT_INVALID = 'NUMBER_FORMAT_INVALID';
	public const CUSTOMER_NUMBER_EXISTS = 'CUSTOMER_NUMBER_EXISTS';

	public const PDF_GENERATION_FAILED = 'PDF_GENERATION_FAILED';
	public const MAIL_SEND_FAILED = 'MAIL_SEND_FAILED';

	public const ATTACHMENT_NOT_FOUND = 'ATTACHMENT_NOT_FOUND';
	public const ATTACHMENT_EXISTS = 'ATTACHMENT_EXISTS';
	public const ATTACHMENT_LIMIT_REACHED = 'ATTACHMENT_LIMIT_REACHED';
	public const ATTACHMENT_TOO_LARGE = 'ATTACHMENT_TOO_LARGE';
	public const ATTACHMENT_TYPE_NOT_ALLOWED = 'ATTACHMENT_TYPE_NOT_ALLOWED';
	public const SOURCE_FILE_NOT_FOUND = 'SOURCE_FILE_NOT_FOUND';

	/** Die Datei enthält keine erkennbare E-Rechnung (weder CII noch UBL, auch nicht in einer PDF). */
	public const EINVOICE_NOT_FOUND = 'EINVOICE_NOT_FOUND';
	/** Die E-Rechnung ist kein lesbares oder zulässiges XML. */
	public const EINVOICE_UNREADABLE = 'EINVOICE_UNREADABLE';
	public const EINVOICE_TOO_LARGE = 'EINVOICE_TOO_LARGE';

	public const MANDATE_NOT_FOUND = 'MANDATE_NOT_FOUND';
	public const MANDATE_REFERENCE_CONFLICT = 'MANDATE_REFERENCE_CONFLICT';

	public const SEPA_BATCH_NOT_FOUND = 'SEPA_BATCH_NOT_FOUND';
	/** Eingereichte oder verworfene Sammeldateien lassen sich nicht mehr ändern. */
	public const SEPA_BATCH_STATE_INVALID = 'SEPA_BATCH_STATE_INVALID';
	/** Die gespeicherte Sammeldatei passt nicht mehr zu ihrer Prüfsumme und wird nicht ausgeliefert. */
	public const SEPA_FILE_INTEGRITY = 'SEPA_FILE_INTEGRITY';

	private function __construct() {
	}
}
