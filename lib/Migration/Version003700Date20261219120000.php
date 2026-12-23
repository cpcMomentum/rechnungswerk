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

/** Who recorded a returned direct debit, when and why. */
class Version003700Date20261219120000 extends SimpleMigrationStep {

	private const COLUMNS = [
		'return_reason' => [Types::STRING, 140],
		'returned_at' => [Types::BIGINT, null],
		'returned_by' => [Types::STRING, 64],
	];

	#[\Override]
	public function name(): string {
		return 'Rücklastschriften';
	}

	#[\Override]
	public function description(): string {
		return 'Add return reason, time and user to SEPA batch items.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		if (!$schema->hasTable('rechnungswerk_sepa_item')) {
			return null;
		}
		$table = $schema->getTable('rechnungswerk_sepa_item');
		$changed = false;
		foreach (self::COLUMNS as $name => [$type, $length]) {
			if ($table->hasColumn($name)) {
				continue;
			}
			$columnOptions = ['notnull' => false, 'default' => null];
			if ($length !== null) {
				$columnOptions['length'] = $length;
			}
			$table->addColumn($name, $type, $columnOptions);
			$changed = true;
		}
		return $changed ? $schema : null;
	}
}
