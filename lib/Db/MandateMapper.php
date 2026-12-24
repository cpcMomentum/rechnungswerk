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

/**
 * @template-extends QBMapper<Mandate>
 */
class MandateMapper extends QBMapper {
	use RequiresCompany;

	public const TABLE = 'rechnungswerk_mandate';

	public function __construct(IDBConnection $db) {
		parent::__construct($db, self::TABLE, Mandate::class);
	}

	public function find(int $id): ?Mandate {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)));
		return $this->findOneOrNull($qb);
	}

	/** Locks the row for the rest of the transaction, see RowLock. */
	public function findForUpdate(int $id): ?Mandate {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)));
		return $this->findOneOrNull(RowLock::apply($qb, $this->db));
	}

	public function findByReference(string $reference): ?Mandate {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('reference', $qb->createNamedParameter($reference, IQueryBuilder::PARAM_STR)));
		return $this->findOneOrNull($qb);
	}

	/** @return Mandate[] */
	public function findFiltered(int $companyId, ?string $reference, ?int $customerId, int $limit, int $offset, bool $withoutCustomer = false, ?string $status = null, ?string $search = null): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)));
		if ($reference !== null) {
			$qb->andWhere($qb->expr()->eq('reference', $qb->createNamedParameter($reference, IQueryBuilder::PARAM_STR)));
		}
		if ($customerId !== null) {
			$qb->andWhere($qb->expr()->eq('customer_id', $qb->createNamedParameter($customerId, IQueryBuilder::PARAM_INT)));
		}
		if ($withoutCustomer) {
			$qb->andWhere($qb->expr()->isNull('customer_id'));
		}
		if ($status !== null) {
			$qb->andWhere($qb->expr()->eq('status', $qb->createNamedParameter($status, IQueryBuilder::PARAM_STR)));
		}
		if ($search !== null) {
			$pattern = '%' . $this->db->escapeLikeParameter($search) . '%';
			$qb->andWhere($qb->expr()->orX(
				$qb->expr()->iLike('reference', $qb->createNamedParameter($pattern, IQueryBuilder::PARAM_STR)),
				$qb->expr()->iLike('account_holder', $qb->createNamedParameter($pattern, IQueryBuilder::PARAM_STR)),
			));
		}
		$qb->orderBy('created_at', 'DESC')->addOrderBy('id', 'DESC')
			->setMaxResults($limit)->setFirstResult($offset);
		return $this->findEntities($qb);
	}

	/** @return Mandate[] all of them, unpaged: a customer deletion must revoke every active mandate */
	public function findActiveByCustomer(int $customerId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('customer_id', $qb->createNamedParameter($customerId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->eq('status', $qb->createNamedParameter(Mandate::STATUS_ACTIVE, IQueryBuilder::PARAM_STR)))
			->orderBy('id', 'ASC');
		return $this->findEntities($qb);
	}

	private function findOneOrNull(IQueryBuilder $qb): ?Mandate {
		try {
			return $this->findEntity($qb);
		} catch (DoesNotExistException|MultipleObjectsReturnException) {
			return null;
		}
	}
}
