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

class GetInvoice implements Tool {

	public function __construct(
		private InvoiceAccess $access,
		private InvoicePresenter $presenter,
	) {
	}

	public function name(): string {
		return 'get_invoice';
	}

	public function title(): string {
		return 'Show invoice';
	}

	public function description(): string {
		return 'Shows one invoice with recipient, items, tax breakdown, totals and payment status. Amounts are euros; item prices are net.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => [
				'invoice_id' => ['type' => 'integer', 'minimum' => 1, 'description' => 'The invoice id from list_invoices.'],
			],
			'required' => ['invoice_id'],
			'additionalProperties' => false,
		];
	}

	public function annotations(): array {
		return ['readOnlyHint' => true];
	}

	public function call(AuthenticatedCaller $caller, array $arguments): ToolResult {
		$invoice = $this->access->invoice($caller->userId, $arguments['invoice_id']);

		return $invoice === null ? ToolResult::notFound() : ToolResult::ok(['invoice' => $this->presenter->detail($invoice)]);
	}
}
