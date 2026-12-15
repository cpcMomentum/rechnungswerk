<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp;

use OCA\Rechnungswerk\Exception\CodedException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Mcp\Core\ToolResult;

/**
 * Fachliche Fehler mit demselben Fehlercode wie die REST-Schnittstelle. Der Code steht im Text,
 * weil ToolResult aus dem geteilten MCP-Kit Fehlern keinen strukturierten Inhalt mitgibt.
 */
final class ToolError {

	public static function coded(CodedException $e, string $suffix = ''): ToolResult {
		return self::withCode($e->getMessage() . $suffix, $e->getErrorCode() ?? self::defaultCode($e));
	}

	private static function withCode(string $message, string $code): ToolResult {
		return ToolResult::error($message . ' (error code: ' . $code . ')');
	}

	private static function defaultCode(CodedException $e): string {
		return $e instanceof IllegalStateException ? ErrorCode::INVOICE_STATE_INVALID : ErrorCode::VALIDATION_FAILED;
	}
}
