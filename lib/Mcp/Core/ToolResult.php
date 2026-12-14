<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

/** Strukturiert plus dieselben Daten als Text, weil nicht jeder Client structuredContent liest. */
final class ToolResult {

	/** Eine Meldung für jedes „nicht gefunden“, damit verborgen und nie angelegt nicht unterscheidbar sind. */
	public const NOT_FOUND = 'Not found. The item does not exist or is not visible to you.';

	public const MAX_BYTES = 65536;

	/**
	 * @param array<string, mixed>|null $structured
	 */
	private function __construct(
		private ?array $structured,
		private string $text,
		private bool $isError,
	) {
	}

	/**
	 * @param array<string, mixed> $structured
	 */
	public static function ok(array $structured): self {
		return new self($structured, self::encode($structured), false);
	}

	public static function error(string $message): self {
		return new self(null, $message, true);
	}

	public static function notFound(?string $message = null): self {
		return self::error($message ?? self::NOT_FOUND);
	}

	public function isError(): bool {
		return $this->isError;
	}

	/**
	 * @return array<string, mixed>|null
	 */
	public function structured(): ?array {
		return $this->structured;
	}

	public function text(): string {
		return $this->text;
	}

	/**
	 * @return array<string, mixed> das `result` der JSON-RPC-Antwort, ohne `resultType`
	 */
	public function toArray(): array {
		$result = [
			'content' => [['type' => 'text', 'text' => $this->text]],
			'isError' => $this->isError,
		];
		if ($this->structured !== null) {
			$result['structuredContent'] = $this->structured;
		}

		return $result;
	}

	/**
	 * @param array<string, mixed> $data
	 */
	public static function encode(array $data): string {
		return json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
	}

	/** @param list<array<string, mixed>> $rows */
	public static function rowsThatFit(array $rows, int $reserve = 2048): int {
		// Halbiert, weil die Daten zweimal hinausgehen: strukturiert und als Text.
		$budget = intdiv(self::MAX_BYTES - $reserve, 2);
		$used = 0;
		foreach ($rows as $index => $row) {
			$used += strlen(self::encode($row)) + 1;
			if ($used > $budget) {
				return max(1, $index);
			}
		}

		return count($rows);
	}
}
