<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Exception\ValidationException;

/** Shared owner-scoped hashing for invoices and recurring series. */
trait IdempotencyKeyTrait {

	private function idempotencyHash(string $userId, ?int $apiKeyId, ?string $key): ?string {
		$key = trim((string)$key);
		if ($key === '') {
			return null;
		}
		if (mb_strlen($key) > InvoiceService::IDEMPOTENCY_KEY_MAX) {
			throw new ValidationException($this->l10n->t('Der Idempotenzschlüssel darf höchstens %1$s Zeichen lang sein.', [(string)InvoiceService::IDEMPOTENCY_KEY_MAX]));
		}
		$scope = $apiKeyId !== null ? 'key:' . $apiKeyId : 'user:' . $userId;
		return hash('sha256', $scope . "\n" . $key);
	}
}
