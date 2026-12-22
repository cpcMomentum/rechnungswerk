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
use OCA\Rechnungswerk\Mcp\AccessDenied;
use OCA\Rechnungswerk\Mcp\Core\AuthenticatedCaller;
use OCA\Rechnungswerk\Mcp\Core\McpAudit;
use OCA\Rechnungswerk\Mcp\Core\McpRateLimiter;
use OCA\Rechnungswerk\Mcp\Core\ToolResult;
use OCA\Rechnungswerk\Mcp\InvoiceAccess;
use OCA\Rechnungswerk\Mcp\InvoicePresenter;
use OCA\Rechnungswerk\Mcp\InvoiceWriteTool;
use OCP\ITempManager;
use Psr\Log\LoggerInterface;

/** Grenzen, Endungen und Makro-Prüfung kommen aus demselben Dienst wie in der Oberfläche. */
class UploadInvoiceAttachment extends InvoiceWriteTool {

	/** Dieselbe Grenze wie in der Oberfläche; die harte Prüfung macht der Dienst an der Temp-Datei. */
	public const MAX_FILE_BYTES = InvoiceAccess::ATTACHMENT_MAX_FILE_BYTES;
	/** Base64-Länge ohne Leerraum für MAX_FILE_BYTES, auf volle Viererblöcke aufgerundet. */
	public const MAX_ENCODED_LENGTH = (self::MAX_FILE_BYTES + 2 - (self::MAX_FILE_BYTES + 2) % 3) / 3 * 4;
	/** Schema-Grenze mit Luft für einen Zeilenumbruch \r\n nach je 64 Zeichen. */
	public const MAX_BASE64_LENGTH = self::MAX_ENCODED_LENGTH + 2 * ((self::MAX_ENCODED_LENGTH + 63 - (self::MAX_ENCODED_LENGTH + 63) % 64) / 64);

	private const BASE64_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
	private const FAILED = 'Upload failed. Nothing was stored; the user can upload the file in RechnungsWerk.';

	public function __construct(
		InvoiceAccess $access,
		InvoicePresenter $presenter,
		McpRateLimiter $rateLimiter,
		McpAudit $audit,
		private ITempManager $tempManager,
		private LoggerInterface $logger,
	) {
		parent::__construct($access, $presenter, $rateLimiter, $audit);
	}

	public function name(): string {
		return 'upload_invoice_attachment';
	}

	public function title(): string {
		return 'Upload invoice attachment';
	}

	public function description(): string {
		return 'Stores a file as attachment on an invoice or cancellation (not quotes). '
			. 'Every later send_invoice sends all attachments of the invoice along; DATEV never gets them. '
			. 'After uploading, tell the user that this file will be sent along with every later send_invoice of this invoice. '
			. 'Allowed types: ' . implode(', ', InvoiceAccess::attachmentExtensions()) . '; Office files with macros are refused. '
			. 'At most ' . InvoiceAccess::ATTACHMENT_MAX_COUNT . ' attachments and ' . intdiv(InvoiceAccess::ATTACHMENT_MAX_TOTAL_BYTES, 1048576) . ' MB in total per invoice; '
			. 'a single file may have at most ' . self::MAX_FILE_BYTES . ' bytes (' . intdiv(self::MAX_FILE_BYTES, 1048576) . ' MB), as in RechnungsWerk itself. '
			. 'A name that already exists on the invoice (ignoring case) is refused; to replace a file, remove the old one with remove_invoice_attachment first, after the user agreed. '
			. 'Check list_invoice_attachments first.';
	}

	public function inputSchema(): array {
		return [
			'type' => 'object',
			'properties' => [
				'invoice_id' => self::idSchema(),
				'file_name' => ['type' => 'string', 'minLength' => 1, 'maxLength' => 255, 'description' => 'File name with extension, e.g. "Leistungsnachweis.pdf".'],
				'content_base64' => ['type' => 'string', 'minLength' => 1, 'maxLength' => self::MAX_BASE64_LENGTH, 'description' => 'The file content as standard base64, without a data: prefix.'],
			],
			'required' => ['invoice_id', 'file_name', 'content_base64'],
			'additionalProperties' => false,
		];
	}

	protected function check(array $arguments): ?string {
		if (trim((string)($arguments['file_name'] ?? '')) === '') {
			return 'Not stored: file_name must not be empty.';
		}
		$content = (string)($arguments['content_base64'] ?? '');
		$compact = strlen($content) > self::MAX_BASE64_LENGTH ? null : self::compact($content);
		if ($compact === null || strlen($compact) > self::MAX_ENCODED_LENGTH) {
			return 'Not stored: a file may have at most ' . self::MAX_FILE_BYTES . ' bytes (' . intdiv(self::MAX_FILE_BYTES, 1048576) . ' MB). (error code: ' . ErrorCode::ATTACHMENT_TOO_LARGE . ')';
		}

		return self::isBase64($compact)
			? null
			: 'Not stored: content_base64 must be the file content as standard base64, without a data: prefix.';
	}

	protected function perform(AuthenticatedCaller $caller, array $arguments): array {
		$id = $arguments['invoice_id'];
		$bytes = base64_decode(self::compact((string)$arguments['content_base64']), true);
		if ($bytes === false || $bytes === '') {
			return [ToolResult::error('Not stored: content_base64 must be the file content as standard base64, without a data: prefix.'), null];
		}
		$path = $this->tempManager->getTemporaryFile();
		if ($path === false) {
			$this->logger->error('Rechnungswerk: MCP attachment upload found no temporary file', ['app' => Application::APP_ID, 'invoice' => $id]);

			return [ToolResult::error(self::FAILED), null];
		}
		try {
			if (@file_put_contents($path, $bytes) !== strlen($bytes)) {
				$this->logger->error('Rechnungswerk: MCP attachment upload could not write the temporary file', ['app' => Application::APP_ID, 'invoice' => $id]);

				return [ToolResult::error(self::FAILED), null];
			}
			unset($bytes);
			$entry = $this->access->addAttachment($caller->userId, $id, trim((string)$arguments['file_name']), $path);
		} catch (CodedException|AccessDenied $e) {
			throw $e;
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: MCP attachment upload failed', ['app' => Application::APP_ID, 'exception' => $e, 'invoice' => $id]);

			return [ToolResult::error(self::FAILED), null];
		} finally {
			if (is_file($path)) {
				unlink($path);
			}
		}

		return [ToolResult::ok(['invoice_id' => $id, 'attachment' => $this->presenter->attachment($entry)]), $id];
	}

	/** Modelle umbrechen Base64 gern in Zeilen. */
	private static function compact(string $content): string {
		return str_replace(["\r", "\n", "\t", ' '], '', $content);
	}

	private static function isBase64(string $content): bool {
		$body = rtrim($content, '=');
		$padding = strlen($content) - strlen($body);

		return $body !== ''
			&& $padding <= 2
			&& strlen($content) % 4 === 0
			&& strspn($body, self::BASE64_ALPHABET) === strlen($body);
	}
}
