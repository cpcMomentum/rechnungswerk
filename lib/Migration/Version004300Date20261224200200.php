<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Migration;

use Closure;
use OCP\DB\ISchemaWrapper;
use OCP\Migration\IOutput;
use OCP\Migration\SimpleMigrationStep;

/** A step of its own: within one step the old index would go first and leave the numbers unprotected. */
class Version004300Date20261224200200 extends SimpleMigrationStep {

	private const TABLE = 'rechnungswerk_invoice';
	private const INDEX = 'rw_invoice_number_unique';

	#[\Override]
	public function name(): string {
		return 'Alten Nummernindex entfernen';
	}

	#[\Override]
	public function description(): string {
		return 'Drop the index that made document numbers unique per instance.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		if (!$schema->hasTable(self::TABLE)) {
			return null;
		}
		$table = $schema->getTable(self::TABLE);
		if (!$table->hasIndex(self::INDEX)) {
			return null;
		}
		$table->dropIndex(self::INDEX);
		return $schema;
	}
}
