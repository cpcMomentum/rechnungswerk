<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

final class Pain008Creditor {

	public function __construct(
		public readonly string $name,
		public readonly string $iban,
		public readonly ?string $bic,
		public readonly string $creditorId,
	) {
	}
}
