<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk;

use OCA\Rechnungswerk\AppInfo\Application;
use OCP\App\IAppManager;
use OCP\Capabilities\ICapability;

/**
 * Wofür die Handy-App den Server fragt, statt Versionen zu vergleichen: Der Schlüssel
 * steht erst in der Liste, wenn die Schnittstelle da ist. Ein fehlender Eintrag
 * bedeutet "älterer Server", ein unbekannter Schlüssel darf ein Klient ignorieren.
 */
class Capabilities implements ICapability {

	/** @var list<string> */
	public const FEATURES = [
		'invoice_search',
		'invoice_payment_filter',
		'invoice_customer_filter',
		'open_summary',
		'list_paging',
	];

	public function __construct(
		private readonly IAppManager $appManager,
	) {
	}

	/** @return array{rechnungswerk: array{version: string, features: list<string>}} */
	public function getCapabilities(): array {
		return [
			Application::APP_ID => [
				'version' => $this->appManager->getAppVersion(Application::APP_ID),
				'features' => self::FEATURES,
			],
		];
	}
}
