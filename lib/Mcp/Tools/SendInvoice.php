<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp\Tools;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Exception\AttachmentReadException;
use OCA\Rechnungswerk\Exception\CodedException;
use OCA\Rechnungswerk\Mcp\AccessDenied;
use OCA\Rechnungswerk\Mcp\Core\AuthenticatedCaller;
use OCA\Rechnungswerk\Mcp\Core\McpAudit;
use OCA\Rechnungswerk\Mcp\Core\McpRateLimiter;
use OCA\Rechnungswerk\Mcp\Core\ToolResult;
use OCA\Rechnungswerk\Mcp\InvoiceAccess;
use OCA\Rechnungswerk\Mcp\InvoicePresenter;
use OCA\Rechnungswerk\Mcp\InvoiceWriteTool;
use Psr\Log\LoggerInterface;

/** Nur an die Adresse auf der Rechnung: eine eingeschleuste Anweisung soll keinen Beleg an Fremde schicken können. */
class SendInvoice extends InvoiceWriteTool {

	public const SEND_LIMIT_PER_HOUR = 20;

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
		return 'send_invoice';
	}

	public function title(): string {
		return 'Send invoice by e-mail';
	}

	public function description(): string {
		return 'Sends a committed invoice as PDF with embedded e-invoice by e-mail to the recipient e-mail stored on the invoice. '
			. 'All attachments stored on the invoice in RechnungsWerk are sent along; tell the user. '
			. 'Other addresses are not possible; the user sends to them from RechnungsWerk. '
			. 'Show the user the address from get_invoice, the subject and the text first and set confirm_send to true only after they agreed.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => [
				'invoice_id' => self::idSchema(),
				'confirm_send' => ['type' => 'boolean', 'description' => 'Must be true: the user confirmed address, subject and text.'],
				'subject' => ['type' => 'string', 'minLength' => 1, 'maxLength' => 255, 'description' => 'E-mail subject in one line, e.g. "Ihre Rechnung RE-2026-0012".'],
				'body' => ['type' => 'string', 'maxLength' => 10000, 'description' => 'E-mail text.'],
			],
			'required' => ['invoice_id', 'confirm_send', 'subject', 'body'],
			'additionalProperties' => false,
		];
	}

	protected function irreversible(): bool {
		return true;
	}

	protected function bucket(): string {
		return 'send';
	}

	protected function limitPerHour(): int {
		return self::SEND_LIMIT_PER_HOUR;
	}

	protected function check(array $arguments): ?string {
		if (($arguments['confirm_send'] ?? false) !== true) {
			return 'Not sent: confirm_send must be true, after the user confirmed address, subject and text.';
		}

		return preg_match('/[\r\n]/', (string)($arguments['subject'] ?? '')) === 1
			? 'Not sent: the subject must be a single line.'
			: null;
	}

	protected function perform(AuthenticatedCaller $caller, array $arguments): array {
		$id = $arguments['invoice_id'];
		$invoice = $this->access->invoice($caller->userId, $id);
		if ($invoice === null) {
			return [ToolResult::notFound(), null];
		}
		$to = trim((string)($invoice['recipientEmail'] ?? ''));
		if ($to === '') {
			return [ToolResult::error('The invoice has no recipient e-mail. The user can send it from RechnungsWerk.'), null];
		}
		try {
			$attachments = $this->access->send($caller->userId, $id, $to, $arguments['subject'], $arguments['body']);
		} catch (AttachmentReadException $e) {
			// Fail closed: eine Mail ohne die erwarteten Anhänge wäre still falsch.
			return [ToolResult::error('Not sent: an attachment stored on the invoice could not be read. Nothing was sent; the user can check the attachments in RechnungsWerk.'), null];
		} catch (CodedException|AccessDenied $e) {
			throw $e;
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: MCP invoice mail failed', ['app' => Application::APP_ID, 'exception' => $e, 'invoice' => $id]);

			return [ToolResult::error('Sending failed. Nothing was sent; the user can check the mail settings in RechnungsWerk.'), null];
		}

		return [ToolResult::ok([
			'sent' => true,
			'sent_to' => $to,
			'invoice_id' => $id,
			'attachment_count' => count($attachments),
			'attachments' => $attachments,
		]), $id];
	}
}
