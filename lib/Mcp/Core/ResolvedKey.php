<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

/** Ein echter App-Schlüssel: wem er gehört, welcher es ist, ob er nur lesen darf und ob er abgelaufen ist. */
final readonly class ResolvedKey {

	public function __construct(
		public string $userId,
		public string $keyId,
		public bool $readOnly,
		public bool $expired = false,
	) {
	}
}
