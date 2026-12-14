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

class Version003300Date20261213220000 extends SimpleMigrationStep {

	#[\Override]
	public function name(): string {
		return 'Steuersätze konfigurierbar: Liste mit Sätzen und Beschriftungen';
	}

	#[\Override]
	public function description(): string {
		return 'Add tax_rates to the settings table.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		if (!$schema->hasTable('rechnungswerk_settings')) {
			return null;
		}
		$table = $schema->getTable('rechnungswerk_settings');
		if ($table->hasColumn('tax_rates')) {
			return null;
		}
		$table->addColumn('tax_rates', Types::TEXT, ['notnull' => false]);
		return $schema;
	}
}
