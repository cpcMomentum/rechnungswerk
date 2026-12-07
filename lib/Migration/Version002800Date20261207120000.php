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

/** Kundennummer (BT-46): beim Auswählen des Kunden in Rechnung oder Angebot übernommen. */
class Version002800Date20261207120000 extends SimpleMigrationStep {

	public function name(): string {
		return 'Schema v0.28.0 (Kundennummer am Beleg)';
	}

	public function description(): string {
		return 'Add rechnungswerk_invoice.recipient_customer_number for the buyer identifier BT-46.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		$geaendert = false;

		if ($schema->hasTable('rechnungswerk_invoice')) {
			$table = $schema->getTable('rechnungswerk_invoice');
			if (!$table->hasColumn('recipient_customer_number')) {
				$table->addColumn('recipient_customer_number', Types::STRING, [
					'notnull' => false,
					'length' => 64,
					'default' => null,
				]);
				$geaendert = true;
			}
		}

		return $geaendert ? $schema : null;
	}
}
