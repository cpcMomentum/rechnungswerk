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

	/** Moves a run on only if it is still in $from, so of two processes at most one takes the next step. */
	public function advance(int $id, string $from, string $to, ?string $errorCode = null): bool {
		$qb = $this->db->getQueryBuilder();
		$qb->update($this->tableName)
			->set('status', $qb->createNamedParameter($to, IQueryBuilder::PARAM_STR))
			->set('status_at', $qb->createNamedParameter(new \DateTime(), IQueryBuilder::PARAM_DATETIME_MUTABLE)) // tz-ok: Zeitstempel
			->set('error_code', $qb->createNamedParameter($errorCode, $errorCode === null ? IQueryBuilder::PARAM_NULL : IQueryBuilder::PARAM_STR))
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->eq('status', $qb->createNamedParameter($from, IQueryBuilder::PARAM_STR)));
		return $qb->executeStatement() === 1;
	}

	/** @return RecurringRun[] runs that have been committing or sending since before $before */
	public function findStale(\DateTime $before): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->in('status', $qb->createNamedParameter([RecurringRun::STATUS_COMMITTING, RecurringRun::STATUS_SENDING], IQueryBuilder::PARAM_STR_ARRAY)))
			->andWhere($qb->expr()->lt('status_at', $qb->createNamedParameter($before, IQueryBuilder::PARAM_DATETIME_MUTABLE)));
		return $this->findEntities($qb);
	}

	/**
	 * What still needs a person: a draft that was not committed, or a committed invoice that should have been sent and was not.
	 *
	 * @param int[] $recurringIds
	 * @return list<array{id: int, recurringId: int, status: string}> oldest first, status names the missing step (commit_failed or send_failed)
	 */
	public function openFailures(array $recurringIds): array {
		$open = [];
		foreach (array_chunk($recurringIds, 500) as $chunk) {
			$qb = $this->db->getQueryBuilder();
			$param = static fn (string $value) => $qb->createNamedParameter($value, IQueryBuilder::PARAM_STR);
			$qb->select('r.id', 'r.recurring_id')->selectAlias('i.status', 'invoice_status')->from($this->tableName, 'r')
				->innerJoin('r', 'rechnungswerk_recurring', 's', $qb->expr()->eq('s.id', 'r.recurring_id'))
				->innerJoin('r', 'rechnungswerk_invoice', 'i', $qb->expr()->eq('i.id', 'r.invoice_id'))
				->leftJoin('i', 'rechnungswerk_audit', 'a', (string)$qb->expr()->andX(
					$qb->expr()->eq('a.document_id', 'i.id'),
					$qb->expr()->eq('a.document_type', $param(Invoice::TYPE_INVOICE)),
					$qb->expr()->eq('a.action', $param(AuditEntry::SEND)),
				))
				->where($qb->expr()->in('r.recurring_id', $qb->createNamedParameter($chunk, IQueryBuilder::PARAM_INT_ARRAY)))
				->andWhere($qb->expr()->orX(
					$qb->expr()->andX(
						$qb->expr()->eq('r.status', $param(RecurringRun::STATUS_COMMIT_FAILED)),
						$qb->expr()->eq('i.status', $param(Invoice::STATUS_DRAFT)),
					),
					$qb->expr()->andX(
						$qb->expr()->eq('i.status', $param(Invoice::STATUS_COMMITTED)),
						$qb->expr()->isNull('a.id'),
						$qb->expr()->orX(
							$qb->expr()->eq('r.status', $param(RecurringRun::STATUS_SEND_FAILED)),
							$qb->expr()->andX(
								$qb->expr()->eq('r.status', $param(RecurringRun::STATUS_COMMIT_FAILED)),
								$qb->expr()->eq('s.mode', $param(Recurring::MODE_COMMIT_SEND)),
							),
						),
					),
				))
				->orderBy('r.id', 'ASC');
			$result = $qb->executeQuery();
			while (($row = $result->fetch()) !== false) {
				$open[] = [
					'id' => (int)$row['id'],
					'recurringId' => (int)$row['recurring_id'],
					'status' => $row['invoice_status'] === Invoice::STATUS_DRAFT ? RecurringRun::STATUS_COMMIT_FAILED : RecurringRun::STATUS_SEND_FAILED,
				];
			}
			$result->closeCursor();
		}
		return $open;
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
