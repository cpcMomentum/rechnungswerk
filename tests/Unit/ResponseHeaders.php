<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCP\AppFramework\Http\Response;
use ReflectionProperty;

/** Response::getHeaders() zieht den NC-Container; die selbst gesetzten Köpfe stehen im privaten Feld. */
trait ResponseHeaders {

	/** @return array<string, string> */
	private function ownHeaders(Response $response): array {
		return (new ReflectionProperty(Response::class, 'headers'))->getValue($response);
	}
}
