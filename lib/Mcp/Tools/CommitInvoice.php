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

class CommitInvoice extends InvoiceWriteTool {

	public function name(): string {
		return 'commit_invoice';
	}

	public function title(): string {
		return 'Commit invoice';
	}

	public function description(): string {
		return 'Commits a draft: it gets its final number and issue date, the e-invoice is frozen and it can never be changed or deleted again. '
			. 'Only call this after the user confirmed the draft with its total and its recipient e-mail.';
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
		$invoice = $this->access->commit($caller->userId, $arguments['invoice_id']);

		return [ToolResult::ok(['invoice' => $this->presenter->detail($invoice)]), $arguments['invoice_id']];
	}
}
