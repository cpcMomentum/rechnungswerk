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

	public const QUOTE_NOT_FOUND = 'QUOTE_NOT_FOUND';
	/** Das Angebot ist in einem Zustand, der den Vorgang nicht erlaubt (z. B. schon angenommen). */
	public const QUOTE_STATE_INVALID = 'QUOTE_STATE_INVALID';
	public const CUSTOMER_NOT_FOUND = 'CUSTOMER_NOT_FOUND';

	public const VALIDATION_FAILED = 'VALIDATION_FAILED';
	public const NUMBER_FORMAT_INVALID = 'NUMBER_FORMAT_INVALID';

	public const PDF_GENERATION_FAILED = 'PDF_GENERATION_FAILED';
	public const MAIL_SEND_FAILED = 'MAIL_SEND_FAILED';

	public const ATTACHMENT_NOT_FOUND = 'ATTACHMENT_NOT_FOUND';
	public const ATTACHMENT_EXISTS = 'ATTACHMENT_EXISTS';
	public const ATTACHMENT_LIMIT_REACHED = 'ATTACHMENT_LIMIT_REACHED';
	public const ATTACHMENT_TOO_LARGE = 'ATTACHMENT_TOO_LARGE';
	public const ATTACHMENT_TYPE_NOT_ALLOWED = 'ATTACHMENT_TYPE_NOT_ALLOWED';
	public const SOURCE_FILE_NOT_FOUND = 'SOURCE_FILE_NOT_FOUND';

	private function __construct() {
	}
}
