<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Imap;

use OCA\Rechnungswerk\Imap\ImapClient;
use OCA\Rechnungswerk\Imap\ImapException;
use PHPUnit\Framework\TestCase;

class ImapClientTest extends TestCase {

	public function testAFailedLoginKeepsThePasswordOutOfTheTrace(): void {
		$before = ini_set('zend.exception_ignore_args', '0');
		try {
			(new ImapClient('imap.example', 993, 'ssl', true))->login('belege', 'geheim-123');
			$this->fail('There is no connection.');
		} catch (ImapException $e) {
			$frames = array_filter($e->getTrace(), static fn (array $frame): bool => ($frame['class'] ?? '') === ImapClient::class);
			$this->assertCount(2, $frames);
			$this->assertStringNotContainsString('geheim-123', print_r(array_column($frames, 'args'), true));
		} finally {
			ini_set('zend.exception_ignore_args', (string)$before);
		}
	}
}
