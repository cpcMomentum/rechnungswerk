<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTimeImmutable;
use DateTimeZone;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Db\SettingsMapper;
use OCA\Rechnungswerk\Service\CompanyClock;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\IConfig;

/** Real CompanyClock over a frozen instant, so tests choose the company zone and the moment. */
trait CompanyClockStub {

	/** @param array<int, string> $zones time zones of further companies by id */
	private function companyClock(string $utcInstant = 'now', ?string $companyZone = null, string $systemZone = '', array $zones = []): CompanyClock {
		$company = static function (?string $zone, ?int $id = null): Settings {
			$settings = new Settings();
			if ($id !== null) {
				$settings->setId($id);
			}
			$settings->setTimezone($zone);
			return $settings;
		};
		$mapper = $this->createMock(SettingsMapper::class);
		$mapper->method('findByOwner')->willReturn($company($companyZone));
		$mapper->method('findById')->willReturnCallback(static fn (int $id): Settings => $company($zones[$id] ?? $companyZone));

		$config = $this->createMock(IConfig::class);
		$config->method('getSystemValueString')->willReturnCallback(
			static fn (string $key, string $default = '') => $key === 'default_timezone' ? $systemZone : $default,
		);

		$mapper->method('findCompanies')->willReturn([$company($companyZone, null), ...array_map($company, array_values($zones), array_keys($zones))]);
		$time = $this->createMock(ITimeFactory::class);
		$time->method('now')->willReturn(new DateTimeImmutable($utcInstant, new DateTimeZone('UTC')));

		return new CompanyClock($mapper, $config, $time);
	}
}
