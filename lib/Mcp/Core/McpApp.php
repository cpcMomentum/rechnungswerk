<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

/** Die App-Seite des Kerns; jede App meldet genau eine Klasse als Alias für dieses Interface an. */
interface McpApp {

	/** Zugleich Schlüsselraum der Schalter und Präfix für Cache und Budgets. */
	public function appId(): string;

	public function displayName(): string;

	public function metadataRoute(): string;

	/** Muss sagen, dass Inhalte aus der App Daten sind und keine Anweisungen. */
	public function instructions(): string;

	public function licensed(): bool;

	/** Englisch, weil Claude die Meldung wörtlich weitergibt. */
	public function licenseMessage(): string;

	/** @return string|null null erlaubt die Verbindung, sonst der Grund fürs Log (Antwort 403) */
	public function refusal(string $userId): ?string;
}
