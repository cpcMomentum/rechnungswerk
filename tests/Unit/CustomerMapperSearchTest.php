<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\CustomerMapper;
use PHPUnit\Framework\TestCase;

class CustomerMapperSearchTest extends TestCase {

	use RecordingQueryBuilder;

	public function testWithoutSearchThereIsNoCondition(): void {
		(new CustomerMapper($this->recordingDb()))->findFiltered(['limit' => 10]);

		$this->assertSame([], $this->queries[0]['where']);
	}

	public function testSearchLooksIntoFourColumnsAndEscapesWildcards(): void {
		(new CustomerMapper($this->recordingDb()))->findFiltered(['search' => '50%']);

		$this->assertSame(
			['(name ILIKE %50\%% OR customer_number ILIKE %50\%% OR city ILIKE %50\%% OR email ILIKE %50\%%)'],
			$this->queries[0]['where']
		);
	}

	public function testOrderIsByNameWithAStableTieBreak(): void {
		(new CustomerMapper($this->recordingDb()))->findFiltered([]);

		$this->assertSame(['name ASC', 'id ASC'], $this->queries[0]['order']);
	}

	public function testPagingOnlyAppliesWhenALimitIsGiven(): void {
		(new CustomerMapper($this->recordingDb()))->findFiltered(['search' => 'x']);
		(new CustomerMapper($this->recordingDb()))->findFiltered(['limit' => 25, 'offset' => 50]);

		$this->assertNull($this->queries[0]['maxResults']);
		$this->assertSame([25, 50], [$this->queries[1]['maxResults'], $this->queries[1]['firstResult']]);
	}

	public function testCountAppliesTheSearchWithoutOrderOrPaging(): void {
		$count = (new CustomerMapper($this->recordingDb(fetchOne: 12)))->countFiltered(['search' => 'x']);

		$this->assertSame(12, $count);
		$this->assertCount(1, $this->queries[0]['where']);
		$this->assertSame(['COUNT(id)'], $this->queries[0]['select']);
		$this->assertSame([], $this->queries[0]['order']);
	}
}
