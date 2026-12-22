<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCP\DB\IResult;
use OCP\DB\QueryBuilder\ICompositeExpression;
use OCP\DB\QueryBuilder\IExpressionBuilder;
use OCP\DB\QueryBuilder\IFunctionBuilder;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\DB\QueryBuilder\IQueryFunction;
use OCP\IDBConnection;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class InvoiceMapperRecurringTemplateTest extends TestCase {

	public static function invoiceListQueries(): array {
		return [
			'all invoices' => ['findAll', []],
			'filtered invoices' => ['findFiltered', [['status' => 'committed']]],
			'customer invoices' => ['findByCustomerId', [7]],
			'issued report' => ['findIssuedBetween', [new DateTime('2026-01-01'), new DateTime('2026-02-01')]],
			'paid report' => ['findPaidBetween', [new DateTime('2026-01-01'), new DateTime('2026-02-01')]],
			'pending DATEV' => ['findPendingDatev', []],
			'missing frozen documents' => ['findWithoutFrozenDocument', [10]],
			'missing frozen document count' => ['countWithoutFrozenDocument', []],
			'direct debit due' => ['findDirectDebitDue', [new DateTime('2026-12-31')]],
		];
	}

	#[DataProvider('invoiceListQueries')]
	public function testInvoiceListQueriesExcludeRecurringTemplates(string $method, array $arguments): void {
		$typeFilters = array_filter(
			$this->runQuery($method, $arguments),
			static fn (array $call): bool => $call[0] === 'invoice_type'
				&& ($call[1] === Invoice::INVOICE_TYPES || $call[1] === Invoice::TYPE_INVOICE),
		);

		$this->assertNotEmpty($typeFilters, $method . ' must restrict invoice_type');
	}

	private function runQuery(string $method, array $arguments): array {
		$calls = [];
		$parameters = [];
		$expr = $this->createMock(IExpressionBuilder::class);
		$expr->method('in')->willReturnCallback(function (string $column, mixed $parameter) use (&$calls, &$parameters): string {
			$calls[] = [$column, $parameters[$parameter] ?? $parameter];
			return 'IN-CLAUSE';
		});
		$expr->method('eq')->willReturnCallback(function (string $column, mixed $parameter) use (&$calls, &$parameters): string {
			$calls[] = [$column, $parameters[$parameter] ?? $parameter];
			return 'EQ-CLAUSE';
		});
		foreach (['gte', 'lte', 'lt'] as $comparison) {
			$expr->method($comparison)->willReturn('COMPARISON-CLAUSE');
		}
		$expr->method('isNull')->willReturn('IS-NULL-CLAUSE');
		$expr->method('orX')->willReturn($this->createMock(ICompositeExpression::class));

		$result = $this->createMock(IResult::class);
		$result->method('fetch')->willReturn(false);
		$result->method('fetchOne')->willReturn(0);
		$functions = $this->createMock(IFunctionBuilder::class);
		$functions->method('count')->willReturn($this->createMock(IQueryFunction::class));

		$qb = $this->createMock(IQueryBuilder::class);
		foreach (['select', 'from', 'where', 'andWhere', 'orderBy', 'addOrderBy', 'setMaxResults', 'setFirstResult'] as $queryMethod) {
			$qb->method($queryMethod)->willReturnSelf();
		}
		$qb->method('expr')->willReturn($expr);
		$qb->method('func')->willReturn($functions);
		$qb->method('createNamedParameter')->willReturnCallback(
			static function (mixed $value) use (&$parameters): string {
				$placeholder = ':p' . count($parameters);
				$parameters[$placeholder] = $value;
				return $placeholder;
			},
		);
		$qb->method('executeQuery')->willReturn($result);

		$db = $this->createMock(IDBConnection::class);
		$db->method('getQueryBuilder')->willReturn($qb);
		$mapper = new InvoiceMapper($db);
		$mapper->{$method}(...$arguments);

		return $calls;
	}
}
