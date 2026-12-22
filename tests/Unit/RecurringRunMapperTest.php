<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\RecurringRunMapper;
use OCP\DB\IResult;
use OCP\DB\QueryBuilder\IExpressionBuilder;
use OCP\DB\QueryBuilder\IFunctionBuilder;
use OCP\DB\QueryBuilder\IQueryFunction;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;
use PHPUnit\Framework\TestCase;

class RecurringRunMapperTest extends TestCase {

	/** @var list<string> */
	private array $columns = [];
	/** @var list<array{mixed, mixed}> */
	private array $parameters = [];
	private int|false $countResult = 0;

	private function mapper(): RecurringRunMapper {
		$this->columns = [];
		$this->parameters = [];
		$this->countResult = 0;

		$expr = $this->createMock(IExpressionBuilder::class);
		$expr->method('eq')->willReturnCallback(function (string $column): string {
			$this->columns[] = $column;
			return 'EQ(' . $column . ')';
		});

		$result = $this->createMock(IResult::class);
		$result->method('fetch')->willReturn(false);
		$result->method('fetchOne')->willReturnCallback(fn (): int|false => $this->countResult);
		$result->method('closeCursor')->willReturn(true);

		$func = $this->createMock(IFunctionBuilder::class);
		$func->method('count')->willReturn($this->createMock(IQueryFunction::class));

		$qb = $this->createMock(IQueryBuilder::class);
		foreach (['select', 'from', 'where', 'andWhere'] as $method) {
			$qb->method($method)->willReturnSelf();
		}
		$qb->method('expr')->willReturn($expr);
		$qb->method('func')->willReturn($func);
		$qb->method('createNamedParameter')->willReturnCallback(function (mixed $value, mixed $type = null): string {
			$this->parameters[] = [$value, $type];
			return ':p';
		});
		$qb->method('executeQuery')->willReturn($result);
		$qb->method('getSQL')->willReturn('SELECT *');

		$db = $this->createMock(IDBConnection::class);
		$db->method('getQueryBuilder')->willReturn($qb);
		$db->method('getDatabaseProvider')->willReturn(IDBConnection::PLATFORM_MYSQL);
		return new RecurringRunMapper($db);
	}

	public function testCountByRecurringIdReturnsTheCount(): void {
		$mapper = $this->mapper();
		$this->countResult = 3;
		$this->assertSame(3, $mapper->countByRecurringId(7));
		$this->assertSame(['recurring_id'], $this->columns);
		$this->assertSame([[7, IQueryBuilder::PARAM_INT]], $this->parameters);
	}

	public function testHasRunLooksForTheOccurrenceOfOneSeries(): void {
		$mapper = $this->mapper();
		$this->countResult = false;
		$this->assertFalse($mapper->hasRun(7, 2));
		$this->assertSame(['recurring_id', 'occurrence_index'], $this->columns);
		$this->countResult = 11;
		$this->assertTrue($mapper->hasRun(7, 2));
	}
}
