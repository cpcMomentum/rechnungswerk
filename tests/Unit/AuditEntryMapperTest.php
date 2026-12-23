<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\AuditEntryMapper;
use OCA\Rechnungswerk\Db\Recurring;
use OCP\DB\IResult;
use OCP\DB\QueryBuilder\IExpressionBuilder;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;
use PHPUnit\Framework\TestCase;

class AuditEntryMapperTest extends TestCase {

	public function testFindByDocumentFiltersIdAndDocumentType(): void {
		$columns = [];
		$parameters = [];
		$expr = $this->createMock(IExpressionBuilder::class);
		$expr->method('eq')->willReturnCallback(
			function (string $column) use (&$columns): string {
				$columns[] = $column;
				return 'EQ(' . $column . ')';
			},
		);

		$result = $this->createMock(IResult::class);
		$result->method('fetch')->willReturn(false);
		$result->method('closeCursor')->willReturn(true);

		$qb = $this->createMock(IQueryBuilder::class);
		foreach (['select', 'from', 'where', 'andWhere', 'orderBy', 'addOrderBy'] as $method) {
			$qb->method($method)->willReturnSelf();
		}
		$qb->method('expr')->willReturn($expr);
		$qb->method('createNamedParameter')->willReturnCallback(
			function (mixed $value, mixed $type = null) use (&$parameters): string {
				$parameters[] = [$value, $type];
				return ':p' . count($parameters);
			},
		);
		$qb->method('executeQuery')->willReturn($result);

		$db = $this->createMock(IDBConnection::class);
		$db->method('getQueryBuilder')->willReturn($qb);

		$this->assertSame([], (new AuditEntryMapper($db))->findByDocument(7, 'recurring'));
		$this->assertSame(['document_id', 'document_type'], $columns);
		$this->assertSame([
			[7, IQueryBuilder::PARAM_INT],
			['recurring', IQueryBuilder::PARAM_STR],
		], $parameters);
	}

	public function testExistingDocumentIdsUsesFetchForInvoices(): void {
		[$existing, $table, $parameters] = $this->runExistingDocumentIds(null);

		$this->assertSame([7 => true, 9 => true], $existing);
		$this->assertSame('rechnungswerk_invoice', $table);
		$this->assertSame([[[7, 9], IQueryBuilder::PARAM_INT_ARRAY]], $parameters);
	}

	public function testExistingDocumentIdsUsesFetchForRecurringSeries(): void {
		[$existing, $table, $parameters] = $this->runExistingDocumentIds(Recurring::TYPE_SERIES);

		$this->assertSame([7 => true, 9 => true], $existing);
		$this->assertSame('rechnungswerk_recurring', $table);
		$this->assertSame([[[7, 9], IQueryBuilder::PARAM_INT_ARRAY]], $parameters);
	}

	/** @return array{array<int, true>, string, array<int, array{mixed, mixed}>} */
	private function runExistingDocumentIds(?string $documentType): array {
		$tableName = '';
		$parameters = [];
		$expr = $this->createMock(IExpressionBuilder::class);
		$expr->method('in')->willReturn('IN-CLAUSE');

		$result = $this->createMock(IResult::class);
		$result->method('fetch')->willReturnOnConsecutiveCalls(['id' => 7], ['id' => 9], false);
		$result->method('closeCursor')->willReturn(true);
		// NC 32 has no fetchAssociative(). Configure it only when the installed
		// interface provides it, so this test also runs against the NC 32 OCP package.
		if (method_exists($result, 'fetchAssociative')) {
			$result->method('fetchAssociative')->willReturn(false);
		}

		$qb = $this->createMock(IQueryBuilder::class);
		$qb->method('select')->willReturnSelf();
		$qb->method('from')->willReturnCallback(
			function (string $table) use (&$tableName, &$qb): IQueryBuilder {
				$tableName = $table;
				return $qb;
			},
		);
		$qb->method('where')->willReturnSelf();
		$qb->method('expr')->willReturn($expr);
		$qb->method('createNamedParameter')->willReturnCallback(
			function (mixed $value, mixed $type = null) use (&$parameters): string {
				$parameters[] = [$value, $type];
				return ':p' . count($parameters);
			},
		);
		$qb->method('executeQuery')->willReturn($result);

		$db = $this->createMock(IDBConnection::class);
		$db->method('getQueryBuilder')->willReturn($qb);
		$existing = (new AuditEntryMapper($db))->existingDocumentIds([7, 9, 7], $documentType);

		return [$existing, $tableName, $parameters];
	}
}
