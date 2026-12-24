<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\SepaBatchMapper;
use OCA\Rechnungswerk\Db\SepaItemMapper;
use OCP\DB\IResult;
use OCP\DB\QueryBuilder\IExpressionBuilder;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;
use PHPUnit\Framework\TestCase;

class SepaMapperTest extends TestCase {

	/** @var list<array{string, mixed, mixed}> */
	private array $params = [];
	/** @var list<string> */
	private array $calls = [];
	/** @var list<array<string, mixed>|false> */
	private array $rows = [];

	private function db(string $platform = IDBConnection::PLATFORM_MYSQL): IDBConnection {
		$this->params = [];
		$this->calls = [];
		$expr = $this->createMock(IExpressionBuilder::class);
		$expr->method('eq')->willReturnCallback(fn (string $a, $b) => "$a = $b");
		$expr->method('in')->willReturnCallback(fn (string $a, $b) => "$a IN $b");
		foreach (['gt', 'lte'] as $op) {
			$expr->method($op)->willReturnCallback(fn (string $a, $b) => "$a $op $b");
		}
		$expr->method('isNull')->willReturnCallback(fn (string $a) => "$a IS NULL");
		$expr->method('orX')->willReturnCallback(function (...$parts) {
			$this->calls[] = 'orX:' . json_encode($parts);
			return $this->createMock(\OCP\DB\QueryBuilder\ICompositeExpression::class);
		});
		$result = $this->createMock(IResult::class);
		$result->method('fetch')->willReturnCallback(fn () => array_shift($this->rows) ?? false);
		if (method_exists(IResult::class, 'fetchAssociative')) {
			$result->method('fetchAssociative')->willReturn(false);
		}
		$qb = $this->createMock(IQueryBuilder::class);
		foreach (['select', 'selectDistinct', 'from', 'where', 'andWhere', 'innerJoin', 'orderBy', 'addOrderBy', 'setMaxResults', 'forUpdate'] as $m) {
			if (method_exists(IQueryBuilder::class, $m)) {
				$qb->method($m)->willReturnCallback(function (...$args) use ($qb, $m) {
					$this->calls[] = $m . ':' . json_encode($args);
					return $qb;
				});
			}
		}
		$qb->method('expr')->willReturn($expr);
		$func = $this->createMock(\OCP\DB\QueryBuilder\IFunctionBuilder::class);
		$func->method('count')->willReturn($this->createMock(\OCP\DB\QueryBuilder\IQueryFunction::class));
		$qb->method('func')->willReturn($func);
		$qb->method('createNamedParameter')->willReturnCallback(function ($value, $type = null): string {
			$this->params[] = [$value, $type, null];
			return ':p' . count($this->params);
		});
		$qb->method('executeQuery')->willReturn($result);
		$db = $this->createMock(IDBConnection::class);
		$db->method('getQueryBuilder')->willReturn($qb);
		$db->method('getDatabaseProvider')->willReturn($platform);
		return $db;
	}

	public function testBatchLookupsBindTheIdAsInteger(): void {
		$mapper = new SepaBatchMapper($this->db());

		$this->assertNull($mapper->find(40));
		$this->assertSame([[40, IQueryBuilder::PARAM_INT, null]], $this->params);
	}

	public function testRecentBatchesAreLimitedNewestFirst(): void {
		$mapper = new SepaBatchMapper($this->db());

		$this->assertSame([], $mapper->findRecent(100, 8));
		$this->assertContains('orderBy:["id","DESC"]', $this->calls);
		$this->assertContains('setMaxResults:[100]', $this->calls);
	}

	public function testItemsOfABatch(): void {
		$mapper = new SepaItemMapper($this->db());

		$this->assertSame([], $mapper->findByBatch(40));
		$this->assertSame([[40, IQueryBuilder::PARAM_INT, null]], $this->params);
	}

	public function testMandatesInOpenBatchesAskOnlyForOpenFiles(): void {
		$mapper = new SepaItemMapper($this->db());
		$this->rows = [['mandate_id' => '5'], ['mandate_id' => 9]];

		$this->assertSame([5, 9], $mapper->findMandatesInOpenBatches([5, 6, 9]));
		$this->assertSame([['created', IQueryBuilder::PARAM_STR, null], [[5, 6, 9], IQueryBuilder::PARAM_INT_ARRAY, null]], $this->params);
	}

	public function testNoMandatesNoQuery(): void {
		$mapper = new SepaItemMapper($this->db());

		$this->assertSame([], $mapper->findMandatesInOpenBatches([]));
		$this->assertSame([], $this->calls);
	}

	public function testLockingABatchUsesARowLock(): void {
		$mapper = new SepaBatchMapper($this->db());

		$this->assertNull($mapper->findForUpdate(40));
		$this->assertNotEmpty(array_filter($this->calls, static fn (string $c) => str_starts_with($c, 'forUpdate:')));
	}

	public function testDueDirectDebitsSelectOnlyCollectableInvoices(): void {
		$mapper = new InvoiceMapper($this->db());

		$this->assertSame([], $mapper->findDirectDebitDue(new \DateTime('2026-12-30'), 8));
		$values = array_map(static fn (array $p) => $p[0] instanceof \DateTimeInterface ? $p[0]->format('Y-m-d') : $p[0], $this->params);
		$this->assertSame([Invoice::TYPE_INVOICE, Invoice::STATUS_COMMITTED, Invoice::PAYMENT_METHOD_DIRECT_DEBIT, 0, Invoice::DEBIT_RETURNED, '2026-12-30', 8], $values);
		$this->assertContains('andWhere:["paid_at IS NULL"]', $this->calls);
		$this->assertContains('orX:["debit_status IS NULL","debit_status = :p5"]', $this->calls);
		$this->assertContains('orderBy:["due_date","ASC"]', $this->calls);
	}

	public function testOpenBatchesAreCounted(): void {
		$this->rows = [['count' => '3']];
		$mapper = new SepaBatchMapper($this->db());

		$this->assertSame(3, $mapper->countOpen());
		$this->assertSame([['created', IQueryBuilder::PARAM_STR, null]], $this->params);
	}

	public function testTheSubmittedItemOfAnInvoiceIsLookedUpInSubmittedFilesOnly(): void {
		$mapper = new SepaItemMapper($this->db());

		$this->assertNull($mapper->findSubmittedForInvoice(7));
		$this->assertSame([[7, IQueryBuilder::PARAM_INT, null], ['included', IQueryBuilder::PARAM_STR, null], ['submitted', IQueryBuilder::PARAM_STR, null]], $this->params);
		$this->assertContains('orderBy:["i.id","DESC"]', $this->calls);
	}
}
