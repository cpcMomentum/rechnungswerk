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

/** The IBAN is stored only encrypted plus a keyed fingerprint; there is deliberately no plaintext column. */
class Version003400Date20261216120000 extends SimpleMigrationStep {

	public const TABLE = 'rechnungswerk_mandate';
	public const INDEX_REFERENCE = 'rw_mandate_ref';
	public const INDEX_HMAC = 'rw_mandate_hmac';
	public const INDEX_CUSTOMER = 'rw_mandate_cust';

	#[\Override]
	public function name(): string {
		return 'SEPA-Mandate';
	}

	#[\Override]
	public function description(): string {
		return 'Create rechnungswerk_mandate for SEPA direct debit mandates.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		if ($schema->hasTable(self::TABLE)) {
			return null;
		}

		$table = $schema->createTable(self::TABLE);
		$table->addColumn('id', Types::BIGINT, ['autoincrement' => true, 'notnull' => true]);
		$table->addColumn('reference', Types::STRING, ['length' => 35, 'notnull' => true]);
		$table->addColumn('scheme', Types::STRING, ['length' => 4, 'notnull' => true]);
		$table->addColumn('recurring', Types::SMALLINT, ['notnull' => true, 'default' => 1]);
		$table->addColumn('signed_at', Types::DATE, ['notnull' => true]);
		$table->addColumn('account_holder', Types::STRING, ['length' => 70, 'notnull' => true]);
		$table->addColumn('iban_enc', Types::TEXT, ['notnull' => true]);
		$table->addColumn('iban_masked', Types::STRING, ['length' => 40, 'notnull' => true]);
		$table->addColumn('iban_hmac', Types::STRING, ['length' => 128, 'notnull' => true]);
		$table->addColumn('bic', Types::STRING, ['length' => 11, 'notnull' => false, 'default' => null]);
		$table->addColumn('customer_id', Types::BIGINT, ['notnull' => false, 'default' => null]);
		$table->addColumn('debtor_street', Types::STRING, ['length' => 70, 'notnull' => false, 'default' => null]);
		$table->addColumn('debtor_postal_code', Types::STRING, ['length' => 16, 'notnull' => false, 'default' => null]);
		$table->addColumn('debtor_city', Types::STRING, ['length' => 35, 'notnull' => false, 'default' => null]);
		$table->addColumn('debtor_country', Types::STRING, ['length' => 2, 'notnull' => false, 'default' => null]);
		$table->addColumn('status', Types::STRING, ['length' => 16, 'notnull' => true]);
		$table->addColumn('final_requested', Types::SMALLINT, ['notnull' => true, 'default' => 0]);
		$table->addColumn('first_collected_at', Types::DATE, ['notnull' => false, 'default' => null]);
		$table->addColumn('last_collected_at', Types::DATE, ['notnull' => false, 'default' => null]);
		$table->addColumn('revoked_at', Types::BIGINT, ['notnull' => false, 'default' => null]);
		$table->addColumn('created_at', Types::BIGINT, ['notnull' => true, 'default' => 0]);
		$table->addColumn('created_by', Types::STRING, ['length' => 64, 'notnull' => true]);
		$table->addColumn('api_key_id', Types::BIGINT, ['notnull' => false, 'default' => null]);
		$table->setPrimaryKey(['id']);
		$table->addUniqueIndex(['reference'], self::INDEX_REFERENCE);
		$table->addIndex(['iban_hmac'], self::INDEX_HMAC);
		$table->addIndex(['customer_id'], self::INDEX_CUSTOMER);

		return $schema;
	}
}
