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
use OCA\Rechnungswerk\Service\ApiGuard;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\RecurringService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\PublicPage;
use OCP\AppFramework\Http\DataResponse;
use OCP\IRequest;

/** Series and their templates for session users and API keys with recurring:* scopes. */
class RecurringController extends Controller {

	private readonly ApiGuard $guard;

	public function __construct(
		IRequest $request,
		private readonly AuthContext $authContext,
		private readonly RecurringService $recurringService,
		PermissionService $permissionService,
	) {
		parent::__construct(Application::APP_ID, $request);
		$this->guard = new ApiGuard($authContext, $permissionService);
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function index(): DataResponse {
		if (($r = $this->guard->access('recurring:read')) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->recurringService->list([
				'status' => $this->request->getParam('status'),
				'customerId' => $this->request->getParam('customerId'),
				'limit' => $this->request->getParam('limit'),
				'offset' => $this->request->getParam('offset'),
			]));
		} catch (FeatureLockedException $e) {
			return $this->locked($e);
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function show(int $id): DataResponse {
		if (($r = $this->guard->access('recurring:read')) !== null) {
			return $r;
		}
		return $this->run(fn (): DataResponse => new DataResponse($this->recurringService->get($id)));
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function create(array $data = []): DataResponse {
		if (($r = $this->guard->edit('recurring:write')) !== null) {
			return $r;
		}
		if ($this->hasFromInvoice($data) && ($r = $this->guard->alsoRequire('invoices:read')) !== null) {
			return $r;
		}
		try {
			$result = $this->recurringService->create(
				(string)$this->guard->userId(),
				$data,
				$this->authContext->getApiKeyId(),
				$this->request->getHeader('Idempotency-Key'),
			);
			return new DataResponse($result['series'], $result['created'] ? Http::STATUS_CREATED : Http::STATUS_OK);
		} catch (FeatureLockedException $e) {
			return $this->locked($e);
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		} catch (NotFoundException $e) {
			$defaultCode = $this->hasFromInvoice($data) ? ErrorCode::INVOICE_NOT_FOUND : ErrorCode::RECURRING_NOT_FOUND;
			return $this->fail($e, $defaultCode, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::RECURRING_STATE_INVALID, Http::STATUS_CONFLICT);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function update(int $id, array $data = []): DataResponse {
		if (($r = $this->guard->edit('recurring:write')) !== null) {
			return $r;
		}
		return $this->run(fn (): DataResponse => new DataResponse($this->recurringService->update(
			$id,
			$data,
			$this->apiKeyId(),
		)));
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function destroy(int $id): DataResponse {
		if (($r = $this->guard->edit('recurring:write')) !== null) {
			return $r;
		}
		return $this->run(function () use ($id): DataResponse {
			$this->recurringService->destroy($id, $this->apiKeyId());
			return new DataResponse(null, Http::STATUS_NO_CONTENT);
		});
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function pause(int $id): DataResponse {
		if (($r = $this->guard->edit('recurring:write')) !== null) {
			return $r;
		}
		return $this->run(fn (): DataResponse => new DataResponse($this->recurringService->pause($id, $this->apiKeyId())));
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function resume(int $id, array $data = []): DataResponse {
		if (($r = $this->guard->edit('recurring:write')) !== null) {
			return $r;
		}
		return $this->run(fn (): DataResponse => new DataResponse($this->recurringService->resume(
			$id,
			(string)$this->guard->userId(),
			$data['catchUp'] ?? false,
			$this->apiKeyId(),
		)));
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function end(int $id): DataResponse {
		if (($r = $this->guard->edit('recurring:write')) !== null) {
			return $r;
		}
		return $this->run(fn (): DataResponse => new DataResponse($this->recurringService->end($id, $this->apiKeyId())));
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function preview(int $id): DataResponse {
		if (($r = $this->guard->access('recurring:read')) !== null) {
			return $r;
		}
		return $this->run(fn (): DataResponse => new DataResponse($this->recurringService->preview($id)));
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function runs(int $id): DataResponse {
		if (($r = $this->guard->access('recurring:read')) !== null) {
			return $r;
		}
		return $this->run(fn (): DataResponse => new DataResponse($this->recurringService->runs($id, [
			'limit' => $this->request->getParam('limit'),
			'offset' => $this->request->getParam('offset'),
		])));
	}

	/** @param array<string, mixed> $data */
	private function hasFromInvoice(array $data): bool {
		return array_key_exists('fromInvoiceId', $data)
			&& $data['fromInvoiceId'] !== null
			&& $data['fromInvoiceId'] !== '';
	}

	private function apiKeyId(): ?int {
		return $this->authContext->isMachine() ? $this->authContext->getApiKeyId() : null;
	}

	/** @param callable(): DataResponse $action */
	private function run(callable $action): DataResponse {
		try {
			return $action();
		} catch (FeatureLockedException $e) {
			return $this->locked($e);
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::RECURRING_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::RECURRING_STATE_INVALID, Http::STATUS_CONFLICT);
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		}
	}

	private function locked(FeatureLockedException $e): DataResponse {
		return new DataResponse([
			'error' => $e->getMessage(),
			'code' => $e->getErrorCode(),
			'feature' => $e->getFeature(),
			'werkplusLimit' => true,
		], Http::STATUS_FORBIDDEN);
	}

	private function fail(CodedException $e, string $defaultCode, int $status): DataResponse {
		return new DataResponse(['error' => $e->getMessage(), 'code' => $e->getErrorCode() ?? $defaultCode], $status);
	}
}
