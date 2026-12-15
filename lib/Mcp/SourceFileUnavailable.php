<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp;

/** Eine Meldung für jeden Grund, damit der Pfad nichts über fremde oder gesperrte Dateien verrät; der Grund geht nur ins Log. */
class SourceFileUnavailable extends \RuntimeException {

	public const INVALID_PATH = 'invalid_path';
	public const NO_ACCOUNT = 'no_account';
	public const NOT_FOUND = 'not_found';
	public const NOT_A_READABLE_FILE = 'not_a_readable_file';
	public const SHARED = 'shared';
	public const LOCKED = 'locked';
	public const NOT_READABLE = 'not_readable';

	public function __construct(
		public readonly string $reason,
	) {
		parent::__construct($reason);
	}
}
