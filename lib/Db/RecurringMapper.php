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

/** @template-extends QBMapper<Recurring> */
class RecurringMapper extends QBMapper {
	use RequiresCompany;

	public function __construct(IDBConnection $db) {
		parent::__construct($db, 'rechnungswerk_recurring', Recurring::class);
	}

	public function find(int $id): ?Recurring {
		return $this->findOneOrNull($this->byId($id));
	}

	/** Locks the series for the rest of the caller's transaction. */
	public function findForUpdate(int $id): ?Recurring {
		return $this->findOneOrNull(RowLock::apply($this->byId($id), $this->db));
	}

	public function findByIdempotencyKey(string $hash): ?Recurring {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('idempotency_key', $qb->createNamedParameter($hash, IQueryBuilder::PARAM_STR)));
		return $this->findOneOrNull($qb);
	}

	/** @return Recurring[] newest first */
	public function findFiltered(int $companyId, ?string $status = null, ?int $customerId = null, int $limit = 100, int $offset = 0): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)));
		if ($status !== null) {
			$qb->andWhere($qb->expr()->eq('status', $qb->createNamedParameter($status, IQueryBuilder::PARAM_STR)));
		}
		if ($customerId !== null) {
			$qb->andWhere($qb->expr()->eq('customer_id', $qb->createNamedParameter($customerId, IQueryBuilder::PARAM_INT)));
		}
		$qb->orderBy('created_at', 'DESC')
			->addOrderBy('id', 'DESC')
			->setMaxResults($limit)
			->setFirstResult($offset);
		return $this->findEntities($qb);
	}

	/**
	 * @param int[] $excludeIds
	 * @return Recurring[] active series whose next occurrence is due, the most recent first so that backlogs never delay today's invoices
	 */
	public function findDue(\DateTime $today, array $excludeIds, int $limit): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('status', $qb->createNamedParameter(Recurring::STATUS_ACTIVE, IQueryBuilder::PARAM_STR)))
			->andWhere($qb->expr()->lte('next_run_date', $qb->createNamedParameter($today, IQueryBuilder::PARAM_DATE_MUTABLE)));
		foreach (array_chunk($excludeIds, 500) as $chunk) {
			$qb->andWhere($qb->expr()->notIn('id', $qb->createNamedParameter($chunk, IQueryBuilder::PARAM_INT_ARRAY)));
		}
		$qb->orderBy('next_run_date', 'DESC')
			->addOrderBy('id', 'ASC')
			->setMaxResults($limit);
		return $this->findEntities($qb);
	}

	/** @return Recurring[] active and paused series with an occurrence before $today */
	public function findOverdue(\DateTime $today): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->neq('status', $qb->createNamedParameter(Recurring::STATUS_ENDED, IQueryBuilder::PARAM_STR)))
			->andWhere($qb->expr()->lt('next_run_date', $qb->createNamedParameter($today, IQueryBuilder::PARAM_DATE_MUTABLE)));
		return $this->findEntities($qb);
	}

	/** Series that would still produce documents, paused ones included. */
	public function countRunning(int $companyId): int {
		$qb = $this->db->getQueryBuilder();
		$qb->select($qb->func()->count('*', 'count'))->from($this->tableName)
			->where($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->neq('status', $qb->createNamedParameter(Recurring::STATUS_ENDED, IQueryBuilder::PARAM_STR)));
		$result = $qb->executeQuery();
		$count = (int)$result->fetchOne();
		$result->closeCursor();
		return $count;
	}

	private function byId(int $id): IQueryBuilder {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)));
		return $qb;
	}

	private function findOneOrNull(IQueryBuilder $qb): ?Recurring {
		try {
			return $this->findEntity($qb);
		} catch (DoesNotExistException|MultipleObjectsReturnException) {
			return null;
		}
	}
}
