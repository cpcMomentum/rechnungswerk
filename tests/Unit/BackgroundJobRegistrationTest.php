<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\BackgroundJob\DatevConfirmationJob;
use OCA\Rechnungswerk\BackgroundJob\DocumentBackfillJob;
use OCA\Rechnungswerk\BackgroundJob\EntitlementRefreshJob;
use OCA\Rechnungswerk\BackgroundJob\RecurringInvoiceJob;
use OCP\AppFramework\Bootstrap\IBootContext;
use OCP\BackgroundJob\IJobList;
use PHPUnit\Framework\TestCase;

class BackgroundJobRegistrationTest extends TestCase {

	private const JOBS = [
		DatevConfirmationJob::class,
		DocumentBackfillJob::class,
		EntitlementRefreshJob::class,
		RecurringInvoiceJob::class,
	];

	/**
	 * @param list<class-string> $registered
	 * @return list<class-string>
	 */
	private function addedOnBoot(array $registered): array {
		$added = [];
		$jobs = $this->createMock(IJobList::class);
		$jobs->method('has')->willReturnCallback(
			static fn ($job, mixed $argument): bool => $argument === null && in_array($job, $registered, true),
		);
		$jobs->method('add')->willReturnCallback(static function ($job) use (&$added): void {
			$added[] = $job;
		});
		// The declared container type differs between Nextcloud versions.
		$containerType = (string)(new \ReflectionMethod(IBootContext::class, 'getServerContainer'))->getReturnType();
		$container = $this->createMock($containerType);
		$container->method('get')->with(IJobList::class)->willReturn($jobs);
		$context = $this->createMock(IBootContext::class);
		$context->method('getServerContainer')->willReturn($container);

		(new \ReflectionClass(Application::class))->newInstanceWithoutConstructor()->boot($context);
		return $added;
	}

	public function testBootRegistersEveryMissingJob(): void {
		$this->assertEqualsCanonicalizing(self::JOBS, $this->addedOnBoot([]));
	}

	public function testBootNeverTouchesARegisteredJob(): void {
		$this->assertSame([], $this->addedOnBoot(self::JOBS));
	}

	public function testBootAddsOnlyTheJobThatIsMissing(): void {
		$this->assertSame(
			[DocumentBackfillJob::class],
			$this->addedOnBoot(array_values(array_diff(self::JOBS, [DocumentBackfillJob::class]))),
		);
	}
}
