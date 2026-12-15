<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp\Tools;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Exception\CodedException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Mcp\AccessDenied;
use OCA\Rechnungswerk\Mcp\Core\AuthenticatedCaller;
use OCA\Rechnungswerk\Mcp\Core\McpAudit;
use OCA\Rechnungswerk\Mcp\Core\McpRateLimiter;
use OCA\Rechnungswerk\Mcp\Core\ToolResult;
use OCA\Rechnungswerk\Mcp\InvoiceAccess;
use OCA\Rechnungswerk\Mcp\InvoicePresenter;
use OCA\Rechnungswerk\Mcp\InvoiceWriteTool;
use OCA\Rechnungswerk\Mcp\ToolError;
use Psr\Log\LoggerInterface;

class RemoveInvoiceAttachment extends InvoiceWriteTool {

	public function __construct(
		InvoiceAccess $access,
		InvoicePresenter $presenter,
		McpRateLimiter $rateLimiter,
		McpAudit $audit,
		private LoggerInterface $logger,
	) {
		parent::__construct($access, $presenter, $rateLimiter, $audit);
	}

	public function name(): string {
		return 'remove_invoice_attachment';
	}

	public function title(): string {
		return 'Remove invoice attachment';
	}

	public function description(): string {
		return 'Deletes one attachment from an invoice or cancellation (not quotes); it is no longer sent with send_invoice. '
			. 'The file cannot be restored. Use the exact name from list_invoice_attachments and remove only after the user asked for it or agreed.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => [
				'invoice_id' => self::idSchema(),
				'file_name' => ['type' => 'string', 'minLength' => 1, 'maxLength' => 255, 'description' => 'The exact attachment name from list_invoice_attachments.'],
			],
			'required' => ['invoice_id', 'file_name'],
			'additionalProperties' => false,
		];
	}

	protected function irreversible(): bool {
		return true;
	}

	protected function perform(AuthenticatedCaller $caller, array $arguments): array {
		$id = $arguments['invoice_id'];
		$name = (string)$arguments['file_name'];
		try {
			$this->access->removeAttachment($caller->userId, $id, $name);
		} catch (NotFoundException $e) {
			// Angebote und unbekannte ids enden vorher als INVOICE_NOT_FOUND, verraten also nichts.
			if ($e->getErrorCode() === ErrorCode::ATTACHMENT_NOT_FOUND) {
				return [ToolError::coded($e, ' Use list_invoice_attachments for the exact names.'), null];
			}
			throw $e;
		} catch (CodedException|AccessDenied $e) {
			throw $e;
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: MCP attachment removal failed', ['app' => Application::APP_ID, 'exception' => $e, 'invoice' => $id]);

			return [ToolResult::error('Removal failed. The user can remove the attachment in RechnungsWerk.'), null];
		}

		return [ToolResult::ok(['invoice_id' => $id, 'removed' => $name]), $id];
	}
}
