<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use PHPUnit\Framework\TestCase;

/** Eine feste Route muss vor `{id}` stehen, sonst frisst `{id}` den Pfad. */
class MobileRoutesTest extends TestCase {

	/** @return list<array{name: string, url: string, verb: string}> */
	private function routes(): array {
		$config = require __DIR__ . '/../../appinfo/routes.php';
		return $config['routes'];
	}

	private function indexOf(string $url, string $verb): int {
		foreach ($this->routes() as $i => $route) {
			if ($route['url'] === $url && $route['verb'] === $verb) {
				return $i;
			}
		}
		$this->fail("Route $verb $url fehlt");
	}

	public function testOpenSummaryRouteExistsAndPrecedesTheInvoiceIdRoute(): void {
		$summary = $this->indexOf('/api/v1/invoices/open-summary', 'GET');
		$show = $this->indexOf('/api/v1/invoices/{id}', 'GET');

		$this->assertLessThan($show, $summary);
		$route = $this->routes()[$summary];
		$this->assertSame('invoice#openSummary', $route['name']);
	}
}
