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

class Version003900Date20261221120000 extends SimpleMigrationStep {

	public const RECURRING_TABLE = 'rechnungswerk_recurring';
	public const RUN_TABLE = 'rechnungswerk_recurring_run';
	public const INDEX_RECURRING_STATUS = 'rw_rec_status';
	public const INDEX_RECURRING_TEMPLATE = 'rw_rec_template';
	public const INDEX_RECURRING_IDEMPOTENCY = 'rw_rec_idemp';
	public const INDEX_RECURRING_CUSTOMER = 'rw_rec_customer';
	public const INDEX_RECURRING_API_KEY = 'rw_rec_api_key';
	public const INDEX_RUN_UNIQUE = 'rw_run_unique';
	public const INDEX_RUN_OCCURRENCE_UNIQUE = 'rw_run_occurrence';
	public const INDEX_RUN_INVOICE = 'rw_run_invoice';
	public const INDEX_INVOICE_RECURRING = 'rw_invoice_recurring';

	#[\Override]
	public function name(): string {
		return 'Serienrechnungen';
	}

	#[\Override]
	public function description(): string {
		return 'Create recurring series and run tables and link invoices to a series.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		$schema = $schemaClosure();
		$changed = false;

		if (!$schema->hasTable(self::RECURRING_TABLE)) {
			$table = $schema->createTable(self::RECURRING_TABLE);
			$table->addColumn('id', Types::BIGINT, ['autoincrement' => true, 'notnull' => true]);
			$table->addColumn('owner_user_id', Types::STRING, ['length' => 64, 'notnull' => true]);
			$table->addColumn('name', Types::STRING, ['length' => 255, 'notnull' => true]);
			$table->addColumn('template_id', Types::BIGINT, ['notnull' => true]);
			$table->addColumn('customer_id', Types::BIGINT, ['notnull' => false, 'default' => null]);
			$table->addColumn('interval_months', Types::SMALLINT, ['notnull' => true]);
			$table->addColumn('anchor_day', Types::SMALLINT, ['notnull' => true]);
			$table->addColumn('start_date', Types::DATE, ['notnull' => true]);
			$table->addColumn('billing_mode', Types::STRING, ['length' => 16, 'notnull' => true]);
			$table->addColumn('end_type', Types::STRING, ['length' => 16, 'notnull' => true, 'default' => 'none']);
			$table->addColumn('end_count', Types::INTEGER, ['notnull' => false, 'default' => null]);
			$table->addColumn('end_date', Types::DATE, ['notnull' => false, 'default' => null]);
			$table->addColumn('next_index', Types::INTEGER, ['notnull' => true, 'default' => 0]);
			$table->addColumn('next_run_date', Types::DATE, ['notnull' => false, 'default' => null]);
			$table->addColumn('mode', Types::STRING, ['length' => 16, 'notnull' => true, 'default' => 'draft']);
			$table->addColumn('mail_subject', Types::STRING, ['length' => 255, 'notnull' => false, 'default' => null]);
			$table->addColumn('mail_body', Types::TEXT, ['notnull' => false, 'default' => null]);
			$table->addColumn('status', Types::STRING, ['length' => 16, 'notnull' => true, 'default' => 'active']);
			$table->addColumn('pause_reason', Types::STRING, ['length' => 32, 'notnull' => false, 'default' => null]);
			$table->addColumn('last_error_code', Types::STRING, ['length' => 64, 'notnull' => false, 'default' => null]);
			$table->addColumn('last_error_at', Types::DATETIME, ['notnull' => false, 'default' => null]);
			$table->addColumn('api_key_id', Types::BIGINT, ['notnull' => false, 'default' => null]);
			$table->addColumn('idempotency_key', Types::STRING, ['length' => 64, 'notnull' => false, 'default' => null]);
			$table->addColumn('created_at', Types::DATETIME, ['notnull' => true]);
			$table->addColumn('updated_at', Types::DATETIME, ['notnull' => true]);
			$table->setPrimaryKey(['id']);
			$table->addUniqueIndex(['template_id'], self::INDEX_RECURRING_TEMPLATE);
			$table->addUniqueIndex(['idempotency_key'], self::INDEX_RECURRING_IDEMPOTENCY);
			$table->addIndex(['status', 'next_run_date'], self::INDEX_RECURRING_STATUS);
			$table->addIndex(['customer_id'], self::INDEX_RECURRING_CUSTOMER);
			$table->addIndex(['api_key_id'], self::INDEX_RECURRING_API_KEY);
			$changed = true;
		}

		if (!$schema->hasTable(self::RUN_TABLE)) {
			$table = $schema->createTable(self::RUN_TABLE);
			$table->addColumn('id', Types::BIGINT, ['autoincrement' => true, 'notnull' => true]);
			$table->addColumn('recurring_id', Types::BIGINT, ['notnull' => true]);
			$table->addColumn('run_date', Types::DATE, ['notnull' => true]);
			$table->addColumn('occurrence_index', Types::INTEGER, ['notnull' => true]);
			$table->addColumn('catch_up', Types::SMALLINT, ['notnull' => true, 'default' => 0]);
			$table->addColumn('invoice_id', Types::BIGINT, ['notnull' => false, 'default' => null]);
			$table->addColumn('status', Types::STRING, ['length' => 16, 'notnull' => true, 'default' => 'created']);
			$table->addColumn('status_at', Types::DATETIME, ['notnull' => false, 'default' => null]);
			$table->addColumn('error_code', Types::STRING, ['length' => 64, 'notnull' => false, 'default' => null]);
			$table->setPrimaryKey(['id']);
			$table->addUniqueIndex(['recurring_id', 'run_date'], self::INDEX_RUN_UNIQUE);
			$table->addUniqueIndex(['recurring_id', 'occurrence_index'], self::INDEX_RUN_OCCURRENCE_UNIQUE);
			$table->addIndex(['invoice_id'], self::INDEX_RUN_INVOICE);
			$changed = true;
		}

		if ($schema->hasTable('rechnungswerk_invoice')) {
			$invoice = $schema->getTable('rechnungswerk_invoice');
			if (!$invoice->hasColumn('recurring_id')) {
				$invoice->addColumn('recurring_id', Types::BIGINT, ['notnull' => false, 'default' => null]);
				$changed = true;
			}
			if (!$invoice->hasIndex(self::INDEX_INVOICE_RECURRING)) {
				$invoice->addIndex(['recurring_id'], self::INDEX_INVOICE_RECURRING);
				$changed = true;
			}
		}

		return $changed ? $schema : null;
	}
}
