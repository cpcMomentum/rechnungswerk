<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Exception\ValidationException;

/** Phase 1 allows only transfer or cash and no mandate or direct-debit data. */
trait RecurringPhaseOneTrait {

	/** @param array<string, mixed> $data */
	private function assertPhaseOnePaymentData(array $data): void {
		if (array_key_exists('paymentMethod', $data)) {
			$method = $data['paymentMethod'];
			if ($method !== null && $method !== '' && !in_array($method, [Invoice::PAYMENT_METHOD_TRANSFER, Invoice::PAYMENT_METHOD_CASH], true)) {
				throw new ValidationException($this->l10n->t('SEPA-Lastschrift ist in dieser Phase für Serien nicht zulässig.'));
			}
		}
		foreach (['mandateId', 'sepaMandateRef', 'sepaDebtorIban', 'sepaCreditorId', 'sepaScheme', 'directDebit', 'debitStatus'] as $field) {
			if (array_key_exists($field, $data) && $data[$field] !== null && $data[$field] !== '') {
				throw new ValidationException($this->l10n->t('Mandats- und SEPA-Daten sind in dieser Phase für Serien nicht zulässig.'));
			}
		}
	}
}
