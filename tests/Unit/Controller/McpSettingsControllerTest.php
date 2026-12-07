<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Controller;

use OCA\Rechnungswerk\Controller\McpSettingsController;
use OCA\Rechnungswerk\Mcp\Core\McpApp;
use OCA\Rechnungswerk\Mcp\Core\McpKeyStore;
use OCA\Rechnungswerk\Mcp\Core\McpSettings;
use OCA\Rechnungswerk\Mcp\McpStatus;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\IAppConfig;
use OCP\IL10N;
use OCP\IRequest;
use OCP\IURLGenerator;
use OCP\IUserManager;
use PHPUnit\Framework\Attributes\AllowMockObjectsWithoutExpectations;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

#[AllowMockObjectsWithoutExpectations]
class McpSettingsControllerTest extends TestCase {

	private McpKeyStore&MockObject $keys;
	private McpSettings&MockObject $settings;
	private McpStatus $status;
	private McpApp $app;
	private IUserManager $users;
	private IURLGenerator $urls;
	private IAppConfig&MockObject $appConfig;
	private LoggerInterface&MockObject $logger;
	private bool $switchedOn = false;
	private string $resourceUrl = '';

	protected function setUp(): void {
		$this->keys = $this->createMock(McpKeyStore::class);
		$this->keys->method('keyDays')->willReturn(90);
		$this->keys->method('accesses')->willReturn([]);
		$this->settings = $this->createMock(McpSettings::class);
		$this->settings->method('isSwitchedOn')->willReturnCallback(fn (): bool => $this->switchedOn);
		$this->settings->method('resourceUrl')->willReturnCallback(fn (): string => $this->resourceUrl);
		$this->status = $this->createStub(McpStatus::class);
		$this->status->method('status')->willReturn(['switchedOn' => false, 'ready' => false, 'licensed' => true, 'resourceUrl' => '', 'clients' => 0, 'problems' => []]);
		$this->app = $this->createStub(McpApp::class);
		$this->app->method('licensed')->willReturn(true);
		$this->users = $this->createStub(IUserManager::class);
		$this->urls = $this->createStub(IURLGenerator::class);
		$this->urls->method('linkToRouteAbsolute')->willReturnCallback(static fn (string $route): string => 'https://cloud.example/' . $route);
		$this->appConfig = $this->createMock(IAppConfig::class);
		$this->logger = $this->createMock(LoggerInterface::class);
	}

	private function controller(): McpSettingsController {
		$l = $this->createStub(IL10N::class);
		$l->method('t')->willReturnCallback(static fn (string $text, array $args = []): string => vsprintf($text, $args));

		return new McpSettingsController(
			$this->createStub(IRequest::class),
			$this->settings,
			$this->status,
			$this->app,
			$l,
			$this->keys,
			$this->users,
			$this->urls,
			$this->appConfig,
			$this->logger,
			'root',
		);
	}

	public function testShowAddsKeyDaysAndAccessesWithDisplayNameAndKeepsTheStatusFields(): void {
		$keys = $this->createMock(McpKeyStore::class);
		$keys->method('keyDays')->willReturn(30);
		$keys->method('accesses')->willReturn([
			['id' => 1, 'userId' => 'anna', 'credential' => 'k1', 'via' => 'key', 'keyName' => 'Claude', 'firstSeen' => 1, 'lastUsed' => 2, 'blockedAt' => null],
			['id' => 2, 'userId' => 'gone', 'credential' => 'c', 'via' => 'oidc', 'keyName' => null, 'firstSeen' => 1, 'lastUsed' => 2, 'blockedAt' => 5],
		]);
		$this->keys = $keys;
		$this->users = $this->createStub(IUserManager::class);
		$this->users->method('getDisplayName')->willReturnCallback(static fn (string $uid): ?string => $uid === 'anna' ? 'Anna Beispiel' : null);

		$data = $this->controller()->show()->getData();

		$this->assertSame(30, $data['keyDays']);
		$this->assertSame(McpKeyStore::MIN_KEY_DAYS, $data['minKeyDays']);
		$this->assertSame(McpKeyStore::MAX_KEY_DAYS, $data['maxKeyDays']);
		$this->assertSame('Anna Beispiel', $data['accesses'][0]['displayName']);
		$this->assertSame('gone', $data['accesses'][1]['displayName']);
		foreach (['switchedOn', 'ready', 'licensed', 'resourceUrl', 'clients', 'problems'] as $field) {
			$this->assertArrayHasKey($field, $data);
		}
	}

