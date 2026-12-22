<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp\Tools;

use OCA\Rechnungswerk\Mcp\Core\AuthenticatedCaller;
use OCA\Rechnungswerk\Mcp\Core\McpAudit;
use OCA\Rechnungswerk\Mcp\Core\McpRateLimiter;
use OCA\Rechnungswerk\Mcp\Core\ToolResult;
use OCA\Rechnungswerk\Mcp\CustomerWriter;
use OCA\Rechnungswerk\Mcp\InvoiceAccess;
use OCA\Rechnungswerk\Mcp\InvoicePresenter;
use OCA\Rechnungswerk\Mcp\InvoiceWriteTool;

class CreateCustomer extends InvoiceWriteTool {

	public function __construct(
		InvoiceAccess $access,
		private CustomerWriter $writer,
		InvoicePresenter $presenter,
		McpRateLimiter $rateLimiter,
		McpAudit $audit,
	) {
		parent::__construct($access, $presenter, $rateLimiter, $audit);
	}

	public function name(): string {
		return 'create_customer';
	}

	public function title(): string {
		return 'Create customer';
	}

	public function description(): string {
		return 'Creates a saved customer for use as customer_id in create_invoice_draft. Name and customer_number are required; '
			. 'the number is checked without regard to case. On a duplicate, use the existing customer from list_customers or choose another number. '
			. 'Warnings in the result need the user\'s attention. Bank details cannot be set here.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => CustomerWriter::schemaProperties(),
			'required' => ['name', 'customer_number'],
			'additionalProperties' => false,
		];
	}

	protected function perform(AuthenticatedCaller $caller, array $arguments): array {
		$customer = $this->access->createCustomer($caller->userId, $this->writer->toServiceData($arguments));
		$warnings = $this->writer->warnings($customer);

		return [
			ToolResult::ok(['customer' => $this->presenter->customer($customer), 'warnings' => $warnings]),
			(int)$customer->getId(),
		];
	}

	protected function auditSubject(int $id): string {
		return 'customer ' . $id;
	}
}
