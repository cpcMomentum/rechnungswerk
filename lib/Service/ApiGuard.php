<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Exception\ErrorCode;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\DataResponse;

/**
 * The one access check for endpoints that accept API keys: a key passes only with the named scope,
 * an endpoint without a scope is closed to keys; session users are checked against the app permissions.
 */
class ApiGuard {

	public function __construct(
		private readonly AuthContext $authContext,
		private readonly PermissionService $permissionService,
	) {
	}

	/** Session user or key owner, the identity the request acts as. */
	public function userId(): ?string {
		return $this->authContext->getUserId();
	}

	public function access(?string $scope = null): ?DataResponse {
		return $this->check($scope, edit: false);
	}

	public function edit(?string $scope = null): ?DataResponse {
		return $this->check($scope, edit: true);
	}

	/** A further right a key needs for part of a request; session users are covered by app permissions. */
	public function alsoRequire(string $scope): ?DataResponse {
		if ($this->authContext->isMachine() && !$this->authContext->hasScope($scope)) {
			return new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::SCOPE_MISSING], Http::STATUS_FORBIDDEN);
		}
		return null;
	}

	private function check(?string $scope, bool $edit): ?DataResponse {
		$userId = $this->authContext->getUserId();
		if ($userId === null) {
			$rejection = $this->authContext->rejection();
			if ($rejection !== null) {
				return new DataResponse(
					['error' => $rejection['message'], 'code' => $rejection['error']],
					$rejection['status'],
					$rejection['retryAfter'] > 0 ? ['Retry-After' => (string)$rejection['retryAfter']] : []
				);
			}
			return new DataResponse(['error' => 'Not authenticated', 'code' => ErrorCode::NOT_AUTHENTICATED], Http::STATUS_UNAUTHORIZED);
		}
		if ($this->authContext->isMachine()) {
			$allowed = $scope !== null
				&& $this->authContext->hasScope($scope)
				&& (!$edit || $this->permissionService->canEdit($userId));
			return $allowed ? null : new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::SCOPE_MISSING], Http::STATUS_FORBIDDEN);
		}
		$permitted = $edit ? $this->permissionService->canEdit($userId) : $this->permissionService->hasAccess($userId);
		return $permitted ? null : new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::FORBIDDEN], Http::STATUS_FORBIDDEN);
	}
}
