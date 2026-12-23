<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Controller\InvoiceController;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Http;
use OCP\IRequest;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/** Maschinenzugang auf den Rechnungs-Endpunkten: Bearer ersetzt die Session, nur innerhalb seiner Scopes. */
class InvoiceControllerMachineAccessTest extends TestCase {

	public function testRejectsAnInvalidBearerWith401(): void {
		$controller = $this->controller(
			context: $this->context(null, machine: true, rejection: ['status' => 401, 'error' => ApiKeyService::ERR_API_KEY_INVALID, 'message' => 'Invalid API key', 'retryAfter' => 0]),
			permissions: $this->permissions(true)
		);

		$response = $controller->index();

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
		$this->assertSame(ApiKeyService::ERR_API_KEY_INVALID, $response->getData()['code']);
	}

	public function testRejectsAMachineWithoutTheRequestedScope(): void {
		$controller = $this->controller(
			context: $this->context('alice', machine: true, scopes: ['invoices:read']),
			permissions: $this->permissions(true)
		);

		$response = $controller->commit(7);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame('SCOPE_MISSING', $response->getData()['code']);
	}

	public function testOpenSummaryNeedsTheReadScopeForAKey(): void {
		$denied = $this->controller(
			context: $this->context('alice', machine: true, scopes: ['invoices:pdf']),
			permissions: $this->permissions(true)
		)->openSummary();

		$this->assertSame(Http::STATUS_FORBIDDEN, $denied->getStatus());
		$this->assertSame('SCOPE_MISSING', $denied->getData()['code']);

		$service = $this->createMock(InvoiceService::class);
		$service->method('openSummary')->willReturn(['openCount' => 1]);
		$allowed = $this->controller(
			context: $this->context('alice', machine: true, scopes: ['invoices:read']),
			permissions: $this->permissions(true),
			service: $service
		)->openSummary();

		$this->assertSame(Http::STATUS_OK, $allowed->getStatus());
	}

	public function testRejectsMachineAccessToEndpointsWithoutAScope(): void {
		$controller = $this->controller(
			context: $this->context('alice', machine: true, scopes: ['invoices:read']),
			permissions: $this->permissions(true)
		);

		$response = $controller->update(7, []);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
	}

	public function testAllowsAMachineWithTheRequestedScope(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->method('commit')->willReturn(['id' => 7]);

		$controller = $this->controller(
			context: $this->context('alice', machine: true, scopes: ['invoices:commit']),
			permissions: $this->permissions(true),
			service: $service
		);

		$response = $controller->commit(7);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame(['id' => 7], $response->getData());
	}

	public function testSessionUserKeepsWorkingUnchanged(): void {
		$controller = $this->controller(
			context: $this->context('alice', machine: false),
			permissions: $this->permissions(true)
		);

		$response = $controller->index();

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
	}

