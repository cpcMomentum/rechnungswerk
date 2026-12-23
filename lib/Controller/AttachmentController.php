<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Controller;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Exception\CodedException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\RecurringService;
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
 * Anhänge für den Kundenversand, je Beleg (Rechnung oder Angebot) oder Serie.
 *
 * Nur mit Sitzung erreichbar (kein #[PublicPage]); Maschinenzugang ist ein
 * Folgethema. Löschen per ?name= statt Pfadsegment: Endungen wie foto.png
 * würden in Proxies sonst als statische Dateien abgefangen.
 */
class AttachmentController extends Controller {

	private const CODE_STATUS = [
		ErrorCode::NOT_AUTHENTICATED => Http::STATUS_UNAUTHORIZED,
		ErrorCode::FORBIDDEN => Http::STATUS_FORBIDDEN,
		ErrorCode::SCOPE_MISSING => Http::STATUS_FORBIDDEN,
		ErrorCode::INVOICE_NOT_FOUND => Http::STATUS_NOT_FOUND,
		ErrorCode::RECURRING_NOT_FOUND => Http::STATUS_NOT_FOUND,
		ErrorCode::RECURRING_STATE_INVALID => Http::STATUS_CONFLICT,
		ErrorCode::RECURRING_FEATURE_LOCKED => Http::STATUS_FORBIDDEN,
		ErrorCode::ATTACHMENT_NOT_FOUND => Http::STATUS_NOT_FOUND,
		ErrorCode::VALIDATION_FAILED => Http::STATUS_BAD_REQUEST,
		ErrorCode::ATTACHMENT_EXISTS => Http::STATUS_CONFLICT,
		ErrorCode::ATTACHMENT_LIMIT_REACHED => Http::STATUS_CONFLICT,
		ErrorCode::ATTACHMENT_TOO_LARGE => Http::STATUS_REQUEST_ENTITY_TOO_LARGE,
		ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED => Http::STATUS_UNSUPPORTED_MEDIA_TYPE,
	];

	public function __construct(
		IRequest $request,
		private readonly ?string $userId,
		private readonly AttachmentService $attachments,
		private readonly PermissionService $permissions,
		private readonly IL10N $l10n,
		private readonly LoggerInterface $logger,
		private readonly RecurringService $recurring,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	#[NoAdminRequired]
	public function indexInvoice(int $id): DataResponse {
		return $this->index(AttachmentService::KIND_INVOICE, $id);
	}

	#[NoAdminRequired]
	public function indexQuote(int $id): DataResponse {
		return $this->index(AttachmentService::KIND_QUOTE, $id);
	}

	#[NoAdminRequired]
	#[UserRateLimit(limit: 60, period: 3600)]
	public function uploadInvoice(int $id): DataResponse {
		return $this->upload(AttachmentService::KIND_INVOICE, $id);
	}

	#[NoAdminRequired]
	#[UserRateLimit(limit: 60, period: 3600)]
	public function uploadQuote(int $id): DataResponse {
		return $this->upload(AttachmentService::KIND_QUOTE, $id);
	}

	#[NoAdminRequired]
	public function destroyInvoice(int $id, string $name = ''): DataResponse {
		return $this->destroy(AttachmentService::KIND_INVOICE, $id, $name);
	}

	#[NoAdminRequired]
	public function destroyQuote(int $id, string $name = ''): DataResponse {
		return $this->destroy(AttachmentService::KIND_QUOTE, $id, $name);
	}

	#[NoAdminRequired]
	public function indexRecurring(int $id): DataResponse {
		return $this->index(AttachmentService::KIND_RECURRING, $id);
	}

	#[NoAdminRequired]
	#[UserRateLimit(limit: 60, period: 3600)]
	public function uploadRecurring(int $id): DataResponse {
		return $this->upload(AttachmentService::KIND_RECURRING, $id);
	}

	#[NoAdminRequired]
	public function destroyRecurring(int $id, string $name = ''): DataResponse {
		return $this->destroy(AttachmentService::KIND_RECURRING, $id, $name);
	}

	/** Series are addressed by their own id, their files belong to the template. */
	private function documentId(string $kind, int $id, bool $write): int {
		if ($kind !== AttachmentService::KIND_RECURRING) {
			return $id;
		}
		return $write ? $this->recurring->claimTemplateForSession($id) : $this->recurring->templateId($id);
	}

	private function index(string $kind, int $id): DataResponse {
		if (($rejection = $this->guardAccess()) !== null) {
			return $rejection;
		}
		try {
			return new DataResponse([
				'attachments' => $this->attachments->list($kind, $this->documentId($kind, $id, false)),
				'limits' => $this->attachments->limits(),
			]);
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: Anhang-Liste fehlgeschlagen', ['document' => $id, 'exception' => $e]);
			return new DataResponse(['error' => $this->l10n->t('Die Anhänge konnten nicht geladen werden.')], Http::STATUS_INTERNAL_SERVER_ERROR);
		}
	}

	private function upload(string $kind, int $id): DataResponse {
		if (($rejection = $this->guardEdit()) !== null) {
			return $rejection;
		}
		$file = $this->request->getUploadedFile('file');
		if (!is_array($file)) {
			// PHP verwirft $_FILES, wenn die Anfrage größer als post_max_size war;
			// eine kleine Anfrage ohne Datei-Feld war fehlbenannt oder leer.
			if ((int)$this->request->getHeader('Content-Length') > $this->serverUploadLimit()) {
				return $this->serverLimitExceeded();
			}
			return $this->failMessage(ErrorCode::VALIDATION_FAILED, $this->l10n->t('Es wurde keine Datei übermittelt.'), Http::STATUS_BAD_REQUEST);
		}
		$error = (int)($file['error'] ?? UPLOAD_ERR_NO_FILE);
		if ($error === UPLOAD_ERR_INI_SIZE || $error === UPLOAD_ERR_FORM_SIZE) {
			return $this->serverLimitExceeded();
		}
		if ($error !== UPLOAD_ERR_OK) {
			return $this->failMessage(ErrorCode::VALIDATION_FAILED, $this->l10n->t('Die Datei ist nicht vollständig angekommen.'), Http::STATUS_BAD_REQUEST);
		}
		$tmpName = (string)($file['tmp_name'] ?? '');
		if ($tmpName === '' || !$this->isUploadedTempFile($tmpName)) {
			return $this->failMessage(ErrorCode::VALIDATION_FAILED, $this->l10n->t('Die Datei ist nicht vollständig angekommen.'), Http::STATUS_BAD_REQUEST);
		}
		// Gemessen wird die echte Temp-Datei, nicht die Client-Angabe.
		$size = @filesize($tmpName);
		if ($size === false) {
			return $this->failMessage(ErrorCode::VALIDATION_FAILED, $this->l10n->t('Die Datei ist nicht vollständig angekommen.'), Http::STATUS_BAD_REQUEST);
		}
		if ($size === 0) {
			return $this->failMessage(ErrorCode::VALIDATION_FAILED, $this->l10n->t('Die Datei ist leer.'), Http::STATUS_BAD_REQUEST);
		}
		if ($size > AttachmentService::MAX_FILE_BYTES) {
			return $this->failMessage(
				ErrorCode::ATTACHMENT_TOO_LARGE,
				$this->l10n->t('Die Datei überschreitet die Grenze von %s.', [Util::humanFileSize(AttachmentService::MAX_FILE_BYTES)]),
				Http::STATUS_REQUEST_ENTITY_TOO_LARGE,
			);
		}
		try {
			return new DataResponse($this->attachments->add($kind, $this->documentId($kind, $id, true), (string)($file['name'] ?? ''), $tmpName), Http::STATUS_CREATED);
		} catch (CodedException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: Anhang-Upload fehlgeschlagen', ['document' => $id, 'exception' => $e]);
			return new DataResponse(['error' => $this->l10n->t('Das Hochladen ist fehlgeschlagen.')], Http::STATUS_INTERNAL_SERVER_ERROR);
		}
	}

	private function destroy(string $kind, int $id, string $name): DataResponse {
		if (($rejection = $this->guardEdit()) !== null) {
			return $rejection;
		}
		if (trim($name) === '') {
			return $this->failMessage(ErrorCode::VALIDATION_FAILED, $this->l10n->t('Es wurde kein Dateiname übermittelt.'), Http::STATUS_BAD_REQUEST);
		}
		try {
			$this->attachments->remove($kind, $this->documentId($kind, $id, true), $name);
			return new DataResponse(null, Http::STATUS_NO_CONTENT);
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::ATTACHMENT_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (CodedException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: Anhang-Löschen fehlgeschlagen', ['document' => $id, 'exception' => $e]);
			return new DataResponse(['error' => $this->l10n->t('Das Löschen ist fehlgeschlagen.')], Http::STATUS_INTERNAL_SERVER_ERROR);
		}
	}

	private function serverLimitExceeded(): DataResponse {
		return $this->failMessage(
			ErrorCode::ATTACHMENT_TOO_LARGE,
			$this->l10n->t('Die Datei überschreitet die Grenze des Servers von %s.', [Util::humanFileSize($this->serverUploadLimit())]),
			Http::STATUS_REQUEST_ENTITY_TOO_LARGE,
		);
	}

	/** Seam für Tests: Util::uploadLimit() braucht den NC-Container (IniGetWrapper). */
	protected function serverUploadLimit(): int {
		return (int)Util::uploadLimit();
	}

	/** Seam für Tests: is_uploaded_file() liefert in der CLI immer false. */
	protected function isUploadedTempFile(string $tmpName): bool {
		return is_uploaded_file($tmpName);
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

	private function guardEdit(): ?DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated', 'code' => ErrorCode::NOT_AUTHENTICATED], Http::STATUS_UNAUTHORIZED);
		}
		if (!$this->permissions->canEdit($this->userId)) {
			return new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::FORBIDDEN], Http::STATUS_FORBIDDEN);
		}
		return null;
	}

	private function fail(CodedException $e, string $defaultCode, int $defaultStatus): DataResponse {
		return $this->failMessage($e->getErrorCode() ?? $defaultCode, $e->getMessage(), $defaultStatus);
	}

	private function failMessage(string $code, string $message, int $status): DataResponse {
		return new DataResponse(['error' => $message, 'code' => $code], self::CODE_STATUS[$code] ?? $status);
	}
}