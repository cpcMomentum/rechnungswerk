<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp;

use OCA\Rechnungswerk\Db\Customer;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\Product;

/** Bringt Beträge in Euro mit Punkt und lässt Bankdaten der Kunden draußen. */
class InvoicePresenter {

	/** @return array<string, mixed> */
	public function summary(array $invoice): array {
		return [
			'id' => $invoice['id'],
			'number' => $invoice['number'] ?? null,
			'type' => $invoice['invoiceType'] ?? 'invoice',
			'status' => $invoice['status'],
			'payment_status' => $invoice['paymentStatus'] ?? null,
			'customer_id' => $invoice['customerId'] ?? null,
			'recipient_name' => $invoice['recipientName'] ?? null,
			'issue_date' => $invoice['issueDate'] ?? null,
			'due_date' => $invoice['dueDate'] ?? null,
			'paid_on' => self::day($invoice['paidAt'] ?? null),
			'total_net' => self::cents($invoice['subtotalCents'] ?? 0),
			'total_gross' => self::cents($invoice['totalCents'] ?? 0),
			'rounding_adjustment' => self::cents($invoice['roundingAdjustmentCents'] ?? 0),
			'order_number' => $invoice['orderNumber'] ?? null,
			'cancels_number' => $invoice['relatedNumber'] ?? null,
			'billing_kind' => $invoice['billingKind'] ?? null,
			'order_title' => $invoice['orderTitle'] ?? null,
			'received_gross' => isset($invoice['receivedCents']) ? self::cents($invoice['receivedCents']) : null,
		];
	}

	/** @return array<string, mixed> */
	public function detail(array $invoice): array {
		$rows = array_map(
			static fn (mixed $item): array => $item instanceof \JsonSerializable ? (array)$item->jsonSerialize() : (array)$item,
			$invoice['items'] ?? [],
		);
		// Listed apart, so a model that sends the items back does not deduct them twice.
		$isDeduction = static fn (array $item): bool => ($invoice['billingKind'] ?? null) === Invoice::BILLING_FINAL && ($item['advanceInvoiceId'] ?? null) !== null;
		$items = array_map(static function (array $item): array {
			return [
				'product_id' => $item['productId'] ?? null,
				'name' => $item['name'] ?? '',
				'description' => $item['description'] ?? null,
				'quantity' => self::trimDecimal((string)($item['quantity'] ?? '1')),
				'unit' => $item['unitLabel'] ?? $item['unitCode'] ?? null,
				'unit_price_net' => self::e4((int)($item['unitPriceE4'] ?? 0)),
				'tax_rate' => self::percent((int)($item['taxRateBp'] ?? 0)),
				'line_total_net' => self::cents((int)($item['lineTotalCents'] ?? 0)),
			];
		}, array_values(array_filter($rows, static fn (array $item): bool => !$isDeduction($item))));
		$deductions = array_map(static fn (array $item): array => [
			'name' => $item['name'] ?? '',
			'tax_rate' => self::percent((int)($item['taxRateBp'] ?? 0)),
			'line_total_net' => self::cents((int)($item['lineTotalCents'] ?? 0)),
		], array_values(array_filter($rows, $isDeduction)));
		$taxes = array_map(static fn (array $row): array => [
			'tax_rate' => self::percent((int)($row['rateBp'] ?? 0)),
			'net' => self::cents((int)($row['netCents'] ?? 0)),
			'tax' => self::cents((int)($row['taxCents'] ?? 0)),
		], array_values(array_filter($invoice['taxBreakdown'] ?? [], 'is_array')));

		return $this->summary($invoice) + [
			'recipient' => [
				'name' => $invoice['recipientName'] ?? null,
				'address_addition' => $invoice['recipientAddressAddition'] ?? null,
				'address' => $invoice['recipientAddress'] ?? null,
				'postal_code' => $invoice['recipientPostalCode'] ?? null,
				'city' => $invoice['recipientCity'] ?? null,
				'country' => $invoice['recipientCountry'] ?? null,
				'email' => $invoice['recipientEmail'] ?? null,
				'vat_id' => $invoice['recipientVatId'] ?? null,
				'supplier_number' => $invoice['supplierNumber'] ?? null,
				'customer_number' => $invoice['recipientCustomerNumber'] ?? null,
			],
			'performance_date' => $invoice['performanceDate'] ?? null,
			'performance_period_start' => $invoice['performancePeriodStart'] ?? null,
			'performance_period_end' => $invoice['performancePeriodEnd'] ?? null,
			'payment_term_days' => $invoice['paymentTermDays'] ?? null,
			'reference_number' => $invoice['referenceNumber'] ?? null,
			'buyer_reference' => $invoice['buyerReference'] ?? null,
			'extra_text' => $invoice['extraText'] ?? null,
			'items' => $items,
			'deductions' => $deductions,
			'taxes' => $taxes,
		];
	}

