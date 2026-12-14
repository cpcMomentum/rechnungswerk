<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp;

use OCA\Rechnungswerk\Db\Customer;
use OCA\Rechnungswerk\Mcp\Core\DateArgument;

/** Übersetzt Argumente in Editor-Felder; Zahlen gehen deutsch weiter, denn prüfen soll allein der Service. */
class InvoiceWriter {

	public const MAX_ITEMS = 100;

	private const NUMBER = '/^\d{1,12}(\.\d{1,6})?$/';
	private const QUANTITY = '/^-?\d{1,12}(\.\d{1,6})?$/';
	private const TAX_RATE = '/^\d{1,2}(\.\d{1,2})?$/';
	private const DATES = ['performance_date', 'performance_period_start', 'performance_period_end'];

	/** Argument => Feld im InvoiceService; ein leerer String leert das Feld. */
	private const HEADER = [
		'recipient_name' => 'recipientName',
		'recipient_address' => 'recipientAddress',
		'recipient_postal_code' => 'recipientPostalCode',
		'recipient_city' => 'recipientCity',
		'recipient_country' => 'recipientCountry',
		'recipient_email' => 'recipientEmail',
		'customer_number' => 'recipientCustomerNumber',
		'order_number' => 'orderNumber',
		'reference_number' => 'referenceNumber',
		'buyer_reference' => 'buyerReference',
		'performance_date' => 'performanceDate',
		'performance_period_start' => 'performancePeriodStart',
		'performance_period_end' => 'performancePeriodEnd',
		'payment_term_days' => 'paymentTermDays',
		'extra_text' => 'extraText',
	];

	public function __construct(
		private InvoiceAccess $access,
	) {
	}

	/** @return array<string, array<string, mixed>> */
	public static function schemaProperties(): array {
		$text = static fn (int $max, string $description): array => ['type' => 'string', 'maxLength' => $max, 'description' => $description];

		return [
			'customer_id' => ['type' => 'integer', 'minimum' => 1, 'description' => 'Saved customer from list_customers. Copies name, address, e-mail, VAT id, supplier number and the default payment term into the invoice.'],
			'recipient_name' => $text(255, 'Recipient name; without customer_id this makes a one-off recipient that is not saved as a customer.'),
			'recipient_address' => $text(255, 'Street and house number.'),
			'recipient_postal_code' => $text(20, 'Postal code.'),
			'recipient_city' => $text(255, 'City.'),
			'recipient_country' => $text(2, 'ISO country code, e.g. "DE"; default DE.'),
			'recipient_email' => $text(255, 'The only address send_invoice sends to; frozen when the invoice is committed.'),
			'customer_number' => $text(64, 'Our customer number printed on the invoice (BT-46); copied from customer_id, "" for none.'),
			'order_number' => $text(255, 'The customer\'s order number.'),
			'reference_number' => $text(255, 'Your own reference.'),
			'buyer_reference' => $text(255, 'Buyer reference (Leitweg-ID) for public authorities.'),
			'performance_date' => $text(10, 'Day the service was delivered, YYYY-MM-DD; "" for none.'),
			'performance_period_start' => $text(10, 'Start of the service period, YYYY-MM-DD; "" for none.'),
			'performance_period_end' => $text(10, 'End of the service period, YYYY-MM-DD; "" for none.'),
			'payment_term_days' => ['type' => 'integer', 'minimum' => 0, 'maximum' => 365, 'description' => 'Days until payment is due.'],
			'extra_text' => $text(5000, 'Free text printed below the items.'),
			'items' => [
				'type' => 'array',
				'minItems' => 1,
				'maxItems' => self::MAX_ITEMS,
				'description' => 'Invoice lines in order. Either product_id (fills name, unit, net price and tax rate from list_products) or name, unit_price_net and tax_rate. Given fields override the product.',
				'items' => [
					'type' => 'object',
					'properties' => [
						'product_id' => ['type' => 'integer', 'minimum' => 1, 'description' => 'Product from list_products.'],
						'name' => ['type' => 'string', 'minLength' => 1, 'maxLength' => 255, 'description' => 'Line title.'],
						'description' => $text(5000, 'Longer line text.'),
						'quantity' => $text(20, 'Quantity with a dot, e.g. "2.5"; default "1".'),
						'unit' => $text(64, 'Unit shown on the invoice, e.g. "Std." or "Stück".'),
						'unit_price_net' => $text(20, 'Net price per unit in euros with a dot, e.g. "120.50".'),
						'tax_rate' => $text(5, 'VAT rate in percent, e.g. "19", "7", "7.8" or "0".'),
					],
					'additionalProperties' => false,
				],
			],
		];
	}

