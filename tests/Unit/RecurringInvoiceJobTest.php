<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\BackgroundJob\RecurringInvoiceJob;
use OCA\Rechnungswerk\Service\RecurringRunner;
use OCP\AppFramework\Utility\ITimeFactory;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class RecurringInvoiceJobTest extends TestCase {

	public function testItRunsHourlyNeverInParallelAndSurvivesAFailure(): void {
		$runner = $this->createMock(RecurringRunner::class);
		$runner->expects($this->once())->method('run')->willThrowException(new \RuntimeException('db'));
		$logger = $this->createMock(LoggerInterface::class);
		$logger->expects($this->once())->method('error');
		$job = new RecurringInvoiceJob($this->createMock(ITimeFactory::class), $runner, $logger);

		$this->assertFalse($job->getAllowParallelRuns());
		$this->assertSame(3600, (new \ReflectionProperty($job, 'interval'))->getValue($job));
		(new \ReflectionMethod($job, 'run'))->invoke($job, null);
	}
}
