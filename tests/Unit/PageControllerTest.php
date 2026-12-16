<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Controller\PageController;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCP\AppFramework\Services\IInitialState;
use OCP\IRequest;
use PHPUnit\Framework\TestCase;

class PageControllerTest extends TestCase {

	/** @return array<string, mixed> */
	private function provided(bool $sepa): array {
		$provided = [];
		$state = $this->createMock(IInitialState::class);
		$state->method('provideInitialState')->willReturnCallback(function (string $key, mixed $value) use (&$provided): void {
			$provided[$key] = $value;
		});
		$apiKeys = $this->createMock(ApiKeyService::class);
		$apiKeys->method('grantableScopes')->willReturn($sepa ? ApiKeyService::SCOPES : ['invoices:read']);
		$entitlement = $this->createMock(EntitlementService::class);
		$entitlement->method('hasFeature')->willReturnCallback(static fn (string $flag) => $flag === 'sepa_export' && $sepa);

		(new PageController($this->createMock(IRequest::class), $state, $apiKeys, $entitlement))->index();
		return $provided;
	}

	public function testTheScopeListReachesTheFrontendFromTheBackendSource(): void {
		$provided = $this->provided(sepa: true);

		$this->assertSame(ApiKeyService::SCOPES, $provided['apiKeyScopes']);
		$this->assertTrue($provided['sepaEnabled']);
		$this->assertArrayHasKey('werkplusLinks', $provided);
	}

	public function testWithoutTheSepaLicenseTheFrontendGetsNoSepa(): void {
		$provided = $this->provided(sepa: false);

		$this->assertSame(['invoices:read'], $provided['apiKeyScopes']);
		$this->assertFalse($provided['sepaEnabled']);
	}
}
