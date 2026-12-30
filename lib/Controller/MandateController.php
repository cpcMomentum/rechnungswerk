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
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\ApiGuard;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\MandateService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\PublicPage;
use OCP\AppFramework\Http\DataResponse;
use OCP\IL10N;
use OCP\IRequest;

/** SEPA mandates for session users and API keys with the mandates:* scopes, only with the WerkPlus flag sepa_export; no response carries a full IBAN. */
class MandateController extends Controller {

	private readonly ApiGuard $guard;

	public function __construct(
		IRequest $request,
		private readonly AuthContext $authContext,
		private readonly MandateService $mandateService,
		PermissionService $permissionService,
		private readonly EntitlementService $entitlementService,
		private readonly IL10N $l10n,
	) {
		parent::__construct(Application::APP_ID, $request);
		$this->guard = new ApiGuard($authContext, $permissionService);
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function index(): DataResponse {
		if (($r = $this->guard->access('mandates:read') ?? $this->licenseGate()) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->mandateService->list([
				'companyId' => $this->request->getParam('companyId'),
				'reference' => $this->request->getParam('reference'),
				'customerId' => $this->request->getParam('customerId'),
				'limit' => $this->request->getParam('limit'),
				'offset' => $this->request->getParam('offset'),
				'withoutCustomer' => $this->request->getParam('withoutCustomer'),
				'status' => $this->request->getParam('status'),
				'q' => $this->request->getParam('q'),
			]));
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function show(int $id): DataResponse {
		if (($r = $this->guard->access('mandates:read') ?? $this->licenseGate()) !== null) {
			return $r;
		}
		try {
			return new DataResponse($this->mandateService->get($id));
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::MANDATE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function create(array $data = []): DataResponse {
		if (($r = $this->guard->edit('mandates:create') ?? $this->licenseGate()) !== null) {
			return $r;
		}
		try {
			$result = $this->mandateService->create((string)$this->guard->userId(), $data, $this->authContext->getApiKeyId());
			return new DataResponse($result['mandate'], $result['created'] ? Http::STATUS_CREATED : Http::STATUS_OK);
		} catch (ValidationException $e) {
			return $this->fail($e, ErrorCode::VALIDATION_FAILED, Http::STATUS_BAD_REQUEST);
		} catch (IllegalStateException $e) {
			return $this->fail($e, ErrorCode::MANDATE_REFERENCE_CONFLICT, Http::STATUS_CONFLICT);
		}
	}

	#[PublicPage]
	#[NoAdminRequired]
	public function revoke(int $id): DataResponse {
		if (($r = $this->guard->edit('mandates:revoke') ?? $this->licenseGate()) !== null) {
			return $r;
		}
		try {
			$apiKeyId = $this->authContext->isMachine() ? ($this->authContext->getApiKeyId() ?? 0) : null;
			return new DataResponse($this->mandateService->revoke($id, $apiKeyId));
		} catch (NotFoundException $e) {
			return $this->fail($e, ErrorCode::MANDATE_NOT_FOUND, Http::STATUS_NOT_FOUND);
		}
	}

	/** After authentication, so an unknown caller still gets 401 and learns nothing about the license. */
	private function licenseGate(): ?DataResponse {
		if ($this->entitlementService->hasFeature('sepa_export')) {
			return null;
		}
		return new DataResponse(
			[
				'error' => $this->l10n->t('SEPA-Mandate erfordern eine aktive WerkPlus-Lizenz.'),
				'code' => ApiKeyService::ERR_KEY_GATE_CLOSED,
				'feature' => 'sepa_export',
				'werkplusLimit' => true,
			],
			Http::STATUS_FORBIDDEN
		);
	}

	private function fail(CodedException $e, string $defaultCode, int $status): DataResponse {
		return new DataResponse(['error' => $e->getMessage(), 'code' => $e->getErrorCode() ?? $defaultCode], $status);
	}
}
