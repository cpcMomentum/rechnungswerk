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
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\CustomerService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Tests\Unit\ResponseHeaders;
use OCP\AppFramework\Http;
use OCP\IRequest;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/** Kunden- und Angebotsliste für die Handy-App: Parameter durchreichen, Gesamtzahl im Kopf. */
class ListControllersTest extends TestCase {

	use ResponseHeaders;

	private IRequest&MockObject $request;
	private PermissionService&MockObject $permissions;

	protected function setUp(): void {
		parent::setUp();
		$this->request = $this->createMock(IRequest::class);
		$this->permissions = $this->createMock(PermissionService::class);
		$this->permissions->method('hasAccess')->willReturn(true);
	}

	private function customers(CustomerService $service, ?string $userId = 'alice'): CustomerController {
		return new CustomerController($this->request, $userId, $service, $this->createMock(InvoiceMapper::class), $this->permissions, $this->createMock(\OCA\Rechnungswerk\Service\SettingsService::class), $this->createMock(\OCP\IL10N::class));
	}

	private function quotes(InvoiceService $service, ?string $userId = 'alice'): QuoteController {
		return new QuoteController($this->request, $userId, $service, $this->permissions, $this->createMock(LoggerInterface::class));
	}

	public function testTheInvoicesOfACustomerBelongToOneCompany(): void {
		$settings = $this->createMock(\OCA\Rechnungswerk\Service\SettingsService::class);
		$settings->method('getCompany')->willReturnCallback(static function (?int $id): \OCA\Rechnungswerk\Db\Settings {
			if ($id === 9) {
				throw new \OCP\AppFramework\Db\DoesNotExistException('');
			}
			$company = new \OCA\Rechnungswerk\Db\Settings();
			$company->setId($id ?? 3);
			return $company;
		});
		$asked = [];
		$mapper = $this->createMock(InvoiceMapper::class);
		$mapper->method('findByCustomerId')->willReturnCallback(static function (int $customer, int $company) use (&$asked): array {
			$asked[] = [$customer, $company];
			return [];
		});
		$controller = new CustomerController($this->request, 'alice', $this->createMock(CustomerService::class), $mapper, $this->permissions, $settings, $this->createMock(\OCP\IL10N::class));

		$this->assertSame(200, $controller->invoices(5)->getStatus());
		$this->assertSame(200, $controller->invoices(5, '8')->getStatus());
		$this->assertSame(400, $controller->invoices(5, '9')->getStatus());
		$this->assertSame(400, $controller->invoices(5, ['8'])->getStatus());
		$this->assertSame([[5, 3], [5, 8]], $asked);
	}

	public function testCustomerListPassesSearchAndPagingAndAnswersTheTotal(): void {
		$this->request->method('getParam')->willReturnMap([['search', null, 'Muster'], ['limit', null, '25'], ['offset', null, '50']]);
		$service = $this->createMock(CustomerService::class);
		$query = ['search' => 'Muster', 'limit' => '25', 'offset' => '50'];
		$service->expects($this->once())->method('list')->with($query)->willReturn([]);
		$service->expects($this->once())->method('count')->with($query)->willReturn(120);

		$response = $this->customers($service)->index();

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame('120', $this->ownHeaders($response)['X-Total-Count']);
	}

	public function testCustomerListRefusesUnreadablePagingWith400(): void {
		$service = $this->createMock(CustomerService::class);
		$service->method('list')->willThrowException(new ValidationException('limit unlesbar'));

		$response = $this->customers($service)->index();

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame('limit unlesbar', $response->getData()['error']);
		$this->assertSame('VALIDATION_FAILED', $response->getData()['code']);
	}

	public function testCustomerListStillNeedsLogin(): void {
		$response = $this->customers($this->createMock(CustomerService::class), null)->index();

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
	}

	public function testQuoteListPassesPagingAndAnswersTheTotal(): void {
		$this->request->method('getParam')->willReturnMap([['companyId', null, '8'], ['limit', null, '10'], ['offset', null, '20']]);
		$service = $this->createMock(InvoiceService::class);
		$service->expects($this->once())->method('listQuotes')->with(['companyId' => '8', 'limit' => '10', 'offset' => '20'])->willReturn([]);
		$service->expects($this->once())->method('countQuotes')->with(['companyId' => '8', 'limit' => '10', 'offset' => '20'])->willReturn(33);

		$response = $this->quotes($service)->index();

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame('33', $this->ownHeaders($response)['X-Total-Count']);
	}

	public function testQuoteListRefusesUnreadablePagingWith400(): void {
		$service = $this->createMock(InvoiceService::class);
		$service->method('listQuotes')->willThrowException(new ValidationException('offset unlesbar'));

		$response = $this->quotes($service)->index();

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame('VALIDATION_FAILED', $response->getData()['code']);
	}
}
