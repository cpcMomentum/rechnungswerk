<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\BackgroundJob\RecurringInvoiceJob;
use OCA\Rechnungswerk\Service\RecurringRunner;
use OCP\AppFramework\Bootstrap\IBootContext;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\BackgroundJob\IJobList;
use PHPUnit\Framework\Attributes\DataProvider;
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

	/** @return array<string, array{bool}> */
	public static function registrations(): array {
		return ['new' => [false], 'already registered' => [true]];
	}

	#[DataProvider('registrations')]
	public function testBootRegistersTheJobOnlyOnce(bool $registered): void {
		$added = [];
		$jobs = $this->createMock(IJobList::class);
		$jobs->method('has')->with(RecurringInvoiceJob::class, null)->willReturn($registered);
		$jobs->method('add')->willReturnCallback(static function (string $job) use (&$added): void {
			$added[] = $job;
		});
		// The declared container type differs between Nextcloud versions.
		$containerType = (string)(new \ReflectionMethod(IBootContext::class, 'getServerContainer'))->getReturnType();
		$container = $this->createMock($containerType);
		$container->method('get')->with(IJobList::class)->willReturn($jobs);
		$context = $this->createMock(IBootContext::class);
		$context->method('getServerContainer')->willReturn($container);

		(new \ReflectionClass(Application::class))->newInstanceWithoutConstructor()->boot($context);

		$this->assertSame(!$registered, in_array(RecurringInvoiceJob::class, $added, true));
	}
}
