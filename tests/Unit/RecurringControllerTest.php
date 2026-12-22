<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Controller\RecurringController;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\RecurringService;
use OCP\AppFramework\Http;
use OCP\IRequest;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class RecurringControllerTest extends TestCase {

	private RecurringService&MockObject $service;

	protected function setUp(): void {
		parent::setUp();
		$this->service = $this->createMock(RecurringService::class);
	}

	public function testInvalidBearerIsRejectedBeforeTheServiceIsCalled(): void {
		$this->service->expects($this->never())->method('list');
		$controller = $this->controller(
			user: null,
			machine: true,
			rejection: ['status' => 401, 'error' => ApiKeyService::ERR_API_KEY_INVALID, 'message' => 'Invalid API key', 'retryAfter' => 0],
		);

		$response = $controller->index();

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
		$this->assertSame(ApiKeyService::ERR_API_KEY_INVALID, $response->getData()['code']);
	}

	public function testMachineWithoutReadScopeGetsScopeMissing(): void {
		$this->service->expects($this->never())->method('list');
		$controller = $this->controller(machine: true, scopes: ['invoices:read']);

		$response = $controller->index();

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame('SCOPE_MISSING', $response->getData()['code']);
	}

	public function testMachineWithReadScopePassesListFilters(): void {
		$this->service->expects($this->once())->method('list')->with([
			'status' => 'active',
			'customerId' => '7',
			'limit' => '10',
			'offset' => '20',
		])->willReturn([['id' => 4]]);
		$controller = $this->controller(machine: true, scopes: ['recurring:read'], filters: [
			'status' => 'active',
			'customerId' => '7',
			'limit' => '10',
			'offset' => '20',
		]);

		$response = $controller->index();

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame([['id' => 4]], $response->getData());
	}

	public function testLockedSeriesListMapsToWerkPlusResponse(): void {
		$this->service->expects($this->once())->method('list')->willThrowException(
			new FeatureLockedException('Serie gesperrt.', 'recurring'),
		);
		$controller = $this->controller(machine: true, scopes: ['recurring:read']);

		$response = $controller->index();

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame(ApiKeyService::ERR_KEY_GATE_CLOSED, $response->getData()['code']);
		$this->assertSame('recurring', $response->getData()['feature']);
		$this->assertTrue($response->getData()['werkplusLimit']);
	}

	public function testRecurringLockUsesTheDedicatedErrorCodeAndFlag(): void {
		$this->service->expects($this->once())->method('create')->willThrowException(
			new FeatureLockedException('Serienrechnungen sind Teil von WerkPlus.', 'rw_recurring', ErrorCode::RECURRING_FEATURE_LOCKED),
		);
		$controller = $this->controller();

		$response = $controller->create(['name' => 'Miete']);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame(ErrorCode::RECURRING_FEATURE_LOCKED, $response->getData()['code']);
		$this->assertSame('rw_recurring', $response->getData()['feature']);
		$this->assertTrue($response->getData()['werkplusLimit']);
	}

	public function testSessionCreatePassesUserAndIdempotencyKey(): void {
		$this->service->expects($this->once())->method('create')->with(
			'alice',
			['name' => 'Miete'],
			null,
			'key-123',
		)->willReturn(['series' => ['id' => 9], 'created' => true]);
		$controller = $this->controller(idempotencyKey: 'key-123');

		$response = $controller->create(['name' => 'Miete']);

		$this->assertSame(Http::STATUS_CREATED, $response->getStatus());
		$this->assertSame(['id' => 9], $response->getData());
	}

	public function testMachineCreatePassesTheKeyAndNeedsWriteScope(): void {
		$this->service->expects($this->once())->method('create')->with(
			'alice',
			['name' => 'Miete'],
			3,
			'key-123',
		)->willReturn(['series' => ['id' => 9], 'created' => true]);
		$controller = $this->controller(machine: true, scopes: ['recurring:write'], apiKeyId: 3, idempotencyKey: 'key-123');

		$response = $controller->create(['name' => 'Miete']);

		$this->assertSame(Http::STATUS_CREATED, $response->getStatus());
	}

	public function testCreateReplayReturnsTheStoredSeriesWithOk(): void {
		$this->service->method('create')->willReturn(['series' => ['id' => 9], 'created' => false]);
		$controller = $this->controller(machine: true, scopes: ['recurring:write'], apiKeyId: 3);

		$response = $controller->create(['name' => 'Miete']);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame(['id' => 9], $response->getData());
	}

	public function testFromInvoiceRequiresAnAdditionalInvoiceReadScope(): void {
		$this->service->expects($this->never())->method('create');
		$controller = $this->controller(machine: true, scopes: ['recurring:write'], apiKeyId: 3);

		$response = $controller->create(['fromInvoiceId' => 12]);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame('SCOPE_MISSING', $response->getData()['code']);
	}

	public function testUnknownSourceInvoiceUsesInvoiceNotFoundCode(): void {
		$this->service->method('create')->willThrowException(new NotFoundException('Rechnung nicht gefunden.'));
		$controller = $this->controller(machine: true, scopes: ['recurring:write', 'invoices:read'], apiKeyId: 3);

		$response = $controller->create(['fromInvoiceId' => 99]);

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
		$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $response->getData()['code']);
	}

	public function testUnknownSeriesMapsToRecurringNotFound(): void {
		$this->service->method('get')->willThrowException(new NotFoundException('Serie nicht gefunden.'));
		$controller = $this->controller(machine: true, scopes: ['recurring:read']);

		$response = $controller->show(99);

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
		$this->assertSame('RECURRING_NOT_FOUND', $response->getData()['code']);
	}

	/** @return array<string, array{string, array<int, mixed>}> */
	public static function writeEndpoints(): array {
		return [
			'update' => ['update', [4, ['name' => 'Neu']]],
			'destroy' => ['destroy', [4]],
			'pause' => ['pause', [4]],
			'resume' => ['resume', [4, ['catchUp' => true]]],
			'end' => ['end', [4]],
		];
	}

	#[DataProvider('writeEndpoints')]
	public function testMachineWithOnlyReadScopeGetsScopeMissingOnWrite(string $endpoint, array $arguments): void {
		foreach (['update', 'destroy', 'pause', 'resume', 'end'] as $method) {
			$this->service->expects($this->never())->method($method);
		}
		$controller = $this->controller(machine: true, scopes: ['recurring:read'], apiKeyId: 3);

		$response = $controller->{$endpoint}(...$arguments);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame(ErrorCode::SCOPE_MISSING, $response->getData()['code']);
	}

	#[DataProvider('writeEndpoints')]
	public function testSessionWithoutEditPermissionGetsForbiddenOnWrite(string $endpoint, array $arguments): void {
		foreach (['update', 'destroy', 'pause', 'resume', 'end'] as $method) {
			$this->service->expects($this->never())->method($method);
		}
		$controller = $this->controller(canEdit: false);

		$response = $controller->{$endpoint}(...$arguments);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame(ErrorCode::FORBIDDEN, $response->getData()['code']);
	}

	public function testMachineUpdatePassesApiKeyIdToService(): void {
		$this->service->expects($this->once())->method('update')
			->with(4, ['name' => 'Neu'], 3)
			->willReturn(['id' => 4, 'name' => 'Neu']);
		$controller = $this->controller(machine: true, scopes: ['recurring:write'], apiKeyId: 3);

		$response = $controller->update(4, ['name' => 'Neu']);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame(['id' => 4, 'name' => 'Neu'], $response->getData());
	}

	public function testMachinePausePassesApiKeyIdAndRemainsAllowedWithoutFeatureLock(): void {
		$this->service->expects($this->once())->method('pause')
			->with(4, 3)
			->willReturn(['id' => 4, 'status' => 'paused']);
		$controller = $this->controller(machine: true, scopes: ['recurring:write'], apiKeyId: 3);

		$response = $controller->pause(4);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame(['id' => 4, 'status' => 'paused'], $response->getData());
	}

	public function testMachineResumePassesApiKeyIdAndCatchUpToService(): void {
		$this->service->expects($this->once())->method('resume')
			->with(4, 'alice', true, 3)
			->willReturn(['id' => 4, 'status' => 'active']);
		$controller = $this->controller(machine: true, scopes: ['recurring:write'], apiKeyId: 3);

		$response = $controller->resume(4, ['catchUp' => true]);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame(['id' => 4, 'status' => 'active'], $response->getData());
	}

	public function testMachineEndPassesApiKeyIdToService(): void {
		$this->service->expects($this->once())->method('end')
			->with(4, 3)
			->willReturn(['id' => 4, 'status' => 'ended']);
		$controller = $this->controller(machine: true, scopes: ['recurring:write'], apiKeyId: 3);

		$response = $controller->end(4);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame(['id' => 4, 'status' => 'ended'], $response->getData());
	}

	public function testMachineDestroyPassesApiKeyIdAndRemainsAllowedWithoutFeatureLock(): void {
		$this->service->expects($this->once())->method('destroy')->with(4, 3);
		$controller = $this->controller(machine: true, scopes: ['recurring:write'], apiKeyId: 3);

		$response = $controller->destroy(4);

		$this->assertSame(Http::STATUS_NO_CONTENT, $response->getStatus());
		$this->assertNull($response->getData());
	}

	/** @return array<string, array{string, array<int, mixed>}> */
	public static function featureLockedWriteEndpoints(): array {
		return [
			'update' => ['update', [4, ['name' => 'Neu']]],
			'resume' => ['resume', [4, ['catchUp' => true]]],
			'end' => ['end', [4]],
		];
	}

	#[DataProvider('featureLockedWriteEndpoints')]
	public function testFeatureLockMapsToRecurringErrorOnWrite(string $endpoint, array $arguments): void {
		$this->service->expects($this->once())->method($endpoint)->willThrowException(
			new FeatureLockedException('Serienrechnungen sind Teil von WerkPlus.', 'rw_recurring', ErrorCode::RECURRING_FEATURE_LOCKED),
		);
		$controller = $this->controller(machine: true, scopes: ['recurring:write'], apiKeyId: 3);

		$response = $controller->{$endpoint}(...$arguments);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame(ErrorCode::RECURRING_FEATURE_LOCKED, $response->getData()['code']);
		$this->assertSame('rw_recurring', $response->getData()['feature']);
		$this->assertTrue($response->getData()['werkplusLimit']);
	}

	public function testMachinePreviewWithReadScopeReturnsOk(): void {
		$this->service->expects($this->once())->method('preview')
			->with(4)
			->willReturn(['dates' => ['2026-01-31', '2026-02-28']]);
		$controller = $this->controller(machine: true, scopes: ['recurring:read'], apiKeyId: 3);

		$response = $controller->preview(4);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame(['dates' => ['2026-01-31', '2026-02-28']], $response->getData());
	}

	public function testMachineRunsPassesLimitAndOffsetWithReadScope(): void {
		$this->service->expects($this->once())->method('runs')
			->with(4, ['limit' => '10', 'offset' => '20'])
			->willReturn([['id' => 1]]);
		$controller = $this->controller(machine: true, scopes: ['recurring:read'], apiKeyId: 3, filters: [
			'limit' => '10',
			'offset' => '20',
		]);

		$response = $controller->runs(4);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame([['id' => 1]], $response->getData());
	}

	public function testMachineWithoutReadScopeCannotListRuns(): void {
		$this->service->expects($this->never())->method('runs');
		$controller = $this->controller(machine: true, scopes: ['invoices:read']);

		$response = $controller->runs(4);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame('SCOPE_MISSING', $response->getData()['code']);
	}

	public function testUnknownSeriesRunsMapToRecurringNotFound(): void {
		$this->service->method('runs')->willThrowException(new NotFoundException('Serie nicht gefunden.'));
		$controller = $this->controller(machine: true, scopes: ['recurring:read']);

		$response = $controller->runs(99);

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
		$this->assertSame('RECURRING_NOT_FOUND', $response->getData()['code']);
	}

	public function testValidationAndStateFailuresKeepTheirStatus(): void {
		$this->service->method('update')->willThrowException(new ValidationException('Ungültig.'));
		$this->service->method('destroy')->willThrowException(new IllegalStateException('Serie hat Läufe.'));
		$controller = $this->controller(machine: true, scopes: ['recurring:write'], apiKeyId: 3);

		$invalid = $controller->update(4, ['name' => '']);
		$conflict = $controller->destroy(4);

		$this->assertSame(Http::STATUS_BAD_REQUEST, $invalid->getStatus());
		$this->assertSame('VALIDATION_FAILED', $invalid->getData()['code']);
		$this->assertSame(Http::STATUS_CONFLICT, $conflict->getStatus());
		$this->assertSame('RECURRING_STATE_INVALID', $conflict->getData()['code']);
	}

	public function testAnonymousSessionIsRejected(): void {
		$this->service->expects($this->never())->method('list');
		$controller = $this->controller(user: null);

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $controller->index()->getStatus());
	}

	/** @param array<string, string> $filters */
	private function controller(
		?string $user = 'alice',
		bool $machine = false,
		array $scopes = [],
		?int $apiKeyId = null,
		array $rejection = [],
		array $filters = [],
		?string $idempotencyKey = null,
		bool $canEdit = true,
	): RecurringController {
		$context = $this->createMock(AuthContext::class);
		$context->method('getUserId')->willReturn($user);
		$context->method('isMachine')->willReturn($machine);
		$context->method('getApiKeyId')->willReturn($apiKeyId);
		$context->method('rejection')->willReturn($rejection === [] ? null : $rejection);
		$context->method('hasScope')->willReturnCallback(static fn (string $scope): bool => in_array($scope, $scopes, true));

		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('hasAccess')->willReturn(true);
		$permissions->method('canEdit')->willReturn($canEdit);

		$request = $this->createMock(IRequest::class);
		$request->method('getHeader')->willReturnCallback(static fn (string $name): string => $name === 'Idempotency-Key' ? (string)$idempotencyKey : '');
		$request->method('getParam')->willReturnCallback(static fn (string $name): mixed => $filters[$name] ?? null);

		return new RecurringController($request, $context, $this->service, $permissions);
	}
}
