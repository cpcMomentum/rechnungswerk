<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Migration\Version003900Date20261221120000 as Migration;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class RecurringMigrationTest extends TestCase {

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

	public function testCreatesRecurringTablesAndExtendsInvoice(): void {
		$recurringColumns = $runColumns = $invoiceColumns = $indexes = [];
		$recurring = $this->table();
		$run = $this->table();
		$invoice = $this->table('getTable');
		$this->capture($recurring, $recurringColumns, $indexes);
		$this->capture($run, $runColumns, $indexes);
		$this->capture($invoice, $invoiceColumns, $indexes);
		$invoice->method('hasColumn')->willReturn(false);
		$invoice->method('hasIndex')->willReturn(false);

		$schema = $this->createMock(ISchemaWrapper::class);
		$schema->method('hasTable')->willReturnCallback(static fn (string $table) => $table === 'rechnungswerk_invoice');
		$schema->method('createTable')->willReturnMap([
			[Migration::RECURRING_TABLE, $recurring],
			[Migration::RUN_TABLE, $run],
		]);
		$schema->method('getTable')->with('rechnungswerk_invoice')->willReturn($invoice);

		$this->assertSame($schema, (new Migration())->changeSchema($this->createMock(IOutput::class), static fn () => $schema, []));

		$this->assertSame(Types::BIGINT, $recurringColumns['id'][0]);
		$this->assertSame(Types::SMALLINT, $recurringColumns['interval_months'][0]);
		$this->assertSame(Types::DATE, $recurringColumns['start_date'][0]);
		$this->assertSame(Types::TEXT, $recurringColumns['mail_body'][0]);
		$this->assertSame(Types::DATETIME, $recurringColumns['created_at'][0]);
		$this->assertSame(Types::BIGINT, $runColumns['recurring_id'][0]);
		$this->assertSame(Types::SMALLINT, $runColumns['catch_up'][0]);
		$this->assertSame(Types::BIGINT, $invoiceColumns['recurring_id'][0]);
		$this->assertSame(['recurring_id', 'run_date'], $indexes['unique:' . Migration::INDEX_RUN_UNIQUE]);
		$this->assertSame(['recurring_id', 'occurrence_index'], $indexes['unique:' . Migration::INDEX_RUN_OCCURRENCE_UNIQUE]);
		$this->assertSame(['idempotency_key'], $indexes['unique:' . Migration::INDEX_RECURRING_IDEMPOTENCY]);
		$this->assertSame(['recurring_id'], $indexes[Migration::INDEX_INVOICE_RECURRING]);
	}

	public function testSecondRunChangesNothing(): void {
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
		$this->assertLessThanOrEqual(27, strlen(Migration::RECURRING_TABLE));
		$this->assertLessThanOrEqual(27, strlen(Migration::RUN_TABLE));
		foreach ([
			Migration::INDEX_RECURRING_STATUS,
			Migration::INDEX_RECURRING_TEMPLATE,
			Migration::INDEX_RECURRING_IDEMPOTENCY,
			Migration::INDEX_RUN_UNIQUE,
			Migration::INDEX_RUN_OCCURRENCE_UNIQUE,
			Migration::INDEX_RUN_INVOICE,
			Migration::INDEX_INVOICE_RECURRING,
		] as $index) {
			$this->assertLessThanOrEqual(30, strlen($index));
		}
	}
}