	/** @return array{0: array<string, mixed>, 1: list<string>} Felder für den Service und Fehler für das Modell */
	public function toServiceData(string $userId, array $arguments): array {
		$data = [];
		$errors = [];

		if (isset($arguments['customer_id'])) {
			$customer = $this->access->customer($userId, (int)$arguments['customer_id']);
			if ($customer === null) {
				$errors[] = 'customer_id does not exist; see list_customers.';
			} else {
				$data = self::fromCustomer($customer);
			}
		}
		foreach (self::DATES as $argument) {
			$value = $arguments[$argument] ?? '';
			if ($value !== '' && DateArgument::parse($value, DateArgument::DATE, new \DateTimeZone('UTC')) === null) {
				$errors[] = $argument . ' must be a date in the form YYYY-MM-DD, or "" for none.';
			}
		}
		foreach (self::HEADER as $argument => $field) {
			if (array_key_exists($argument, $arguments)) {
				$data[$field] = $arguments[$argument];
			}
		}
		if (array_key_exists('items', $arguments)) {
			$data['items'] = [];
			foreach ($arguments['items'] as $index => $item) {
				[$row, $itemErrors] = $this->item($userId, (array)$item, 'items[' . $index . ']');
				$data['items'][] = $row;
				array_push($errors, ...$itemErrors);
			}
		}

		return [$data, $errors];
	}

	/** @return array<string, mixed> wie onCustomerSelect im Editor */
	private static function fromCustomer(Customer $customer): array {
		$data = [
			'customerId' => (int)$customer->getId(),
			'recipientName' => $customer->getName(),
			'recipientContactId' => '',
			'recipientEmail' => $customer->getEmail() ?? '',
			'recipientAddressAddition' => $customer->getAddressAddition() ?? '',
			'recipientAddress' => $customer->getAddress() ?? '',
			'recipientPostalCode' => $customer->getPostalCode() ?? '',
			'recipientCity' => $customer->getCity() ?? '',
			'recipientCountry' => $customer->getCountry() ?? 'DE',
			'recipientVatId' => $customer->getVatId() ?? '',
			'supplierNumber' => $customer->getSupplierNumber() ?? '',
			'recipientCustomerNumber' => $customer->getCustomerNumber() ?? '',
			'recipientContactPerson' => $customer->getContactPerson() ?? '',
			'recipientPhone' => $customer->getPhone() ?? '',
		];
		if ($customer->getDefaultPaymentTermDays() !== null) {
			$data['paymentTermDays'] = (int)$customer->getDefaultPaymentTermDays();
		}

		return $data;
	}

	/** @return array{0: array<string, mixed>, 1: list<string>} */
	private function item(string $userId, array $item, string $path): array {
		$row = [];
		$errors = [];

		if (isset($item['product_id'])) {
			$product = $this->access->product($userId, (int)$item['product_id']);
			if ($product === null) {
				return [[], [$path . '.product_id does not exist; see list_products.']];
			}
			$row = [
				'productId' => (int)$product->getId(),
				'name' => $product->getName(),
				'description' => $product->getDescription(),
				'unitCode' => $product->getDefaultUnitCode(),
				'unitLabel' => $product->getDefaultUnitLabel(),
				'unitPriceInput' => self::german(InvoicePresenter::e4((int)$product->getDefaultPriceE4())),
				'taxRateBp' => (int)$product->getDefaultTaxRateBp(),
			];
		} else {
			foreach (['name', 'unit_price_net', 'tax_rate'] as $required) {
				if (!isset($item[$required])) {
					$errors[] = $path . '.' . $required . ' is required without product_id.';
				}
			}
		}

		if (isset($item['name'])) {
			$row['name'] = $item['name'];
		}
		if (array_key_exists('description', $item)) {
			$row['description'] = $item['description'];
		}
		if (isset($item['unit'])) {
			$row['unitLabel'] = $item['unit'];
		}
		if (isset($item['quantity'])) {
			if (preg_match(self::QUANTITY, (string)$item['quantity']) === 1) {
				$row['quantity'] = self::german((string)$item['quantity']);
			} else {
				$errors[] = $path . '.quantity must be a number with a dot, e.g. "2.5".';
			}
		} else {
			$row['quantity'] = '1';
		}
		if (isset($item['unit_price_net'])) {
			if (preg_match(self::NUMBER, (string)$item['unit_price_net']) === 1) {
				$row['unitPriceInput'] = self::german((string)$item['unit_price_net']);
			} else {
				$errors[] = $path . '.unit_price_net must be a net amount with a dot and no thousands separator, e.g. "1234.50".';
			}
		}
		if (isset($item['tax_rate'])) {
			if (preg_match(self::TAX_RATE, (string)$item['tax_rate']) === 1) {
				$row['taxRateBp'] = (int)round((float)$item['tax_rate'] * 100);
			} else {
				$errors[] = $path . '.tax_rate must be a percentage without sign, e.g. "19", "7" or "7.8".';
			}
		}

		return [$row, $errors];
	}

	private static function german(string $number): string {
		return str_replace('.', ',', $number);
	}
}
