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

class ListOpenItems implements Tool {

	public function __construct(
		private InvoiceAccess $access,
		private InvoicePresenter $presenter,
	) {
	}

	public function name(): string {
		return 'list_open_items';
	}

	public function title(): string {
		return 'Open invoices';
	}

	public function description(): string {
		return 'Lists committed invoices that are not paid yet, oldest due date first, with the open total in euros and how many are overdue.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => [
				'customer_id' => ['type' => 'integer', 'minimum' => 1, 'description' => 'Only open invoices of this customer.'],
			],
			'additionalProperties' => false,
		];
	}

	public function annotations(): array {
		return ['readOnlyHint' => true];
	}

	public function call(AuthenticatedCaller $caller, array $arguments): ToolResult {
		$open = array_values(array_filter(
			$this->access->invoices($caller->userId, ['status' => 'committed']),
			static fn (array $row): bool => ($row['invoiceType'] ?? 'invoice') === 'invoice'
				&& in_array($row['paymentStatus'] ?? null, ['unpaid', 'overdue'], true)
				&& (!isset($arguments['customer_id']) || ($row['customerId'] ?? null) === $arguments['customer_id']),
		));
		usort($open, static fn (array $a, array $b): int => strcmp((string)($a['dueDate'] ?? '9999'), (string)($b['dueDate'] ?? '9999')));

		$total = array_sum(array_map(static fn (array $row): int => (int)($row['totalCents'] ?? 0), $open));
		$page = array_map(fn (array $row): array => $this->presenter->summary($row), $open);
		$page = array_slice($page, 0, ToolResult::rowsThatFit($page));

		return ToolResult::ok([
			'invoices' => $page,
			'count' => count($open),
			'overdue_count' => count(array_filter($open, static fn (array $row): bool => $row['paymentStatus'] === 'overdue')),
			'open_total_gross' => InvoicePresenter::cents($total),
			'truncated' => count($page) < count($open),
		]);
	}
}
