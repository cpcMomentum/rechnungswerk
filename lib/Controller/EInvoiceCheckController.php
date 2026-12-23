<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Controller;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Exception\CodedException;
use OCA\Rechnungswerk\Exception\EInvoiceInspectionException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Service\EInvoice\EInvoiceInspector;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\UserRateLimit;
use OCP\AppFramework\Http\DataResponse;
use OCP\IL10N;
use OCP\IRequest;
use OCP\Util;
use Psr\Log\LoggerInterface;

/**
 * Pre-check of e-invoices: an uploaded third-party e-invoice or a
 * committed invoice of this app. Session only; uploads are read from the
 * temporary file and never stored.
 */
class EInvoiceCheckController extends Controller {
	private const MAX_SECONDS = 30;

	public function __construct(
		IRequest $request,
		private readonly ?string $userId,
		private readonly EInvoiceInspector $inspector,
		private readonly InvoiceService $invoiceService,
		private readonly PermissionService $permissions,
		private readonly IL10N $l10n,
		private readonly LoggerInterface $logger,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	#[NoAdminRequired]
	#[UserRateLimit(limit: 60, period: 3600)]
	public function check(): DataResponse {
		if (($rejection = $this->guardAccess()) !== null) {
			return $rejection;
		}
		$file = $this->request->getUploadedFile('file');
		if (!is_array($file)) {
			if ((int)$this->request->getHeader('Content-Length') > $this->serverUploadLimit()) {
				return $this->tooLarge($this->serverUploadLimit());
			}
			return $this->failMessage(ErrorCode::VALIDATION_FAILED, $this->l10n->t('Es wurde keine Datei übermittelt.'), Http::STATUS_BAD_REQUEST);
		}
		$error = (int)($file['error'] ?? UPLOAD_ERR_NO_FILE);
		if ($error === UPLOAD_ERR_INI_SIZE || $error === UPLOAD_ERR_FORM_SIZE) {
			return $this->tooLarge($this->serverUploadLimit());
		}
		$tmpName = (string)($file['tmp_name'] ?? '');
		if ($error !== UPLOAD_ERR_OK || $tmpName === '' || !$this->isUploadedTempFile($tmpName)) {
			return $this->failMessage(ErrorCode::VALIDATION_FAILED, $this->l10n->t('Die Datei ist nicht vollständig angekommen.'), Http::STATUS_BAD_REQUEST);
		}
		$size = @filesize($tmpName);
		if ($size === false || $size === 0) {
			return $this->failMessage(ErrorCode::VALIDATION_FAILED, $this->l10n->t('Die Datei ist leer.'), Http::STATUS_BAD_REQUEST);
		}
		if ($size > EInvoiceInspector::MAX_BYTES) {
			return $this->tooLarge(EInvoiceInspector::MAX_BYTES);
		}
		$content = @file_get_contents($tmpName);
		if ($content === false) {
			return $this->failMessage(ErrorCode::VALIDATION_FAILED, $this->l10n->t('Die Datei ist nicht vollständig angekommen.'), Http::STATUS_BAD_REQUEST);
		}

		$this->limitRuntime();
		try {
			return new DataResponse($this->inspector->inspect($content) + ['fileName' => basename((string)($file['name'] ?? ''))]);
		} catch (EInvoiceInspectionException $e) {
			return $this->fail($e, ErrorCode::EINVOICE_UNREADABLE, Http::STATUS_UNPROCESSABLE_ENTITY);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: E-Rechnungs-Prüfung fehlgeschlagen', ['exception' => $e]);
			return new DataResponse(['error' => $this->l10n->t('Die Prüfung ist fehlgeschlagen.')], Http::STATUS_INTERNAL_SERVER_ERROR);
		}
	}

	#[NoAdminRequired]
	#[UserRateLimit(limit: 60, period: 3600)]
	public function checkInvoice(int $id): DataResponse {
		if (($rejection = $this->guardAccess()) !== null) {
			return $rejection;
		}
		try {
			$pdf = $this->invoiceService->generatePdf($id);
			$this->limitRuntime();
			return new DataResponse($this->inspector->inspect($pdf['content']) + ['fileName' => $pdf['filename']]);
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::INVOICE_STATE_INVALID, Http::STATUS_CONFLICT);
		} catch (EInvoiceInspectionException $e) {
			return $this->fail($e, ErrorCode::EINVOICE_UNREADABLE, Http::STATUS_UNPROCESSABLE_ENTITY);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: E-Rechnungs-Prüfung fehlgeschlagen', ['invoice' => $id, 'exception' => $e]);
			return new DataResponse(['error' => $this->l10n->t('Die Prüfung ist fehlgeschlagen.')], Http::STATUS_INTERNAL_SERVER_ERROR);
		}
	}

	/** Seam for tests: Util::uploadLimit() needs the Nextcloud container. */
	protected function serverUploadLimit(): int {
		return (int)Util::uploadLimit();
	}

	/** Nextcloud allows an hour; a crafted file must not occupy a PHP worker that long. */
	protected function limitRuntime(): void {
		if (function_exists('set_time_limit')) {
			set_time_limit(self::MAX_SECONDS);
		}
	}

	/** Seam for tests: is_uploaded_file() is always false on the CLI. */
	protected function isUploadedTempFile(string $tmpName): bool {
		return is_uploaded_file($tmpName);
	}

	private function tooLarge(int $limit): DataResponse {
		return $this->failMessage(
			ErrorCode::EINVOICE_TOO_LARGE,
			$this->l10n->t('Die Datei überschreitet die Grenze von %s.', [Util::humanFileSize($limit)]),
			Http::STATUS_REQUEST_ENTITY_TOO_LARGE,
		);
	}

	private function guardAccess(): ?DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated', 'code' => ErrorCode::NOT_AUTHENTICATED], Http::STATUS_UNAUTHORIZED);
		}
		if (!$this->permissions->hasAccess($this->userId)) {
			return new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::FORBIDDEN], Http::STATUS_FORBIDDEN);
		}
		return null;
	}

	private function fail(CodedException $e, string $defaultCode, int $status): DataResponse {
		return $this->failMessage($e->getErrorCode() ?? $defaultCode, $e->getMessage(), $status);
	}

	private function failMessage(string $code, string $message, int $status): DataResponse {
		return new DataResponse(['error' => $message, 'code' => $code], $status);
	}
}
