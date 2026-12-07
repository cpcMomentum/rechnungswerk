<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

/** Was der Controller der App unverändert als HTTP-Antwort ausgibt; ein Rumpf von null heißt ohne Rumpf. */
final readonly class EndpointResponse {

	/**
	 * @param array<string, mixed>|null $body
	 * @param array<string, string> $headers
	 */
	public function __construct(
		public int $status,
		public ?array $body,
		public array $headers = [],
	) {
	}

	public static function fromMcp(McpResponse $response): self {
		return new self($response->status, $response->body);
	}
}
