<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Db;

use OCP\AppFramework\Db\DoesNotExistException;
use OCP\AppFramework\Db\MultipleObjectsReturnException;
use OCP\AppFramework\Db\QBMapper;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;

/** @template-extends QBMapper<SepaBatch> */
class SepaBatchMapper extends QBMapper {
	use RequiresCompany;

	public function __construct(IDBConnection $db) {
		parent::__construct($db, 'rechnungswerk_sepa_batch', SepaBatch::class);
	}

	public function find(int $id): ?SepaBatch {
		return $this->one($id, false);
	}

	/** Locks the row for a status change, see RowLock. */
	public function findForUpdate(int $id): ?SepaBatch {
		return $this->one($id, true);
	}

	/** @return SepaBatch[] newest first */
	public function findRecent(int $limit, int $companyId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)))
			->orderBy('id', 'DESC')
			->setMaxResults($limit);
		return $this->findEntities($qb);
	}

	public function countOpen(): int {
		$qb = $this->db->getQueryBuilder();
		$qb->select($qb->func()->count('*', 'count'))->from($this->tableName)
			->where($qb->expr()->eq('status', $qb->createNamedParameter(SepaBatch::STATUS_CREATED, IQueryBuilder::PARAM_STR)));
		$result = $qb->executeQuery();
		$row = $result->fetch();
		$result->closeCursor();
		return is_array($row) ? (int)$row['count'] : 0;
	}

	private function one(int $id, bool $lock): ?SepaBatch {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)));
		if ($lock) {
			$qb = RowLock::apply($qb, $this->db);
		}
		try {
			return $this->findEntity($qb);
		} catch (DoesNotExistException|MultipleObjectsReturnException) {
			return null;
		}
	}
}
