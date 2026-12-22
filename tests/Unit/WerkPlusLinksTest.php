<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Service\WerkPlusLinks;
use PHPUnit\Framework\TestCase;

class WerkPlusLinksTest extends TestCase {

	public function testAddressesFollowAppLinksV1(): void {
		$this->assertSame([
			'buy' => 'https://werkwolke.de/preis?app=rechnungswerk',
			'features' => 'https://werkwolke.de/funktionen#rechnungswerk',
			'trial' => 'https://werkwolke.de/testen?app=rechnungswerk',
		], WerkPlusLinks::all());
	}

	public function testNoAddressCarriesMoreThanTheAppParameter(): void {
		foreach (WerkPlusLinks::all() as $url) {
			parse_str((string)parse_url($url, PHP_URL_QUERY), $query);
			$this->assertContains(array_keys($query), [[], ['app']], $url);
		}
	}

	public function testSourceAddressCarriesTheInstalledVersion(): void {
		$this->assertSame(
			'https://werkwolke.de/quellcode?app=rechnungswerk&version=0.10.0',
			WerkPlusLinks::source('0.10.0'),
		);
	}

	public function testSourceAddressCarriesOnlyAppAndVersion(): void {
		parse_str((string)parse_url(WerkPlusLinks::source('0.10.0-beta.1'), PHP_URL_QUERY), $query);
		$this->assertSame(['app' => 'rechnungswerk', 'version' => '0.10.0-beta.1'], $query);
	}

	public function testPageLinksAddTheSourceAddressToTheV1Addresses(): void {
		$this->assertSame(
			WerkPlusLinks::all() + ['source' => 'https://werkwolke.de/quellcode?app=rechnungswerk&version=0.10.0'],
			WerkPlusLinks::forPage('0.10.0'),
		);
	}
}
