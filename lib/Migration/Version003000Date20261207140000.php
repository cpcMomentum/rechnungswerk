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

/** Rundungsausgleich (BT-114): signed cent adjustment so fixed gross totals land exactly. */
class Version003000Date20261207140000 extends SimpleMigrationStep {

	public function name(): string {
		return 'Schema v0.30.0 (Rundungsausgleich am Beleg)';
	}

	public function description(): string {
		return 'Add rechnungswerk_invoice.rounding_adjustment_cents for the rounding amount BT-114.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		$geaendert = false;

		if ($schema->hasTable('rechnungswerk_invoice')) {
			$table = $schema->getTable('rechnungswerk_invoice');
			if (!$table->hasColumn('rounding_adjustment_cents')) {
				$table->addColumn('rounding_adjustment_cents', Types::BIGINT, [
					'notnull' => true,
					'default' => 0,
				]);
				$geaendert = true;
			}
		}

		return $geaendert ? $schema : null;
	}
}
