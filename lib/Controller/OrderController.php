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
use OCA\Rechnungswerk\Service\OrderService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\DataResponse;
use OCP\IRequest;

/** Orders for session users only; API keys see their invoices but cannot reach orders. */
class OrderController extends Controller {

	private readonly ApiGuard $guard;

	public function __construct(
		IRequest $request,
		AuthContext $authContext,
		private readonly OrderService $orders,
		PermissionService $permissionService,
	) {
		parent::__construct(Application::APP_ID, $request);
		$this->guard = new ApiGuard($authContext, $permissionService);
	}

	#[NoAdminRequired]
	public function index(mixed $companyId = null): DataResponse {
		return $this->rejection(false) ?? $this->run(fn (): DataResponse => new DataResponse($this->orders->list($companyId)));
	}

	#[NoAdminRequired]
	public function show(int $id): DataResponse {
		return $this->rejection(false) ?? $this->run(fn (): DataResponse => new DataResponse($this->orders->get($id)));
	}

	#[NoAdminRequired]
	public function create(array $data = []): DataResponse {
		return $this->rejection(true) ?? $this->run(fn (): DataResponse => new DataResponse($this->orders->create((string)$this->guard->userId(), $data), Http::STATUS_CREATED));
	}

	#[NoAdminRequired]
	public function update(int $id, array $data = []): DataResponse {
		return $this->rejection(true) ?? $this->run(fn (): DataResponse => new DataResponse($this->orders->update($id, $data)));
	}

	#[NoAdminRequired]
	public function destroy(int $id): DataResponse {
		return $this->rejection(true) ?? $this->run(function () use ($id): DataResponse {
			$this->orders->delete($id);
			return new DataResponse(null, Http::STATUS_NO_CONTENT);
		});
	}

	#[NoAdminRequired]
	public function createAdvance(int $id, array $data = []): DataResponse {
		return $this->rejection(true) ?? $this->run(fn (): DataResponse => new DataResponse($this->orders->createAdvance($id, (string)$this->guard->userId(), $data), Http::STATUS_CREATED));
	}

	#[NoAdminRequired]
	public function createFinal(int $id): DataResponse {
		return $this->rejection(true) ?? $this->run(fn (): DataResponse => new DataResponse($this->orders->createFinal($id, (string)$this->guard->userId()), Http::STATUS_CREATED));
	}

	private function rejection(bool $edit): ?DataResponse {
		return $edit ? $this->guard->edit() : $this->guard->access();
	}

	/** @param callable(): DataResponse $action */
	private function run(callable $action): DataResponse {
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
			return $this->fail($e, ErrorCode::ORDER_NOT_FOUND, Http::STATUS_NOT_FOUND);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::ORDER_STATE_INVALID, Http::STATUS_CONFLICT);
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		}
	}

	private function fail(CodedException $e, string $defaultCode, int $status): DataResponse {
		return new DataResponse(['error' => $e->getMessage(), 'code' => $e->getErrorCode() ?? $defaultCode], $status);
	}
}
