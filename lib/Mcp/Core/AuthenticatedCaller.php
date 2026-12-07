<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

/** Wer ruft: die Person hinter dem Token, der Client (oder `key:<id>`), der Weg (`via`), Nur-Lesen und die Schlüssel-ID bei Schlüsseln. */
final readonly class AuthenticatedCaller {

	public const VIA_OAUTH = 'oauth';
	public const VIA_KEY = 'key';

	/** Die Kennung eines Schlüssels als clientId und in der Zugriffsliste. */
	public static function keyClientId(string $keyId): string {
		return 'key:' . $keyId;
	}

	public function __construct(
		public string $userId,
		public string $clientId,
		public string $via = self::VIA_OAUTH,
		public bool $readOnly = false,
		public ?string $keyId = null,
	) {
	}
}
