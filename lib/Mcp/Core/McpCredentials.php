<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

/** Opt-in der McpApp-Klasse für App-Schlüssel; Tabellennamen höchstens 20 Zeichen, Präfix siehe keyPrefix(). */
interface McpCredentials {

	/** Präfix der Token, etwa `pwmcp_`: 2 bis 10 Zeichen, Kleinbuchstaben und ein Unterstrich am Ende. */
	public function keyPrefix(): string;

	/** Tabelle der Schlüssel, ohne `oc_`. */
	public function keyTable(): string;

	/** Tabelle der Zugriffe (Sperrliste, „zuletzt benutzt“), ohne `oc_`. */
	public function accessTable(): string;
}
