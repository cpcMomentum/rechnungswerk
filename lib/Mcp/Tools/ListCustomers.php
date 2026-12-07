<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp\Tools;

use OCA\Rechnungswerk\Mcp\Core\AuthenticatedCaller;
use OCA\Rechnungswerk\Mcp\Core\Cursor;
use OCA\Rechnungswerk\Mcp\Core\Tool;
use OCA\Rechnungswerk\Mcp\Core\ToolResult;
use OCA\Rechnungswerk\Mcp\InvoiceAccess;
use OCA\Rechnungswerk\Mcp\InvoicePresenter;

class ListCustomers implements Tool {

	private const PAGE = 100;

	public function __construct(
		private InvoiceAccess $access,
		private InvoicePresenter $presenter,
	) {
	}

	public function name(): string {
		return 'list_customers';
	}

	public function title(): string {
		return 'List customers';
	}

	public function description(): string {
		return 'Lists saved customers with number, address, e-mail and default payment term. Bank details are not shown. If next_cursor is set, call again with it for more.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => [
				'query' => ['type' => 'string', 'minLength' => 1, 'maxLength' => 200, 'description' => 'Only entries whose texts contain this, case-insensitive.'],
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
		$query = $arguments['query'] ?? null;
		$all = array_values(array_filter(
			$this->access->customers($caller->userId),
			static function (object $entity) use ($query): bool {
				if ($query === null) {
					return true;
				}
				foreach (['getName', 'getCustomerNumber', 'getCity'] as $getter) {
					if (mb_stripos((string)$entity->$getter(), $query) !== false) {
						return true;
					}
				}

				return false;
			},
		));

		$page = array_map(fn (object $entity): array => $this->presenter->customer($entity), array_slice($all, $offset, self::PAGE));
		$page = array_slice($page, 0, ToolResult::rowsThatFit($page));
		$next = $offset + count($page);

		return ToolResult::ok([
			'customers' => $page,
			'total' => count($all),
			'next_cursor' => $next < count($all) ? Cursor::encode($next) : null,
		]);
	}
}
