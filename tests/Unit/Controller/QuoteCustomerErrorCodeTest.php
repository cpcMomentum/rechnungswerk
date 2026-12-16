<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Controller;

use OCA\Rechnungswerk\Controller\CustomerController;
use OCA\Rechnungswerk\Controller\QuoteController;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\CustomerService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Http;
use OCP\IRequest;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/** Angebots- und Kundenfehler tragen wie die Rechnungsfehler einen stabilen "code" neben "error". */
class QuoteCustomerErrorCodeTest extends TestCase {

	private PermissionService $permissions;

	protected function setUp(): void {
		parent::setUp();
		$this->permissions = $this->createMock(PermissionService::class);
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->permissions->method('canEdit')->willReturn(true);
	}

	private function quotes(InvoiceService $service, ?string $userId = 'alice'): QuoteController {
		return new QuoteController($this->createMock(IRequest::class), $userId, $service, $this->permissions, $this->createMock(LoggerInterface::class));
	}

	private function customers(CustomerService $service, ?string $userId = 'alice', ?PermissionService $permissions = null): CustomerController {
		return new CustomerController($this->createMock(IRequest::class), $userId, $service, $this->createMock(InvoiceMapper::class), $permissions ?? $this->permissions);
	}

	public function testUnknownQuoteIsQuoteNotFound(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->method('getQuote')->willThrowException(new NotFoundException('Angebot nicht gefunden'));

		$response = $this->quotes($service)->show(9);

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
		$this->assertSame(['error' => 'Angebot nicht gefunden', 'code' => 'QUOTE_NOT_FOUND'], $response->getData());
	}

	public function testAcceptingAnAcceptedQuoteIsQuoteStateInvalid(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->method('markQuoteAccepted')->willThrowException(new IllegalStateException('Schon angenommen'));

		$response = $this->quotes($service)->accept(9);

		$this->assertSame(Http::STATUS_CONFLICT, $response->getStatus());
		$this->assertSame(['error' => 'Schon angenommen', 'code' => 'QUOTE_STATE_INVALID'], $response->getData());
	}

	public function testQuoteValidationErrorKeepsItsTextAndGetsTheCode(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->method('updateQuote')->willThrowException(new ValidationException('Datum ungültig'));

		$response = $this->quotes($service)->update(9, []);

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(['error' => 'Datum ungültig', 'code' => 'VALIDATION_FAILED'], $response->getData());
	}

	public function testQuoteLoginAndPermissionErrorsCarryCodes(): void {
		$service = $this->createMock(InvoiceService::class);

		$anonymous = $this->quotes($service, null)->show(1);
		$this->assertSame(Http::STATUS_UNAUTHORIZED, $anonymous->getStatus());
		$this->assertSame('NOT_AUTHENTICATED', $anonymous->getData()['code']);

		$denied = $this->createMock(PermissionService::class);
		$denied->method('hasAccess')->willReturn(false);
		$forbidden = (new QuoteController($this->createMock(IRequest::class), 'alice', $service, $denied, $this->createMock(LoggerInterface::class)))->show(1);
		$this->assertSame(Http::STATUS_FORBIDDEN, $forbidden->getStatus());
		$this->assertSame('FORBIDDEN', $forbidden->getData()['code']);
	}

	public function testUnknownCustomerIsCustomerNotFound(): void {
		$service = $this->createMock(CustomerService::class);
		$service->method('get')->willThrowException(new NotFoundException('Kunde nicht gefunden'));

		$response = $this->customers($service)->show(4);

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
		$this->assertSame(['error' => 'Kunde nicht gefunden', 'code' => 'CUSTOMER_NOT_FOUND'], $response->getData());
	}

	public function testCustomerUpdateErrorsCarryCodes(): void {
		$service = $this->createMock(CustomerService::class);
		$service->method('update')->willThrowException(new ValidationException('Name fehlt'));

		$response = $this->customers($service)->update(4, []);

		$this->assertSame(['error' => 'Name fehlt', 'code' => 'VALIDATION_FAILED'], $response->getData());
	}

	public function testCustomerLoginErrorCarriesTheCode(): void {
		$response = $this->customers($this->createMock(CustomerService::class), null)->show(1);

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
		$this->assertSame('NOT_AUTHENTICATED', $response->getData()['code']);
	}
}
