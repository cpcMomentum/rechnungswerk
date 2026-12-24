<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\MandateMapper;
use OCP\DB\IResult;
use OCP\DB\QueryBuilder\ICompositeExpression;
use OCP\DB\QueryBuilder\IExpressionBuilder;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;
use PHPUnit\Framework\TestCase;

class MandateMapperTest extends TestCase {

	/** @var list<array{string, mixed, mixed}> */
	private array $conditions = [];
	private int $andWheres = 0;
	private bool $locked = false;
	/** @var array<string, int> */
	private array $paging = [];

	private function mapper(): MandateMapper {
		$this->conditions = [];
		$this->andWheres = 0;
		$this->paging = [];
		$expr = $this->createMock(IExpressionBuilder::class);
		$expr->method('eq')->willReturnCallback(function (string $column, mixed $param): string {
			$this->conditions[count($this->conditions) - 1][0] = $column;
			return 'EQ(' . $column . ')';
		});
		$expr->method('iLike')->willReturnCallback(function (string $column, mixed $param): string {
			$this->conditions[count($this->conditions) - 1][0] = 'ilike:' . $column;
			return 'ILIKE(' . $column . ')';
		});
		$expr->method('isNull')->willReturnCallback(function (string $column): string {
			$this->conditions[] = ['isnull:' . $column, null, null];
			return 'ISNULL(' . $column . ')';
		});
		$expr->method('orX')->willReturn($this->createMock(ICompositeExpression::class));
		$result = $this->createMock(IResult::class);
		$result->method('fetch')->willReturn(false);
		if (method_exists(IResult::class, 'fetchAssociative')) {
			$result->method('fetchAssociative')->willReturn(false);
		}
		$qb = $this->createMock(IQueryBuilder::class);
		foreach (['select', 'from', 'orderBy', 'addOrderBy', 'where'] as $method) {
			$qb->method($method)->willReturnSelf();
		}
		$this->locked = false;
		$qb->method('forUpdate')->willReturnCallback(function () use ($qb) {
			$this->locked = true;
			return $qb;
		});
		$qb->method('andWhere')->willReturnCallback(function () use ($qb) {
			$this->andWheres++;
			return $qb;
		});
		$qb->method('setMaxResults')->willReturnCallback(function (?int $n) use ($qb) {
			$this->paging['max'] = (int)$n;
			return $qb;
		});
		$qb->method('setFirstResult')->willReturnCallback(function (int $n) use ($qb) {
			$this->paging['first'] = $n;
			return $qb;
		});
		$qb->method('expr')->willReturn($expr);
		$qb->method('createNamedParameter')->willReturnCallback(function (mixed $value, mixed $type = null): string {
			$this->conditions[] = ['', $value, $type];
			return ':p';
		});
		$qb->method('executeQuery')->willReturn($result);
		$db = $this->createMock(IDBConnection::class);
		$db->method('getQueryBuilder')->willReturn($qb);
		$db->method('escapeLikeParameter')->willReturnCallback(static fn (string $p) => addcslashes($p, '%_\\'));
		return new MandateMapper($db);
	}

	public function testFindReturnsNullForAnUnknownId(): void {
		$this->assertNull($this->mapper()->find(5));
		$this->assertSame([['id', 5, IQueryBuilder::PARAM_INT]], $this->conditions);
	}

	public function testFindByReferenceBindsTheReferenceAsString(): void {
		$this->assertNull($this->mapper()->findByReference('M-1'));
		$this->assertSame([['reference', 'M-1', IQueryBuilder::PARAM_STR]], $this->conditions);
	}

	public function testFilteredWithoutFiltersOnlyAsksForTheCompany(): void {
		$this->assertSame([], $this->mapper()->findFiltered(8, null, null, 100, 0));
		$this->assertSame(0, $this->andWheres);
		$this->assertSame(['max' => 100, 'first' => 0], $this->paging);
	}

	public function testFilteredCombinesReferenceAndCustomer(): void {
		$this->assertSame([], $this->mapper()->findFiltered(8, 'M-1', 7, 20, 40));
		$this->assertSame(2, $this->andWheres);
		$this->assertSame(['max' => 20, 'first' => 40], $this->paging);
		$this->assertSame([['company_id', 8, IQueryBuilder::PARAM_INT], ['reference', 'M-1', IQueryBuilder::PARAM_STR], ['customer_id', 7, IQueryBuilder::PARAM_INT]], $this->conditions);
	}

	public function testActiveByCustomerSelectsOnlyActiveMandatesOfThatCustomerWithoutLimit(): void {
		$this->assertSame([], $this->mapper()->findActiveByCustomer(7));
		$this->assertSame([['customer_id', 7, IQueryBuilder::PARAM_INT], ['status', 'active', IQueryBuilder::PARAM_STR]], $this->conditions);
		$this->assertSame([], $this->paging);
	}

	public function testFilteredFindsActiveMandatesWithoutCustomerBySearch(): void {
		$this->assertSame([], $this->mapper()->findFiltered(8, null, null, 500, 0, withoutCustomer: true, status: 'active', search: '50%'));

		$this->assertSame([
			['company_id', 8, IQueryBuilder::PARAM_INT],
			['isnull:customer_id', null, null],
			['status', 'active', IQueryBuilder::PARAM_STR],
			['ilike:reference', '%50\\%%', IQueryBuilder::PARAM_STR],
			['ilike:account_holder', '%50\\%%', IQueryBuilder::PARAM_STR],
		], $this->conditions);
	}

	public function testLockingAMandateUsesARowLock(): void {
		$this->assertNull($this->mapper()->findForUpdate(5));
		$this->assertSame([['id', 5, IQueryBuilder::PARAM_INT]], $this->conditions);
		$this->assertTrue($this->locked);
	}
}
