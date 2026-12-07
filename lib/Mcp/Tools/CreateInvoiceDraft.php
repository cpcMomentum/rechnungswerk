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

class CreateInvoiceDraft extends InvoiceWriteTool {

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
		return 'create_invoice_draft';
	}

	public function title(): string {
		return 'Create invoice draft';
	}

	public function description(): string {
		return 'Creates an invoice draft without a number. Give customer_id for a saved customer or recipient_name for a one-off recipient, '
			. 'and at least one item. Issue date and number are set when the draft is committed. '
			. 'Returns the draft with its totals; show them to the user before committing. Warnings in the result need the user\'s attention.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => InvoiceWriter::schemaProperties(),
			'required' => ['items'],
			'additionalProperties' => false,
		];
	}

	protected function check(array $arguments): ?string {
		return isset($arguments['customer_id']) || isset($arguments['recipient_name'])
			? null
			: 'Give customer_id or recipient_name.';
	}

	protected function perform(AuthenticatedCaller $caller, array $arguments): array {
		[$data, $errors] = $this->writer->toServiceData($caller->userId, $arguments);
		if ($errors !== []) {
			return [ToolResult::error('The draft was not created. ' . implode(' ', $errors)), null];
		}
		$created = $this->access->create($caller->userId, $data);

		return [ToolResult::ok(['invoice' => $this->presenter->detail($created), 'warnings' => $created['warnings'] ?? []]), (int)$created['id']];
	}
}
