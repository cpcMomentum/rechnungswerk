<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Migration\Version003600Date20261218120000 as Migration;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class SepaBatchMigrationTest extends TestCase {

	/** createTable() returns a Doctrine Table up to ocp 33 and OCP\DB\Schema\ITable from 34 on. */
	private function table(string $method = 'createTable'): MockObject {
		$type = (new \ReflectionMethod(ISchemaWrapper::class, $method))->getReturnType();
		return $this->createMock($type instanceof \ReflectionNamedType ? $type->getName() : \Doctrine\DBAL\Schema\Table::class);
	}

	/** @param array<string, array{string, array<string, mixed>}> $columns */
	private function capture(MockObject $table, array &$columns, array &$indexes): void {
		$table->method('addColumn')->willReturnCallback(function (string $name, string $type, array $options) use (&$columns, $table) {
			$columns[$name] = [$type, $options];
			$returnType = (new \ReflectionMethod($table, 'addColumn'))->getReturnType();
			$columnType = $returnType instanceof \ReflectionNamedType
				? $returnType->getName()
				: \Doctrine\DBAL\Schema\Column::class;
			return $this->createMock($columnType);
		});
		$table->method('addIndex')->willReturnCallback(function (array $cols, string $name) use (&$indexes, $table) {
			$indexes[$name] = $cols;
			return $table;
		});
		$table->method('addUniqueIndex')->willReturnCallback(function (array $cols, string $name) use (&$indexes, $table) {
			$indexes['unique:' . $name] = $cols;
			return $table;
		});
	}

	public function testCreatesBothTablesAndExtendsTheInvoice(): void {
		$batchColumns = $itemColumns = $invoiceColumns = $indexes = [];
		$batch = $this->table();
		$item = $this->table();
		$invoice = $this->table('getTable');
		$this->capture($batch, $batchColumns, $indexes);
		$this->capture($item, $itemColumns, $indexes);
		$this->capture($invoice, $invoiceColumns, $indexes);
		$invoice->method('hasColumn')->willReturnCallback(static fn (string $c) => $c === 'mandate_id');
		$invoice->method('hasIndex')->willReturn(false);

		$schema = $this->createMock(ISchemaWrapper::class);
		$schema->method('hasTable')->willReturnCallback(static fn (string $t) => $t === 'rechnungswerk_invoice');
		$schema->method('createTable')->willReturnMap([[Migration::BATCH_TABLE, $batch], [Migration::ITEM_TABLE, $item]]);
		$schema->method('getTable')->with('rechnungswerk_invoice')->willReturn($invoice);

		$this->assertSame($schema, (new Migration())->changeSchema($this->createMock(IOutput::class), static fn () => $schema, []));

		$this->assertSame(35, $batchColumns['msg_id'][1]['length']);
		$this->assertSame(Types::BIGINT, $batchColumns['total_cents'][0]);
		$this->assertSame(Types::DATE, $batchColumns['collection_date_min'][0]);
		$this->assertFalse($batchColumns['submitted_at'][1]['notnull']);
		$this->assertSame(Types::BIGINT, $itemColumns['invoice_id'][0]);
		$this->assertSame(Types::DATE, $itemColumns['collection_date'][0]);
		$this->assertSame(35, $itemColumns['end_to_end_id'][1]['length']);
		$this->assertArrayNotHasKey('debtor_iban', $itemColumns, 'no bank data in the item table');
		$this->assertSame([Types::STRING, ['length' => 16, 'notnull' => false, 'default' => null]], $invoiceColumns['debit_status']);
		$this->assertSame(['msg_id'], $indexes['unique:' . Migration::INDEX_BATCH_MSG]);
		$this->assertSame(['mandate_id'], $indexes[Migration::INDEX_INVOICE_MANDATE]);
		$this->assertSame(['invoice_id'], $indexes[Migration::INDEX_ITEM_INVOICE]);
	}

	public function testASecondRunChangesNothing(): void {
		$invoice = $this->table('getTable');
		$invoice->method('hasColumn')->willReturn(true);
		$invoice->method('hasIndex')->willReturn(true);
		$invoice->expects($this->never())->method('addColumn');
		$schema = $this->createMock(ISchemaWrapper::class);
		$schema->method('hasTable')->willReturn(true);
		$schema->method('getTable')->willReturn($invoice);
		$schema->expects($this->never())->method('createTable');

		$this->assertNull((new Migration())->changeSchema($this->createMock(IOutput::class), static fn () => $schema, []));
	}

	public function testNamesFitEveryDatabase(): void {
		$this->assertLessThanOrEqual(27, strlen(Migration::BATCH_TABLE));
		$this->assertLessThanOrEqual(27, strlen(Migration::ITEM_TABLE));
		foreach ([Migration::INDEX_BATCH_MSG, Migration::INDEX_BATCH_STATUS, Migration::INDEX_ITEM_BATCH, Migration::INDEX_ITEM_INVOICE, Migration::INDEX_ITEM_MANDATE, Migration::INDEX_INVOICE_MANDATE] as $index) {
			$this->assertLessThanOrEqual(30, strlen($index));
		}
	}
}
