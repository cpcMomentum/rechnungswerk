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
use OCA\Rechnungswerk\Mcp\Core\McpAudit;
use OCA\Rechnungswerk\Mcp\Core\McpRateLimiter;
use OCA\Rechnungswerk\Mcp\InvoiceAccess;
use OCA\Rechnungswerk\Mcp\InvoicePresenter;
use OCA\Rechnungswerk\Mcp\InvoiceWriter;

class UpdateInvoiceDraft extends InvoiceWriteTool {

	public function __construct(
		InvoiceAccess $access,
		private InvoiceWriter $writer,
		InvoicePresenter $presenter,
		McpRateLimiter $rateLimiter,
		McpAudit $audit,
	) {
		parent::__construct($access, $presenter, $rateLimiter, $audit);
	}

	public function name(): string {
		return 'update_invoice_draft';
	}

	public function title(): string {
		return 'Change invoice draft';
	}

	public function description(): string {
		return 'Changes a draft. Only the given fields change; items, if given, replace all lines; '
			. 'the deductions of a final invoice are kept by the server and never belong in items. '
			. 'customer_id copies that customer\'s data again. Committed and cancelled invoices cannot be changed.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => ['invoice_id' => self::idSchema()] + InvoiceWriter::schemaProperties(),
			'required' => ['invoice_id'],
			'additionalProperties' => false,
		];
	}

	protected function check(array $arguments): ?string {
		return count($arguments) > 1 ? null : 'Nothing to change: give at least one field besides invoice_id.';
	}

	protected function perform(AuthenticatedCaller $caller, array $arguments): array {
		$id = $arguments['invoice_id'];
		unset($arguments['invoice_id']);
		[$data, $errors] = $this->writer->toServiceData($caller->userId, $arguments);
		if ($errors !== []) {
			return [ToolResult::error('The draft was not changed. ' . implode(' ', $errors)), null];
		}
		$updated = $this->access->update($caller->userId, $id, $data);

		return [ToolResult::ok(['invoice' => $this->presenter->detail($updated), 'warnings' => $updated['warnings'] ?? []]), $id];
	}
}
