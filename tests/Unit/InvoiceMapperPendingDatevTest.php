<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCP\DB\IResult;
use OCP\DB\QueryBuilder\IExpressionBuilder;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;
use PHPUnit\Framework\TestCase;

/** The confirmation poller must also see a send whose status write after the mail failed. */
class InvoiceMapperPendingDatevTest extends TestCase {

	public function testPendingDatevCoversPendingAndInterruptedSends(): void {
		$captured = ['columns' => [], 'values' => [], 'types' => []];
		$expr = $this->createMock(IExpressionBuilder::class);
		$expr->method('eq')->willReturnCallback(static fn (string $column): string => $column . '-CLAUSE');
		$expr->method('in')->willReturnCallback(function (string $column, mixed $param) use (&$captured): string {
			$captured['columns'][] = $column;
			return 'IN-CLAUSE';
		});
		$result = $this->createMock(IResult::class);
		$result->method('fetch')->willReturn(false);
		$qb = $this->createMock(IQueryBuilder::class);
		$qb->method('select')->willReturnSelf();
		$qb->method('from')->willReturnSelf();
		$qb->method('expr')->willReturn($expr);
		$qb->method('createNamedParameter')->willReturnCallback(function (mixed $value, mixed $type = null) use (&$captured): string {
			$captured['values'][] = $value;
			$captured['types'][] = $type;
			return ':p';
		});
		$qb->expects($this->once())->method('where')->with('IN-CLAUSE')->willReturnSelf();
		$qb->expects($this->exactly(2))->method('andWhere')->willReturnCallback(function (string $clause) use (&$captured, $qb): IQueryBuilder {
			$captured['and'][] = $clause;
			return $qb;
		});
		$qb->method('executeQuery')->willReturn($result);
		$db = $this->createMock(IDBConnection::class);
		$db->method('getQueryBuilder')->willReturn($qb);

		$this->assertSame([], (new InvoiceMapper($db))->findPendingDatev(8));
		$this->assertSame(['invoice_type', 'datev_status'], $captured['columns']);
		$this->assertSame([Invoice::INVOICE_TYPES, [Invoice::DATEV_PENDING, Invoice::DATEV_SENDING], 8], $captured['values']);
		$this->assertSame([IQueryBuilder::PARAM_STR_ARRAY, IQueryBuilder::PARAM_STR_ARRAY, IQueryBuilder::PARAM_INT], $captured['types']);
		$this->assertSame(['IN-CLAUSE', 'company_id-CLAUSE'], $captured['and']);
	}
}
