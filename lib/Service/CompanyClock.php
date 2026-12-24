<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTime;
use DateTimeZone;
use OCA\Rechnungswerk\Db\SettingsMapper;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\IConfig;

/** Single source for "today" on documents: Nextcloud pins PHP to UTC, which is still yesterday after local midnight. */
class CompanyClock {

	public const FALLBACK = 'Europe/Berlin';

	/** @var array<int, DateTimeZone> keyed by company id, 0 for the first company */
	private array $resolved = [];

	public function __construct(
		private readonly SettingsMapper $settingsMapper,
		private readonly IConfig $config,
		private readonly ITimeFactory $timeFactory,
	) {
	}

	/**
	 * UTC counts as unset: it is Nextcloud's value without any setting, not a choice for invoice dates.
	 *
	 * @param ?int $companyId null for the first company
	 */
	public function timeZone(?int $companyId): DateTimeZone {
		$key = $companyId ?? 0;
		if (isset($this->resolved[$key])) {
			return $this->resolved[$key];
		}
		$system = $this->config->getSystemValueString('default_timezone', '');
		return $this->resolved[$key] = self::create($this->companyValue($companyId))
			?? ($system !== 'UTC' ? self::create($system) : null)
			?? new DateTimeZone(self::FALLBACK);
	}

	/**
	 * Anchored at UTC midnight, the way DATE columns are read back, so it compares directly with stored dates.
	 *
	 * @param ?int $companyId null for the first company
	 */
	public function today(?int $companyId): DateTime {
		$local = $this->timeFactory->now()->setTimezone($this->timeZone($companyId))->format('Y-m-d'); // tz-ok: wird hier in die Firmen-Zeitzone umgerechnet
		return new DateTime($local, new DateTimeZone('UTC'));
	}

	/** The upper bound for a query across companies; whether a day has come decides today() of the own company. */
	public function latestToday(): DateTime {
		$latest = $this->today(null);
		foreach ($this->settingsMapper->findCompanies() as $company) {
			$latest = max($latest, $this->today($company->getId()));
		}
		return $latest;
	}

	public function currentYear(?int $companyId): int {
		return (int)$this->today($companyId)->format('Y');
	}

	public function reset(): void {
		$this->resolved = [];
	}

	public static function isValid(string $name): bool {
		return self::create($name) !== null;
	}

	private function companyValue(?int $companyId): string {
		if ($companyId !== null) {
			return (string)$this->settingsMapper->findById($companyId)->getTimezone();
		}
		try {
			return (string)$this->settingsMapper->findByOwner(SettingsService::COMPANY_KEY)->getTimezone();
		} catch (DoesNotExistException) {
			return '';
		}
	}

	/** @return list<string> canonical names for the picker; isValid() also takes the aliases this server knows */
	public static function zoneNames(): array {
		return DateTimeZone::listIdentifiers();
	}

	private static function create(string $name): ?DateTimeZone {
		return isset(self::knownNames()[$name]) ? new DateTimeZone($name) : null;
	}

	/** @return array<string, int> */
	private static function knownNames(): array {
		static $names = null;
		return $names ??= array_flip(DateTimeZone::listIdentifiers(DateTimeZone::ALL_WITH_BC));
	}
}
