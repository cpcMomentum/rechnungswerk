<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Controller;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\CompanyChoice;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\SettingsService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\DataResponse;
use OCP\IL10N;
use OCP\IRequest;

class AuditController extends Controller {

	public function __construct(
		IRequest $request,
		private readonly ?string $userId,
		private readonly AuditService $auditService,
		private readonly PermissionService $permissionService,
		private readonly SettingsService $settingsService,
		private readonly IL10N $l10n,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	#[NoAdminRequired]
	public function index(string $number = '', int $limit = 50, int $offset = 0, mixed $companyId = null): DataResponse {
		if (($r = $this->guardAccess()) !== null) {
			return $r;
		}
		try {
			$company = CompanyChoice::of($companyId, $this->settingsService, $this->l10n);
		} catch (ValidationException $e) {
			return new DataResponse(['error' => $e->getMessage(), 'code' => ErrorCode::VALIDATION_FAILED], Http::STATUS_BAD_REQUEST);
		}
		return new DataResponse($this->auditService->list((int)$company->getId(), trim($number), $limit, $offset));
	}

	#[NoAdminRequired]
	public function document(int $id, string $type = ''): DataResponse {
		if (($r = $this->guardAccess()) !== null) {
			return $r;
		}
		$type = trim($type);
		if ($type === '') {
			return new DataResponse([
				'error' => $this->l10n->t('Bitte den Dokumenttyp angeben.'),
				'code' => ErrorCode::VALIDATION_FAILED,
			], Http::STATUS_BAD_REQUEST);
		}
		return new DataResponse($this->auditService->forDocument($id, $type));
	}

	private function guardAccess(): ?DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated'], Http::STATUS_UNAUTHORIZED);
		}
		if (!$this->permissionService->hasAccess($this->userId)) {
			return new DataResponse(['error' => 'Forbidden'], Http::STATUS_FORBIDDEN);
		}
		return null;
	}
}
