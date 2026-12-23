<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Migration\Version004200Date20261223150000;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class ProgressBillingMigrationTest extends TestCase {

	private const INVOICE = 'rechnungswerk_invoice';
	private const ITEM = 'rechnungswerk_invoice_item';

	/** @var array<string, array<string, array{0: string, 1: array<string, mixed>}>> */
	private array $added = [];
	/** @var array<string, array<string, list<string>>> */
	private array $indexes = [];

	/** getTable() returns a Doctrine Table up to ocp 33 and OCP\DB\Schema\ITable from 34 on. */
	private function table(string $name, bool $migrated): MockObject {
		$type = (new \ReflectionMethod(ISchemaWrapper::class, 'getTable'))->getReturnType();
		$table = $this->createMock($type instanceof \ReflectionNamedType ? $type->getName() : \Doctrine\DBAL\Schema\Table::class);
		$table->method('hasColumn')->willReturn($migrated);
		$table->method('hasIndex')->willReturn($migrated);
		$table->method('addColumn')->willReturnCallback(function (string $column, string $type, array $options) use ($name) {
			$this->added[$name][$column] = [$type, $options];
			$return = (new \ReflectionMethod(ISchemaWrapper::class, 'getTable'))->getReturnType();
			$class = $return instanceof \ReflectionNamedType ? $return->getName() : \Doctrine\DBAL\Schema\Table::class;
			$columnType = (new \ReflectionMethod($class, 'addColumn'))->getReturnType();
			return $this->createMock($columnType instanceof \ReflectionNamedType ? $columnType->getName() : \Doctrine\DBAL\Schema\Column::class);
		});
		$table->method('addIndex')->willReturnCallback(function (array $columns, ?string $index = null) use ($name, $table) {
			$this->indexes[$name][(string)$index] = $columns;
			return $table;
		});
		return $table;
	}

	private function migrate(bool $migrated): ?ISchemaWrapper {
		$tables = [self::INVOICE => $this->table(self::INVOICE, $migrated), self::ITEM => $this->table(self::ITEM, $migrated)];
		$schema = $this->createMock(ISchemaWrapper::class);
		$schema->method('hasTable')->willReturnCallback(static fn (string $name): bool => isset($tables[$name]));
		$schema->method('getTable')->willReturnCallback(static fn (string $name) => $tables[$name]);
		return (new Version004200Date20261223150000())->changeSchema($this->createMock(IOutput::class), static fn () => $schema, []);
	}

	public function testAddsNullableColumnsAndIndexes(): void {
		$this->assertNotNull($this->migrate(false));

		$this->assertSame([
			'order_id' => Types::BIGINT,
			'order_title' => Types::STRING,
			'billing_kind' => Types::STRING,
			'received_cents' => Types::BIGINT,
		], array_map(static fn (array $c): string => $c[0], $this->added[self::INVOICE]));
		$this->assertSame([
			'advance_invoice_id' => Types::BIGINT,
			'advance_number' => Types::STRING,
			'advance_date' => Types::DATE,
		], array_map(static fn (array $c): string => $c[0], $this->added[self::ITEM]));
		foreach ($this->added as $columns) {
			foreach ($columns as [, $options]) {
				$this->assertFalse($options['notnull']);
				$this->assertNull($options['default']);
			}
		}
		$this->assertSame(['rw_invoice_order' => ['order_id']], $this->indexes[self::INVOICE]);
		$this->assertSame(['rw_item_advance' => ['advance_invoice_id']], $this->indexes[self::ITEM]);
	}

	public function testASecondRunChangesNothing(): void {
		$this->assertNull($this->migrate(true));
		$this->assertSame([], $this->added);
		$this->assertSame([], $this->indexes);
	}
}
