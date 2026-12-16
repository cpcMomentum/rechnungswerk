<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Controller\PageController;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCP\AppFramework\Services\IInitialState;
use OCP\IRequest;
use PHPUnit\Framework\TestCase;

class PageControllerTest extends TestCase {

	public function testTheScopeListReachesTheFrontendFromTheBackendSource(): void {
		$provided = [];
		$state = $this->createMock(IInitialState::class);
		$state->method('provideInitialState')->willReturnCallback(function (string $key, mixed $value) use (&$provided): void {
			$provided[$key] = $value;
		});

		(new PageController($this->createMock(IRequest::class), $state))->index();

		$this->assertSame(ApiKeyService::SCOPES, $provided['apiKeyScopes']);
		$this->assertArrayHasKey('werkplusLinks', $provided);
	}
}
