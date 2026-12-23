<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Migration\Version003500Date20261217120000;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class DirectDebitMigrationTest extends TestCase {

	/** getTable() returns a Doctrine Table up to ocp 33 and OCP\DB\Schema\ITable from 34 on. */
	private function table(): MockObject {
		$type = (new \ReflectionMethod(ISchemaWrapper::class, 'getTable'))->getReturnType();
		return $this->createMock($type instanceof \ReflectionNamedType ? $type->getName() : \Doctrine\DBAL\Schema\Table::class);
	}

	/**
	 * @param array<string, array{string, array<string, mixed>}> $added
	 */
	private function capturingTable(array &$added, bool $hasColumns = false): MockObject {
		$table = $this->table();
		$table->method('hasColumn')->willReturn($hasColumns);
		$table->method('addColumn')->willReturnCallback(function (string $name, string $type, array $options) use (&$added, $table) {
			$added[$name] = [$type, $options];
			$returnType = (new \ReflectionMethod($table, 'addColumn'))->getReturnType();
			$columnType = $returnType instanceof \ReflectionNamedType
				? $returnType->getName()
				: \Doctrine\DBAL\Schema\Column::class;
			return $this->createMock($columnType);
		});
		return $table;
	}

	public function testAddsThePaymentColumnsAndTheSepaSettings(): void {
		$invoiceColumns = [];
		$settingsColumns = [];
		$invoice = $this->capturingTable($invoiceColumns);
		$settings = $this->capturingTable($settingsColumns);
		$schema = $this->createMock(ISchemaWrapper::class);
		$schema->method('hasTable')->willReturn(true);
		$schema->method('getTable')->willReturnMap([
			['rechnungswerk_invoice', $invoice],
			['rechnungswerk_settings', $settings],
		]);

		$result = (new Version003500Date20261217120000())->changeSchema($this->createMock(IOutput::class), static fn () => $schema, []);

		$this->assertSame($schema, $result);
		$this->assertSame([Types::STRING, ['notnull' => false, 'length' => 16, 'default' => null]], $invoiceColumns['payment_method']);
		$this->assertSame(Types::BIGINT, $invoiceColumns['mandate_id'][0]);
		$this->assertSame(35, $invoiceColumns['sepa_mandate_ref'][1]['length']);
		$this->assertSame(34, $invoiceColumns['sepa_debtor_iban'][1]['length']);
		$this->assertSame(35, $invoiceColumns['sepa_creditor_id'][1]['length']);
		$this->assertSame(4, $invoiceColumns['sepa_scheme'][1]['length']);
		$this->assertSame(35, $settingsColumns['sepa_creditor_id'][1]['length']);
		$this->assertSame(Types::INTEGER, $settingsColumns['sepa_prenotice_days'][0]);
		$this->assertSame(Types::INTEGER, $settingsColumns['sepa_lead_days'][0]);
		foreach ([...$invoiceColumns, ...$settingsColumns] as $name => [, $options]) {
			$this->assertFalse($options['notnull'], $name . ' must be nullable for existing rows');
		}
	}

	public function testASecondRunChangesNothing(): void {
		$added = [];
		$table = $this->capturingTable($added, hasColumns: true);
		$schema = $this->createMock(ISchemaWrapper::class);
		$schema->method('hasTable')->willReturn(true);
		$schema->method('getTable')->willReturn($table);

		$this->assertNull((new Version003500Date20261217120000())->changeSchema($this->createMock(IOutput::class), static fn () => $schema, []));
		$this->assertSame([], $added);
	}
}
