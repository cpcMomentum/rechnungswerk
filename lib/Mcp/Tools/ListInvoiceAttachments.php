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

class ListInvoiceAttachments implements Tool {

	public function __construct(
		private InvoiceAccess $access,
		private InvoicePresenter $presenter,
	) {
	}

	public function name(): string {
		return 'list_invoice_attachments';
	}

	public function title(): string {
		return 'List invoice attachments';
	}

	public function description(): string {
		return 'Lists the attachments stored on an invoice or cancellation (not quotes) with name, size in bytes and MIME type, '
			. 'plus the limits for upload_invoice_attachment. send_invoice sends all of them along.';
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
		$id = $arguments['invoice_id'];
		$entries = $this->access->attachments($caller->userId, $id);
		if ($entries === null) {
			return ToolResult::notFound();
		}

		return ToolResult::ok([
			'invoice_id' => $id,
			'count' => count($entries),
			'attachments' => array_map($this->presenter->attachment(...), $entries),
			'limits' => [
				'max_count' => InvoiceAccess::ATTACHMENT_MAX_COUNT,
				'max_total_bytes' => InvoiceAccess::ATTACHMENT_MAX_TOTAL_BYTES,
				'max_file_bytes' => UploadInvoiceAttachment::MAX_FILE_BYTES,
				'extensions' => InvoiceAccess::attachmentExtensions(),
			],
		]);
	}
}
