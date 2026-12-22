<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCP\DB\IResult;
use OCP\DB\QueryBuilder\IExpressionBuilder;
use OCP\DB\QueryBuilder\IFunctionBuilder;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\DB\QueryBuilder\IQueryFunction;
use OCP\IDBConnection;

/** Records WHERE clauses as readable text so mapper tests need no database. */
trait RecordingQueryBuilder {

	/** @var list<array{select: list<string>, where: list<string>, order: list<string>, maxResults: ?int, firstResult: ?int}> */
	private array $queries = [];

	/** @param array<string, mixed>|false $fetchRow @param int $fetchOne */
	private function recordingDb(array|false $fetchRow = false, int $fetchOne = 0): IDBConnection {
		$db = $this->createMock(IDBConnection::class);
		$db->method('escapeLikeParameter')->willReturnCallback(static fn (string $s): string => addcslashes($s, '%_\\'));
		$db->method('getQueryBuilder')->willReturnCallback(fn (): IQueryBuilder => $this->newRecordingQuery($fetchRow, $fetchOne));
		return $db;
	}

	/** @param array<string, mixed>|false $fetchRow */
	private function newRecordingQuery(array|false $fetchRow, int $fetchOne): IQueryBuilder {
		$index = count($this->queries);
		$this->queries[$index] = ['select' => [], 'where' => [], 'order' => [], 'maxResults' => null, 'firstResult' => null];
		$params = [];

		$expr = $this->createMock(IExpressionBuilder::class);
		$binary = static fn (string $op): \Closure => static fn (string $x, string $y, mixed $type = null): string => "$x $op $y";
		$expr->method('eq')->willReturnCallback($binary('='));
		$expr->method('lt')->willReturnCallback($binary('<'));
		$expr->method('gte')->willReturnCallback($binary('>='));
		$expr->method('lte')->willReturnCallback($binary('<='));
		$expr->method('in')->willReturnCallback($binary('IN'));
		$expr->method('iLike')->willReturnCallback($binary('ILIKE'));
		$expr->method('isNull')->willReturnCallback(static fn (string $x): string => "$x IS NULL");
		$expr->method('isNotNull')->willReturnCallback(static fn (string $x): string => "$x IS NOT NULL");
		$expr->method('orX')->willReturnCallback(static fn (string|RecordedExpression ...$parts): RecordedExpression => new RecordedExpression('(' . implode(' OR ', array_map('strval', $parts)) . ')'));

		$func = $this->createMock(IFunctionBuilder::class);
		$func->method('count')->willReturnCallback(fn (string $col, string $alias = ''): IQueryFunction => $this->queryFunction("COUNT($col)"));
		$func->method('sum')->willReturnCallback(fn (string $col): IQueryFunction => $this->queryFunction("SUM($col)"));

		$result = $this->createMock(IResult::class);
		$result->method('fetch')->willReturn($fetchRow);
		$result->method('fetchOne')->willReturn($fetchOne);

		$render = static function (string|\Stringable $clause) use (&$params): string {
			return (string)preg_replace_callback('/:p(\d+)/', static fn (array $m): string => $params[(int)$m[1]], (string)$clause);
		};

		$qb = $this->createMock(IQueryBuilder::class);
		$qb->method('expr')->willReturn($expr);
		$qb->method('func')->willReturn($func);
		$qb->method('createNamedParameter')->willReturnCallback(static function (mixed $value, mixed $type = null) use (&$params): string {
			$params[] = match (true) {
				$value instanceof DateTime => $value->format('Y-m-d'),
				is_array($value) => '[' . implode(',', $value) . ']',
				default => (string)$value,
			};
			return ':p' . (count($params) - 1);
		});
		$qb->method('select')->willReturnCallback(function (mixed ...$cols) use ($index, $qb): IQueryBuilder {
			$this->queries[$index]['select'] = [...$this->queries[$index]['select'], ...array_map('strval', $cols)];
			return $qb;
		});
		$qb->method('selectAlias')->willReturnCallback(function (mixed $col, string $alias) use ($index, $qb): IQueryBuilder {
			$this->queries[$index]['select'][] = "$col AS $alias";
			return $qb;
		});
		$qb->method('from')->willReturnSelf();
		$whereCollector = function (string|\Stringable $clause) use ($index, $qb, $render): IQueryBuilder {
			$this->queries[$index]['where'][] = $render($clause);
			return $qb;
		};
		$qb->method('where')->willReturnCallback(function (string|\Stringable $clause) use ($index, $qb, $render): IQueryBuilder {
			$this->queries[$index]['where'] = [$render($clause)];
			return $qb;
		});
		$qb->method('andWhere')->willReturnCallback($whereCollector);
		$orderCollector = function (string $col, string $dir = 'ASC') use ($index, $qb): IQueryBuilder {
			$this->queries[$index]['order'][] = "$col $dir";
			return $qb;
		};
		$qb->method('orderBy')->willReturnCallback($orderCollector);
		$qb->method('addOrderBy')->willReturnCallback($orderCollector);
		$qb->method('setMaxResults')->willReturnCallback(function (?int $n) use ($index, $qb): IQueryBuilder {
			$this->queries[$index]['maxResults'] = $n;
			return $qb;
		});
		$qb->method('setFirstResult')->willReturnCallback(function (int $n) use ($index, $qb): IQueryBuilder {
			$this->queries[$index]['firstResult'] = $n;
			return $qb;
		});
		$qb->method('executeQuery')->willReturn($result);
		return $qb;
	}

	private function queryFunction(string $sql): IQueryFunction {
		$function = $this->createMock(IQueryFunction::class);
		$function->method('__toString')->willReturn($sql);
		return $function;
	}
}
