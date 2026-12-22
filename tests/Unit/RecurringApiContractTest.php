<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Exception\ErrorCode;
use PHPUnit\Framework\TestCase;

class RecurringApiContractTest extends TestCase {

	public function testSeriesErrorCodesArePartOfTheClosedErrorCatalog(): void {
		$this->assertTrue(defined(ErrorCode::class . '::RECURRING_NOT_FOUND'));
		$this->assertTrue(defined(ErrorCode::class . '::RECURRING_STATE_INVALID'));
		$this->assertTrue(defined(ErrorCode::class . '::RECURRING_FEATURE_LOCKED'));
	}

	public function testPhaseOneSeriesRoutesAreRegistered(): void {
		$routes = require __DIR__ . '/../../appinfo/routes.php';
		$actual = array_map(
			static fn (array $route): string => $route['verb'] . ' ' . $route['url'],
			$routes['routes'],
		);

		foreach ([
			'GET /api/v1/recurring',
			'POST /api/v1/recurring',
			'GET /api/v1/recurring/{id}',
			'PATCH /api/v1/recurring/{id}',
			'DELETE /api/v1/recurring/{id}',
			'POST /api/v1/recurring/{id}/pause',
			'POST /api/v1/recurring/{id}/resume',
			'POST /api/v1/recurring/{id}/end',
			'GET /api/v1/recurring/{id}/preview',
			'GET /api/v1/recurring/{id}/runs',
		] as $expected) {
			$this->assertContains($expected, $actual);
		}
	}
}