	public function testAllMethodsStayAdminOnly(): void {
		$this->assertEmpty((new \ReflectionClass(McpSettingsController::class))->getAttributes(NoAdminRequired::class));
		foreach (['show', 'update', 'block', 'unblock'] as $name) {
			$this->assertEmpty((new \ReflectionMethod(McpSettingsController::class, $name))->getAttributes(NoAdminRequired::class), $name);
		}
	}

	public function testResourceUrlIsWrittenBeforeTheSwitch(): void {
		$order = [];
		$this->appConfig->method('setValueString')->willReturnCallback(function () use (&$order): bool {
			$order[] = 'url';

			return true;
		});
		$this->settings->method('setSwitchedOn')->willReturnCallback(function () use (&$order): void {
			$order[] = 'switch';
		});

		$this->controller()->update(true);

		$this->assertSame(['url', 'switch'], $order);
	}

	public function testUpdateWithoutAnyFieldIs400(): void {
		$this->assertSame(Http::STATUS_BAD_REQUEST, $this->controller()->update()->getStatus());
	}

	public function testSwitchingOnFillsAnEmptyResourceUrl(): void {
		$this->settings->expects($this->once())->method('setSwitchedOn')->with(true);
		$this->appConfig->expects($this->once())->method('setValueString')
			->with('rechnungswerk', McpSettings::KEY_RESOURCE_URL, 'https://cloud.example/rechnungswerk.mcp.handle');

		$this->assertSame(Http::STATUS_OK, $this->controller()->update(true)->getStatus());
	}

	public function testSwitchingOnKeepsAnExistingResourceUrl(): void {
		$this->resourceUrl = 'https://proxy.example/mcp';
		$this->appConfig->expects($this->never())->method('setValueString');

		$this->assertSame(Http::STATUS_OK, $this->controller()->update(true)->getStatus());
	}

	public function testSwitchingOffNeverTouchesTheResourceUrl(): void {
		$this->appConfig->expects($this->never())->method('setValueString');
		$this->settings->expects($this->once())->method('setSwitchedOn')->with(false);

		$this->assertSame(Http::STATUS_OK, $this->controller()->update(false)->getStatus());
	}

	public function testKeyDaysAreStoredAndLogged(): void {
		$this->keys->expects($this->once())->method('setKeyDays')->with(30);
		$this->settings->expects($this->never())->method('setSwitchedOn');
		$this->logger->expects($this->once())->method('warning');

		$this->assertSame(Http::STATUS_OK, $this->controller()->update(null, 30)->getStatus());
	}

	public function testInvalidKeyDaysAre400AndWriteNothing(): void {
		$this->keys->expects($this->never())->method('setKeyDays');
		$this->settings->expects($this->never())->method('setSwitchedOn');
		$controller = $this->controller();

		foreach ([0, McpKeyStore::MAX_KEY_DAYS + 1, '30', 1.5, true] as $bad) {
			$response = $controller->update(true, $bad);
			$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus(), var_export($bad, true));
			$this->assertSame('Die Gültigkeit muss zwischen 1 und 365 Tagen liegen.', $response->getData()['error']);
		}
	}

	public function testBlockAndUnblockReturnTheListOrNotFound(): void {
		$this->keys->method('block')->willReturnMap([['root', 1, true], ['root', 2, false]]);
		$this->keys->method('unblock')->willReturnMap([['root', 1, true], ['root', 2, false]]);
		$this->logger->expects($this->exactly(2))->method('warning');
		$controller = $this->controller();

		$this->assertSame(Http::STATUS_OK, $controller->block(1)->getStatus());
		$this->assertSame(Http::STATUS_NOT_FOUND, $controller->block(2)->getStatus());
		$this->assertSame(Http::STATUS_OK, $controller->unblock(1)->getStatus());
		$this->assertSame(Http::STATUS_NOT_FOUND, $controller->unblock(2)->getStatus());
	}
}
