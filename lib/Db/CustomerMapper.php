<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Db;

use OCP\AppFramework\Db\DoesNotExistException;
use OCP\AppFramework\Db\QBMapper;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;

/**
 * @template-extends QBMapper<Customer>
 */
class CustomerMapper extends QBMapper {
	public function __construct(IDBConnection $db) {
		parent::__construct($db, 'rechnungswerk_customer', Customer::class);
	}

	/**
	 * The shared company customer base. owner_user_id stays as "created by".
	 *
	 * @return Customer[]
	 */
	public function findAll(): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->orderBy('name', 'ASC');
		return $this->findEntities($qb);
	}

	/**
	 * @param array{search?: string, limit?: int, offset?: int} $filter
	 * @return Customer[]
	 */
	public function findFiltered(array $filter): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName);
		$this->applySearch($qb, $filter);
		$qb->orderBy('name', 'ASC')->addOrderBy('id', 'ASC');
		if (isset($filter['limit'])) {
			$qb->setMaxResults($filter['limit'])->setFirstResult($filter['offset'] ?? 0);
		}
		return $this->findEntities($qb);
	}

	/**
	 * @param array{search?: string} $filter
	 */
	public function countFiltered(array $filter): int {
		$qb = $this->db->getQueryBuilder();
		$qb->select($qb->func()->count('id', 'total'))->from($this->tableName);
		$this->applySearch($qb, $filter);
		$result = $qb->executeQuery();
		$count = (int)$result->fetchOne();
		$result->closeCursor();
		return $count;
	}

	/** @param array<string, mixed> $filter */
	private function applySearch(IQueryBuilder $qb, array $filter): void {
		if (!isset($filter['search'])) {
			return;
		}
		$like = $qb->createNamedParameter('%' . $this->db->escapeLikeParameter($filter['search']) . '%');
		$qb->where($qb->expr()->orX(
			$qb->expr()->iLike('name', $like),
			$qb->expr()->iLike('customer_number', $like),
			$qb->expr()->iLike('city', $like),
			$qb->expr()->iLike('email', $like),
		));
	}

	/**
	 * @throws DoesNotExistException
	 */
	public function findOne(int $id): Customer {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)));
		return $this->findEntity($qb);
	}

	/**
	 * Lookup by company-wide customer number for the duplicate guard.
	 *
	 * @throws DoesNotExistException
	 */
	public function findByNumber(string $customerNumber): Customer {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('customer_number', $qb->createNamedParameter($customerNumber, IQueryBuilder::PARAM_STR)));
		return $this->findEntity($qb);
	}

	/** @return Customer[] */
	public function findAllByNumberIgnoringCase(string $customerNumber): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq(
				$qb->func()->lower('customer_number'),
				$qb->createNamedParameter(mb_strtolower($customerNumber, 'UTF-8'), IQueryBuilder::PARAM_STR),
			));

		return $this->findEntities($qb);
	}
}
