<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\SetupCheck;

use OCA\Rechnungswerk\Mcp\Core\McpSettings;
use OCA\Rechnungswerk\Mcp\McpStatus;
use OCP\IL10N;
use OCP\SetupCheck\ISetupCheck;
use OCP\SetupCheck\SetupResult;

/** Meldet unter Verwaltung › Übersicht, woran ein eingeschalteter MCP-Endpunkt still scheitert. */
class McpSetupCheck implements ISetupCheck {

	public function __construct(
		private McpSettings $settings,
		private McpStatus $status,
		private IL10N $l10n,
	) {
	}

	public function getCategory(): string {
		return 'system';
	}

	public function getName(): string {
		return $this->l10n->t('RechnungsWerk: MCP-Endpunkt für Claude');
	}

	public function run(): SetupResult {
		if (!$this->settings->isSwitchedOn()) {
			return SetupResult::success($this->l10n->t('Der MCP-Endpunkt ist ausgeschaltet.'));
		}
		$problems = $this->status->problemTexts();
		if ($problems === []) {
			return SetupResult::success($this->l10n->t('Der MCP-Endpunkt ist eingeschaltet und vollständig eingerichtet.'));
		}

		return SetupResult::warning(implode("\n\n", $problems));
	}
}
