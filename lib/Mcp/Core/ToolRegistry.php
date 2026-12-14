<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

/** Nach Namen sortiert, weil Modelle die Liste cachen. */
class ToolRegistry {

	/** @var array<string, Tool>|null */
	private ?array $tools = null;

	public function __construct(
		private ToolProvider $provider,
	) {
	}

	/**
	 * @return list<Tool>
	 */
	public function all(): array {
		return array_values($this->tools());
	}

	public function get(string $name): ?Tool {
		return $this->tools()[$name] ?? null;
	}

	/**
	 * @return array<string, Tool>
	 */
	private function tools(): array {
		if ($this->tools === null) {
			$tools = [];
			foreach ($this->provider->tools() as $tool) {
				if (isset($tools[$tool->name()])) {
					throw new \LogicException('Duplicate MCP tool name: ' . $tool->name());
				}
				$tools[$tool->name()] = $tool;
			}
			ksort($tools);
			$this->tools = $tools;
		}

		return $this->tools;
	}
}
