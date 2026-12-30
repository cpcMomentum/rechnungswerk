<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\RecurringMapper;
use OCP\DB\IResult;
use OCP\DB\QueryBuilder\IExpressionBuilder;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;
use PHPUnit\Framework\TestCase;

class RecurringMapperTest extends TestCase {

	/** @var list<string> */
	private array $columns = [];
	/** @var list<array{mixed, mixed}> */
	private array $parameters = [];
	/** @var array<string, int> */
	private array $paging = [];
	private int $andWheres = 0;
	private bool $locked = false;
	private string $order = '';

	private function mapper(): RecurringMapper {
		$this->columns = [];
		$this->parameters = [];
		$this->paging = [];
		$this->andWheres = 0;
		$this->locked = false;

		$expr = $this->createMock(IExpressionBuilder::class);
		$expr->method('eq')->willReturnCallback(function (string $column): string {
			$this->columns[] = $column;
			return 'EQ(' . $column . ')';
		});
		foreach (['neq', 'lt', 'lte', 'notIn'] as $method) {
			$expr->method($method)->willReturnCallback(function (string $column) use ($method): string {
				$this->columns[] = $method . ':' . $column;
				return $method;
			});
		}
		$result = $this->createMock(IResult::class);
		$result->method('fetch')->willReturn(false);
		$result->method('closeCursor')->willReturn(true);

		$qb = $this->createMock(IQueryBuilder::class);
		$qb->method('orderBy')->willReturnCallback(function (string $column, ?string $direction = null) use ($qb): IQueryBuilder {
			$this->order = $column . ' ' . $direction;
			return $qb;
		});
		foreach (['select', 'from', 'where', 'addOrderBy'] as $method) {
			$qb->method($method)->willReturnSelf();
		}
		$qb->method('andWhere')->willReturnCallback(function () use ($qb): IQueryBuilder {
			$this->andWheres++;
			return $qb;
		});
		$qb->method('setMaxResults')->willReturnCallback(function (int $limit) use ($qb): IQueryBuilder {
			$this->paging['max'] = $limit;
			return $qb;
		});
		$qb->method('setFirstResult')->willReturnCallback(function (int $offset) use ($qb): IQueryBuilder {
			$this->paging['first'] = $offset;
			return $qb;
		});
		$qb->method('forUpdate')->willReturnCallback(function () use ($qb): IQueryBuilder {
			$this->locked = true;
			return $qb;
		});
		$qb->method('expr')->willReturn($expr);
		$qb->method('createNamedParameter')->willReturnCallback(function (mixed $value, mixed $type = null): string {
			$this->parameters[] = [$value, $type];
			return ':p';
		});
		$qb->method('executeQuery')->willReturn($result);
		$qb->method('getSQL')->willReturn('SELECT *');

		$db = $this->createMock(IDBConnection::class);
		$db->method('getQueryBuilder')->willReturn($qb);
		$db->method('getDatabaseProvider')->willReturn(IDBConnection::PLATFORM_MYSQL);
		return new RecurringMapper($db);
	}

	public function testFindBindsTheIdAsInteger(): void {
		$this->assertNull($this->mapper()->find(5));
		$this->assertSame(['id'], $this->columns);
		$this->assertSame([[5, IQueryBuilder::PARAM_INT]], $this->parameters);
	}

	public function testFindForUpdateUsesARowLock(): void {
		$this->assertNull($this->mapper()->findForUpdate(5));
		$this->assertTrue($this->locked);
		$this->assertSame(['id'], $this->columns);
	}

	public function testIdempotencyLookupUsesItsUniqueColumn(): void {
		$this->assertNull($this->mapper()->findByIdempotencyKey('hash-1'));
		$this->assertSame(['idempotency_key'], $this->columns);
		$this->assertSame([['hash-1', IQueryBuilder::PARAM_STR]], $this->parameters);
	}

	public function testFilteredCombinesStatusCustomerAndPaging(): void {
		$this->assertSame([], $this->mapper()->findFiltered(8, 'paused', 7, 20, 40));
		$this->assertSame(['company_id', 'status', 'customer_id'], $this->columns);
		$this->assertSame([
			[8, IQueryBuilder::PARAM_INT],
			['paused', IQueryBuilder::PARAM_STR],
			[7, IQueryBuilder::PARAM_INT],
		], $this->parameters);
		$this->assertSame(2, $this->andWheres);
		$this->assertSame(['max' => 20, 'first' => 40], $this->paging);
	}

	public function testFilteredWithoutFiltersStillAppliesPaging(): void {
		$this->assertSame([], $this->mapper()->findFiltered(8, null, null, 100, 0));
		$this->assertSame(['company_id'], $this->columns);
		$this->assertSame(0, $this->andWheres);
		$this->assertSame(['max' => 100, 'first' => 0], $this->paging);
	}

	public function testDueSeriesAreActiveAndNotExcluded(): void {
		$today = new \DateTime('2026-03-01');
		$this->assertSame([], $this->mapper()->findDue($today, [4, 5], 50));
		$this->assertSame(['status', 'lte:next_run_date', 'notIn:id'], $this->columns);
		$this->assertSame([
			['active', IQueryBuilder::PARAM_STR],
			[$today, IQueryBuilder::PARAM_DATE_MUTABLE],
			[[4, 5], IQueryBuilder::PARAM_INT_ARRAY],
		], $this->parameters);
		$this->assertSame(['max' => 50], $this->paging);
		$this->assertSame('next_run_date DESC', $this->order);
	}

	public function testOverdueSeriesIncludePausedButNotEndedOnes(): void {
		$today = new \DateTime('2026-03-01');
		$this->assertSame([], $this->mapper()->findOverdue($today));
		$this->assertSame(['neq:status', 'lt:next_run_date'], $this->columns);
		$this->assertSame([['ended', IQueryBuilder::PARAM_STR], [$today, IQueryBuilder::PARAM_DATE_MUTABLE]], $this->parameters);
	}
}
