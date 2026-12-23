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

/** SEPA batch files with their items and the direct debit status of an invoice. */
class Version003600Date20261218120000 extends SimpleMigrationStep {

	public const BATCH_TABLE = 'rechnungswerk_sepa_batch';
	public const ITEM_TABLE = 'rechnungswerk_sepa_item';
	public const INDEX_BATCH_MSG = 'rw_sepab_msg';
	public const INDEX_BATCH_STATUS = 'rw_sepab_status';
	public const INDEX_ITEM_BATCH = 'rw_sepai_batch';
	public const INDEX_ITEM_INVOICE = 'rw_sepai_inv';
	public const INDEX_ITEM_MANDATE = 'rw_sepai_mandate';
	public const INDEX_INVOICE_MANDATE = 'rw_invoice_mandate';

	#[\Override]
	public function name(): string {
		return 'SEPA-Sammeldateien';
	}

	#[\Override]
	public function description(): string {
		return 'Create the SEPA batch and item tables, add debit_status and a mandate index to invoices.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		$changed = false;

		if (!$schema->hasTable(self::BATCH_TABLE)) {
			$table = $schema->createTable(self::BATCH_TABLE);
			$table->addColumn('id', Types::BIGINT, ['autoincrement' => true, 'notnull' => true]);
			$table->addColumn('msg_id', Types::STRING, ['length' => 35, 'notnull' => true]);
			$table->addColumn('scheme', Types::STRING, ['length' => 4, 'notnull' => true]);
			$table->addColumn('status', Types::STRING, ['length' => 16, 'notnull' => true]);
			$table->addColumn('tx_count', Types::INTEGER, ['notnull' => true, 'default' => 0]);
			$table->addColumn('total_cents', Types::BIGINT, ['notnull' => true, 'default' => 0]);
			$table->addColumn('collection_date_min', Types::DATE, ['notnull' => false, 'default' => null]);
			$table->addColumn('collection_date_max', Types::DATE, ['notnull' => false, 'default' => null]);
			$table->addColumn('file_sha256', Types::STRING, ['length' => 64, 'notnull' => false, 'default' => null]);
			$table->addColumn('created_at', Types::BIGINT, ['notnull' => true, 'default' => 0]);
			$table->addColumn('created_by', Types::STRING, ['length' => 64, 'notnull' => true]);
			$table->addColumn('submitted_at', Types::BIGINT, ['notnull' => false, 'default' => null]);
			$table->addColumn('submitted_by', Types::STRING, ['length' => 64, 'notnull' => false, 'default' => null]);
			$table->addColumn('discarded_at', Types::BIGINT, ['notnull' => false, 'default' => null]);
			$table->addColumn('discarded_by', Types::STRING, ['length' => 64, 'notnull' => false, 'default' => null]);
			$table->setPrimaryKey(['id']);
			$table->addUniqueIndex(['msg_id'], self::INDEX_BATCH_MSG);
			$table->addIndex(['status'], self::INDEX_BATCH_STATUS);
			$changed = true;
		}

		if (!$schema->hasTable(self::ITEM_TABLE)) {
			$table = $schema->createTable(self::ITEM_TABLE);
			$table->addColumn('id', Types::BIGINT, ['autoincrement' => true, 'notnull' => true]);
			$table->addColumn('batch_id', Types::BIGINT, ['notnull' => true]);
			$table->addColumn('invoice_id', Types::BIGINT, ['notnull' => true]);
			$table->addColumn('invoice_number', Types::STRING, ['length' => 64, 'notnull' => false, 'default' => null]);
			$table->addColumn('mandate_id', Types::BIGINT, ['notnull' => true]);
			$table->addColumn('mandate_reference', Types::STRING, ['length' => 35, 'notnull' => true]);
			$table->addColumn('debtor_name', Types::STRING, ['length' => 70, 'notnull' => false, 'default' => null]);
			$table->addColumn('amount_cents', Types::BIGINT, ['notnull' => true]);
			$table->addColumn('sequence_type', Types::STRING, ['length' => 4, 'notnull' => true]);
			$table->addColumn('collection_date', Types::DATE, ['notnull' => true]);
			$table->addColumn('end_to_end_id', Types::STRING, ['length' => 35, 'notnull' => true]);
			$table->addColumn('status', Types::STRING, ['length' => 16, 'notnull' => true]);
			$table->setPrimaryKey(['id']);
			$table->addIndex(['batch_id'], self::INDEX_ITEM_BATCH);
			$table->addIndex(['invoice_id'], self::INDEX_ITEM_INVOICE);
			$table->addIndex(['mandate_id'], self::INDEX_ITEM_MANDATE);
			$changed = true;
		}

		if ($schema->hasTable('rechnungswerk_invoice')) {
			$invoice = $schema->getTable('rechnungswerk_invoice');
			if (!$invoice->hasColumn('debit_status')) {
				$invoice->addColumn('debit_status', Types::STRING, ['length' => 16, 'notnull' => false, 'default' => null]);
				$changed = true;
			}
			if ($invoice->hasColumn('mandate_id') && !$invoice->hasIndex(self::INDEX_INVOICE_MANDATE)) {
				$invoice->addIndex(['mandate_id'], self::INDEX_INVOICE_MANDATE);
				$changed = true;
			}
		}

		return $changed ? $schema : null;
	}
}
