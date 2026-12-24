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

/** A step of its own: the index only protects the numbers once every row has its company. */
class Version004300Date20261224200100 extends SimpleMigrationStep {

	private const TABLE = 'rechnungswerk_invoice';
	private const INDEX = 'rw_invoice_company_number';

	#[\Override]
	public function name(): string {
		return 'Belegnummer je Firma eindeutig';
	}

	#[\Override]
	public function description(): string {
		return 'Document numbers are unique per company instead of per instance.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		if (!$schema->hasTable(self::TABLE)) {
			return null;
		}
		$table = $schema->getTable(self::TABLE);
		if ($table->hasIndex(self::INDEX)) {
			return null;
		}
		$table->addUniqueIndex(['company_id', 'number'], self::INDEX);
		return $schema;
	}
}
