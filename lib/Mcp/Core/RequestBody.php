<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

/** Roh statt über IRequest, weil sich in den zerlegten Parametern ein Batch nicht von einem Objekt unterscheiden lässt. */
class RequestBody {

	public const MAX_BYTES = 1048576;

	/**
	 * @return string|null der Rumpf, oder null wenn er größer als {@see MAX_BYTES} ist
	 */
	public function read(): ?string {
		$body = file_get_contents('php://input', false, null, 0, self::MAX_BYTES + 1);
		if ($body === false) {
			return '';
		}

		return strlen($body) > self::MAX_BYTES ? null : $body;
	}
}
