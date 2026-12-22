<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Db;

use OCP\AppFramework\Db\QBMapper;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;

/** @template-extends QBMapper<RecurringRun> */
class RecurringRunMapper extends QBMapper {

	public function __construct(IDBConnection $db) {
		parent::__construct($db, 'rechnungswerk_recurring_run', RecurringRun::class);
	}

	public function hasRun(int $recurringId, int $occurrenceIndex): bool {
		$qb = $this->db->getQueryBuilder();
		$qb->select('id')->from($this->tableName)
			->where($qb->expr()->eq('recurring_id', $qb->createNamedParameter($recurringId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->eq('occurrence_index', $qb->createNamedParameter($occurrenceIndex, IQueryBuilder::PARAM_INT)));
		$result = $qb->executeQuery();
		try {
			return $result->fetchOne() !== false;
		} finally {
			$result->closeCursor();
		}
	}

	/** @return RecurringRun[] newest occurrence first */
	public function findForSeries(int $recurringId, int $limit, int $offset): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('recurring_id', $qb->createNamedParameter($recurringId, IQueryBuilder::PARAM_INT)))
			->orderBy('occurrence_index', 'DESC')
			->addOrderBy('id', 'DESC')
			->setMaxResults($limit)
			->setFirstResult($offset);
		return $this->findEntities($qb);
	}

	public function countByRecurringId(int $recurringId): int {
		$qb = $this->db->getQueryBuilder();
		$qb->select($qb->func()->count('*', 'cnt'))->from($this->tableName)
			->where($qb->expr()->eq('recurring_id', $qb->createNamedParameter($recurringId, IQueryBuilder::PARAM_INT)));
		$result = $qb->executeQuery();
		try {
			return (int)$result->fetchOne();
		} finally {
			$result->closeCursor();
		}
	}
}
