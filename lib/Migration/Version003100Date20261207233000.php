<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Migration;

use Closure;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use OCP\Migration\SimpleMigrationStep;

class Version003100Date20261207233000 extends SimpleMigrationStep {

	#[\Override]
	public function name(): string {
		return 'Rechnungslayout: Pflichtangaben, Fußtext, Logo-Position, Infoblock';
	}

	#[\Override]
	public function description(): string {
		return 'Add management, registered office, register court, website, footer text, logo position and hidden info fields to the settings table.';
	}

	#[\Override]
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		if (!$schema->hasTable('rechnungswerk_settings')) {
			return null;
		}
		$table = $schema->getTable('rechnungswerk_settings');
		$columns = [
			'management' => [Types::STRING, ['notnull' => false, 'length' => 255]],
			'registered_office' => [Types::STRING, ['notnull' => false, 'length' => 128]],
			'register_court' => [Types::STRING, ['notnull' => false, 'length' => 128]],
			'website' => [Types::STRING, ['notnull' => false, 'length' => 255]],
			'footer_text' => [Types::TEXT, ['notnull' => false]],
			'logo_position' => [Types::STRING, ['notnull' => false, 'length' => 8]],
			'info_hidden' => [Types::TEXT, ['notnull' => false]],
		];
		$changed = false;
		foreach ($columns as $name => [$type, $opts]) {
			if (!$table->hasColumn($name)) {
				$table->addColumn($name, $type, $opts);
				$changed = true;
			}
		}
		return $changed ? $schema : null;
	}
}
