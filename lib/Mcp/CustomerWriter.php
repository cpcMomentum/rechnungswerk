<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp;

use OCA\Rechnungswerk\Db\Customer;

/** Übersetzt MCP-Argumente in die Felder der zentralen Kundenakte. */
class CustomerWriter {

	private const FIELDS = [
		'name' => 'name',
		'customer_number' => 'customerNumber',
		'address_addition' => 'addressAddition',
		'address' => 'address',
		'postal_code' => 'postalCode',
		'city' => 'city',
		'country' => 'country',
		'email' => 'email',
		'contact_person' => 'contactPerson',
		'phone' => 'phone',
		'vat_id' => 'vatId',
		'supplier_number' => 'supplierNumber',
		'default_payment_term_days' => 'defaultPaymentTermDays',
	];

	/** @return array<string, array<string, mixed>> */
	public static function schemaProperties(): array {
		$text = static fn (int $max, string $description, ?int $min = null): array => array_filter([
			'type' => 'string',
			'minLength' => $min,
			'maxLength' => $max,
			'description' => $description,
		], static fn (mixed $value): bool => $value !== null);

		return [
			'name' => $text(255, 'Customer name; required.', 1),
			'customer_number' => $text(64, 'Your own unique customer number; required. Comparison ignores case.', 1),
			'address_addition' => $text(255, 'Optional line between the company name and street address.'),
			'address' => $text(255, 'Street and house number.'),
			'postal_code' => $text(16, 'Postal code.'),
			'city' => $text(255, 'City.'),
			'country' => $text(2, 'ISO country code, e.g. "DE"; default DE.', 2),
			'email' => $text(255, 'E-mail address for the later invoice.'),
			'contact_person' => $text(255, 'Contact person.'),
			'phone' => $text(64, 'Phone number.'),
			'vat_id' => $text(64, 'VAT identification number.'),
			'supplier_number' => $text(255, 'The number under which this customer is your supplier.'),
			'default_payment_term_days' => ['type' => 'integer', 'minimum' => 0, 'maximum' => 365, 'description' => 'Default days until payment is due.'],
		];
	}

	/** @param array<string, mixed> $arguments @return array<string, mixed> */
	public function toServiceData(array $arguments): array {
		$data = [];
		foreach (self::FIELDS as $argument => $field) {
			if (!array_key_exists($argument, $arguments)) {
				continue;
			}
			$data[$field] = $argument === 'country'
				? mb_strtoupper(trim((string)$arguments[$argument]), 'UTF-8')
				: $arguments[$argument];
		}

		return $data;
	}

	/** @return list<string> */
	public function warnings(Customer $customer): array {
		$warnings = [];
		if (trim((string)$customer->getEmail()) === '') {
			$warnings[] = 'NO_EMAIL';
		}
		if (trim((string)$customer->getAddress()) === ''
			|| trim((string)$customer->getPostalCode()) === ''
			|| trim((string)$customer->getCity()) === '') {
			$warnings[] = 'ADDRESS_INCOMPLETE';
		}

		return $warnings;
	}
}
