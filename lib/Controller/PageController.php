<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Controller;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Db\SepaBatchMapper;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\CompanyChoice;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\OrderService;
use OCA\Rechnungswerk\Service\WerkPlusLinks;
use OCP\App\IAppManager;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\AppFramework\Http\TemplateResponse;
use OCP\AppFramework\Services\IInitialState;
use OCP\IRequest;

class PageController extends Controller {

	public function __construct(
		IRequest $request,
		private readonly IInitialState $initialState,
		private readonly ApiKeyService $apiKeyService,
		private readonly EntitlementService $entitlementService,
		private readonly SepaBatchMapper $sepaBatchMapper,
		private readonly IAppManager $appManager,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	#[NoAdminRequired]
	#[NoCSRFRequired]
	public function index(): TemplateResponse {
		$this->initialState->provideInitialState('werkplusLinks', WerkPlusLinks::forPage($this->appManager->getAppVersion(Application::APP_ID)));
		$this->initialState->provideInitialState('apiKeyScopes', $this->apiKeyService->grantableScopes());
		$this->initialState->provideInitialState('sepaEnabled', $this->entitlementService->hasFeature('sepa_export'));
		$this->initialState->provideInitialState('recurringEnabled', $this->entitlementService->hasFeature('rw_recurring'));
		$this->initialState->provideInitialState('progressInvoicesEnabled', $this->entitlementService->hasFeature(OrderService::FLAG));
		$this->initialState->provideInitialState('companiesEnabled', $this->entitlementService->hasFeature(CompanyChoice::FLAG));
		// Open batch files must stay reachable after the license ends, or their invoices could never be cancelled.
		$this->initialState->provideInitialState('sepaOpenBatches', $this->hasOpenBatches());
		return new TemplateResponse(Application::APP_ID, 'index');
	}

	private function hasOpenBatches(): bool {
		try {
			return $this->sepaBatchMapper->countOpen() > 0;
		} catch (\Throwable) {
			return false;
		}
	}
}
