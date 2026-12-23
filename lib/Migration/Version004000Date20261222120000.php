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

/** Optional account holder for the company bank details. */
class Version004000Date20261222120000 extends SimpleMigrationStep {

	private const TABLE = 'rechnungswerk_settings';
	private const COLUMN = 'account_holder';

	#[\Override]
	public function name(): string {
		return 'Kontoinhaber';
	}

	#[\Override]
	public function description(): string {
		return 'Add an optional account holder to the company settings.';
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
		$table->addColumn(self::COLUMN, Types::STRING, ['length' => 70, 'notnull' => false, 'default' => null]);
		return $schema;
	}
}
