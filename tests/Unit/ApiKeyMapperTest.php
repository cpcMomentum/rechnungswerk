<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\ApiKey;
use OCA\Rechnungswerk\Db\ApiKeyMapper;
use PHPUnit\Framework\TestCase;

class ApiKeyMapperTest extends TestCase {

	public function testARevokedOrDeletedKeyIsRevoked(): void {
		$valid = new ApiKey();
		$revoked = new ApiKey();
		$revoked->setRevokedAt(1700000000);
		$mapper = $this->getMockBuilder(ApiKeyMapper::class)->disableOriginalConstructor()->onlyMethods(['find'])->getMock();
		$mapper->method('find')->willReturnMap([[1, $valid], [2, $revoked], [3, null]]);

		$this->assertSame([false, true, true], array_map($mapper->isRevoked(...), [1, 2, 3]));
	}
}
