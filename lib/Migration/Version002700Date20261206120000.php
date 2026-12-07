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

/** Lieferantennummer (BT-29): Stammdaten am Kunden, beim Auswählen des Kunden in Rechnung oder Angebot übernommen. */
class Version002700Date20261206120000 extends SimpleMigrationStep {

	public function name(): string {
		return 'Schema v0.27.0 (Lieferantennummer)';
	}

	public function description(): string {
		return 'Add rechnungswerk_customer.supplier_number and rechnungswerk_invoice.supplier_number for the buyer-assigned seller identifier BT-29 (#329).';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		$geaendert = false;

		if ($schema->hasTable('rechnungswerk_customer')) {
			$table = $schema->getTable('rechnungswerk_customer');
			if (!$table->hasColumn('supplier_number')) {
				$table->addColumn('supplier_number', Types::STRING, [
					'notnull' => false,
					'length' => 255,
					'default' => null,
				]);
				$geaendert = true;
			}
		}

		if ($schema->hasTable('rechnungswerk_invoice')) {
			$table = $schema->getTable('rechnungswerk_invoice');
			if (!$table->hasColumn('supplier_number')) {
				$table->addColumn('supplier_number', Types::STRING, [
					'notnull' => false,
					'length' => 255,
					'default' => null,
				]);
				$geaendert = true;
			}
		}

		return $geaendert ? $schema : null;
	}
}
