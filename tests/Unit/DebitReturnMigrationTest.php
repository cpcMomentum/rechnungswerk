<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Migration\Version003700Date20261219120000 as Migration;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class DebitReturnMigrationTest extends TestCase {

	private function table(): MockObject {
		$type = (new \ReflectionMethod(ISchemaWrapper::class, 'getTable'))->getReturnType();
		return $this->createMock($type instanceof \ReflectionNamedType ? $type->getName() : \Doctrine\DBAL\Schema\Table::class);
	}

	public function testAddsTheReturnColumnsToTheItems(): void {
		$columns = [];
		$table = $this->table();
		$table->method('hasColumn')->willReturn(false);
		$table->method('addColumn')->willReturnCallback(function (string $name, string $type, array $options) use (&$columns, $table) {
			$columns[$name] = [$type, $options];
			$returnType = (new \ReflectionMethod($table, 'addColumn'))->getReturnType();
			$columnType = $returnType instanceof \ReflectionNamedType
				? $returnType->getName()
				: \Doctrine\DBAL\Schema\Column::class;
			return $this->createMock($columnType);
		});
		$schema = $this->createMock(ISchemaWrapper::class);
		$schema->method('hasTable')->with('rechnungswerk_sepa_item')->willReturn(true);
		$schema->method('getTable')->with('rechnungswerk_sepa_item')->willReturn($table);

		$this->assertSame($schema, (new Migration())->changeSchema($this->createMock(IOutput::class), static fn () => $schema, []));
		$this->assertSame([Types::STRING, ['notnull' => false, 'default' => null, 'length' => 140]], $columns['return_reason']);
		$this->assertSame(Types::BIGINT, $columns['returned_at'][0]);
		$this->assertSame(64, $columns['returned_by'][1]['length']);
		foreach ($columns as $name => [, $options]) {
			$this->assertFalse($options['notnull'], $name);
		}
	}

	public function testASecondRunChangesNothing(): void {
		$table = $this->table();
		$table->method('hasColumn')->willReturn(true);
		$table->expects($this->never())->method('addColumn');
		$schema = $this->createMock(ISchemaWrapper::class);
		$schema->method('hasTable')->willReturn(true);
		$schema->method('getTable')->willReturn($table);

		$this->assertNull((new Migration())->changeSchema($this->createMock(IOutput::class), static fn () => $schema, []));
	}
}
