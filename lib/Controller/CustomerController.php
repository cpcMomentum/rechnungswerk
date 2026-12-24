<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Controller;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\CompanyChoice;
use OCA\Rechnungswerk\Service\CustomerService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\SettingsService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\DataResponse;
use OCP\IL10N;
use OCP\IRequest;

class CustomerController extends Controller {

	public function __construct(
		IRequest $request,
		private readonly ?string $userId,
		private readonly CustomerService $customerService,
		private readonly InvoiceMapper $invoiceMapper,
		private readonly PermissionService $permissionService,
		private readonly SettingsService $settingsService,
		private readonly IL10N $l10n,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	#[NoAdminRequired]
	public function index(): DataResponse {
		if (($r = $this->guardAccess()) !== null) {
			return $r;
		}
		try {
			$query = [];
			foreach (['search', 'limit', 'offset'] as $name) {
				$query[$name] = $this->request->getParam($name);
			}
			return new DataResponse(
				$this->customerService->list($query),
				Http::STATUS_OK,
				['X-Total-Count' => (string)$this->customerService->count($query)],
			);
		} catch (ValidationException $e) {
			return new DataResponse(['error' => $e->getMessage(), 'code' => $e->getErrorCode() ?? ErrorCode::VALIDATION_FAILED], Http::STATUS_BAD_REQUEST);
		}
	}

	#[NoAdminRequired]
	public function show(int $id): DataResponse {
		if (($r = $this->guardAccess()) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->customerService->get($id));
		} catch (NotFoundException $e) {
			return new DataResponse(['error' => $e->getMessage(), 'code' => ErrorCode::CUSTOMER_NOT_FOUND], Http::STATUS_NOT_FOUND);
		}
	}

	#[NoAdminRequired]
	public function invoices(int $id, mixed $companyId = null): DataResponse {
		if (($r = $this->guardAccess()) !== null) {
			return $r;
		}
		try {
			$this->customerService->get($id);
		} catch (NotFoundException $e) {
			return new DataResponse(['error' => $e->getMessage(), 'code' => ErrorCode::CUSTOMER_NOT_FOUND], Http::STATUS_NOT_FOUND);
		}
		try {
			$company = CompanyChoice::of($companyId, $this->settingsService, $this->l10n);
		} catch (ValidationException $e) {
			return new DataResponse(['error' => $e->getMessage(), 'code' => ErrorCode::VALIDATION_FAILED], Http::STATUS_BAD_REQUEST);
		}
		return new DataResponse($this->invoiceMapper->findByCustomerId($id, (int)$company->getId()));
	}

	#[NoAdminRequired]
	public function create(array $data = []): DataResponse {
		if (($r = $this->guardEdit()) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->customerService->create($this->userId, $data), Http::STATUS_CREATED);
		} catch (ValidationException $e) {
			return new DataResponse(['error' => $e->getMessage(), 'code' => $e->getErrorCode() ?? ErrorCode::VALIDATION_FAILED], Http::STATUS_BAD_REQUEST);
		}
	}

	#[NoAdminRequired]
	public function update(int $id, array $data = []): DataResponse {
		if (($r = $this->guardEdit()) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->customerService->update($id, $data));
		} catch (NotFoundException $e) {
			return new DataResponse(['error' => $e->getMessage(), 'code' => ErrorCode::CUSTOMER_NOT_FOUND], Http::STATUS_NOT_FOUND);
		} catch (ValidationException $e) {
			return new DataResponse(['error' => $e->getMessage(), 'code' => $e->getErrorCode() ?? ErrorCode::VALIDATION_FAILED], Http::STATUS_BAD_REQUEST);
		}
	}

	#[NoAdminRequired]
	public function destroy(int $id): DataResponse {
		if (($r = $this->guardEdit()) !== null) {
			return $r;
		}
		try {
			$this->customerService->delete($id);
			return new DataResponse(null, Http::STATUS_NO_CONTENT);
		} catch (NotFoundException $e) {
			return new DataResponse(['error' => $e->getMessage(), 'code' => ErrorCode::CUSTOMER_NOT_FOUND], Http::STATUS_NOT_FOUND);
		}
	}

	private function guardAccess(): ?DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated', 'code' => ErrorCode::NOT_AUTHENTICATED], Http::STATUS_UNAUTHORIZED);
		}
		if (!$this->permissionService->hasAccess($this->userId)) {
			return new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::FORBIDDEN], Http::STATUS_FORBIDDEN);
		}
		return null;
	}

	private function guardEdit(): ?DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated', 'code' => ErrorCode::NOT_AUTHENTICATED], Http::STATUS_UNAUTHORIZED);
		}
		if (!$this->permissionService->canEdit($this->userId)) {
			return new DataResponse(['error' => 'Forbidden', 'code' => ErrorCode::FORBIDDEN], Http::STATUS_FORBIDDEN);
		}
		return null;
	}
}
