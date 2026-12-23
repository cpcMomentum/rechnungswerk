<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

/** Opt-in der McpApp-Klasse für größere Anfragen, etwa Datei-Uploads als Base64. */
interface McpRequestLimit {

	/** Höchstgröße des Rumpfs in Byte, von {@see RequestBody::MAX_BYTES} bis {@see RequestBody::CEILING_BYTES}. */
	public function maxRequestBytes(): int;
}
