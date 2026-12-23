<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\ListPaging;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class ListPagingTest extends TestCase {

	use TranslatorStub;

	public function testNoParametersMeansNoPaging(): void {
		$this->assertSame([], ListPaging::parse([], $this->l10nStub()));
	}

	public function testEmptyAndArrayValuesAreNoPaging(): void {
		$this->assertSame([], ListPaging::parse(['limit' => '', 'offset' => ' ', 'x' => '1'], $this->l10nStub()));
		$this->assertSame([], ListPaging::parse(['limit' => ['5'], 'offset' => null], $this->l10nStub()));
	}

	public function testLimitAndOffsetAreRead(): void {
		$this->assertSame(['limit' => 20, 'offset' => 40], ListPaging::parse(['limit' => '20', 'offset' => '40'], $this->l10nStub()));
	}

	public function testLimitIsCappedWithoutError(): void {
		$this->assertSame(['limit' => ListPaging::LIMIT_MAX], ListPaging::parse(['limit' => '100000'], $this->l10nStub()));
	}

	public function testOffsetAloneGetsTheCapAsLimit(): void {
		$this->assertSame(['offset' => 10, 'limit' => ListPaging::LIMIT_MAX], ListPaging::parse(['offset' => '10'], $this->l10nStub()));
	}

	/** @return array<string, array{array<string, string>}> */
	public static function unreadable(): array {
		return [
			'Limit null' => [['limit' => '0']],
			'Limit Text' => [['limit' => 'viele']],
			'Limit negativ' => [['limit' => '-3']],
			'Offset negativ' => [['offset' => '-1']],
			'Offset Dezimal' => [['offset' => '1.5']],
		];
	}

	/** @param array<string, string> $query */
	#[DataProvider('unreadable')]
	public function testUnreadableValuesAreRefused(array $query): void {
		$this->expectException(ValidationException::class);
		ListPaging::parse($query, $this->l10nStub());
	}
}
