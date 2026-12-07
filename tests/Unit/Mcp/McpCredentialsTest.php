<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Mcp;

use OCA\Rechnungswerk\Mcp\Core\McpCredentials;
use OCA\Rechnungswerk\Mcp\RechnungsWerkMcp;
use OCA\Rechnungswerk\Migration\Version002900Date20261207130000;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\DB\ISchemaWrapper;
use OCP\Migration\IOutput;
use PHPUnit\Framework\TestCase;

class McpCredentialsTest extends TestCase {

	private function app(): RechnungsWerkMcp {
		return new RechnungsWerkMcp($this->createStub(EntitlementService::class), $this->createStub(PermissionService::class));
	}

	public function testRechnungsWerkMcpOffersAppKeysWithShortTableNames(): void {
		$app = $this->app();

		$this->assertInstanceOf(McpCredentials::class, $app);
		$this->assertSame('rwmcp_', $app->keyPrefix());
		$this->assertLessThanOrEqual(20, strlen($app->keyTable()));
		$this->assertLessThanOrEqual(20, strlen($app->accessTable()));
		$this->assertNotSame($app->keyTable(), $app->accessTable());
	}

	public function testMigrationCreatesBothTablesAndIsIdempotent(): void {
		$created = [];
		$schema = $this->createStub(ISchemaWrapper::class);
		$schema->method('hasTable')->willReturnCallback(static function (string $name) use (&$created): bool {
			return in_array($name, $created, true);
		});
		// ocp 34 verlangt ITable, ältere Fassungen haben keinen Rückgabetyp.
		$tableType = (string)(new \ReflectionMethod(ISchemaWrapper::class, 'createTable'))->getReturnType();
		$schema->method('createTable')->willReturnCallback(function (string $name) use (&$created, $tableType) {
			$created[] = $name;

			if ($tableType !== '') {
				return $this->createStub($tableType);
			}

			return new class() {
				public function __call(string $method, array $args): mixed {
					return null;
				}
			};
		});
		$step = new Version002900Date20261207130000();

		$this->assertSame($schema, $step->changeSchema($this->createStub(IOutput::class), static fn () => $schema, []));
		$this->assertSame(['rechnungswerk_mcpkey', 'rechnungswerk_mcpacc'], $created);
		$this->assertNull($step->changeSchema($this->createStub(IOutput::class), static fn () => $schema, []));
	}
}
