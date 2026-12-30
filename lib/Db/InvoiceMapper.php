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
 * @template-extends QBMapper<Invoice>
 */
class InvoiceMapper extends QBMapper {
	use RequiresCompany;

	public function __construct(IDBConnection $db) {
		parent::__construct($db, 'rechnungswerk_invoice', Invoice::class);
	}

	/**
	 * Documents of the company (shared pool) restricted to the given document
	 * types, newest first. owner_user_id stays on each row only as "created by";
	 * access is governed by PermissionService, not here.
	 *
	 * Quotes and invoices share this table but are listed separately (#111), so
	 * every listing query goes through here with an explicit type filter — a
	 * quote must never surface in the invoice list, nor an invoice in the quote list.
	 *
	 * @param non-empty-list<string> $types
	 * @return Invoice[]
	 */
	public function findByTypes(array $types, int $companyId, ?int $limit = null, int $offset = 0): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->in('invoice_type', $qb->createNamedParameter($types, IQueryBuilder::PARAM_STR_ARRAY)))
			->andWhere($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)))
			->orderBy('created_at', 'DESC')
			->addOrderBy('id', 'DESC');
		if ($limit !== null) {
			$qb->setMaxResults($limit)->setFirstResult($offset);
		}
		return $this->findEntities($qb);
	}

	/**
	 * @param non-empty-list<string> $types
	 */
	public function countByTypes(array $types, int $companyId): int {
		$qb = $this->db->getQueryBuilder();
		$qb->select($qb->func()->count('id', 'total'))->from($this->tableName)
			->where($qb->expr()->in('invoice_type', $qb->createNamedParameter($types, IQueryBuilder::PARAM_STR_ARRAY)))
			->andWhere($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)));
		return $this->fetchCount($qb);
	}

	/**
	 * @param int[] $ids
	 * @return array<int, ?string> Nummer je ID
	 */
	public function findNumbersByIds(array $ids): array {
		$numbers = [];
		foreach (array_chunk(array_values(array_unique($ids)), 500) as $chunk) {
			$qb = $this->db->getQueryBuilder();
			$qb->select('id', 'number')->from($this->tableName)
				->where($qb->expr()->in('id', $qb->createNamedParameter($chunk, IQueryBuilder::PARAM_INT_ARRAY)));
			$result = $qb->executeQuery();
			while ($row = $result->fetch()) {
				$numbers[(int)$row['id']] = $row['number'];
			}
			$result->closeCursor();
		}
		return $numbers;
	}

	/**
	 * @param int[] $ids
	 * @return int[] those that are advance invoices
	 */
	public function findAdvanceIds(array $ids): array {
		$found = [];
		foreach (array_chunk(array_values(array_unique($ids)), 500) as $chunk) {
			$qb = $this->db->getQueryBuilder();
			$qb->select('id')->from($this->tableName)
				->where($qb->expr()->in('id', $qb->createNamedParameter($chunk, IQueryBuilder::PARAM_INT_ARRAY)))
				->andWhere($qb->expr()->eq('billing_kind', $qb->createNamedParameter(Invoice::BILLING_PARTIAL)));
			$result = $qb->executeQuery();
			while ($row = $result->fetch()) {
				$found[] = (int)$row['id'];
			}
			$result->closeCursor();
		}
		return $found;
	}

	public function findByIdempotencyKey(string $hash): ?Invoice {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('idempotency_key', $qb->createNamedParameter($hash)));
		try {
			return $this->findEntity($qb);
		} catch (DoesNotExistException) {
			return null;
		}
	}

	/**
	 * Wie findAll(), eingegrenzt fuer Maschinenklienten und die Handy-App. Entwuerfe
	 * haben kein Rechnungsdatum und fallen bei einem Datumsfilter heraus.
	 *
	 * @param array{companyId?: int, orderNumber?: string, referenceNumber?: string, search?: string, customerId?: int, recurringId?: int, paymentStatus?: string, today?: \DateTime, status?: string, from?: \DateTime, to?: \DateTime, limit?: int, offset?: int} $filter
	 * @return Invoice[]
	 */
	public function findFiltered(array $filter): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName);
		$this->applyFilter($qb, $filter);
		$qb->orderBy('created_at', 'DESC')->addOrderBy('id', 'DESC');
		if (isset($filter['limit'])) {
			$qb->setMaxResults($filter['limit'])->setFirstResult($filter['offset'] ?? 0);
		}
		return $this->findEntities($qb);
	}

	/**
	 * Trefferzahl zu findFiltered() ohne limit/offset.
	 *
	 * @param array{companyId?: int, orderNumber?: string, referenceNumber?: string, search?: string, customerId?: int, recurringId?: int, paymentStatus?: string, today?: \DateTime, status?: string, from?: \DateTime, to?: \DateTime} $filter
	 */
	public function countFiltered(array $filter): int {
		$qb = $this->db->getQueryBuilder();
		$qb->select($qb->func()->count('id', 'total'))->from($this->tableName);
		$this->applyFilter($qb, $filter);
		return $this->fetchCount($qb);
	}

	/**
	 * Dieselbe Regel wie InvoiceService::derivePaymentStatus(), nur in SQL.
	 *
	 * @return array{openCount: int, openTotalCents: int, overdueCount: int, overdueTotalCents: int}
	 */
	public function openTotals(\DateTime $today, int $companyId, ?int $customerId = null): array {
		$open = $this->sumOpen($today, $companyId, $customerId, overdueOnly: false);
		$overdue = $this->sumOpen($today, $companyId, $customerId, overdueOnly: true);
		return [
			'openCount' => $open['count'],
			'openTotalCents' => $open['cents'],
			'overdueCount' => $overdue['count'],
			'overdueTotalCents' => $overdue['cents'],
		];
	}

	/** @return array{count: int, cents: int} */
	private function sumOpen(\DateTime $today, int $companyId, ?int $customerId, bool $overdueOnly): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select($qb->func()->count('id', 'cnt'))
			->selectAlias($qb->func()->sum('total_cents'), 'sum_cents')
			->from($this->tableName)
			->where($qb->expr()->eq('status', $qb->createNamedParameter(Invoice::STATUS_COMMITTED)))
			->andWhere($qb->expr()->eq('invoice_type', $qb->createNamedParameter(Invoice::TYPE_INVOICE)))
			->andWhere($qb->expr()->isNull('paid_at'))
			->andWhere($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)));
		if ($overdueOnly) {
			$qb->andWhere($qb->expr()->lt('due_date', $qb->createNamedParameter($today, IQueryBuilder::PARAM_DATE_MUTABLE)));
		}
		if ($customerId !== null) {
			$qb->andWhere($qb->expr()->eq('customer_id', $qb->createNamedParameter($customerId, IQueryBuilder::PARAM_INT)));
		}
		$result = $qb->executeQuery();
		$row = $result->fetch() ?: [];
		$result->closeCursor();
		return ['count' => (int)($row['cnt'] ?? 0), 'cents' => (int)($row['sum_cents'] ?? 0)];
	}

	/** @param array<string, mixed> $filter */
	private function applyFilter(IQueryBuilder $qb, array $filter): void {
		$qb->where($qb->expr()->in('invoice_type', $qb->createNamedParameter(Invoice::INVOICE_TYPES, IQueryBuilder::PARAM_STR_ARRAY)));
		if (isset($filter['companyId'])) {
			$qb->andWhere($qb->expr()->eq('company_id', $qb->createNamedParameter($filter['companyId'], IQueryBuilder::PARAM_INT)));
		}
		if (isset($filter['orderNumber'])) {
			$qb->andWhere($qb->expr()->eq('order_number', $qb->createNamedParameter($filter['orderNumber'])));
		}
		if (isset($filter['referenceNumber'])) {
			$qb->andWhere($qb->expr()->eq('reference_number', $qb->createNamedParameter($filter['referenceNumber'])));
		}
		if (isset($filter['customerId'])) {
			$qb->andWhere($qb->expr()->eq('customer_id', $qb->createNamedParameter($filter['customerId'], IQueryBuilder::PARAM_INT)));
		}
		if (isset($filter['recurringId'])) {
			$qb->andWhere($qb->expr()->eq('recurring_id', $qb->createNamedParameter($filter['recurringId'], IQueryBuilder::PARAM_INT)));
		}
		if (isset($filter['search'])) {
			$like = $qb->createNamedParameter('%' . $this->db->escapeLikeParameter($filter['search']) . '%');
			$qb->andWhere($qb->expr()->orX(
				$qb->expr()->iLike('number', $like),
				$qb->expr()->iLike('recipient_name', $like),
				$qb->expr()->iLike('recipient_customer_number', $like),
				$qb->expr()->iLike('reference_number', $like),
				$qb->expr()->iLike('order_number', $like),
			));
		}
		if (isset($filter['paymentStatus'], $filter['today'])) {
			$this->applyPaymentStatus($qb, $filter['paymentStatus'], $filter['today']);
		}
		if (isset($filter['status'])) {
			$qb->andWhere($qb->expr()->eq('status', $qb->createNamedParameter($filter['status'])));
		}
		if (isset($filter['from'])) {
			$qb->andWhere($qb->expr()->gte('issue_date', $qb->createNamedParameter($filter['from'], IQueryBuilder::PARAM_DATE_MUTABLE)));
		}
		if (isset($filter['to'])) {
			$qb->andWhere($qb->expr()->lte('issue_date', $qb->createNamedParameter($filter['to'], IQueryBuilder::PARAM_DATE_MUTABLE)));
		}
	}

	/** Spiegel von InvoiceService::derivePaymentStatus(): nur festgeschriebene Rechnungen haben einen Zahlungsstatus. */
	private function applyPaymentStatus(IQueryBuilder $qb, string $status, \DateTime $today): void {
		$qb->andWhere($qb->expr()->eq('status', $qb->createNamedParameter(Invoice::STATUS_COMMITTED)))
			->andWhere($qb->expr()->eq('invoice_type', $qb->createNamedParameter(Invoice::TYPE_INVOICE)));
		if ($status === Invoice::PAYMENT_PAID) {
			$qb->andWhere($qb->expr()->isNotNull('paid_at'));
			return;
		}
		$due = $qb->createNamedParameter($today, IQueryBuilder::PARAM_DATE_MUTABLE);
		$qb->andWhere($qb->expr()->isNull('paid_at'));
		if ($status === Invoice::PAYMENT_OVERDUE) {
			$qb->andWhere($qb->expr()->lt('due_date', $due));
		} else {
			$qb->andWhere($qb->expr()->orX($qb->expr()->isNull('due_date'), $qb->expr()->gte('due_date', $due)));
		}
	}

	private function fetchCount(IQueryBuilder $qb): int {
		$result = $qb->executeQuery();
		$count = (int)$result->fetchOne();
		$result->closeCursor();
		return $count;
	}

	/**
	 * A company's invoices (not quotes) referencing a given customer (newest first), for
	 * the customer view (#60).
	 *
	 * @return Invoice[]
	 */
	public function findByCustomerId(int $customerId, int $companyId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('customer_id', $qb->createNamedParameter($customerId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->in('invoice_type', $qb->createNamedParameter(Invoice::INVOICE_TYPES, IQueryBuilder::PARAM_STR_ARRAY)))
			->orderBy('created_at', 'DESC')
			->addOrderBy('id', 'DESC');
		return $this->findEntities($qb);
	}

	/**
	 * Invoices referenced by recurring runs, but only when they still belong to the series.
	 *
	 * @param int[] $invoiceIds
	 * @return array<int, Invoice> keyed by invoice id
	 */
	public function findByRecurringRunIds(int $recurringId, array $invoiceIds): array {
		if ($invoiceIds === []) {
			return [];
		}
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('recurring_id', $qb->createNamedParameter($recurringId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->in('id', $qb->createNamedParameter($invoiceIds, IQueryBuilder::PARAM_INT_ARRAY)));
		$invoices = $this->findEntities($qb);
		$byId = [];
		foreach ($invoices as $invoice) {
			$byId[(int)$invoice->getId()] = $invoice;
		}
		return $byId;
	}

	/**
	 * Belege fuer den Umsatzbericht, nach Rechnungsdatum: alles, was im Zeitraum
	 * ausgestellt wurde — Rechnungen (auch spaeter stornierte) und Stornos. Die
	 * stornierte Rechnung und ihr Storno heben sich auf, jeder im Zeitraum seines
	 * eigenen Datums. Entwuerfe haben weder Nummer noch Rechnungsdatum und
	 * Angebote (#111) sind kein Umsatz; beide bleiben draussen.
	 *
	 * @param \DateTime $from erster Tag des Zeitraums
	 * @param \DateTime $toExclusive Tag NACH dem letzten Tag des Zeitraums
	 * @return Invoice[] aelteste zuerst
	 */
	public function findIssuedBetween(\DateTime $from, \DateTime $toExclusive, int $companyId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->in('invoice_type', $qb->createNamedParameter(Invoice::INVOICE_TYPES, IQueryBuilder::PARAM_STR_ARRAY)))
			->andWhere($qb->expr()->in('status', $qb->createNamedParameter(
				[Invoice::STATUS_COMMITTED, Invoice::STATUS_CANCELLED],
				IQueryBuilder::PARAM_STR_ARRAY,
			)))
			->andWhere($qb->expr()->gte('issue_date', $qb->createNamedParameter($from, IQueryBuilder::PARAM_DATE_MUTABLE)))
			->andWhere($qb->expr()->lt('issue_date', $qb->createNamedParameter($toExclusive, IQueryBuilder::PARAM_DATE_MUTABLE)))
			->andWhere($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)))
			->orderBy('issue_date', 'ASC')
			->addOrderBy('id', 'ASC');
		return $this->findEntities($qb);
	}

	/**
	 * Belege fuer den Umsatzbericht, nach Zahlungseingang: Rechnungen, deren
	 * Zahldatum (#117) im Zeitraum liegt. Nur festgeschriebene Rechnungen sind
	 * zahlbar; eine nachtraeglich stornierte Rechnung zaehlt nicht mehr, weil
	 * die App die Rueckzahlung nicht kennt.
	 *
	 * @param \DateTime $from erster Tag des Zeitraums
	 * @param \DateTime $toExclusive Tag NACH dem letzten Tag des Zeitraums
	 * @return Invoice[] aelteste zuerst
	 */
	public function findPaidBetween(\DateTime $from, \DateTime $toExclusive, int $companyId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('invoice_type', $qb->createNamedParameter(Invoice::TYPE_INVOICE)))
			->andWhere($qb->expr()->eq('status', $qb->createNamedParameter(Invoice::STATUS_COMMITTED)))
			->andWhere($qb->expr()->gte('paid_at', $qb->createNamedParameter($from, IQueryBuilder::PARAM_DATETIME_MUTABLE)))
			->andWhere($qb->expr()->lt('paid_at', $qb->createNamedParameter($toExclusive, IQueryBuilder::PARAM_DATETIME_MUTABLE)))
			->andWhere($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)))
			->orderBy('paid_at', 'ASC')
			->addOrderBy('id', 'ASC');
		return $this->findEntities($qb);
	}

	/**
	 * Invoices handed to DATEV that are still awaiting a confirmation (#36).
	 *
	 * @return Invoice[]
	 */
	public function findPendingDatev(int $companyId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->in('invoice_type', $qb->createNamedParameter(Invoice::INVOICE_TYPES, IQueryBuilder::PARAM_STR_ARRAY)))
			->andWhere($qb->expr()->in('datev_status', $qb->createNamedParameter(
				[Invoice::DATEV_PENDING, Invoice::DATEV_SENDING],
				IQueryBuilder::PARAM_STR_ARRAY,
			)))
			->andWhere($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)));
		return $this->findEntities($qb);
	}

	/**
	 * Festgeschriebene Belege ohne eingefrorenes Dokument (#181, Schritt 3).
	 *
	 * Das sind zwei Gruppen: der Bestand aus der Zeit vor Schritt 2, und die
	 * seltenen Faelle, in denen das Einfrieren beim Festschreiben fehlschlug.
	 * Beide holt der Hintergrundauftrag nach.
	 *
	 * Nur echte Belege: Angebote (#111) werden nicht eingefroren, ein Angebot ist
	 * kein Beleg. Stornos gehoeren dazu, sie sind eigenstaendige Dokumente.
	 * Entwuerfe haben noch keine Nummer und nichts einzufrieren.
	 *
	 * Aeltestes zuerst, damit der Bestand in einer nachvollziehbaren Reihenfolge
	 * abgearbeitet wird und der Fortschritt bei jedem Lauf am selben Ende weitergeht.
	 *
	 * @param int $limit Groesse eines Haeppchens
	 * @return Invoice[]
	 */
	public function findWithoutFrozenDocument(int $limit): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName);
		$this->whereDocumentMissing($qb);
		$qb->orderBy('id', 'ASC')->setMaxResults($limit);
		return $this->findEntities($qb);
	}

	/**
	 * Restbestand fuer das Protokoll des Nachzieh-Auftrags: bei einem Lauf, der
	 * Haeppchen fuer Haeppchen arbeitet, ist "wie viel noch" die Zahl, an der man
	 * Fortschritt von Stillstand unterscheidet.
	 */
	public function countWithoutFrozenDocument(): int {
		$qb = $this->db->getQueryBuilder();
		$qb->select($qb->func()->count('*', 'cnt'))->from($this->tableName);
		$this->whereDocumentMissing($qb);
		$result = $qb->executeQuery();
		$count = (int)$result->fetchOne();
		$result->closeCursor();
		return $count;
	}

	/** Die Bedingung fuer "festgeschrieben, aber kein eingefrorener Beleg" — an einer Stelle. */
	private function whereDocumentMissing(IQueryBuilder $qb): void {
		$qb->where($qb->expr()->in('invoice_type', $qb->createNamedParameter(Invoice::INVOICE_TYPES, IQueryBuilder::PARAM_STR_ARRAY)))
			->andWhere($qb->expr()->in('status', $qb->createNamedParameter(
				[Invoice::STATUS_COMMITTED, Invoice::STATUS_CANCELLED],
				IQueryBuilder::PARAM_STR_ARRAY,
			)))
			->andWhere($qb->expr()->isNull('document_frozen_at'));
	}

	/**
	 * Quote numbers belonging to one revision family (#111 Modell B): the base
	 * number itself ("AN-2026-0007") and its revisions ("AN-2026-0007-1", …).
	 * Used to pick the next free revision suffix. The base is escaped so a literal
	 * '_' or '%' in a number cannot widen the LIKE match.
	 *
	 * @return string[]
	 */
	public function findQuoteNumbersInFamily(string $base, ?int $companyId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('number')->from($this->tableName)
			->where($qb->expr()->eq('invoice_type', $qb->createNamedParameter(Invoice::TYPE_QUOTE)))
			->andWhere($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->orX(
				$qb->expr()->eq('number', $qb->createNamedParameter($base)),
				$qb->expr()->like('number', $qb->createNamedParameter(
					$this->db->escapeLikeParameter($base) . '-%',
				)),
			));
		$result = $qb->executeQuery();
		$numbers = [];
		while (($row = $result->fetch()) !== false) {
			if ($row['number'] !== null) {
				$numbers[] = (string)$row['number'];
			}
		}
		$result->closeCursor();
		return $numbers;
	}

	/**
	 * @param string[] $numbers
	 * @param int[] $companyIds companies to look at, $companyId itself is left out
	 * @return list<string> those of $numbers that one of these companies uses as well
	 */
	public function findNumbersOfOthers(array $numbers, int $companyId, array $companyIds): array {
		$others = array_values(array_diff($companyIds, [$companyId]));
		$found = [];
		foreach ($others === [] ? [] : array_chunk($numbers, 500) as $chunk) {
			$qb = $this->db->getQueryBuilder();
			$qb->select('number')->from($this->tableName)
				->where($qb->expr()->in('number', $qb->createNamedParameter($chunk, IQueryBuilder::PARAM_STR_ARRAY)))
				->andWhere($qb->expr()->in('company_id', $qb->createNamedParameter($others, IQueryBuilder::PARAM_INT_ARRAY)));
			$result = $qb->executeQuery();
			while ($row = $result->fetch()) {
				$found[] = (string)$row['number'];
			}
			$result->closeCursor();
		}
		return array_values(array_unique($found));
	}

	/** @return Invoice[] unpaid direct debit invoices due by $until that are in no batch file or came back */
	public function findDirectDebitDue(\DateTime $until, int $companyId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('invoice_type', $qb->createNamedParameter(Invoice::TYPE_INVOICE)))
			->andWhere($qb->expr()->eq('status', $qb->createNamedParameter(Invoice::STATUS_COMMITTED)))
			->andWhere($qb->expr()->eq('payment_method', $qb->createNamedParameter(Invoice::PAYMENT_METHOD_DIRECT_DEBIT)))
			->andWhere($qb->expr()->isNull('paid_at'))
			->andWhere($qb->expr()->gt('total_cents', $qb->createNamedParameter(0, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->orX(
				$qb->expr()->isNull('debit_status'),
				$qb->expr()->eq('debit_status', $qb->createNamedParameter(Invoice::DEBIT_RETURNED)),
			))
			->andWhere($qb->expr()->lte('due_date', $qb->createNamedParameter($until, IQueryBuilder::PARAM_DATE_MUTABLE)))
			->andWhere($qb->expr()->eq('company_id', $qb->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)))
			->orderBy('due_date', 'ASC')->addOrderBy('id', 'ASC');
		return $this->findEntities($qb);
	}

	/**
	 * Advance and final invoices of the given orders, oldest first.
	 *
	 * @param int[] $orderIds
	 * @return array<int, Invoice[]> keyed by order id
	 */
	public function findByOrderIds(array $orderIds): array {
		$byOrder = [];
		foreach (array_chunk(array_values(array_unique($orderIds)), 500) as $chunk) {
			$qb = $this->db->getQueryBuilder();
			$qb->select('*')->from($this->tableName)
				->where($qb->expr()->in('order_id', $qb->createNamedParameter($chunk, IQueryBuilder::PARAM_INT_ARRAY)))
				->andWhere($qb->expr()->eq('invoice_type', $qb->createNamedParameter(Invoice::TYPE_INVOICE)))
				->orderBy('id', 'ASC');
			foreach ($this->findEntities($qb) as $invoice) {
				$byOrder[(int)$invoice->getOrderId()][] = $invoice;
			}
		}
		return $byOrder;
	}

	/** @param int[] $ids @return Invoice[] */
	public function findRecurringTemplatesByIds(array $ids): array {
		$templates = [];
		foreach (array_chunk(array_values(array_unique($ids)), 500) as $chunk) {
			$qb = $this->db->getQueryBuilder();
			$qb->select('*')->from($this->tableName)
				->where($qb->expr()->in('id', $qb->createNamedParameter($chunk, IQueryBuilder::PARAM_INT_ARRAY)))
				->andWhere($qb->expr()->eq('invoice_type', $qb->createNamedParameter(Invoice::TYPE_RECURRING_TEMPLATE, IQueryBuilder::PARAM_STR)));
			$templates = array_merge($templates, $this->findEntities($qb));
		}
		return $templates;
	}

	/**
	 * @throws DoesNotExistException
	 */
	public function findOne(int $id): Invoice {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)));
		return $this->findEntity($qb);
	}

	/**
	 * Like findOne() but locks the row (SELECT ... FOR UPDATE) so the caller's
	 * transaction holds it until commit. Serialises commit/cancel and prevents
	 * gaps/duplicates in the sequential number on concurrent calls.
	 *
	 * On SQLite there is no row lock; RowLock explains why that is safe there.
	 *
	 * @throws DoesNotExistException
	 */
	public function findOneForUpdate(int $id): Invoice {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->tableName)
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)));
		$qb = RowLock::apply($qb, $this->db);
		return $this->findEntity($qb);
	}
}
