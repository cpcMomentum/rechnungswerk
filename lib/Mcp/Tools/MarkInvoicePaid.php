<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp\Tools;

use OCA\Rechnungswerk\Mcp\Core\AuthenticatedCaller;
use OCA\Rechnungswerk\Mcp\Core\ToolResult;
use OCA\Rechnungswerk\Mcp\InvoiceWriteTool;
use OCA\Rechnungswerk\Mcp\Core\DateArgument;

class MarkInvoicePaid extends InvoiceWriteTool {

	public function name(): string {
		return 'mark_invoice_paid';
	}

	public function title(): string {
		return 'Mark invoice paid';
	}

	public function description(): string {
		return 'Records the payment of a committed invoice. Without paid_on today counts.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => [
				'invoice_id' => self::idSchema(),
				'paid_on' => ['type' => 'string', 'maxLength' => 10, 'description' => 'Day the money arrived, YYYY-MM-DD.'],
			],
			'required' => ['invoice_id'],
			'additionalProperties' => false,
		];
	}

	protected function check(array $arguments): ?string {
		if (!isset($arguments['paid_on'])) {
			return null;
		}

		return DateArgument::parse($arguments['paid_on'], DateArgument::DATE, new \DateTimeZone('UTC')) === null
			? 'paid_on must be a date in the form YYYY-MM-DD.'
			: null;
	}

	protected function perform(AuthenticatedCaller $caller, array $arguments): array {
		$invoice = $this->access->markPaid($caller->userId, $arguments['invoice_id'], $arguments['paid_on'] ?? null);

		return [ToolResult::ok(['invoice' => $this->presenter->summary($invoice)]), $arguments['invoice_id']];
	}
}
