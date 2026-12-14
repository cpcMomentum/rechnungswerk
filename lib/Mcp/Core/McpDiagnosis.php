<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

use OCP\App\IAppManager;
use OCP\IAppConfig;
use OCP\IConfig;

/** Woran ein eingeschalteter Endpunkt still scheitert; die Texte dazu übersetzt die App. */
class McpDiagnosis {

	public const NO_LICENSE = 'no_license';
	public const NO_OIDC = 'no_oidc';
	public const NO_CLIENTS = 'no_clients';
	public const NO_RESOURCE_URL = 'no_resource_url';
	public const NO_DISTRIBUTED_CACHE = 'no_distributed_cache';
	public const NO_AUDIT_LOG = 'no_audit_log';
	public const SHORT_REFRESH = 'short_refresh';

	/** Unter einem Tag muss man sich nach jeder Pause neu anmelden. */
	public const MIN_REFRESH_SECONDS = 86400;

	public function __construct(
		private McpSettings $settings,
		private McpApp $app,
		private TokenValidator $validator,
		private IAppConfig $appConfig,
		private IConfig $config,
		private IAppManager $apps,
	) {
	}

	/**
	 * @return array<string, list<string>> Kennung => Werte für den Text; leer, wenn alles passt oder der Schalter aus ist
	 */
	public function problems(): array {
		if (!$this->settings->isSwitchedOn()) {
			return [];
		}

		// Schlüssel laufen ohne oidc und ohne zugelassene Clients.
		$keysOnly = $this->app instanceof McpCredentials;
		$problems = [];
		if (!$this->app->licensed()) {
			$problems[self::NO_LICENSE] = [];
		}
		if (!$keysOnly && !$this->validator->isAvailable()) {
			$problems[self::NO_OIDC] = [];
		}
		if (!$keysOnly && $this->settings->allowedClients() === []) {
			$problems[self::NO_CLIENTS] = [];
		}
		if ($this->settings->resourceUrl() === '') {
			$problems[self::NO_RESOURCE_URL] = [];
		}
		if ($this->config->getSystemValueString('memcache.distributed', '') === '') {
			$problems[self::NO_DISTRIBUTED_CACHE] = [];
		}
		if (!$this->apps->isEnabledForAnyone('admin_audit')) {
			$problems[self::NO_AUDIT_LOG] = [];
		}
		// Die Verlängerung zählt nur, wenn OAuth genutzt wird; reine Schlüssel-Instanzen brauchen oidc nicht.
		$oauthInUse = !$keysOnly || ($this->validator->isAvailable() && $this->settings->allowedClients() !== []);
		if ($oauthInUse) {
			try {
				$refresh = $this->appConfig->getValueString('oidc', 'refresh_expire_time', '900');
			} catch (\Throwable) {
				// Fremder Schlüssel mit anderem Typ: lieber überspringen als die Übersicht brechen.
				$refresh = 'never';
			}
			if ($refresh !== 'never' && (int)$refresh < self::MIN_REFRESH_SECONDS) {
				$problems[self::SHORT_REFRESH] = [$refresh];
			}
		}

		return $problems;
	}
}
