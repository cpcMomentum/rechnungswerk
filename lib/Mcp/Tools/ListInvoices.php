<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp\Tools;

use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Mcp\Core\AuthenticatedCaller;
use OCA\Rechnungswerk\Mcp\Core\Cursor;
use OCA\Rechnungswerk\Mcp\Core\Tool;
use OCA\Rechnungswerk\Mcp\Core\ToolResult;
use OCA\Rechnungswerk\Mcp\InvoiceAccess;
use OCA\Rechnungswerk\Mcp\InvoicePresenter;
use OCA\Rechnungswerk\Mcp\ToolError;
use OCA\Rechnungswerk\Exception\ValidationException;

class ListInvoices implements Tool {

	private const PAGE = 50;

	public function __construct(
		private InvoiceAccess $access,
		private InvoicePresenter $presenter,
	) {
	}

	public function name(): string {
		return 'list_invoices';
	}

	public function title(): string {
		return 'List invoices';
	}

	public function description(): string {
		return 'Lists invoices and cancellation documents, newest first. Filters combine with AND. '
			. 'Returns id, number, status (draft, committed, cancelled), payment status, recipient, dates and totals in euros. '
			. 'Use get_invoice for items and address. If next_cursor is set, call again with it for more.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => [
				'status' => ['type' => 'string', 'enum' => ['draft', 'committed', 'cancelled'], 'description' => 'Only invoices in this state.'],
				'payment_status' => ['type' => 'string', 'enum' => ['unpaid', 'overdue', 'paid'], 'description' => 'Only committed invoices with this payment status.'],
				'customer_id' => ['type' => 'integer', 'minimum' => 1, 'description' => 'Only invoices for this customer (see list_customers).'],
				'query' => ['type' => 'string', 'minLength' => 1, 'maxLength' => 200, 'description' => 'Only invoices whose number or recipient name contains this text, case-insensitive.'],
				'from' => ['type' => 'string', 'maxLength' => 10, 'description' => 'Issued on or after this day, YYYY-MM-DD.'],
				'to' => ['type' => 'string', 'maxLength' => 10, 'description' => 'Issued on or before this day, YYYY-MM-DD.'],
				'cursor' => ['type' => 'string', 'maxLength' => 100, 'description' => 'next_cursor from the previous call.'],
			],
			'additionalProperties' => false,
		];
	}

	public function annotations(): array {
		return ['readOnlyHint' => true];
	}

	public function call(AuthenticatedCaller $caller, array $arguments): ToolResult {
		$offset = Cursor::decode($arguments['cursor'] ?? null);
		if ($offset === null) {
			return ToolResult::error('Invalid cursor. Start again without cursor.');
		}
		try {
			$rows = $this->access->invoices($caller->userId, array_intersect_key($arguments, ['status' => 1, 'from' => 1, 'to' => 1]));
		} catch (ValidationException $e) {
			return ToolError::coded($e);
		}
		$rows = array_values(array_filter($rows, static fn (array $row): bool => self::matches($row, $arguments)));

		$page = array_map(fn (array $row): array => $this->presenter->summary($row), array_slice($rows, $offset, self::PAGE));
		$page = array_slice($page, 0, ToolResult::rowsThatFit($page));
		$next = $offset + count($page);

		return ToolResult::ok([
			'invoices' => $page,
			'total' => count($rows),
			'next_cursor' => $next < count($rows) ? Cursor::encode($next) : null,
		]);
	}

	private static function matches(array $row, array $arguments): bool {
		if (!in_array($row['invoiceType'] ?? 'invoice', Invoice::INVOICE_TYPES, true)) {
			return false;
		}
		if (isset($arguments['customer_id']) && ($row['customerId'] ?? null) !== $arguments['customer_id']) {
			return false;
		}
		if (isset($arguments['payment_status']) && ($row['paymentStatus'] ?? null) !== $arguments['payment_status']) {
			return false;
		}
		if (isset($arguments['query'])
			&& mb_stripos((string)($row['number'] ?? ''), $arguments['query']) === false
			&& mb_stripos((string)($row['recipientName'] ?? ''), $arguments['query']) === false) {
			return false;
		}

		return true;
	}
}
