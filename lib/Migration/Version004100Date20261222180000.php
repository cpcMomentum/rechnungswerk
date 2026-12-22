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

/** Period type for the performance period of a recurring series. */
class Version004100Date20261222180000 extends SimpleMigrationStep {

	private const TABLE = 'rechnungswerk_recurring';
	private const COLUMN = 'period_type';

	#[\Override]
	public function name(): string {
		return 'Serienrechnungen: Leistungszeitraum';
	}

	#[\Override]
	public function description(): string {
		return 'Add the period type to recurring series.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		if (!$schema->hasTable(self::TABLE)) {
			return null;
		}
		$table = $schema->getTable(self::TABLE);
		if ($table->hasColumn(self::COLUMN)) {
			return null;
		}
		$table->addColumn(self::COLUMN, Types::STRING, ['length' => 16, 'notnull' => true, 'default' => 'calendar']);
		return $schema;
	}
}
