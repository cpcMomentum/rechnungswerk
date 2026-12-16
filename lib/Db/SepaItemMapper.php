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

/** @template-extends QBMapper<SepaItem> */
class SepaItemMapper extends QBMapper {

	public function __construct(IDBConnection $db) {
		parent::__construct($db, 'rechnungswerk_sepa_item', SepaItem::class);
	}

	/** @return SepaItem[] */
	public function findByBatch(int $batchId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('batch_id', $qb->createNamedParameter($batchId, IQueryBuilder::PARAM_INT)))
			->orderBy('id', 'ASC');
		return $this->findEntities($qb);
	}

	/** The collection of an invoice that went to the bank and has not come back yet. */
	public function findSubmittedForInvoice(int $invoiceId): ?SepaItem {
		$qb = $this->db->getQueryBuilder();
		$qb->select('i.*')
			->from($this->tableName, 'i')
			->innerJoin('i', 'rechnungswerk_sepa_batch', 'b', $qb->expr()->eq('b.id', 'i.batch_id'))
			->where($qb->expr()->eq('i.invoice_id', $qb->createNamedParameter($invoiceId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->eq('i.status', $qb->createNamedParameter(SepaItem::STATUS_INCLUDED, IQueryBuilder::PARAM_STR)))
			->andWhere($qb->expr()->eq('b.status', $qb->createNamedParameter(SepaBatch::STATUS_SUBMITTED, IQueryBuilder::PARAM_STR)))
			->orderBy('i.id', 'DESC')
			->setMaxResults(1);
		$items = $this->findEntities($qb);
		return $items[0] ?? null;
	}

	/** @return int[] those of $mandateIds that sit in a batch file not yet submitted or discarded */
	public function findMandatesInOpenBatches(array $mandateIds): array {
		if ($mandateIds === []) {
			return [];
		}
		$qb = $this->db->getQueryBuilder();
		$qb->selectDistinct('i.mandate_id')
			->from($this->tableName, 'i')
			->innerJoin('i', 'rechnungswerk_sepa_batch', 'b', $qb->expr()->eq('b.id', 'i.batch_id'))
			->where($qb->expr()->eq('b.status', $qb->createNamedParameter(SepaBatch::STATUS_CREATED, IQueryBuilder::PARAM_STR)))
			->andWhere($qb->expr()->in('i.mandate_id', $qb->createNamedParameter(array_values($mandateIds), IQueryBuilder::PARAM_INT_ARRAY)));
		$result = $qb->executeQuery();
		$ids = [];
		while (($row = $result->fetch()) !== false) {
			$ids[] = (int)$row['mandate_id'];
		}
		$result->closeCursor();
		return $ids;
	}
}
