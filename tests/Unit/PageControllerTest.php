<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Controller\PageController;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\OrderService;
use OCA\Rechnungswerk\Db\SepaBatchMapper;
use OCP\App\IAppManager;
use OCP\AppFramework\Services\IInitialState;
use OCP\IRequest;
use PHPUnit\Framework\TestCase;

class PageControllerTest extends TestCase {

	/** @return array<string, mixed> */
	private function provided(bool $sepa, int $openBatches = 0, bool $broken = false, bool $recurring = false, bool $progress = false): array {
		$provided = [];
		$state = $this->createMock(IInitialState::class);
		$state->method('provideInitialState')->willReturnCallback(function (string $key, mixed $value) use (&$provided): void {
			$provided[$key] = $value;
		});
		$apiKeys = $this->createMock(ApiKeyService::class);
		$apiKeys->method('grantableScopes')->willReturn($sepa ? ApiKeyService::SCOPES : ['invoices:read']);
		$entitlement = $this->createMock(EntitlementService::class);
		$entitlement->method('hasFeature')->willReturnCallback(static fn (string $flag) => match ($flag) {
			'sepa_export' => $sepa,
			'rw_recurring' => $recurring,
			OrderService::FLAG => $progress,
			default => false,
		});

		$batches = $this->createMock(SepaBatchMapper::class);
		if ($broken) {
			$batches->method('countOpen')->willThrowException(new \RuntimeException('table missing'));
		} else {
			$batches->method('countOpen')->willReturn($openBatches);
		}
		$appManager = $this->createMock(IAppManager::class);
		$appManager->method('getAppVersion')->with(Application::APP_ID)->willReturn('0.10.0');

		(new PageController($this->createMock(IRequest::class), $state, $apiKeys, $entitlement, $batches, $appManager))->index();
		return $provided;
	}

	public function testTheScopeListReachesTheFrontendFromTheBackendSource(): void {
		$provided = $this->provided(sepa: true);

		$this->assertSame(ApiKeyService::SCOPES, $provided['apiKeyScopes']);
		$this->assertTrue($provided['sepaEnabled']);
		$this->assertArrayHasKey('werkplusLinks', $provided);
	}

	public function testThePageHandsTheSourceLinkWithTheInstalledVersion(): void {
		$provided = $this->provided(sepa: true);

		$this->assertSame(
			'https://werkwolke.de/quellcode?app=rechnungswerk&version=0.10.0',
			$provided['werkplusLinks']['source'],
		);
	}

	public function testWithoutTheSepaLicenseTheFrontendGetsNoSepa(): void {
		$provided = $this->provided(sepa: false);

		$this->assertSame(['invoices:read'], $provided['apiKeyScopes']);
		$this->assertFalse($provided['sepaEnabled']);
	}

	public function testRecurringFlagReachesTheFrontendIndependentlyOfSepa(): void {
		$this->assertTrue($this->provided(sepa: false, recurring: true)['recurringEnabled']);
		$this->assertFalse($this->provided(sepa: false)['recurringEnabled']);
	}

	public function testTheProgressInvoiceFlagReachesTheFrontend(): void {
		$this->assertTrue($this->provided(sepa: false, progress: true)['progressInvoicesEnabled']);
		$this->assertFalse($this->provided(sepa: true, recurring: true)['progressInvoicesEnabled']);
	}

	public function testOpenBatchFilesStayReachableWhenTheLicenseEnds(): void {
		$this->assertTrue($this->provided(sepa: false, openBatches: 2)['sepaOpenBatches']);
		$this->assertFalse($this->provided(sepa: false)['sepaOpenBatches']);
	}

	public function testABrokenBatchQueryDoesNotBreakThePage(): void {
		$this->assertFalse($this->provided(sepa: true, broken: true)['sepaOpenBatches']);
	}
}
