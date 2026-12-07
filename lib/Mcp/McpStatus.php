<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Mcp\Core\McpApp;
use OCA\Rechnungswerk\Mcp\Core\McpDiagnosis;
use OCA\Rechnungswerk\Mcp\Core\McpSettings;
use OCP\IL10N;
use OCP\L10N\IFactory;

/** Zustand des Endpunkts für Verwaltung und Setup-Check, mit übersetzten Texten zu den Kennungen des Kerns. */
class McpStatus {

	public function __construct(
		private McpSettings $settings,
		private McpDiagnosis $diagnosis,
		private McpApp $app,
		private IFactory $l10nFactory,
	) {
	}

	/**
	 * @return array{switchedOn: bool, ready: bool, licensed: bool, resourceUrl: string, clients: int, problems: list<string>}
	 */
	public function status(): array {
		return [
			'switchedOn' => $this->settings->isSwitchedOn(),
			'ready' => $this->settings->isEnabled() && $this->diagnosis->problems() === [],
			'licensed' => $this->app->licensed(),
			'resourceUrl' => $this->settings->resourceUrl(),
			'clients' => count($this->settings->allowedClients()),
			// Die Verwaltung zeigt die fehlende Lizenz als eigenen Hinweis mit Link.
			'problems' => $this->problemTexts(false),
		];
	}

	/**
	 * @return list<string>
	 */
	public function problemTexts(bool $withLicense = true): array {
		$l10n = $this->l10n();
		$texts = [];
		foreach ($this->diagnosis->problems() as $code => $values) {
			if (!$withLicense && $code === McpDiagnosis::NO_LICENSE) {
				continue;
			}
			$texts[] = match ($code) {
				McpDiagnosis::NO_LICENSE => $l10n->t('Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist der Endpunkt jede Anfrage ab, die Einstellungen bleiben gespeichert.'),
				McpDiagnosis::NO_OIDC => $l10n->t('Die App „OpenID Connect Provider“ (oidc) ist nicht aktiv. Ohne sie kann sich niemand am MCP-Endpunkt anmelden.'),
				McpDiagnosis::NO_CLIENTS => $l10n->t('Es ist kein zugelassener oidc-Client eingetragen (mcp_allowed_clients). Der Endpunkt bleibt geschlossen.'),
				McpDiagnosis::NO_RESOURCE_URL => $l10n->t('Die Endpunkt-URL fehlt (mcp_resource_url). Der Endpunkt bleibt geschlossen.'),
				McpDiagnosis::NO_DISTRIBUTED_CACHE => $l10n->t('Es ist kein verteilter Cache eingerichtet (memcache.distributed). Die Sperre nach fehlgeschlagenen Anmeldungen wirkt dann nicht.'),
				McpDiagnosis::NO_AUDIT_LOG => $l10n->t('Die App „Auditing / Logging“ (admin_audit) ist nicht aktiv. Änderungen über die KI werden dann nicht im Audit-Log festgehalten.'),
				McpDiagnosis::SHORT_REFRESH => $l10n->t('Die Verlängerung von oidc-Tokens läuft nach %s Sekunden ab (refresh_expire_time). Wer Claude länger nicht nutzt, muss sich danach neu anmelden. Empfohlen sind mindestens 30 Tage.', $values),
				default => $code,
			};
		}

		return $texts;
	}

	private function l10n(): IL10N {
		return $this->l10nFactory->get(Application::APP_ID);
	}
}
