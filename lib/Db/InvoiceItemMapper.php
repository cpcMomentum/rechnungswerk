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

/**
 * @template-extends QBMapper<InvoiceItem>
 */
class InvoiceItemMapper extends QBMapper {
	public function __construct(IDBConnection $db) {
		parent::__construct($db, 'rechnungswerk_invoice_item', InvoiceItem::class);
	}

	/** @return InvoiceItem[] */
	public function findByInvoice(int $invoiceId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('invoice_id', $qb->createNamedParameter($invoiceId, IQueryBuilder::PARAM_INT)))
			->orderBy('sort_order', 'ASC')
			->addOrderBy('id', 'ASC');
		return $this->findEntities($qb);
	}

	/** @param int[] $invoiceIds @return array<int, InvoiceItem[]> */
	public function findByInvoiceIds(array $invoiceIds): array {
		$items = [];
		foreach (array_chunk(array_values(array_unique($invoiceIds)), 500) as $chunk) {
			$qb = $this->db->getQueryBuilder();
			$qb->select('*')->from($this->tableName)
				->where($qb->expr()->in('invoice_id', $qb->createNamedParameter($chunk, IQueryBuilder::PARAM_INT_ARRAY)))
				->orderBy('sort_order', 'ASC')
				->addOrderBy('id', 'ASC');
			foreach ($this->findEntities($qb) as $item) {
				$items[(int)$item->getInvoiceId()][] = $item;
			}
		}
		return $items;
	}

	public function deleteByInvoice(int $invoiceId): void {
		$qb = $this->db->getQueryBuilder();
		$qb->delete($this->tableName)
			->where($qb->expr()->eq('invoice_id', $qb->createNamedParameter($invoiceId, IQueryBuilder::PARAM_INT)));
		$qb->executeStatement();
	}
}
