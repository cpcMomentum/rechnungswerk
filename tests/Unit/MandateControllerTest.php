<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Controller\InvoiceController;
use OCA\Rechnungswerk\Controller\MandateController;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\MandateService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Http;
use OCP\IRequest;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class MandateControllerTest extends TestCase {

	use TranslatorStub;

	private const IBAN = 'DE89370400440532013000';

	private const PRESENTED = ['id' => 11, 'reference' => 'M-1', 'ibanMasked' => 'DE89 •••• 3000', 'status' => 'active'];

	/** @return array<string, array{string, string}> */
	public static function endpoints(): array {
		return [
			'list' => ['index', 'mandates:read'],
			'show' => ['show', 'mandates:read'],
			'create' => ['create', 'mandates:create'],
			'revoke' => ['revoke', 'mandates:revoke'],
		];
	}

	#[\PHPUnit\Framework\Attributes\DataProvider('endpoints')]
	public function testWithoutTheSepaLicenseAKeyGets403OnEveryMandateEndpoint(string $endpoint, string $scope): void {
		$mandates = $this->createMock(MandateService::class);
		foreach (['list', 'get', 'create', 'revoke'] as $method) {
			$mandates->expects($this->never())->method($method);
		}
		$controller = $this->controller($this->context('alice', machine: true, scopes: [$scope], apiKeyId: 3), $mandates, sepa: false);

		$response = match ($endpoint) {
			'index' => $controller->index(),
			'show' => $controller->show(11),
			'create' => $controller->create(['iban' => self::IBAN]),
			'revoke' => $controller->revoke(11),
		};

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame(ApiKeyService::ERR_KEY_GATE_CLOSED, $response->getData()['code']);
		$this->assertTrue($response->getData()['werkplusLimit']);
		$this->assertSame('sepa_export', $response->getData()['feature']);
		$this->assertSame('SEPA-Mandate erfordern eine aktive WerkPlus-Lizenz.', $response->getData()['error']);
	}

	#[\PHPUnit\Framework\Attributes\DataProvider('endpoints')]
	public function testWithoutTheSepaLicenseTheSessionIsClosedToo(string $endpoint, string $scope): void {
		$controller = $this->controller($this->context('alice', machine: false), $this->createMock(MandateService::class), sepa: false);

		$response = match ($endpoint) {
			'index' => $controller->index(),
			'show' => $controller->show(11),
			'create' => $controller->create([]),
			'revoke' => $controller->revoke(11),
		};

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame(ApiKeyService::ERR_KEY_GATE_CLOSED, $response->getData()['code']);
	}

	public function testAnInvalidKeyStillGets401BeforeTheLicenseGate(): void {
		$context = $this->context(null, machine: true, rejection: ['status' => 401, 'error' => ApiKeyService::ERR_API_KEY_INVALID, 'message' => 'Invalid API key', 'retryAfter' => 0]);

		$response = $this->controller($context, $this->createMock(MandateService::class), sepa: false)->index();

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
	}

	public function testWithoutTheSepaLicenseInvoicesKeepWorking(): void {
		$context = $this->context('alice', machine: true, scopes: ['invoices:read', 'mandates:read'], apiKeyId: 3);
		$invoices = $this->createMock(InvoiceService::class);
		$invoices->method('list')->willReturn([]);
		$invoiceController = new InvoiceController($this->createMock(IRequest::class), $context, $invoices, $this->permissions(), $this->createMock(LoggerInterface::class));

		$this->assertSame(Http::STATUS_FORBIDDEN, $this->controller($context, $this->createMock(MandateService::class), sepa: false)->index()->getStatus());
		$this->assertSame(Http::STATUS_OK, $invoiceController->index()->getStatus());
	}

	public function testKeyWithoutMandateRightGets403AndStillCreatesInvoices(): void {
		$context = $this->context('alice', machine: true, scopes: ['invoices:create'], apiKeyId: 3);
		$mandates = $this->createMock(MandateService::class);
		$mandates->expects($this->never())->method('create');

		$response = $this->controller($context, $mandates)->create(['iban' => self::IBAN]);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame(ErrorCode::SCOPE_MISSING, $response->getData()['code']);

		$invoices = $this->createMock(InvoiceService::class);
		$invoices->method('create')->willReturn(['id' => 9]);
		$invoiceController = new InvoiceController($this->createMock(IRequest::class), $context, $invoices, $this->permissions(), $this->createMock(LoggerInterface::class));
		$this->assertSame(Http::STATUS_CREATED, $invoiceController->create([])->getStatus());
	}

	public function testKeyWithOnlyMandateRightCannotCreateInvoices(): void {
		$context = $this->context('alice', machine: true, scopes: ['mandates:create'], apiKeyId: 3);
		$invoiceController = new InvoiceController($this->createMock(IRequest::class), $context, $this->createMock(InvoiceService::class), $this->permissions(), $this->createMock(LoggerInterface::class));

		$this->assertSame(Http::STATUS_FORBIDDEN, $invoiceController->create([])->getStatus());
	}

	public function testKeyWithCreateRightCreatesAndGets201(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->expects($this->once())->method('create')->with('alice', ['iban' => self::IBAN], 3)
			->willReturn(['mandate' => self::PRESENTED, 'created' => true]);

		$response = $this->controller($this->context('alice', machine: true, scopes: ['mandates:create'], apiKeyId: 3), $mandates)->create(['iban' => self::IBAN]);

		$this->assertSame(Http::STATUS_CREATED, $response->getStatus());
		$this->assertSame(self::PRESENTED, $response->getData());
		$this->assertStringNotContainsString(self::IBAN, json_encode($response->getData()));
	}

	public function testRepeatedCreateAnswers200(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->method('create')->willReturn(['mandate' => self::PRESENTED, 'created' => false]);

		$response = $this->controller($this->context('alice', machine: true, scopes: ['mandates:create']), $mandates)->create([]);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
	}

	public function testConflictingReferenceAnswers409WithItsCode(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->method('create')->willThrowException((new IllegalStateException('conflict'))->withErrorCode(ErrorCode::MANDATE_REFERENCE_CONFLICT));

		$response = $this->controller($this->context('alice', machine: true, scopes: ['mandates:create']), $mandates)->create([]);

		$this->assertSame(Http::STATUS_CONFLICT, $response->getStatus());
		$this->assertSame(ErrorCode::MANDATE_REFERENCE_CONFLICT, $response->getData()['code']);
	}

	public function testInvalidInputAnswers400(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->method('create')->willThrowException((new ValidationException('Die IBAN ist ungültig.'))->withErrorCode(ErrorCode::VALIDATION_FAILED));

		$response = $this->controller($this->context('alice', machine: true, scopes: ['mandates:create']), $mandates)->create([]);

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);
	}

	public function testReadNeedsTheReadRight(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->expects($this->never())->method('list');
		$mandates->expects($this->never())->method('get');
		$controller = $this->controller($this->context('alice', machine: true, scopes: ['mandates:create']), $mandates);

		$this->assertSame(Http::STATUS_FORBIDDEN, $controller->index()->getStatus());
		$this->assertSame(Http::STATUS_FORBIDDEN, $controller->show(11)->getStatus());
	}

	public function testReadWithTheRightListsAndShows(): void {
		$request = $this->createMock(IRequest::class);
		$request->method('getParam')->willReturnMap([['companyId', null, '8'], ['reference', null, 'M-1'], ['customerId', null, null], ['limit', null, '20'], ['offset', null, '40'], ['withoutCustomer', null, '1'], ['status', null, 'active'], ['q', null, 'muster']]);
		$mandates = $this->createMock(MandateService::class);
		$mandates->expects($this->once())->method('list')->with(['companyId' => '8', 'reference' => 'M-1', 'customerId' => null, 'limit' => '20', 'offset' => '40', 'withoutCustomer' => '1', 'status' => 'active', 'q' => 'muster'])->willReturn([self::PRESENTED]);
		$mandates->method('get')->with(11)->willReturn(self::PRESENTED);
		$controller = $this->controller($this->context('alice', machine: true, scopes: ['mandates:read']), $mandates, $request);

		$this->assertSame([self::PRESENTED], $controller->index()->getData());
		$this->assertSame(self::PRESENTED, $controller->show(11)->getData());
	}

	public function testUnknownMandateAnswers404(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->method('get')->willThrowException((new NotFoundException('Mandat nicht gefunden.'))->withErrorCode(ErrorCode::MANDATE_NOT_FOUND));

		$response = $this->controller($this->context('alice', machine: true, scopes: ['mandates:read']), $mandates)->show(404);

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
		$this->assertSame(ErrorCode::MANDATE_NOT_FOUND, $response->getData()['code']);
	}

	public function testForeignMandateAnswers404ForARevokeKey(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->method('revoke')->with(11, 4)->willThrowException((new NotFoundException('Mandat nicht gefunden.'))->withErrorCode(ErrorCode::MANDATE_NOT_FOUND));

		$response = $this->controller($this->context('alice', machine: true, scopes: ['mandates:revoke'], apiKeyId: 4), $mandates)->revoke(11);

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
		$this->assertSame(ErrorCode::MANDATE_NOT_FOUND, $response->getData()['code']);
	}

	public function testMachineWithoutKeyIdNeverFallsBackToCompanyWideRevoke(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->expects($this->once())->method('revoke')->with(11, 0)->willThrowException((new NotFoundException('x'))->withErrorCode(ErrorCode::MANDATE_NOT_FOUND));

		$response = $this->controller($this->context('alice', machine: true, scopes: ['mandates:revoke'], apiKeyId: null), $mandates)->revoke(11);

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
	}

	public function testInvalidPagingAnswers400(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->method('list')->willThrowException((new ValidationException('limit'))->withErrorCode(ErrorCode::VALIDATION_FAILED));

		$response = $this->controller($this->context('alice', machine: true, scopes: ['mandates:read']), $mandates)->index();

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
	}

	public function testRevokeNeedsTheRevokeRight(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->expects($this->never())->method('revoke');

		$response = $this->controller($this->context('alice', machine: true, scopes: ['mandates:create', 'mandates:read']), $mandates)->revoke(11);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
	}

	public function testRevokeWithTheRight(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->expects($this->once())->method('revoke')->with(11, 3)->willReturn(['id' => 11, 'status' => 'revoked', 'revokedAt' => 1781700000]);

		$response = $this->controller($this->context('alice', machine: true, scopes: ['mandates:revoke'], apiKeyId: 3), $mandates)->revoke(11);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame(['id' => 11, 'status' => 'revoked', 'revokedAt' => 1781700000], $response->getData());
	}

	public function testSessionUserMayReadAndRevokeWithoutScopes(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->method('list')->willReturn([]);
		$mandates->expects($this->once())->method('revoke')->with(11, null)->willReturn(['id' => 11, 'status' => 'revoked', 'revokedAt' => 1]);
		$controller = $this->controller($this->context('alice', machine: false, apiKeyId: null), $mandates);

		$this->assertSame(Http::STATUS_OK, $controller->index()->getStatus());
		$this->assertSame(Http::STATUS_OK, $controller->revoke(11)->getStatus());
	}

	public function testSessionUserWithoutAppAccessIsForbidden(): void {
		$controller = $this->controller($this->context('mallory', machine: false), $this->createMock(MandateService::class), permissions: $this->permissions(false));

		$this->assertSame(ErrorCode::FORBIDDEN, $controller->index()->getData()['code']);
		$this->assertSame(ErrorCode::FORBIDDEN, $controller->create([])->getData()['code']);
	}

	public function testInvalidBearerIsRejectedBeforeTheService(): void {
		$mandates = $this->createMock(MandateService::class);
		$mandates->expects($this->never())->method('create');
		$context = $this->context(null, machine: true, rejection: ['status' => 401, 'error' => ApiKeyService::ERR_API_KEY_INVALID, 'message' => 'Invalid API key', 'retryAfter' => 0]);

		$response = $this->controller($context, $mandates)->create([]);

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
	}

	private function permissions(bool $allowed = true): PermissionService&MockObject {
		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('hasAccess')->willReturn($allowed);
		$permissions->method('canEdit')->willReturn($allowed);
		return $permissions;
	}

	/**
	 * @param array{status: int, error: string, message: string, retryAfter: int}|array{} $rejection
	 * @param string[] $scopes
	 */
	private function context(?string $userId, bool $machine, array $rejection = [], array $scopes = [], ?int $apiKeyId = null): AuthContext&MockObject {
		$context = $this->createMock(AuthContext::class);
		$context->method('getUserId')->willReturn($userId);
		$context->method('isMachine')->willReturn($machine);
		$context->method('getApiKeyId')->willReturn($apiKeyId);
		$context->method('rejection')->willReturn($rejection === [] ? null : $rejection);
		$context->method('hasScope')->willReturnCallback(static fn (string $s) => in_array($s, $scopes, true));
		return $context;
	}

	private function entitlement(bool $sepa): EntitlementService&MockObject {
		$entitlement = $this->createMock(EntitlementService::class);
		$entitlement->method('hasFeature')->willReturnCallback(static fn (string $flag) => $flag === 'sepa_export' ? $sepa : true);
		return $entitlement;
	}

	private function controller(AuthContext $context, MandateService $mandates, ?IRequest $request = null, ?PermissionService $permissions = null, bool $sepa = true): MandateController {
		return new MandateController(
			$request ?? $this->createMock(IRequest::class),
			$context,
			$mandates,
			$permissions ?? $this->permissions(),
			$this->entitlement($sepa),
			$this->l10nStub(),
		);
	}
}
