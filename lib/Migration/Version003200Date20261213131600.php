<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Migration;

use Closure;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use OCP\Migration\SimpleMigrationStep;

class Version003200Date20261213131600 extends SimpleMigrationStep {

	#[\Override]
	public function name(): string {
		return 'Steuerfrei (Inland): Befreiungsgrund je Rechnung, Vorbelegung in den Einstellungen';
	}

	#[\Override]
	public function description(): string {
		return 'Add tax_exemption_reason to the invoice table and exempt_domestic_reason_default to the settings table.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		$changed = false;
		if ($schema->hasTable('rechnungswerk_invoice')) {
			$table = $schema->getTable('rechnungswerk_invoice');
			if (!$table->hasColumn('tax_exemption_reason')) {
				$table->addColumn('tax_exemption_reason', Types::STRING, ['notnull' => false, 'length' => 255]);
				$changed = true;
			}
		}
		if ($schema->hasTable('rechnungswerk_settings')) {
			$table = $schema->getTable('rechnungswerk_settings');
			if (!$table->hasColumn('exempt_domestic_reason_default')) {
				$table->addColumn('exempt_domestic_reason_default', Types::TEXT, ['notnull' => false]);
				$changed = true;
			}
		}
		return $changed ? $schema : null;
	}
}
