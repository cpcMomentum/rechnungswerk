<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

/** Ein Schlüssel passt nicht zu den Regeln: `reason` ist LIMIT oder NAME. */
final class McpKeyException extends \RuntimeException {

	public const LIMIT = 'limit';
	public const NAME = 'name';

	public function __construct(public readonly string $reason) {
		parent::__construct('MCP key: ' . $reason);
	}
}
