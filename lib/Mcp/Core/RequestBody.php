<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

use OCP\IRequest;

/** Roh statt über IRequest, weil sich in den zerlegten Parametern ein Batch nicht von einem Objekt unterscheiden lässt. */
class RequestBody {

	/** Grenze ohne {@see McpRequestLimit} und zugleich kleinster erlaubter App-Wert. */
	public const MAX_BYTES = 1048576;

	public const CEILING_BYTES = 33554432;

	public function __construct(
		private McpApp $app,
		private IRequest $request,
	) {
	}

	/**
	 * @throws \LogicException wenn die App eine Grenze außerhalb von {@see MAX_BYTES} bis {@see CEILING_BYTES} meldet
	 */
	public function limit(): int {
		if (!$this->app instanceof McpRequestLimit) {
			return self::MAX_BYTES;
		}

		$limit = $this->app->maxRequestBytes();
		if ($limit < self::MAX_BYTES || $limit > self::CEILING_BYTES) {
			throw new \LogicException('The MCP request limit must be between ' . self::MAX_BYTES . ' and ' . self::CEILING_BYTES . ' bytes, got ' . $limit . '.');
		}

		return $limit;
	}

	/** Nur ein Vorab-Test: Ohne oder mit unlesbarem Content-Length (etwa chunked) entscheidet {@see read()}. */
	public function declaredTooLarge(): bool {
		$length = trim($this->request->getHeader('Content-Length'));
		if ($length === '' || !ctype_digit($length)) {
			return false;
		}

		return strlen(ltrim($length, '0')) > 18 || (int)$length > $this->limit();
	}

	/**
	 * @return string|null der Rumpf, oder null wenn er größer als {@see limit()} ist
	 */
	public function read(): ?string {
		$limit = $this->limit();
		$body = $this->input($limit + 1);
		if ($body === false) {
			return '';
		}

		return strlen($body) > $limit ? null : $body;
	}

	protected function input(int $length): string|false {
		return file_get_contents('php://input', false, null, 0, $length);
	}
}
