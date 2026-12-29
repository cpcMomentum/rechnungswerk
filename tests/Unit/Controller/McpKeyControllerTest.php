<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Controller;

use OCA\Rechnungswerk\Controller\McpKeyController;
use OCA\Rechnungswerk\Mcp\Core\McpKeyException;
use OCA\Rechnungswerk\Mcp\Core\McpKeyStore;
use OCA\Rechnungswerk\Mcp\Core\McpSettings;
use OCA\Rechnungswerk\Mcp\RechnungsWerkMcp;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\PasswordConfirmationRequired;
use OCP\IL10N;
use OCP\IRequest;
use PHPUnit\Framework\Attributes\AllowMockObjectsWithoutExpectations;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

#[AllowMockObjectsWithoutExpectations]
class McpKeyControllerTest extends TestCase {

	private McpKeyStore&MockObject $keys;
	private McpSettings $settings;
	private RechnungsWerkMcp $app;
	private PermissionService $permissions;
	private bool $enabled = true;
	private bool $licensed = true;
	private bool $hasRole = true;

	protected function setUp(): void {
		$this->keys = $this->createMock(McpKeyStore::class);
		$this->settings = $this->createStub(McpSettings::class);
		$this->settings->method('isEnabled')->willReturnCallback(fn (): bool => $this->enabled);
		$this->settings->method('resourceUrl')->willReturn('https://cloud.example/apps/rechnungswerk/mcp');
		$this->app = $this->createStub(RechnungsWerkMcp::class);
		$this->app->method('licensed')->willReturnCallback(fn (): bool => $this->licensed);
		$this->permissions = $this->createStub(PermissionService::class);
		$this->permissions->method('hasAccess')->willReturnCallback(fn (): bool => $this->hasRole);
	}

	private function controller(?string $uid = 'anna'): McpKeyController {
		$l10n = $this->createStub(IL10N::class);
		$l10n->method('t')->willReturnCallback(static fn (string $text, array $args = []): string => vsprintf($text, $args));

		return new McpKeyController($this->createStub(IRequest::class), $this->keys, $this->settings, $this->app, $this->permissions, $l10n, $uid);
	}

	public function testIndexListsOnlyTheOwnKeysAndTheInstanceState(): void {
		$this->keys->method('keyDays')->willReturn(90);
		$this->keys->expects($this->once())->method('keysOf')->with('anna')->willReturn([['id' => 1]]);

		$response = $this->controller()->index();

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame([
			'enabled' => true,
			'licensed' => true,
			'url' => 'https://cloud.example/apps/rechnungswerk/mcp',
			'keyDays' => 90,
			'maxKeys' => McpKeyStore::MAX_PER_USER,
			'keys' => [['id' => 1]],
			'allowed' => true,
		], $response->getData());
	}

	public function testAccountsWithoutRoleStillSeeAndRevokeTheirOwnKeys(): void {
		$this->hasRole = false;
		$this->keys->method('keyDays')->willReturn(90);
		$this->keys->expects($this->once())->method('keysOf')->with('anna')->willReturn([['id' => 1]]);
		$this->keys->method('revoke')->willReturnMap([['anna', 1, true], ['anna', 2, false]]);
		$controller = $this->controller();

		$index = $controller->index();
		$this->assertSame(Http::STATUS_OK, $index->getStatus());
		$this->assertFalse($index->getData()['allowed']);
		$this->assertSame([['id' => 1]], $index->getData()['keys']);
		$this->assertSame(Http::STATUS_NO_CONTENT, $controller->destroy(1)->getStatus());
		$this->assertSame(Http::STATUS_NOT_FOUND, $controller->destroy(2)->getStatus());
	}

	public function testAccountsWithoutRoleCannotCreate(): void {
		$this->hasRole = false;
		$this->keys->expects($this->never())->method('create');

		$response = $this->controller()->create('x');

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame('Ohne Zugriff auf RechnungsWerk gibt es keinen KI-Zugriff.', $response->getData()['error']);
	}

