<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

/** Die App meldet ihre Klasse als Alias für dieses Interface an. */
interface ToolProvider {

	/**
	 * @return iterable<Tool>
	 */
	public function tools(): iterable;
}
