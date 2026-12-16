<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Service\ApiGuard;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Http;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class ApiGuardTest extends TestCase {

	public function testAnonymousRequestIsUnauthenticated(): void {
		$response = $this->guard($this->context(null, machine: false))->access('mandates:read');

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $response?->getStatus());
		$this->assertSame(ErrorCode::NOT_AUTHENTICATED, $response->getData()['code']);
	}

	public function testRejectedBearerKeepsItsStatusCodeAndRetryAfter(): void {
		$context = $this->context(null, machine: true, rejection: ['status' => 429, 'error' => ApiKeyService::ERR_RATE_LIMITED, 'message' => 'Rate limit exceeded.', 'retryAfter' => 12]);

		$response = $this->guard($context)->edit('mandates:create');

		$this->assertSame(429, $response?->getStatus());
		$this->assertSame(ApiKeyService::ERR_RATE_LIMITED, $response->getData()['code']);
		$headers = (new \ReflectionProperty(\OCP\AppFramework\Http\Response::class, 'headers'))->getValue($response);
		$this->assertSame('12', $headers['Retry-After']);
	}

	public function testMachineWithoutScopeIsForbidden(): void {
		$response = $this->guard($this->context('alice', machine: true, scopes: ['invoices:create']))->edit('mandates:create');

		$this->assertSame(Http::STATUS_FORBIDDEN, $response?->getStatus());
		$this->assertSame(ErrorCode::SCOPE_MISSING, $response->getData()['code']);
	}

	public function testMachineIsForbiddenOnEndpointsWithoutAScope(): void {
		$guard = $this->guard($this->context('alice', machine: true, scopes: ApiKeyService::SCOPES));

		$this->assertSame(Http::STATUS_FORBIDDEN, $guard->access()?->getStatus());
		$this->assertSame(Http::STATUS_FORBIDDEN, $guard->edit()?->getStatus());
	}

	public function testMachineWithScopePasses(): void {
		$guard = $this->guard($this->context('alice', machine: true, scopes: ['mandates:read', 'mandates:create']));

		$this->assertNull($guard->access('mandates:read'));
		$this->assertNull($guard->edit('mandates:create'));
	}

	public function testMachineEditNeedsTheOwnerToStillBeAllowedToEdit(): void {
		$guard = $this->guard($this->context('alice', machine: true, scopes: ['mandates:create']), canEdit: false);

		$this->assertSame(Http::STATUS_FORBIDDEN, $guard->edit('mandates:create')?->getStatus());
	}

	public function testSessionUserIsCheckedAgainstAppPermissionsNotScopes(): void {
		$this->assertNull($this->guard($this->context('alice', machine: false))->edit('mandates:create'));

		$denied = $this->guard($this->context('bob', machine: false), hasAccess: false, canEdit: false);
		$this->assertSame(ErrorCode::FORBIDDEN, $denied->access('mandates:read')?->getData()['code']);
		$this->assertSame(ErrorCode::FORBIDDEN, $denied->edit('mandates:create')?->getData()['code']);
	}

	public function testAnAdditionalScopeBindsOnlyKeys(): void {
		$key = $this->guard($this->context('alice', machine: true, scopes: ['invoices:create']));
		$this->assertSame(ErrorCode::SCOPE_MISSING, $key->alsoRequire('mandates:read')?->getData()['code']);
		$this->assertSame(Http::STATUS_FORBIDDEN, $key->alsoRequire('mandates:read')?->getStatus());

		$this->assertNull($this->guard($this->context('alice', machine: true, scopes: ['invoices:create', 'mandates:read']))->alsoRequire('mandates:read'));
		$this->assertNull($this->guard($this->context('alice', machine: false))->alsoRequire('mandates:read'));
	}

	public function testUserIdIsTheActingIdentity(): void {
		$this->assertSame('alice', $this->guard($this->context('alice', machine: true))->userId());
		$this->assertNull($this->guard($this->context(null, machine: false))->userId());
	}

	private function guard(AuthContext $context, bool $hasAccess = true, bool $canEdit = true): ApiGuard {
		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('hasAccess')->willReturn($hasAccess);
		$permissions->method('canEdit')->willReturn($canEdit);
		return new ApiGuard($context, $permissions);
	}

	/**
	 * @param array{status: int, error: string, message: string, retryAfter: int}|array{} $rejection
	 * @param string[] $scopes
	 */
	private function context(?string $userId, bool $machine, array $rejection = [], array $scopes = []): AuthContext&MockObject {
		$context = $this->createMock(AuthContext::class);
		$context->method('getUserId')->willReturn($userId);
		$context->method('isMachine')->willReturn($machine);
		$context->method('rejection')->willReturn($rejection === [] ? null : $rejection);
		$context->method('hasScope')->willReturnCallback(static fn (string $s) => in_array($s, $scopes, true));
		return $context;
	}
}
