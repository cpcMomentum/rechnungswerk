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

/** An archived company keeps its documents but takes no new ones. */
class Version004400Date20261224220000 extends SimpleMigrationStep {

	private const TABLE = 'rechnungswerk_settings';
	private const COLUMN = 'archived';

	#[\Override]
	public function name(): string {
		return 'Firmen archivieren';
	}

	#[\Override]
	public function description(): string {
		return 'Add the archived marker to the companies.';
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
		$table->addColumn(self::COLUMN, Types::SMALLINT, ['notnull' => true, 'default' => 0]);
		return $schema;
	}
}
