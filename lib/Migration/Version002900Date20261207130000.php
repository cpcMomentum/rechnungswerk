<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Migration;

use Closure;
use OCA\Rechnungswerk\Mcp\Core\McpKeySchema;
use OCA\Rechnungswerk\Mcp\RechnungsWerkMcp;
use OCP\DB\ISchemaWrapper;
use OCP\Migration\IOutput;
use OCP\Migration\SimpleMigrationStep;

class Version002900Date20261207130000 extends SimpleMigrationStep {

	#[\Override]
	public function name(): string {
		return 'App-Schlüssel für den MCP-Zugang';
	}

	#[\Override]
	public function description(): string {
		return 'Add rechnungswerk_mcpkey and rechnungswerk_mcpacc: app keys and the access list of the MCP endpoint.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();

		return McpKeySchema::ensure($schema, RechnungsWerkMcp::KEY_TABLE, RechnungsWerkMcp::ACCESS_TABLE) ? $schema : null;
	}
}
