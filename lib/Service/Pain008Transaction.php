<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTimeInterface;

/** One collection in a pain.008 file; the debtor IBAN is the full one and never leaves this object except into the file. */
final class Pain008Transaction {

	public function __construct(
		public readonly string $endToEndId,
		public readonly int $amountCents,
		public readonly string $mandateReference,
		public readonly DateTimeInterface $mandateSignedAt,
		public readonly string $debtorName,
		public readonly string $debtorIban,
		public readonly ?string $debtorBic,
		public readonly string $remittance,
		public readonly string $sequenceType,
		public readonly DateTimeInterface $collectionDate,
		public readonly ?string $street = null,
		public readonly ?string $postalCode = null,
		public readonly ?string $city = null,
		public readonly ?string $country = null,
	) {
	}
}
