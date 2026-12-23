<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Controller;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Mcp\Core\McpKeyException;
use OCA\Rechnungswerk\Mcp\Core\McpKeyStore;
use OCA\Rechnungswerk\Mcp\Core\McpSettings;
use OCA\Rechnungswerk\Mcp\RechnungsWerkMcp;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\PasswordConfirmationRequired;
use OCP\AppFramework\Http\JSONResponse;
use OCP\IL10N;
use OCP\IRequest;

/** Die eigenen App-Schlüssel für den MCP-Zugang; wer keinen Zugriff auf RechnungsWerk hat, kann sie nur noch ansehen und widerrufen. */
class McpKeyController extends Controller {

	public function __construct(
		IRequest $request,
		private McpKeyStore $keys,
		private McpSettings $settings,
		private RechnungsWerkMcp $app,
		private PermissionService $permissions,
		private IL10N $l10n,
		private ?string $userId,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	#[NoAdminRequired]
	public function index(): JSONResponse {
		$uid = $this->caller();
		if ($uid === null) {
			return $this->forbidden();
		}

		return new JSONResponse([
			'enabled' => $this->settings->isEnabled(),
			'licensed' => $this->app->licensed(),
			'url' => $this->settings->resourceUrl(),
			'keyDays' => $this->keys->keyDays(),
			'maxKeys' => McpKeyStore::MAX_PER_USER,
			'keys' => $this->keys->keysOf($uid),
			'allowed' => $this->permissions->hasAccess($uid),
		]);
	}

	#[NoAdminRequired]
	#[PasswordConfirmationRequired]
	public function create(string $name = '', bool $readOnly = false): JSONResponse {
		$uid = $this->caller();
		if ($uid === null || !$this->permissions->hasAccess($uid)) {
			return $this->forbidden();
		}
		if (!$this->app->licensed()) {
			return new JSONResponse(['error' => $this->l10n->t('Der KI-Zugriff über MCP ist Teil von WerkPlus.'), 'werkplusLimit' => true], Http::STATUS_PAYMENT_REQUIRED);
		}
		if (!$this->settings->isEnabled()) {
			return new JSONResponse(['error' => $this->l10n->t('Der KI-Zugriff ist auf dieser Instanz ausgeschaltet.')], Http::STATUS_CONFLICT);
		}

		try {
			$created = $this->keys->create($uid, $name, $readOnly);
		} catch (McpKeyException $e) {
			return $e->reason === McpKeyException::LIMIT
				? new JSONResponse(['error' => $this->l10n->t('Es sind höchstens %d gültige Schlüssel möglich. Widerrufe zuerst einen anderen.', [McpKeyStore::MAX_PER_USER])], Http::STATUS_CONFLICT)
				: new JSONResponse(['error' => $this->l10n->t('Der Name darf nicht leer sein und höchstens %d Zeichen haben.', [McpKeyStore::NAME_MAX])], Http::STATUS_BAD_REQUEST);
		}

		return new JSONResponse($created, Http::STATUS_CREATED);
	}

	#[NoAdminRequired]
	public function destroy(int $id): JSONResponse {
		$uid = $this->caller();
		if ($uid === null) {
			return $this->forbidden();
		}

		return $this->keys->revoke($uid, $id)
			? new JSONResponse([], Http::STATUS_NO_CONTENT)
			: new JSONResponse([], Http::STATUS_NOT_FOUND);
	}

	/** Die Kennung der Person, oder null ohne Sitzung. */
	private function caller(): ?string {
		return $this->userId;
	}

	private function forbidden(): JSONResponse {
		return new JSONResponse(['error' => $this->l10n->t('Ohne Zugriff auf RechnungsWerk gibt es keinen KI-Zugriff.')], Http::STATUS_FORBIDDEN);
	}
}
