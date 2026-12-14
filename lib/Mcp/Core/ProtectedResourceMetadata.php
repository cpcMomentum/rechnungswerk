<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

use OCP\IURLGenerator;

/** RFC-9728-Metadaten: welcher Autorisierungsserver Tokens für den Endpunkt ausstellt. */
class ProtectedResourceMetadata {

	public function __construct(
		private McpSettings $settings,
		private McpApp $app,
		private IURLGenerator $urls,
	) {
	}

	/**
	 * @return array<string, mixed>|null null, solange der Endpunkt aus ist (dann 404)
	 */
	public function document(): ?array {
		if (!$this->settings->isEnabled()) {
			return null;
		}

		return [
			'resource' => $this->settings->resourceUrl(),
			// Der Issuer von oidc ist die Basis-URL der Instanz.
			'authorization_servers' => [rtrim($this->urls->getAbsoluteURL('/'), '/')],
			'bearer_methods_supported' => ['header'],
			'scopes_supported' => explode(' ', BearerAuthenticator::SCOPES),
			'resource_name' => $this->app->displayName(),
		];
	}
}
