<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\ApiKey;
use OCA\Rechnungswerk\Db\ApiKeyMapper;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Utility\ITimeFactory;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class ApiKeyServiceTest extends TestCase {

	use TranslatorStub;

	private const NOW = 1760000000;

	private int $now = self::NOW;

	protected function setUp(): void {
		parent::setUp();
		$this->now = self::NOW;
	}

	private function service(ApiKeyMapper $mapper, bool $hasFeature = true, bool $ownerHasAccess = true): ApiKeyService {
		$entitlements = $this->createMock(EntitlementService::class);
		$entitlements->method('hasFeature')->willReturn($hasFeature);

		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('hasAccess')->willReturn($ownerHasAccess);

		return new ApiKeyService($mapper, $entitlements, $permissions, $this->time(), $this->l10nStub());
	}

	private function time(): ITimeFactory {
		$time = $this->createMock(ITimeFactory::class);
		$time->method('getTime')->willReturnCallback(fn () => $this->now);
		return $time;
	}

	private function mapper(): ApiKeyMapper&MockObject {
		return $this->createMock(ApiKeyMapper::class);
	}

	public function testCreateReturnsPlaintextOnceAndStoresOnlyTheHash(): void {
		$stored = null;
		$mapper = $this->mapper();
		$mapper->method('insert')->willReturnCallback(function (ApiKey $k) use (&$stored) {
			$stored = $k;
			$k->setId(1);
			return $k;
		});

		$result = $this->service($mapper)->create('alice', ' WerkPlus ', ['invoices:create', 'invoices:pdf']);

		$this->assertSame('WerkPlus', $stored->getName());
		$this->assertMatchesRegularExpression('/^rwrk_[A-Za-z0-9_-]{43}$/', $result['plaintext']);
		$this->assertSame(hash('sha256', $result['plaintext']), $stored->getKeyHash());
		$this->assertSame(substr($result['plaintext'], 0, 12), $stored->getKeyPrefix());
		$this->assertSame('alice', $stored->getOwnerId());
		$this->assertSame(['invoices:create', 'invoices:pdf'], $stored->scopeList());
		$this->assertSame(0, $stored->getRlHits());
	}

	public function testCreateAcceptsRecurringScopesThroughTheRealCreatePath(): void {
		$stored = null;
		$mapper = $this->mapper();
		$mapper->method('insert')->willReturnCallback(function (ApiKey $key) use (&$stored): ApiKey {
			$stored = $key;
			$key->setId(1);
			return $key;
		});

		$this->service($mapper)->create('alice', 'Serien-Integration', ['recurring:read', 'recurring:write']);

		$this->assertSame(['recurring:read', 'recurring:write'], $stored?->scopeList());
	}

	public function testCreateRejectsEmptyName(): void {
		$this->expectException(ValidationException::class);
		$this->service($this->mapper())->create('alice', '  ', ['invoices:read']);
	}

	public function testCreateRejectsUnknownScopesInsteadOfDroppingThem(): void {
		$mapper = $this->mapper();
		$mapper->expects($this->never())->method('insert');

		try {
			$this->service($mapper)->create('alice', 'WerkPlus', ['invoices:read', 'sepa:write']);
			$this->fail('Erwartete ValidationException');
		} catch (ValidationException $e) {
			$this->assertStringContainsString('sepa:write', $e->getMessage());
		}
	}

	public function testCreateRejectsNonStringScopes(): void {
		$mapper = $this->mapper();
		$mapper->expects($this->never())->method('insert');

		$this->expectException(ValidationException::class);
		$this->service($mapper)->create('alice', 'WerkPlus', ['invoices:read', ['nested']]);
	}

	public function testCreateDeduplicatesScopes(): void {
		$stored = null;
		$mapper = $this->mapper();
		$mapper->method('insert')->willReturnCallback(function (ApiKey $k) use (&$stored) {
			$stored = $k;
			$k->setId(1);
			return $k;
		});

		$this->service($mapper)->create('alice', 'WerkPlus', ['invoices:read', 'invoices:read']);

		$this->assertSame(['invoices:read'], $stored->scopeList());
	}

	public function testMandateScopesAreGrantable(): void {
		$stored = null;
		$mapper = $this->mapper();
		$mapper->method('insert')->willReturnCallback(function (ApiKey $k) use (&$stored) {
			$stored = $k;
			$k->setId(1);
			return $k;
		});

		$this->service($mapper)->create('alice', 'Shop', ['mandates:create', 'mandates:read', 'mandates:revoke']);

		$this->assertSame(['mandates:create', 'mandates:read', 'mandates:revoke'], $stored->scopeList());
		foreach (['mandates:create', 'mandates:read', 'mandates:revoke'] as $scope) {
			$this->assertContains($scope, ApiKeyService::SCOPES);
		}
	}

	public function testAKeyIssuedBeforeMandatesKeepsExactlyItsRights(): void {
		$legacy = new ApiKey();
		$legacy->setScopes('["invoices:create","invoices:commit","invoices:pdf"]');

		$this->assertSame(['invoices:create', 'invoices:commit', 'invoices:pdf'], $legacy->scopeList());
		$this->assertNotContains('mandates:create', $legacy->scopeList());
		foreach ($legacy->scopeList() as $scope) {
			$this->assertContains($scope, ApiKeyService::SCOPES, 'every right of an issued key stays known');
		}
	}

	public function testCreateRejectsEmptyScopes(): void {
		$this->expectException(ValidationException::class);
		$this->service($this->mapper())->create('alice', 'WerkPlus', []);
	}

	public function testCreateRejectsRateLimitAboveMaximum(): void {
		$this->expectException(ValidationException::class);
		$this->service($this->mapper())->create('alice', 'WerkPlus', ['invoices:read'], rateLimit: ApiKeyService::RATE_LIMIT_MAX + 1);
	}

	public function testCreateStoresCustomRateLimit(): void {
		$stored = null;
		$mapper = $this->mapper();
		$mapper->method('insert')->willReturnCallback(function (ApiKey $k) use (&$stored) {
			$stored = $k;
			$k->setId(1);
			return $k;
		});

		$this->service($mapper)->create('alice', 'WerkPlus', ['invoices:read'], rateLimit: 500);
		$this->assertSame(500, $stored->getRateLimit());

		$this->service($mapper)->create('alice', 'WerkPlus', ['invoices:read']);
		$this->assertSame(ApiKeyService::RATE_LIMIT_DEFAULT, $stored->getRateLimit());
	}

	public function testAuthenticateRejectsMalformedToken(): void {
		$result = $this->service($this->mapper())->authenticate('not-a-token');
		$this->assertSame(ApiKeyService::ERR_API_KEY_INVALID, $result['error']);
	}

	public function testAuthenticateRejectsRevokedKey(): void {
		$plaintext = 'rwrk_' . str_repeat('a', 43);
		$key = $this->keyFor($plaintext);
		$key->setRevokedAt(self::NOW - 1);

		$mapper = $this->mapper();
		$mapper->method('findByPrefix')->willReturn([$key]);

		$result = $this->service($mapper)->authenticate($plaintext);
		$this->assertSame(ApiKeyService::ERR_API_KEY_INVALID, $result['error']);
	}

	public function testAuthenticateRejectsMissingLicense(): void {
		$plaintext = 'rwrk_' . str_repeat('a', 43);

		$mapper = $this->mapper();
		$mapper->method('findByPrefix')->willReturn([$this->keyFor($plaintext)]);

		$result = $this->service($mapper, hasFeature: false)->authenticate($plaintext);
		$this->assertSame(ApiKeyService::ERR_KEY_GATE_CLOSED, $result['error']);
	}

	public function testAuthenticateRejectsOwnerWithoutAccess(): void {
		$plaintext = 'rwrk_' . str_repeat('a', 43);

		$mapper = $this->mapper();
		$mapper->method('findByPrefix')->willReturn([$this->keyFor($plaintext)]);

		$result = $this->service($mapper, ownerHasAccess: false)->authenticate($plaintext);
		$this->assertSame(ApiKeyService::ERR_API_KEY_FORBIDDEN, $result['error']);
	}

	public function testAuthenticateBooksTheRateLimitHit(): void {
		$plaintext = 'rwrk_' . str_repeat('a', 43);
		$key = $this->keyFor($plaintext);
		$key->setRlHits(41);
		$key->setRlWindowStart(self::NOW - 10);

		$mapper = $this->mapper();
		$mapper->method('findByPrefix')->willReturn([$key]);
		$updated = null;
		$mapper->method('update')->willReturnCallback(function (ApiKey $k) use (&$updated) {
			$updated = $k;
			return $k;
		});

		$result = $this->service($mapper)->authenticate($plaintext);

		$this->assertNull($result['error']);
		$this->assertSame($key, $result['key']);
		$this->assertSame(42, $updated->getRlHits());
		$this->assertSame(self::NOW, $updated->getLastUsedAt());
		$this->assertSame(self::NOW - 10, $updated->getRlWindowStart());
	}

	public function testAuthenticateRejectsBeyondTheRateLimit(): void {
		$plaintext = 'rwrk_' . str_repeat('a', 43);
		$key = $this->keyFor($plaintext);
		$key->setRlHits(ApiKeyService::RATE_LIMIT_DEFAULT);
		$key->setRlWindowStart(self::NOW - 10);

		$mapper = $this->mapper();
		$mapper->method('findByPrefix')->willReturn([$key]);

		$result = $this->service($mapper)->authenticate($plaintext);

		$this->assertSame(ApiKeyService::ERR_RATE_LIMITED, $result['error']);
		$this->assertSame(50, $result['retryAfter']);
	}

	public function testAuthenticateAppliesThePerKeyRateLimit(): void {
		$plaintext = 'rwrk_' . str_repeat('a', 43);
		$key = $this->keyFor($plaintext);
		$key->setRateLimit(1);
		$key->setRlHits(1);
		$key->setRlWindowStart(self::NOW - 10);

		$mapper = $this->mapper();
		$mapper->method('findByPrefix')->willReturn([$key]);

		$result = $this->service($mapper)->authenticate($plaintext);

		$this->assertSame(ApiKeyService::ERR_RATE_LIMITED, $result['error']);
	}

	public function testAuthenticateOpensANewWindowAfterExpiry(): void {
		$plaintext = 'rwrk_' . str_repeat('a', 43);
		$key = $this->keyFor($plaintext);
		$key->setRlHits(ApiKeyService::RATE_LIMIT_DEFAULT);
		$key->setRlWindowStart(self::NOW - ApiKeyService::RATE_WINDOW - 1);

		$mapper = $this->mapper();
		$mapper->method('findByPrefix')->willReturn([$key]);

		$this->now = self::NOW + ApiKeyService::RATE_WINDOW + 1;
		$result = $this->service($mapper)->authenticate($plaintext);

		$this->assertNull($result['error']);
		$this->assertSame(1, $key->getRlHits());
		$this->assertSame($this->now, $key->getRlWindowStart());
	}

	public function testRevokeIsAdminOnlyForOtherOwners(): void {
		$mapper = $this->mapper();
		$key = $this->keyFor('rwrk_' . str_repeat('a', 43));
		$key->setId(7);
		$key->setOwnerId('bob');
		$mapper->method('find')->willReturn($key);

		$service = $this->service($mapper);

		$this->assertFalse($service->revoke(7, 'alice', false));
		$this->assertTrue($service->revoke(7, 'alice', true));
		$this->assertNotNull($key->getRevokedAt());
	}

	public function testRevokeAllowsTheOwner(): void {
		$mapper = $this->mapper();
		$key = $this->keyFor('rwrk_' . str_repeat('a', 43));
		$key->setId(7);
		$key->setOwnerId('alice');
		$mapper->method('find')->willReturn($key);

		$this->assertTrue($this->service($mapper)->revoke(7, 'alice', false));
		$this->assertNotNull($key->getRevokedAt());
	}

	public function testRevokeIsIdempotentForUnknownKeys(): void {
		$mapper = $this->mapper();
		$mapper->method('find')->willReturn(null);

		$this->assertFalse($this->service($mapper)->revoke(99, 'alice', true));
	}

	private function keyFor(string $plaintext): ApiKey {
		$key = new ApiKey();
		$key->setId(1);
		$key->setOwnerId('alice');
		$key->setName('WerkPlus');
		$key->setKeyPrefix(substr($plaintext, 0, 12));
		$key->setKeyHash(hash('sha256', $plaintext));
		$key->setScopes(json_encode(['invoices:read']));
		$key->setCreatedAt(self::NOW);
		$key->setRlHits(0);
		return $key;
	}

	/** @param array<string, bool> $features */
	private function serviceWithFeatures(array $features, ?ApiKeyMapper $mapper = null): ApiKeyService {
		$entitlements = $this->createMock(EntitlementService::class);
		$entitlements->method('hasFeature')->willReturnCallback(static fn (string $flag) => $features[$flag] ?? false);
		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('hasAccess')->willReturn(true);
		return new ApiKeyService($mapper ?? $this->mapper(), $entitlements, $permissions, $this->time(), $this->l10nStub());
	}

	public function testWithoutTheSepaLicenseMandateScopesAreNotOffered(): void {
		$grantable = $this->serviceWithFeatures(['api_keys' => true])->grantableScopes();

		$this->assertNotContains('mandates:create', $grantable);
		$this->assertNotContains('mandates:read', $grantable);
		$this->assertNotContains('mandates:revoke', $grantable);
		$this->assertContains('invoices:create', $grantable);
	}

	public function testWithTheSepaLicenseEveryScopeIsOffered(): void {
		$this->assertSame(ApiKeyService::SCOPES, $this->serviceWithFeatures(['api_keys' => true, 'sepa_export' => true])->grantableScopes());
	}

	public function testLockedScopesNameTheMandateScopesWithoutTheLicense(): void {
		$service = $this->serviceWithFeatures(['api_keys' => true]);

		$this->assertSame(['mandates:read'], $service->lockedScopes(['invoices:read', 'mandates:read', 'unknown:x']));
		$this->assertSame([], $service->lockedScopes(['invoices:read']));
		$this->assertSame([], $this->serviceWithFeatures(['sepa_export' => true])->lockedScopes(['mandates:read']));
	}

	public function testRecurringScopesRemainValidWithoutTheRecurringFlag(): void {
		$service = $this->serviceWithFeatures(['api_keys' => true]);

		$this->assertContains('recurring:read', $service->grantableScopes());
		$this->assertContains('recurring:write', $service->grantableScopes());
		$this->assertSame([], $service->lockedScopes(['recurring:read', 'recurring:write']));
	}

	public function testAnIssuedKeyWithMandateScopesStillAuthenticatesWithoutTheSepaLicense(): void {
		$plaintext = 'rwrk_' . str_repeat('a', 43);
		$key = new ApiKey();
		$key->setId(4);
		$key->setOwnerId('alice');
		$key->setKeyHash(hash('sha256', $plaintext));
		$key->setScopes('["invoices:read","mandates:read"]');
		$key->setRlHits(0);
		$mapper = $this->mapper();
		$mapper->method('findByPrefix')->willReturn([$key]);

		$result = $this->serviceWithFeatures(['api_keys' => true], $mapper)->authenticate($plaintext);

		$this->assertNull($result['error']);
		$this->assertSame(['invoices:read', 'mandates:read'], $result['key']->scopeList());
	}
}
