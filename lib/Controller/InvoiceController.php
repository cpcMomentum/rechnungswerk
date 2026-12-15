<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Controller;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Exception\AttachmentReadException;
use OCA\Rechnungswerk\Exception\CodedException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\AppFramework\Http\Attribute\PublicPage;
use OCP\AppFramework\Http\ContentSecurityPolicy;
use OCP\AppFramework\Http\DataDisplayResponse;
use OCP\AppFramework\Http\DataDownloadResponse;
use OCP\AppFramework\Http\DataResponse;
use OCP\AppFramework\Http\Response;
use OCP\IRequest;
use Psr\Log\LoggerInterface;

class InvoiceController extends Controller {

	public function __construct(
		IRequest $request,
		private readonly AuthContext $authContext,
		private readonly InvoiceService $invoiceService,
		private readonly PermissionService $permissionService,
		private readonly LoggerInterface $logger,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function index(): DataResponse {
		if (($r = $this->guardAccess('invoices:read')) !== null) {
			return $r;
		}
		try {
			// Ueber getParam statt typisierter Argumente: ein Array-Wert (?status[]=x) waere sonst ein TypeError.
			$query = [];
			foreach (InvoiceService::LIST_FILTERS as $name) {
				$query[$name] = $this->request->getParam($name);
			}
			return new DataResponse(
				$this->invoiceService->list($query),
				Http::STATUS_OK,
				['X-Total-Count' => (string)$this->invoiceService->count($query)],
			);
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function openSummary(): DataResponse {
		if (($r = $this->guardAccess('invoices:read')) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->invoiceService->openSummary(['customerId' => $this->request->getParam('customerId')]));
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function show(int $id): DataResponse {
		if (($r = $this->guardAccess('invoices:read')) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->invoiceService->get($id));
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function create(array $data = []): DataResponse {
		if (($r = $this->guardEdit('invoices:create')) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->invoiceService->create(
				$this->actingUserId(),
				$data,
				$this->authContext->getApiKeyId(),
				$this->request->getHeader('Idempotency-Key'),
			), Http::STATUS_CREATED);
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		}
	}

	#[NoAdminRequired]
	public function update(int $id, array $data = []): DataResponse {
		if (($r = $this->guardEdit()) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->invoiceService->updateInvoice($id, $data));
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::INVOICE_STATE_INVALID, Http::STATUS_CONFLICT);
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function destroy(int $id): DataResponse {
		if (($r = $this->guardEdit('invoices:delete')) !== null) {
			return $r;
		}
		try {
			$this->invoiceService->deleteInvoice($id, $this->authContext->getApiKeyId());
			return new DataResponse(null, Http::STATUS_NO_CONTENT);
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::INVOICE_STATE_INVALID, Http::STATUS_CONFLICT);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function commit(int $id): DataResponse {
		if (($r = $this->guardEdit('invoices:commit')) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->invoiceService->commit($id));
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::INVOICE_STATE_INVALID, Http::STATUS_CONFLICT);
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		}
	}

	// GET download triggered via an <a download> click; browsers do not attach
	// custom request headers (including CSRF tokens) on anchor navigations.
	// Safe: read-only, access-gated below, authenticated session required.
	#[PublicPage]
	#[NoAdminRequired]
	#[NoCSRFRequired]
	public function download(int $id): Response {
		if (($r = $this->guardAccess('invoices:pdf')) !== null) {
			return $r;
		}
		try {
			$pdf = $this->invoiceService->generatePdf($id);
			return new DataDownloadResponse($pdf['content'], $pdf['filename'], 'application/pdf');
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::INVOICE_STATE_INVALID, Http::STATUS_CONFLICT);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: PDF generation failed', ['exception' => $e, 'invoice' => $id]);
			return new DataResponse(['error' => 'Die PDF-Erzeugung ist fehlgeschlagen.', 'code' => ErrorCode::PDF_GENERATION_FAILED], Http::STATUS_INTERNAL_SERVER_ERROR);
		}
	}

	// GET rendered inline inside the preview dialog's <iframe>; iframe
	// navigations cannot carry custom request headers (CSRF token) either.
	// Safe: read-only, access-gated below, authenticated session required.
	#[NoAdminRequired]
	#[NoCSRFRequired]
	public function preview(int $id): Response {
		if (($r = $this->guardAccess()) !== null) {
			return $r;
		}
		try {
			$pdf = $this->invoiceService->generatePreviewPdf($id);
			$response = new DataDisplayResponse($pdf['content'], Http::STATUS_OK, ['Content-Type' => 'application/pdf']);
			// The default CSP ships frame-ancestors 'none', which blocks the
			// preview dialog's same-origin <iframe>. Relax exactly that.
			$csp = new ContentSecurityPolicy();
			$csp->addAllowedFrameAncestorDomain("'self'");
			$response->setContentSecurityPolicy($csp);
			return $response;
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::INVOICE_STATE_INVALID, Http::STATUS_CONFLICT);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: preview PDF generation failed', ['exception' => $e, 'invoice' => $id]);
			return new DataResponse(['error' => 'Die PDF-Erzeugung ist fehlgeschlagen.', 'code' => ErrorCode::PDF_GENERATION_FAILED], Http::STATUS_INTERNAL_SERVER_ERROR);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function send(int $id, string $to = '', string $subject = '', string $body = ''): DataResponse {
		if (($r = $this->guardEdit('invoices:send')) !== null) {
			return $r;
		}
		try {
			$attachments = $this->invoiceService->sendToCustomer($id, $to, $subject, $body);
			return new DataResponse(['sent' => true, 'attachments' => $attachments]);
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::INVOICE_STATE_INVALID, Http::STATUS_CONFLICT);
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		} catch (AttachmentReadException $e) {
			// Ein Anhang war nicht lesbar — es wurde bewusst nichts versendet.
			return $this->fail($e, ErrorCode::MAIL_SEND_FAILED, Http::STATUS_INTERNAL_SERVER_ERROR);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: invoice mail failed', ['exception' => $e, 'invoice' => $id]);
			return new DataResponse(['error' => 'Der Versand ist fehlgeschlagen.', 'code' => ErrorCode::MAIL_SEND_FAILED], Http::STATUS_INTERNAL_SERVER_ERROR);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function sendToDatev(int $id): DataResponse {
		if (($r = $this->guardEdit('invoices:send')) !== null) {
			return $r;
		}
		try {
			$sent = $this->invoiceService->resendToDatev($id);
			return new DataResponse(['sent' => $sent]);
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::INVOICE_STATE_INVALID, Http::STATUS_CONFLICT);
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: DATEV mail failed', ['exception' => $e, 'invoice' => $id]);
			return new DataResponse(['error' => 'Der DATEV-Versand ist fehlgeschlagen.', 'code' => ErrorCode::MAIL_SEND_FAILED], Http::STATUS_INTERNAL_SERVER_ERROR);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function cancel(int $id): DataResponse {
		if (($r = $this->guardEdit('invoices:cancel')) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->invoiceService->cancel($id, $this->actingUserId()));
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::INVOICE_STATE_INVALID, Http::STATUS_CONFLICT);
		} catch (ValidationException $e) {
			// Wie beim Festschreiben: fehlt der Firmenname, ist das eine Angabe,
			// die der Nutzer nachholen kann (#313) — kein Serverfehler.
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		}
	}

	#[NoAdminRequired]
	public function duplicate(int $id): DataResponse {
		if (($r = $this->guardEdit()) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->invoiceService->duplicate($id, $this->actingUserId()), Http::STATUS_CREATED);
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::INVOICE_STATE_INVALID, Http::STATUS_CONFLICT);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function markPaid(int $id, ?string $date = null): DataResponse {
		if (($r = $this->guardEdit('invoices:pay')) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->invoiceService->markPaid($id, $date));
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::INVOICE_STATE_INVALID, Http::STATUS_CONFLICT);
		}
	}

	#[NoAdminRequired]
	public function markUnpaid(int $id): DataResponse {
		if (($r = $this->guardEdit()) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->invoiceService->markUnpaid($id));
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::INVOICE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::INVOICE_STATE_INVALID, Http::STATUS_CONFLICT);
		}
	}

	private function guardAccess(?string $scope = null): ?DataResponse {
		$userId = $this->actingUserId();
		if ($userId === null) {
			if (($rejection = $this->authContext->rejection()) !== null) {
				return new DataResponse(
					['error' => $rejection['message'], 'code' => $rejection['error']],
					$rejection['status'],
					$rejection['retryAfter'] > 0 ? ['Retry-After' => (string)$rejection['retryAfter']] : []
				);
			}
			return new DataResponse(['error' => 'Not authenticated', 'code' => ErrorCode::NOT_AUTHENTICATED], Http::STATUS_UNAUTHORIZED);
		}
		if ($this->authContext->isMachine()) {
			if ($scope !== null && $this->authContext->hasScope($scope)) {
				return null;
			}
			return new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::SCOPE_MISSING], Http::STATUS_FORBIDDEN);
		}
		if (!$this->permissionService->hasAccess($userId)) {
			return new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::FORBIDDEN], Http::STATUS_FORBIDDEN);
		}
		return null;
	}

	private function guardEdit(?string $scope = null): ?DataResponse {
		$userId = $this->actingUserId();
		if ($userId === null) {
			if (($rejection = $this->authContext->rejection()) !== null) {
				return new DataResponse(
					['error' => $rejection['message'], 'code' => $rejection['error']],
					$rejection['status'],
					$rejection['retryAfter'] > 0 ? ['Retry-After' => (string)$rejection['retryAfter']] : []
				);
			}
			return new DataResponse(['error' => 'Not authenticated', 'code' => ErrorCode::NOT_AUTHENTICATED], Http::STATUS_UNAUTHORIZED);
		}
		if ($this->authContext->isMachine()) {
			if ($scope !== null && $this->authContext->hasScope($scope) && $this->permissionService->canEdit($userId)) {
				return null;
			}
			return new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::SCOPE_MISSING], Http::STATUS_FORBIDDEN);
		}
		if (!$this->permissionService->canEdit($userId)) {
			return new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::FORBIDDEN], Http::STATUS_FORBIDDEN);
		}
		return null;
	}

	private function fail(CodedException $e, string $defaultCode, int $status): DataResponse {
		return new DataResponse(['error' => $e->getMessage(), 'code' => $e->getErrorCode() ?? $defaultCode], $status);
	}

	/** Session user or key owner — the identity every invoice operation acts as. */
	private function actingUserId(): ?string {
		return $this->authContext->getUserId();
	}
}
