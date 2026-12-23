<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Exception;

use OCA\Rechnungswerk\Service\ApiKeyService;

/** A WerkPlus flag is missing. Extends IllegalStateException so the MCP tools report it like any other refusal. */
class FeatureLockedException extends IllegalStateException {

	public function __construct(string $message, private readonly string $feature, ?string $errorCode = null) {
		parent::__construct($message);
		$this->withErrorCode($errorCode ?? ApiKeyService::ERR_KEY_GATE_CLOSED);
	}

	public function getFeature(): string {
		return $this->feature;
	}
}
