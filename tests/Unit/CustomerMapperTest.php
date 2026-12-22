<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\CustomerMapper;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\DB\IResult;
use OCP\DB\QueryBuilder\IExpressionBuilder;
use OCP\DB\QueryBuilder\IFunctionBuilder;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\DB\QueryBuilder\IQueryFunction;
use OCP\IDBConnection;
use PHPUnit\Framework\TestCase;

class CustomerMapperTest extends TestCase {

	/** @var list<array{mixed, mixed}> */
	private array $parameters = [];
	/** @var list<string> */
	private array $columns = [];
	/** @var list<array{string, string}> */
	private array $orderings = [];

	private function mapper(): CustomerMapper {
		$this->parameters = [];
		$this->columns = [];
		$this->orderings = [];

		$expr = $this->createMock(IExpressionBuilder::class);
		$expr->method('eq')->willReturnCallback(function (mixed $column) {
			if (is_string($column)) {
				$this->columns[] = $column;
			}

			return 'EQ';
		});
		$function = $this->createMock(IFunctionBuilder::class);
		$function->method('lower')->willReturn($this->createMock(IQueryFunction::class));
		$result = $this->createMock(IResult::class);
		$result->method('fetch')->willReturn(false);
		$result->method('closeCursor')->willReturn(true);
		if (method_exists(IResult::class, 'fetchAssociative')) {
			$result->method('fetchAssociative')->willReturn(false);
		}
		$qb = $this->createMock(IQueryBuilder::class);
		foreach (['select', 'from', 'where'] as $method) {
			$qb->method($method)->willReturnSelf();
		}
		$qb->method('orderBy')->willReturnCallback(function (string $column, string $direction) use ($qb): IQueryBuilder {
			$this->orderings[] = [$column, $direction];

			return $qb;
		});
		$qb->method('expr')->willReturn($expr);
		$qb->method('func')->willReturn($function);
		$qb->method('createNamedParameter')->willReturnCallback(function (mixed $value, mixed $type = null): string {
			$this->parameters[] = [$value, $type];

			return ':p';
		});
		$qb->method('executeQuery')->willReturn($result);
		$db = $this->createMock(IDBConnection::class);
		$db->method('getQueryBuilder')->willReturn($qb);

		return new CustomerMapper($db);
	}

	public function testFindAllOrdersCustomersByName(): void {
		$this->assertSame([], $this->mapper()->findAll());
		$this->assertSame([['name', 'ASC']], $this->orderings);
	}

	public function testFindOneBindsTheIdAsInteger(): void {
		try {
			$this->mapper()->findOne(7);
			$this->fail('Erwartete DoesNotExistException');
		} catch (DoesNotExistException) {
			$this->assertSame(['id'], $this->columns);
			$this->assertSame([[7, IQueryBuilder::PARAM_INT]], $this->parameters);
		}
	}

	public function testFindByNumberBindsTheNumberAsString(): void {
		try {
			$this->mapper()->findByNumber('K-1001');
			$this->fail('Erwartete DoesNotExistException');
		} catch (DoesNotExistException) {
			$this->assertSame(['customer_number'], $this->columns);
			$this->assertSame([['K-1001', IQueryBuilder::PARAM_STR]], $this->parameters);
		}
	}

	public function testFindAllByNumberIgnoringCaseBindsLowercaseValue(): void {
		$this->assertSame([], $this->mapper()->findAllByNumberIgnoringCase('K-1001'));
		$this->assertSame([['k-1001', IQueryBuilder::PARAM_STR]], $this->parameters);
	}
}
