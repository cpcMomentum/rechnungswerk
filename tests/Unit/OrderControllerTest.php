<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Controller\OrderController;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\OrderService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\DataResponse;
use OCP\IRequest;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class OrderControllerTest extends TestCase {

	private OrderService&MockObject $service;

	protected function setUp(): void {
		parent::setUp();
		$this->service = $this->createMock(OrderService::class);
	}

	private function controller(?string $user = 'alice', bool $access = true, bool $edit = true, bool $machine = false): OrderController {
		$auth = $this->createMock(AuthContext::class);
		$auth->method('getUserId')->willReturn($user);
		$auth->method('isMachine')->willReturn($machine);
		$auth->method('hasScope')->willReturn(true);
		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('hasAccess')->willReturn($access);
		$permissions->method('canEdit')->willReturn($edit);
		return new OrderController($this->createMock(IRequest::class), $auth, $this->service, $permissions);
	}

	/** @return iterable<string, array{string, list<mixed>, bool}> */
	public static function actions(): iterable {
		yield 'index' => ['index', [], false];
		yield 'show' => ['show', [7], false];
		yield 'create' => ['create', [[]], true];
		yield 'update' => ['update', [7, []], true];
		yield 'destroy' => ['destroy', [7], true];
		yield 'createAdvance' => ['createAdvance', [7, []], true];
		yield 'createFinal' => ['createFinal', [7], true];
	}

	/** @param list<mixed> $args */
	#[DataProvider('actions')]
	public function testEveryActionIsGuarded(string $action, array $args, bool $writes): void {
		$this->service->expects($this->never())->method($this->anything());
		$status = static fn (DataResponse $response): int => $response->getStatus();

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $status($this->controller(user: null)->$action(...$args)));
		$this->assertSame(Http::STATUS_FORBIDDEN, $status($this->controller(access: false, edit: false)->$action(...$args)));
		$this->assertSame(Http::STATUS_FORBIDDEN, $status($this->controller(machine: true)->$action(...$args)), 'API keys have no access');
		if ($writes) {
			$this->assertSame(Http::STATUS_FORBIDDEN, $status($this->controller(edit: false)->$action(...$args)));
		}
	}

	public function testReadersMayLookAtOrders(): void {
		$this->service->method('list')->willReturn([['id' => 7]]);
		$this->service->method('get')->with(7)->willReturn(['id' => 7]);
		$controller = $this->controller(edit: false);

		$this->assertSame([['id' => 7]], $controller->index()->getData());
		$this->assertSame(['id' => 7], $controller->show(7)->getData());
	}

	public function testCreatingPassesTheSignedInUser(): void {
		$this->service->expects($this->once())->method('create')->with('alice', ['orderTitle' => 'x'])->willReturn(['id' => 7]);
		$this->service->expects($this->once())->method('createAdvance')->with(7, 'alice', ['label' => 'x'])->willReturn(['id' => 8]);
		$this->service->expects($this->once())->method('createFinal')->with(7, 'alice')->willReturn(['id' => 9]);

		$this->assertSame(Http::STATUS_CREATED, $this->controller()->create(['orderTitle' => 'x'])->getStatus());
		$this->assertSame(Http::STATUS_CREATED, $this->controller()->createAdvance(7, ['label' => 'x'])->getStatus());
		$this->assertSame(Http::STATUS_CREATED, $this->controller()->createFinal(7)->getStatus());
	}

	public function testUpdatingAndDeleting(): void {
		$this->service->expects($this->once())->method('update')->with(7, ['orderTitle' => 'y'])->willReturn(['id' => 7]);
		$this->service->expects($this->once())->method('delete')->with(7);

		$this->assertSame(Http::STATUS_OK, $this->controller()->update(7, ['orderTitle' => 'y'])->getStatus());
		$this->assertSame(Http::STATUS_NO_CONTENT, $this->controller()->destroy(7)->getStatus());
	}

	/** @return iterable<string, array{\Throwable, int, string}> */
	public static function failures(): iterable {
		yield 'locked' => [new FeatureLockedException('x', OrderService::FLAG, ErrorCode::ORDER_FEATURE_LOCKED), Http::STATUS_FORBIDDEN, ErrorCode::ORDER_FEATURE_LOCKED];
		yield 'missing' => [new NotFoundException('x'), Http::STATUS_NOT_FOUND, ErrorCode::ORDER_NOT_FOUND];
		yield 'state' => [new IllegalStateException('x'), Http::STATUS_CONFLICT, ErrorCode::ORDER_STATE_INVALID];
		yield 'invalid' => [new ValidationException('x'), Http::STATUS_BAD_REQUEST, ErrorCode::VALIDATION_FAILED];
		yield 'own code' => [(new ValidationException('x'))->withErrorCode(ErrorCode::NUMBER_FORMAT_INVALID), Http::STATUS_BAD_REQUEST, ErrorCode::NUMBER_FORMAT_INVALID];
	}

	#[DataProvider('failures')]
	public function testFailuresCarryStatusAndCode(\Throwable $e, int $status, string $code): void {
		$this->service->method('createAdvance')->willThrowException($e);

		$response = $this->controller()->createAdvance(7, []);

		$this->assertSame($status, $response->getStatus());
		$this->assertSame($code, $response->getData()['code']);
		$this->assertSame($e instanceof FeatureLockedException, isset($response->getData()['werkplusLimit']));
	}
}
