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

/** Payment method per invoice with a frozen direct debit snapshot (shortened IBAN only) and the creditor settings. */
class Version003500Date20261217120000 extends SimpleMigrationStep {

	private const INVOICE_COLUMNS = [
		'payment_method' => [Types::STRING, 16],
		'mandate_id' => [Types::BIGINT, null],
		'sepa_mandate_ref' => [Types::STRING, 35],
		'sepa_debtor_iban' => [Types::STRING, 34],
		'sepa_creditor_id' => [Types::STRING, 35],
		'sepa_scheme' => [Types::STRING, 4],
	];

	private const SETTINGS_COLUMNS = [
		'sepa_creditor_id' => [Types::STRING, 35],
		'sepa_prenotice_days' => [Types::INTEGER, null],
		'sepa_lead_days' => [Types::INTEGER, null],
	];

	#[\Override]
	public function name(): string {
		return 'Zahlungsart und SEPA-Lastschrift an der Rechnung';
	}

	#[\Override]
	public function description(): string {
		return 'Add payment method and direct debit snapshot to invoices, creditor id and periods to settings.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		$changed = $this->addColumns($schema, 'rechnungswerk_invoice', self::INVOICE_COLUMNS);
		$changed = $this->addColumns($schema, 'rechnungswerk_settings', self::SETTINGS_COLUMNS) || $changed;
		return $changed ? $schema : null;
	}

	/** @param array<string, array{string, ?int}> $columns */
	private function addColumns(ISchemaWrapper $schema, string $tableName, array $columns): bool {
		if (!$schema->hasTable($tableName)) {
			return false;
		}
		$table = $schema->getTable($tableName);
		$changed = false;
		foreach ($columns as $name => [$type, $length]) {
			if ($table->hasColumn($name)) {
				continue;
			}
			$options = ['notnull' => false];
			if ($length !== null) {
				$options['length'] = $length;
			}
			$options['default'] = null;
			$table->addColumn($name, $type, $options);
			$changed = true;
		}
		return $changed;
	}
}
