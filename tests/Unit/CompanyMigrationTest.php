<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Migration\Version004300Date20261224200000;
use OCA\Rechnungswerk\Migration\Version004300Date20261224200100;
use OCA\Rechnungswerk\Migration\Version004300Date20261224200200;
use OCP\DB\IResult;
use OCP\DB\ISchemaWrapper;
use OCP\DB\QueryBuilder\IExpressionBuilder;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\DB\Types;
use OCP\IDBConnection;
use OCP\Migration\IOutput;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class CompanyMigrationTest extends TestCase {

	/** @var array<string, array<string, array{0: string, 1: array<string, mixed>}>> */
	private array $added = [];
	/** @var list<string> */
	private array $indexCalls = [];
	/** @var list<string> */
	private array $writes = [];

	/** @param list<string> $existingIndexes */
	private function schema(bool $hasColumn, array $existingIndexes = []): ISchemaWrapper {
		$schema = $this->createMock(ISchemaWrapper::class);
		$schema->method('hasTable')->willReturn(true);
		$schema->method('getTable')->willReturnCallback(fn (string $name) => $this->table($name, $hasColumn, $existingIndexes));
		return $schema;
	}

	/** @param list<string> $existingIndexes */
	private function table(string $name, bool $hasColumn, array $existingIndexes): MockObject {
		$type = (new \ReflectionMethod(ISchemaWrapper::class, 'getTable'))->getReturnType();
		$class = $type instanceof \ReflectionNamedType ? $type->getName() : \Doctrine\DBAL\Schema\Table::class;
		$table = $this->createMock($class);
		$table->method('hasColumn')->willReturn($hasColumn);
		$table->method('hasIndex')->willReturnCallback(static fn (string $i): bool => in_array($i, $existingIndexes, true));
		$table->method('addColumn')->willReturnCallback(function (string $column, string $type, array $options) use ($name, $class) {
			$this->added[$name][$column] = [$type, $options];
			$columnType = (new \ReflectionMethod($class, 'addColumn'))->getReturnType();
			return $this->createMock($columnType instanceof \ReflectionNamedType ? $columnType->getName() : \Doctrine\DBAL\Schema\Column::class);
		});
		$table->method('addUniqueIndex')->willReturnCallback(function (array $columns, ?string $index = null) use ($table) {
			$this->indexCalls[] = 'add ' . $index . ' ' . implode(',', $columns);
			return $table;
		});
		$table->method('dropIndex')->willReturnCallback(function (string $index) use ($table) {
			$this->indexCalls[] = 'drop ' . $index;
			return $table;
		});
		return $table;
	}

	private function addColumns(bool $hasColumn): ?ISchemaWrapper {
		$schema = $this->schema($hasColumn);
		return (new Version004300Date20261224200000($this->createMock(IDBConnection::class)))
			->changeSchema($this->createMock(IOutput::class), static fn () => $schema, []);
	}

	/** @param list<string> $existing */
	private function changeIndex(Version004300Date20261224200100|Version004300Date20261224200200 $step, array $existing): ?ISchemaWrapper {
		$schema = $this->schema(true, $existing);
		return $step->changeSchema($this->createMock(IOutput::class), static fn () => $schema, []);
	}

	public function testEveryOwnedTableGetsANullableCompany(): void {
		$this->assertNotNull($this->addColumns(false));
		$expected = ['company_id' => [Types::BIGINT, ['notnull' => false, 'default' => null]]];
		$this->assertSame([
			'rechnungswerk_invoice' => $expected,
			'rechnungswerk_recurring' => $expected,
			'rechnungswerk_mandate' => $expected,
			'rechnungswerk_sepa_batch' => $expected,
			'rechnungswerk_audit' => $expected,
		], $this->added);
	}

	public function testASecondRunAddsNothing(): void {
		$this->assertNull($this->addColumns(true));
		$this->assertSame([], $this->added);
	}

	public function testTheNumberBecomesUniquePerCompanyBeforeTheOldIndexGoes(): void {
		$old = 'rw_invoice_number_unique';
		$this->assertNotNull($this->changeIndex(new Version004300Date20261224200100(), [$old]));
		$this->assertSame(['add rw_invoice_company_number company_id,number'], $this->indexCalls);

		$this->assertNotNull($this->changeIndex(new Version004300Date20261224200200(), [$old, 'rw_invoice_company_number']));
		$this->assertSame(['add rw_invoice_company_number company_id,number', 'drop ' . $old], $this->indexCalls);
	}

	public function testASecondRunLeavesTheIndexesAlone(): void {
		$this->assertNull($this->changeIndex(new Version004300Date20261224200100(), ['rw_invoice_company_number']));
		$this->assertNull($this->changeIndex(new Version004300Date20261224200200(), ['rw_invoice_company_number']));
		$this->assertSame([], $this->indexCalls);
	}

	/** @param list<string> $openTables tables that still have rows without a company */
	private function backfill(array $openTables, int|false $company): void {
		$db = $this->createMock(IDBConnection::class);
		$db->method('getQueryBuilder')->willReturnCallback(fn (): IQueryBuilder => $this->query($openTables, $company));
		(new Version004300Date20261224200000($db))->postSchemaChange($this->createMock(IOutput::class), static fn () => null, []);
	}

	/** @param list<string> $openTables */
	private function query(array $openTables, int|false $company): IQueryBuilder {
		$table = $set = '';
		$where = [];
		$expr = $this->createMock(IExpressionBuilder::class);
		$expr->method('isNull')->willReturnCallback(static fn (string $c): string => "$c IS NULL");
		$expr->method('eq')->willReturnCallback(static fn (string $c, string $v): string => "$c=$v");
		$qb = $this->createMock(IQueryBuilder::class);
		$qb->method('expr')->willReturn($expr);
		$qb->method('createNamedParameter')->willReturnCallback(static fn (mixed $v): string => (string)$v);
		$name = static function (string $t) use (&$table, $qb): IQueryBuilder {
			$table = $t;
			return $qb;
		};
		$qb->method('select')->willReturnSelf();
		$qb->method('setMaxResults')->willReturnSelf();
		$qb->method('from')->willReturnCallback($name);
		$qb->method('update')->willReturnCallback($name);
		$qb->method('insert')->willReturnCallback($name);
		$qb->method('where')->willReturnCallback(static function (string $w) use (&$where, $qb): IQueryBuilder {
			$where[] = $w;
			return $qb;
		});
		$qb->method('set')->willReturnCallback(static function (string $c, string $v) use (&$set, $qb): IQueryBuilder {
			$set = "$c=$v";
			return $qb;
		});
		$qb->method('values')->willReturnCallback(static function (array $v) use (&$set, $qb): IQueryBuilder {
			$set = 'new ' . $v['owner_user_id'];
			return $qb;
		});
		$qb->method('executeQuery')->willReturnCallback(function () use (&$table, &$where, $openTables, $company): IResult {
			$found = match ($where) {
				['company_id IS NULL'] => in_array($table, $openTables, true) ? 1 : false,
				['owner_user_id=__company__'] => $company,
			};
			$result = $this->createMock(IResult::class);
			$result->method('fetchOne')->willReturn($found);
			return $result;
		});
		$qb->method('executeStatement')->willReturnCallback(function () use (&$table, &$set, &$where): int {
			$this->writes[] = trim("$table: $set " . implode(' AND ', $where));
			return 1;
		});
		$qb->method('getLastInsertId')->willReturn(12);
		return $qb;
	}

	public function testOnlyOpenRowsGoToTheExistingCompany(): void {
		$this->backfill(['rechnungswerk_invoice', 'rechnungswerk_audit'], 3);
		$this->assertSame([
			'rechnungswerk_invoice: company_id=3 company_id IS NULL',
			'rechnungswerk_audit: company_id=3 company_id IS NULL',
		], $this->writes);
	}

	public function testDocumentsWithoutAnyCompanyGetOneNewCompany(): void {
		$this->backfill(['rechnungswerk_invoice', 'rechnungswerk_mandate'], false);
		$this->assertSame([
			'rechnungswerk_settings: new __company__',
			'rechnungswerk_invoice: company_id=12 company_id IS NULL',
			'rechnungswerk_mandate: company_id=12 company_id IS NULL',
		], $this->writes);
	}

	public function testAnEmptyAppStaysEmpty(): void {
		$this->backfill([], false);
		$this->assertSame([], $this->writes);
	}
}