	public function testAnonymousDeleteIsRejected(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->expects($this->never())->method('deleteInvoice');
		$controller = $this->controller(
			context: $this->context(null, machine: false),
			permissions: $this->permissions(true),
			service: $service
		);

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $controller->destroy(7)->getStatus());
	}

	public function testDeleteNeedsTheDeleteScope(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->expects($this->never())->method('deleteInvoice');
		$controller = $this->controller(
			context: $this->context('alice', machine: true, scopes: ['invoices:create'], apiKeyId: 3),
			permissions: $this->permissions(true),
			service: $service
		);

		$response = $controller->destroy(7);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame('SCOPE_MISSING', $response->getData()['code']);
	}

	public function testDeleteByKeyIsLimitedToThatKey(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->expects($this->once())->method('deleteInvoice')->with(7, 3);
		$controller = $this->controller(
			context: $this->context('alice', machine: true, scopes: ['invoices:delete'], apiKeyId: 3),
			permissions: $this->permissions(true),
			service: $service
		);

		$response = $controller->destroy(7);

		$this->assertSame(Http::STATUS_NO_CONTENT, $response->getStatus());
	}

	public function testDeleteOfAForeignDraftAnswers404(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->method('deleteInvoice')->willThrowException(new NotFoundException('Rechnung nicht gefunden.'));
		$controller = $this->controller(
			context: $this->context('alice', machine: true, scopes: ['invoices:delete'], apiKeyId: 3),
			permissions: $this->permissions(true),
			service: $service
		);

		$this->assertSame(Http::STATUS_NOT_FOUND, $controller->destroy(7)->getStatus());
	}

	public function testSessionDeleteIsNotLimitedToAKey(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->expects($this->once())->method('deleteInvoice')->with(7, null);
		$controller = $this->controller(
			context: $this->context('alice', machine: false),
			permissions: $this->permissions(true),
			service: $service
		);

		$this->assertSame(Http::STATUS_NO_CONTENT, $controller->destroy(7)->getStatus());
	}

	public function testCreateByKeyRemembersTheKey(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->expects($this->once())->method('create')->with('alice', [], 3)->willReturn(['id' => 9]);
		$controller = $this->controller(
			context: $this->context('alice', machine: true, scopes: ['invoices:create'], apiKeyId: 3),
			permissions: $this->permissions(true),
			service: $service
		);

		$this->assertSame(Http::STATUS_CREATED, $controller->create([])->getStatus());
	}

	/** @return array<string, array{array<string, mixed>}> */
	public static function directDebitPayloads(): array {
		return [
			'direct debit method' => [['paymentMethod' => 'sepa_dd']],
			'mandate id alone' => [['mandateId' => 5]],
			'both' => [['paymentMethod' => 'sepa_dd', 'mandateId' => 5]],
		];
	}

	/** @param array<string, mixed> $data */
	#[\PHPUnit\Framework\Attributes\DataProvider('directDebitPayloads')]
	public function testAKeyThatMayNotReadMandatesCannotLinkOne(array $data): void {
		$service = $this->createMock(InvoiceService::class);
		$service->expects($this->never())->method('create');
		$controller = $this->controller(
			context: $this->context('alice', machine: true, scopes: ['invoices:create'], apiKeyId: 3),
			permissions: $this->permissions(true),
			service: $service
		);

		$response = $controller->create($data);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame('SCOPE_MISSING', $response->getData()['code']);
	}

	/** @param array<string, mixed> $data */
	#[\PHPUnit\Framework\Attributes\DataProvider('directDebitPayloads')]
	public function testAKeyWithMandateReadMayLinkAMandate(array $data): void {
		$service = $this->createMock(InvoiceService::class);
		$service->expects($this->once())->method('create')->willReturn(['id' => 9]);
		$controller = $this->controller(
			context: $this->context('alice', machine: true, scopes: ['invoices:create', 'mandates:read'], apiKeyId: 3),
			permissions: $this->permissions(true),
			service: $service
		);

		$this->assertSame(Http::STATUS_CREATED, $controller->create($data)->getStatus());
	}

	public function testOtherPaymentMethodsNeedNoMandateRight(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->method('create')->willReturn(['id' => 9]);
		$controller = $this->controller(
			context: $this->context('alice', machine: true, scopes: ['invoices:create'], apiKeyId: 3),
			permissions: $this->permissions(true),
			service: $service
		);

		$this->assertSame(Http::STATUS_CREATED, $controller->create(['paymentMethod' => 'cash', 'mandateId' => null])->getStatus());
	}

	public function testASessionUserLinksMandatesWithoutScopes(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->method('create')->willReturn(['id' => 9]);
		$controller = $this->controller(
			context: $this->context('alice', machine: false),
			permissions: $this->permissions(true),
			service: $service
		);

		$this->assertSame(Http::STATUS_CREATED, $controller->create(['paymentMethod' => 'sepa_dd', 'mandateId' => 5])->getStatus());
	}

	private function permissions(bool $hasAccess): PermissionService&MockObject {
		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('hasAccess')->willReturn($hasAccess);
		$permissions->method('canEdit')->willReturn($hasAccess);
		return $permissions;
	}

	/**
	 * @param array{status: int, error: string, message: string, retryAfter: int}|null $rejection
	 */
	private function context(?string $userId, bool $machine, array $rejection = [], array $scopes = [], ?int $apiKeyId = null): AuthContext&MockObject {
		$context = $this->createMock(AuthContext::class);
		$context->method('getUserId')->willReturn($userId);
		$context->method('isMachine')->willReturn($machine);
		$context->method('getApiKeyId')->willReturn($apiKeyId);
		$context->method('rejection')->willReturn($rejection === [] ? null : $rejection);
		$context->method('hasScope')->willReturnCallback(fn (string $s) => in_array($s, $scopes, true));
		return $context;
	}

	private function controller(AuthContext $context, PermissionService $permissions, ?InvoiceService $service = null): InvoiceController {
		return new InvoiceController(
			$this->createMock(IRequest::class),
			$context,
			$service ?? $this->createMock(InvoiceService::class),
			$permissions,
			$this->createMock(LoggerInterface::class),
		);
	}
}
