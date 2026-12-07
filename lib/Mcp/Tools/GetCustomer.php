<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp\Tools;

use OCA\Rechnungswerk\Mcp\Core\AuthenticatedCaller;
use OCA\Rechnungswerk\Mcp\Core\Tool;
use OCA\Rechnungswerk\Mcp\Core\ToolResult;
use OCA\Rechnungswerk\Mcp\InvoiceAccess;
use OCA\Rechnungswerk\Mcp\InvoicePresenter;

class GetCustomer implements Tool {

	public function __construct(
		private InvoiceAccess $access,
		private InvoicePresenter $presenter,
	) {
	}

	public function name(): string {
		return 'get_customer';
	}

	public function title(): string {
		return 'Show customer';
	}

	public function description(): string {
		return 'Shows one saved customer with address, contact, VAT id, supplier number and defaults. Bank details are not shown.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => [
				'customer_id' => ['type' => 'integer', 'minimum' => 1, 'description' => 'The customer id from list_customers.'],
			],
			'required' => ['customer_id'],
			'additionalProperties' => false,
		];
	}

	public function annotations(): array {
		return ['readOnlyHint' => true];
	}

	public function call(AuthenticatedCaller $caller, array $arguments): ToolResult {
		$customer = $this->access->customer($caller->userId, $arguments['customer_id']);

		return $customer === null ? ToolResult::notFound() : ToolResult::ok(['customer' => $this->presenter->customer($customer)]);
	}
}
