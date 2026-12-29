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

class Version004200Date20261223150000 extends SimpleMigrationStep {

	private const COLUMNS = [
		'rechnungswerk_invoice' => [
			'order_id' => [Types::BIGINT, []],
			'order_title' => [Types::STRING, ['length' => 255]],
			'billing_kind' => [Types::STRING, ['length' => 16]],
			'received_cents' => [Types::BIGINT, []],
		],
		'rechnungswerk_invoice_item' => [
			'advance_invoice_id' => [Types::BIGINT, []],
			'advance_number' => [Types::STRING, ['length' => 64]],
			'advance_date' => [Types::DATE, []],
		],
	];

	private const INDEXES = [
		'rechnungswerk_invoice' => ['rw_invoice_order' => 'order_id'],
		'rechnungswerk_invoice_item' => ['rw_item_advance' => 'advance_invoice_id'],
	];

	#[\Override]
	public function name(): string {
		return 'Abschlags- und Schlussrechnungen';
	}

	#[\Override]
	public function description(): string {
		return 'Link invoices to an order and invoice lines to the advance they deduct.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		$changed = false;
		foreach (self::COLUMNS as $tableName => $columns) {
			if (!$schema->hasTable($tableName)) {
				continue;
			}
			$table = $schema->getTable($tableName);
			foreach ($columns as $column => [$type, $extra]) {
				if (!$table->hasColumn($column)) {
					$table->addColumn($column, $type, $extra + ['notnull' => false, 'default' => null]);
					$changed = true;
				}
			}
			foreach (self::INDEXES[$tableName] as $index => $column) {
				if (!$table->hasIndex($index)) {
					$table->addIndex([$column], $index);
					$changed = true;
				}
			}
		}
		return $changed ? $schema : null;
	}
}
