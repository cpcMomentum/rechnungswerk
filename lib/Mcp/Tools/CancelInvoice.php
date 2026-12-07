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

class CancelInvoice extends InvoiceWriteTool {

	public function name(): string {
		return 'cancel_invoice';
	}

	public function title(): string {
		return 'Cancel invoice';
	}

	public function description(): string {
		return 'Cancels a committed invoice by creating a cancellation document with its own number and negative amounts; '
			. 'the original is marked cancelled. This cannot be undone. Only call this after the user confirmed it.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => ['invoice_id' => self::idSchema()],
			'required' => ['invoice_id'],
			'additionalProperties' => false,
		];
	}

	protected function irreversible(): bool {
		return true;
	}

	protected function bucket(): string {
		return 'final';
	}

	protected function limitPerHour(): int {
		return self::FINAL_LIMIT_PER_HOUR;
	}

	protected function perform(AuthenticatedCaller $caller, array $arguments): array {
		$cancellation = $this->access->cancel($caller->userId, $arguments['invoice_id']);

		return [ToolResult::ok(['cancellation' => $this->presenter->detail($cancellation)]), $arguments['invoice_id']];
	}
}
