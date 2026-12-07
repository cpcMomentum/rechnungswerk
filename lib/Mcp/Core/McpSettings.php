<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

use OCP\IAppConfig;

/** Die gemeinsamen Schalter des Endpunkts; alle ab Werk aus, ohne sie antwortet er 404. */
class McpSettings {

	public const KEY_ENABLED = 'mcp_enabled';
	public const KEY_ALLOWED_CLIENTS = 'mcp_allowed_clients';
	public const KEY_RESOURCE_URL = 'mcp_resource_url';

	public function __construct(
		private IAppConfig $config,
		private McpApp $app,
	) {
	}

	/** Halb konfiguriert fällt zu: an nur mit Schalter, URL und mindestens einem Client (oder App-Schlüsseln). */
	public function isEnabled(): bool {
		return $this->isSwitchedOn() && $this->resourceUrl() !== ''
			&& ($this->allowedClients() !== [] || $this->app instanceof McpCredentials);
	}

	public function isSwitchedOn(): bool {
		return $this->config->getValueString($this->app->appId(), self::KEY_ENABLED, 'no') === 'yes';
	}

	public function setSwitchedOn(bool $on): void {
		$this->config->setValueString($this->app->appId(), self::KEY_ENABLED, $on ? 'yes' : 'no');
	}

	/** Byte für Byte so, wie Nutzer sie in Claude eintragen, sonst lehnt Claude die Metadaten ab. */
	public function resourceUrl(): string {
		return trim($this->config->getValueString($this->app->appId(), self::KEY_RESOURCE_URL, ''));
	}

	/**
	 * @return list<string> oidc-Client-IDs, deren Tokens hier gelten
	 */
	public function allowedClients(): array {
		$raw = $this->config->getValueString($this->app->appId(), self::KEY_ALLOWED_CLIENTS, '');

		return array_values(array_filter(array_map('trim', explode(',', $raw)), static fn (string $id): bool => $id !== ''));
	}

	/** Schutz gegen DNS-Rebinding: ein mitgeschickter Origin muss der eigene sein, ohne ist erlaubt. */
	public function originAllowed(string $origin): bool {
		if ($origin === '') {
			return true;
		}

		$parts = parse_url($this->resourceUrl());
		if (!isset($parts['scheme'], $parts['host'])) {
			return false;
		}
		$own = $parts['scheme'] . '://' . $parts['host'] . (isset($parts['port']) ? ':' . $parts['port'] : '');

		return strtolower(rtrim($origin, '/')) === strtolower($own);
	}
}
