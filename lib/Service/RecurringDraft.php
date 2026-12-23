<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Db\Invoice;

final class RecurringDraft {

	/** @param bool $directDebitReset the series collects by direct debit, but this invoice had to fall back to a transfer */
	public function __construct(
		public readonly Invoice $invoice,
		public readonly bool $directDebitReset,
	) {
	}
}
