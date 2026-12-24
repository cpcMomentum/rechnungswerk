<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Controller;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\CompanyService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\DataResponse;
use OCP\IRequest;

/** Everyone with access sees the companies, app admins manage them. */
class CompanyController extends Controller {

	public function __construct(
		IRequest $request,
		private readonly ?string $userId,
		private readonly CompanyService $companies,
		private readonly PermissionService $permissions,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	#[NoAdminRequired]
	public function index(): DataResponse {
		return $this->rejection(false) ?? new DataResponse($this->companies->list());
	}

	#[NoAdminRequired]
	public function create(array $data = []): DataResponse {
		return $this->rejection(true) ?? $this->run(fn (): DataResponse => new DataResponse($this->companies->create($data['name'] ?? null), Http::STATUS_CREATED));
	}

	#[NoAdminRequired]
	public function archive(int $id, bool $archived = true): DataResponse {
		return $this->rejection(true) ?? $this->run(fn (): DataResponse => new DataResponse($this->companies->setArchived($id, $archived)));
	}

	private function rejection(bool $admin): ?DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated', 'code' => ErrorCode::NOT_AUTHENTICATED], Http::STATUS_UNAUTHORIZED);
		}
		$allowed = $admin ? $this->permissions->isAdmin($this->userId) : $this->permissions->hasAccess($this->userId);
		return $allowed ? null : new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::FORBIDDEN], Http::STATUS_FORBIDDEN);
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
		} catch (ValidationException $e) {
			return new DataResponse(['error' => $e->getMessage(), 'code' => ErrorCode::VALIDATION_FAILED], Http::STATUS_BAD_REQUEST);
		} catch (IllegalStateException $e) {
			return new DataResponse(['error' => $e->getMessage(), 'code' => ErrorCode::COMPANY_STATE_INVALID], Http::STATUS_CONFLICT);
		}
	}
}
