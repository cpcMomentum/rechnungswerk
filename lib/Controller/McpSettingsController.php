<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Controller;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Mcp\Core\McpApp;
use OCA\Rechnungswerk\Mcp\Core\McpKeyStore;
use OCA\Rechnungswerk\Mcp\Core\McpSettings;
use OCA\Rechnungswerk\Mcp\McpStatus;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\JSONResponse;
use OCP\IAppConfig;
use OCP\IL10N;
use OCP\IRequest;
use OCP\IURLGenerator;
use OCP\IUserManager;
use Psr\Log\LoggerInterface;

/** Nur für Nextcloud-Admins (ohne NoAdminRequired). Clients kommen per occ, siehe README. */
class McpSettingsController extends Controller {

	public function __construct(
		IRequest $request,
		private McpSettings $settings,
		private McpStatus $status,
		private McpApp $app,
		private IL10N $l10n,
		private McpKeyStore $keys,
		private IUserManager $users,
		private IURLGenerator $urls,
		private IAppConfig $appConfig,
		private LoggerInterface $logger,
		private ?string $userId,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	public function show(): JSONResponse {
		$accesses = array_map(fn (array $access): array => $access + [
			'displayName' => $this->users->getDisplayName($access['userId']) ?? $access['userId'],
		], $this->keys->accesses());

		return new JSONResponse($this->status->status() + [
			'keyDays' => $this->keys->keyDays(),
			'minKeyDays' => McpKeyStore::MIN_KEY_DAYS,
			'maxKeyDays' => McpKeyStore::MAX_KEY_DAYS,
			'accesses' => $accesses,
		]);
	}

	// Frist untypisiert, damit ein falscher Typ die übersetzte 400 bekommt statt der leeren des Dispatchers.
	public function update(?bool $switchedOn = null, mixed $keyDays = null): JSONResponse {
		if ($switchedOn === null && $keyDays === null) {
			return new JSONResponse(['error' => $this->l10n->t('Ungültige Eingabe')], Http::STATUS_BAD_REQUEST);
		}
		// Prüfung vor jedem Schreiben, damit eine ungültige Anfrage nichts verändert.
		if ($keyDays !== null && (!is_int($keyDays) || $keyDays < McpKeyStore::MIN_KEY_DAYS || $keyDays > McpKeyStore::MAX_KEY_DAYS)) {
			return new JSONResponse(['error' => $this->l10n->t('Die Gültigkeit muss zwischen %1$s und %2$s Tagen liegen.', [McpKeyStore::MIN_KEY_DAYS, McpKeyStore::MAX_KEY_DAYS])], Http::STATUS_BAD_REQUEST);
		}
		// Ausschalten geht immer; ein schon eingeschalteter Zugang bleibt ohne Lizenz gespeichert.
		if ($switchedOn === true && !$this->settings->isSwitchedOn() && !$this->app->licensed()) {
			return new JSONResponse(
				['error' => $this->l10n->t('Der KI-Zugriff über MCP ist Teil von WerkPlus.'), 'werkplusLimit' => true],
				Http::STATUS_PAYMENT_REQUIRED,
			);
		}

		if ($switchedOn !== null) {
			if ($switchedOn && $this->settings->resourceUrl() === '') {
				$this->appConfig->setValueString(Application::APP_ID, McpSettings::KEY_RESOURCE_URL, $this->urls->linkToRouteAbsolute(Application::APP_ID . '.mcp.handle'));
			}
			$this->settings->setSwitchedOn($switchedOn);
			$this->logger->warning('MCP-Zugang {state} durch {user}', [
				'app' => Application::APP_ID,
				'state' => $switchedOn ? 'eingeschaltet' : 'ausgeschaltet',
				'user' => $this->userId,
			]);
		}
		if ($keyDays !== null) {
			$this->keys->setKeyDays($keyDays);
			$this->logger->warning('Laufzeit der MCP-Schlüssel auf {days} Tage gesetzt durch {user}', [
				'app' => Application::APP_ID,
				'days' => $this->keys->keyDays(),
				'user' => $this->userId,
			]);
		}

		return $this->show();
	}

	public function block(int $id): JSONResponse {
		return $this->setBlocked($id, true);
	}

	public function unblock(int $id): JSONResponse {
		return $this->setBlocked($id, false);
	}

	private function setBlocked(int $id, bool $blocked): JSONResponse {
		$admin = (string)$this->userId;
		$done = $blocked ? $this->keys->block($admin, $id) : $this->keys->unblock($admin, $id);
		if (!$done) {
			return new JSONResponse([], Http::STATUS_NOT_FOUND);
		}
		$this->logger->warning('MCP-Zugriff {id} {state} durch {user}', [
			'app' => Application::APP_ID,
			'id' => $id,
			'state' => $blocked ? 'gesperrt' : 'entsperrt',
			'user' => $this->userId,
		]);

		return $this->show();
	}
}