	/** @return array<string, mixed> */
	public function customer(Customer $customer): array {
		return [
			'id' => $customer->getId(),
			'customer_number' => $customer->getCustomerNumber(),
			'name' => $customer->getName(),
			'address_addition' => $customer->getAddressAddition(),
			'address' => $customer->getAddress(),
			'postal_code' => $customer->getPostalCode(),
			'city' => $customer->getCity(),
			'country' => $customer->getCountry(),
			'email' => $customer->getEmail(),
			'contact_person' => $customer->getContactPerson(),
			'phone' => $customer->getPhone(),
			'vat_id' => $customer->getVatId(),
			'supplier_number' => $customer->getSupplierNumber(),
			'default_payment_term_days' => $customer->getDefaultPaymentTermDays(),
			'default_tax_rate' => $customer->getDefaultTaxRateBp() === null ? null : self::percent((int)$customer->getDefaultTaxRateBp()),
		];
	}

	/** @return array<string, mixed> */
	public function product(Product $product): array {
		return [
			'id' => $product->getId(),
			'name' => $product->getName(),
			'description' => $product->getDescription(),
			'unit' => $product->getDefaultUnitLabel() ?? $product->getDefaultUnitCode(),
			'unit_price_net' => self::e4((int)$product->getDefaultPriceE4()),
			'tax_rate' => self::percent((int)$product->getDefaultTaxRateBp()),
		];
	}

	/**
	 * @param array{name: string, size: int, mime: string, uploadedAt: int} $entry
	 * @return array<string, mixed>
	 */
	public function attachment(array $entry): array {
		return [
			'name' => $entry['name'],
			'size_bytes' => $entry['size'],
			'mime' => $entry['mime'],
			'uploaded_at' => gmdate(DATE_ATOM, $entry['uploadedAt']),
		];
	}

	public static function cents(int $cents): string {
		$sign = $cents < 0 ? '-' : '';
		$cents = abs($cents);

		return $sign . intdiv($cents, 100) . '.' . str_pad((string)($cents % 100), 2, '0', STR_PAD_LEFT);
	}

	/** Preise mit vier Nachkommastellen, gekürzt auf mindestens zwei. */
	public static function e4(int $e4): string {
		$sign = $e4 < 0 ? '-' : '';
		$e4 = abs($e4);
		$fraction = rtrim(str_pad((string)($e4 % 10000), 4, '0', STR_PAD_LEFT), '0');

		return $sign . intdiv($e4, 10000) . '.' . str_pad($fraction, 2, '0');
	}

	public static function percent(int $basisPoints): string {
		return self::trimDecimal(intdiv($basisPoints, 100) . '.' . str_pad((string)($basisPoints % 100), 2, '0', STR_PAD_LEFT));
	}

	private static function trimDecimal(string $value): string {
		return str_contains($value, '.') ? rtrim(rtrim($value, '0'), '.') : $value;
	}

	private static function day(mixed $timestamp): ?string {
		return is_string($timestamp) && $timestamp !== '' ? substr($timestamp, 0, 10) : null;
	}
}
