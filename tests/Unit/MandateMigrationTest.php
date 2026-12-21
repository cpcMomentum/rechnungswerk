<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Migration\Version003400Date20261216120000;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class MandateMigrationTest extends TestCase {

	/** createTable() returns a Doctrine Table up to ocp 33 and OCP\DB\Schema\ITable from 34 on. */
	private function table(): MockObject {
		$type = (new \ReflectionMethod(ISchemaWrapper::class, 'createTable'))->getReturnType();
		return $this->createMock($type instanceof \ReflectionNamedType ? $type->getName() : \Doctrine\DBAL\Schema\Table::class);
	}

	public function testCreatesTheMandateTable(): void {
		$columns = [];
		$table = $this->table();
		$table->method('addColumn')->willReturnCallback(function (string $name, string $type, array $options) use (&$columns, $table) {
			$columns[$name] = [$type, $options];
			$returnType = (new \ReflectionMethod($table, 'addColumn'))->getReturnType();
			$columnType = $returnType instanceof \ReflectionNamedType
				? $returnType->getName()
				: \Doctrine\DBAL\Schema\Column::class;
			return $this->createMock($columnType);
		});
		$table->expects($this->once())->method('setPrimaryKey')->with(['id']);
		$table->expects($this->once())->method('addUniqueIndex')->with(['reference'], Version003400Date20261216120000::INDEX_REFERENCE);

		$schema = $this->createMock(ISchemaWrapper::class);
		$schema->method('hasTable')->with(Version003400Date20261216120000::TABLE)->willReturn(false);
		$schema->expects($this->once())->method('createTable')->with(Version003400Date20261216120000::TABLE)->willReturn($table);

		$result = (new Version003400Date20261216120000())->changeSchema($this->createMock(IOutput::class), static fn () => $schema, []);

		$this->assertSame($schema, $result);
		$this->assertSame(Types::STRING, $columns['reference'][0]);
		$this->assertSame(35, $columns['reference'][1]['length']);
		$this->assertTrue($columns['reference'][1]['notnull']);
		$this->assertSame(Types::TEXT, $columns['iban_enc'][0]);
		$this->assertSame(128, $columns['iban_hmac'][1]['length']);
		$this->assertSame(Types::SMALLINT, $columns['recurring'][0]);
		$this->assertSame(Types::SMALLINT, $columns['final_requested'][0]);
		$this->assertSame(Types::DATE, $columns['signed_at'][0]);
		$this->assertSame(70, $columns['account_holder'][1]['length']);
		$this->assertFalse($columns['bic'][1]['notnull']);
		$this->assertFalse($columns['customer_id'][1]['notnull']);
		$this->assertArrayNotHasKey('iban', $columns);
	}

	public function testASecondRunChangesNothing(): void {
		$schema = $this->createMock(ISchemaWrapper::class);
		$schema->method('hasTable')->willReturn(true);
		$schema->expects($this->never())->method('createTable');

		$this->assertNull((new Version003400Date20261216120000())->changeSchema($this->createMock(IOutput::class), static fn () => $schema, []));
	}

	public function testNamesFitEveryDatabase(): void {
		$this->assertLessThanOrEqual(27, strlen(Version003400Date20261216120000::TABLE));
		foreach ([Version003400Date20261216120000::INDEX_REFERENCE, Version003400Date20261216120000::INDEX_HMAC, Version003400Date20261216120000::INDEX_CUSTOMER] as $index) {
			$this->assertLessThanOrEqual(30, strlen($index));
		}
	}
}