	public function testNoSessionGets403OnEveryEndpoint(): void {
		$this->keys->expects($this->never())->method('create');
		$this->keys->expects($this->never())->method('keysOf');
		$this->keys->expects($this->never())->method('revoke');
		$controller = $this->controller(null);

		$index = $controller->index();
		$this->assertSame(Http::STATUS_FORBIDDEN, $index->getStatus());
		$this->assertSame('Ohne Zugriff auf RechnungsWerk gibt es keinen KI-Zugriff.', $index->getData()['error']);
		$this->assertSame(Http::STATUS_FORBIDDEN, $controller->create('x')->getStatus());
		$this->assertSame(Http::STATUS_FORBIDDEN, $controller->destroy(1)->getStatus());
	}

	public function testCreateNeedsThePasswordAndIsOpenToNonAdmins(): void {
		$method = new \ReflectionMethod(McpKeyController::class, 'create');

		$this->assertNotEmpty($method->getAttributes(PasswordConfirmationRequired::class));
		$this->assertNotEmpty($method->getAttributes(NoAdminRequired::class));
		foreach (['index', 'destroy'] as $name) {
			$this->assertNotEmpty((new \ReflectionMethod(McpKeyController::class, $name))->getAttributes(NoAdminRequired::class), $name);
		}
	}

	public function testCreateWithoutWerkPlusIs402AndMarkedForTheLink(): void {
		$this->licensed = false;
		$this->keys->expects($this->never())->method('create');

		$response = $this->controller()->create('Claude', false);

		$this->assertSame(Http::STATUS_PAYMENT_REQUIRED, $response->getStatus());
		$this->assertTrue($response->getData()['werkplusLimit']);
		$this->assertNotSame('', $response->getData()['error']);
	}

	public function testCreateWhileSwitchedOffIs409(): void {
		$this->enabled = false;
		$this->keys->expects($this->never())->method('create');

		$this->assertSame(Http::STATUS_CONFLICT, $this->controller()->create('Claude', false)->getStatus());
	}

	public function testCreateReturnsTheTokenWith201(): void {
		$this->keys->expects($this->once())->method('create')->with('anna', 'Claude', true)
			->willReturn(['token' => 'rwmcp_x', 'key' => ['id' => 3]]);

		$response = $this->controller()->create('Claude', true);

		$this->assertSame(Http::STATUS_CREATED, $response->getStatus());
		$this->assertSame(['token' => 'rwmcp_x', 'key' => ['id' => 3]], $response->getData());
	}

	public function testABadNameIs400AndTheLimitIs409(): void {
		$this->keys->method('create')->willReturnOnConsecutiveCalls(
			$this->throwException(new McpKeyException(McpKeyException::NAME)),
			$this->throwException(new McpKeyException(McpKeyException::LIMIT)),
		);
		$controller = $this->controller();

		$name = $controller->create('');
		$limit = $controller->create('Claude');

		$this->assertSame(Http::STATUS_BAD_REQUEST, $name->getStatus());
		$this->assertSame('Der Name darf nicht leer sein und höchstens 64 Zeichen haben.', $name->getData()['error']);
		$this->assertSame(Http::STATUS_CONFLICT, $limit->getStatus());
		$this->assertSame('Es sind höchstens 5 gültige Schlüssel möglich. Widerrufe zuerst einen anderen.', $limit->getData()['error']);
	}

	public function testDestroyIs204ForAnOwnKeyAnd404Otherwise(): void {
		$this->keys->method('revoke')->willReturnMap([['anna', 1, true], ['anna', 2, false]]);
		$controller = $this->controller();

		$this->assertSame(Http::STATUS_NO_CONTENT, $controller->destroy(1)->getStatus());
		$this->assertSame(Http::STATUS_NOT_FOUND, $controller->destroy(2)->getStatus());
	}
}
