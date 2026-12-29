<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Migration;

use Closure;
use OCA\Rechnungswerk\Service\SettingsService;
use OCP\DB\ISchemaWrapper;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\DB\Types;
use OCP\IDBConnection;
use OCP\Migration\IOutput;
use OCP\Migration\SimpleMigrationStep;

class Version004300Date20261224200000 extends SimpleMigrationStep {

	private const TABLES = [
		'rechnungswerk_invoice',
		'rechnungswerk_recurring',
		'rechnungswerk_mandate',
		'rechnungswerk_sepa_batch',
		'rechnungswerk_audit',
	];

	public function __construct(
		private readonly IDBConnection $db,
	) {
	}

	#[\Override]
	public function name(): string {
		return 'Firma je Beleg';
	}

	#[\Override]
	public function description(): string {
		return 'Assign every document, series, mandate, SEPA batch and audit entry to its company.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		$changed = false;
		foreach (self::TABLES as $tableName) {
			if (!$schema->hasTable($tableName)) {
				continue;
			}
			$table = $schema->getTable($tableName);
			if (!$table->hasColumn('company_id')) {
				$table->addColumn('company_id', Types::BIGINT, ['notnull' => false, 'default' => null]);
				$changed = true;
			}
		}
		return $changed ? $schema : null;
	}

	#[\Override]
	public function postSchemaChange(IOutput $output, Closure $schemaClosure, array $options): void {
		$companyId = null;
		foreach (self::TABLES as $table) {
			if (!$this->hasOpenRows($table)) {
				continue;
			}
			$companyId ??= $this->firstCompany() ?? $this->createFirstCompany();
			$update = $this->db->getQueryBuilder();
			$update->update($table)
				->set('company_id', $update->createNamedParameter($companyId, IQueryBuilder::PARAM_INT))
				->where($update->expr()->isNull('company_id'));
			$update->executeStatement();
		}
	}

	private function hasOpenRows(string $table): bool {
		$select = $this->db->getQueryBuilder();
		$select->select('id')->from($table)->where($select->expr()->isNull('company_id'))->setMaxResults(1);
		$result = $select->executeQuery();
		$found = $result->fetchOne() !== false;
		$result->closeCursor();
		return $found;
	}

	private function firstCompany(): ?int {
		$select = $this->db->getQueryBuilder();
		$select->select('id')->from('rechnungswerk_settings')
			->where($select->expr()->eq('owner_user_id', $select->createNamedParameter(SettingsService::COMPANY_KEY)));
		$result = $select->executeQuery();
		$id = $result->fetchOne();
		$result->closeCursor();
		return $id === false ? null : (int)$id;
	}

	private function createFirstCompany(): int {
		$now = (new \DateTime())->format('Y-m-d H:i:s'); // tz-ok: Zeitstempel
		$insert = $this->db->getQueryBuilder();
		$insert->insert('rechnungswerk_settings')->values([
			'owner_user_id' => $insert->createNamedParameter(SettingsService::COMPANY_KEY),
			'created_at' => $insert->createNamedParameter($now),
			'updated_at' => $insert->createNamedParameter($now),
		]);
		$insert->executeStatement();
		return $insert->getLastInsertId();
	}
}
