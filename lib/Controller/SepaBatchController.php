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
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\SepaBatchService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\AppFramework\Http\DataDownloadResponse;
use OCP\AppFramework\Http\DataResponse;
use OCP\AppFramework\Http\Response;
use OCP\IRequest;

/** SEPA batch files, for signed-in users only. Only a new file needs the WerkPlus license; open ones can always be finished. */
class SepaBatchController extends Controller {

	public function __construct(
		IRequest $request,
		private readonly ?string $userId,
		private readonly SepaBatchService $service,
		private readonly PermissionService $permissionService,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	#[NoAdminRequired]
	public function due(string $until = '', mixed $companyId = null): DataResponse {
		if (($r = $this->guard(false)) !== null) {
			return $r;
		}
		return $this->run(fn () => new DataResponse($this->service->due($until === '' ? null : $until, $companyId)));
	}

	#[NoAdminRequired]
	public function index(mixed $companyId = null): DataResponse {
		if (($r = $this->guard(false)) !== null) {
			return $r;
		}
		return $this->run(fn () => new DataResponse($this->service->list($companyId)));
	}

	#[NoAdminRequired]
	public function show(int $id): DataResponse {
		if (($r = $this->guard(false)) !== null) {
			return $r;
		}
		return $this->run(fn () => new DataResponse($this->service->get($id)));
	}

	/** @param array<string, mixed> $data */
	#[NoAdminRequired]
	public function create(array $data = []): DataResponse {
		if (($r = $this->guard(true)) !== null) {
			return $r;
		}
		$ids = is_array($data['invoiceIds'] ?? null) ? $data['invoiceIds'] : [];
		$scheme = is_string($data['scheme'] ?? null) ? $data['scheme'] : '';
		return $this->run(fn () => new DataResponse($this->service->create($ids, $scheme, (string)$this->userId, $data['companyId'] ?? null), Http::STATUS_CREATED));
	}

	// Anchor download: browsers send no CSRF header on it. Read-only and access-checked below.
	#[NoAdminRequired]
	#[NoCSRFRequired]
	public function xml(int $id): Response {
		if (($r = $this->guard(false)) !== null) {
			return $r;
		}
		return $this->run(function () use ($id): Response {
			$file = $this->service->file($id);
			$response = new DataDownloadResponse($file['content'], $file['filename'], 'application/xml; charset=utf-8');
			$response->addHeader('Cache-Control', 'no-store');
			return $response;
		});
	}

	#[NoAdminRequired]
	public function submit(int $id): DataResponse {
		if (($r = $this->guard(true)) !== null) {
			return $r;
		}
		return $this->run(fn () => new DataResponse($this->service->submit($id, (string)$this->userId)));
	}

	#[NoAdminRequired]
	public function discard(int $id): DataResponse {
		if (($r = $this->guard(true)) !== null) {
			return $r;
		}
		return $this->run(fn () => new DataResponse($this->service->discard($id, (string)$this->userId)));
	}

	/** @param array<string, mixed> $data */
	#[NoAdminRequired]
	public function returnDebit(int $id, array $data = []): DataResponse {
		if (($r = $this->guard(true)) !== null) {
			return $r;
		}
		return $this->run(fn () => new DataResponse($this->service->recordReturn($id, $data['reason'] ?? null, (string)$this->userId)));
	}

	private function guard(bool $edit): ?DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated', 'code' => ErrorCode::NOT_AUTHENTICATED], Http::STATUS_UNAUTHORIZED);
		}
		$allowed = $edit ? $this->permissionService->canEdit($this->userId) : $this->permissionService->hasAccess($this->userId);
		return $allowed ? null : new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::FORBIDDEN], Http::STATUS_FORBIDDEN);
	}

	/** @param callable(): Response $action */
	private function run(callable $action): Response {
		try {
			return $action();
		} catch (FeatureLockedException $e) {
			return new DataResponse([
				'error' => $e->getMessage(),
				'code' => $e->getErrorCode(),
				'feature' => $e->getFeature(),
				'werkplusLimit' => true,
			], Http::STATUS_FORBIDDEN);
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::SEPA_BATCH_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			$status = $e->getErrorCode() === ErrorCode::SEPA_FILE_INTEGRITY ? Http::STATUS_INTERNAL_SERVER_ERROR : Http::STATUS_CONFLICT;
			return $this->fail($e, ErrorCode::SEPA_BATCH_STATE_INVALID, $status);
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		}
	}

	private function fail(CodedException $e, string $defaultCode, int $status): DataResponse {
		return new DataResponse(['error' => $e->getMessage(), 'code' => $e->getErrorCode() ?? $defaultCode], $status);
	}
}
