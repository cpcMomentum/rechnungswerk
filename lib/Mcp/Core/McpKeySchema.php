<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;

/** Legt die zwei Tabellen der App-Schlüssel an; die App ruft es aus ihrer Migration auf. */
final class McpKeySchema {

	/**
	 * @return bool ob sich das Schema geändert hat
	 * @throws \LogicException bei Tabellennamen über 20 Zeichen
	 */
	public static function ensure(ISchemaWrapper $schema, string $keyTable, string $accessTable): bool {
		foreach ([$keyTable, $accessTable] as $name) {
			if (strlen($name) > 20) {
				throw new \LogicException('MCP key table names must have at most 20 characters: ' . $name);
			}
		}
		$changed = false;

		$keys = $keyTable;
		if (!$schema->hasTable($keys)) {
			$table = $schema->createTable($keys);
			$table->addColumn('id', Types::BIGINT, ['autoincrement' => true, 'notnull' => true, 'length' => 20]);
			$table->addColumn('user_id', Types::STRING, ['notnull' => true, 'length' => 64]);
			$table->addColumn('name', Types::STRING, ['notnull' => true, 'length' => 64]);
			$table->addColumn('key_prefix', Types::STRING, ['notnull' => true, 'length' => 24]);
			$table->addColumn('key_hash', Types::STRING, ['notnull' => true, 'length' => 64]);
			$table->addColumn('read_only', Types::SMALLINT, ['notnull' => true, 'default' => 0]);
			$table->addColumn('created_at', Types::BIGINT, ['notnull' => true, 'length' => 20]);
			$table->addColumn('expires_at', Types::BIGINT, ['notnull' => true, 'length' => 20]);
			$table->setPrimaryKey(['id']);
			$table->addIndex(['key_prefix'], $keys . '_prefix');
			$table->addIndex(['user_id'], $keys . '_user');
			$changed = true;
		}

		$access = $accessTable;
		if (!$schema->hasTable($access)) {
			$table = $schema->createTable($access);
			$table->addColumn('id', Types::BIGINT, ['autoincrement' => true, 'notnull' => true, 'length' => 20]);
			$table->addColumn('user_id', Types::STRING, ['notnull' => true, 'length' => 64]);
			$table->addColumn('credential', Types::STRING, ['notnull' => true, 'length' => 255]);
			$table->addColumn('via', Types::STRING, ['notnull' => true, 'length' => 8]);
			$table->addColumn('first_seen', Types::BIGINT, ['notnull' => true, 'length' => 20]);
			$table->addColumn('last_used', Types::BIGINT, ['notnull' => true, 'length' => 20]);
			$table->addColumn('blocked_at', Types::BIGINT, ['notnull' => false, 'length' => 20]);
			$table->setPrimaryKey(['id']);
			$table->addUniqueIndex(['user_id', 'credential'], $access . '_cred');
			$changed = true;
		}

		return $changed;
	}
}
