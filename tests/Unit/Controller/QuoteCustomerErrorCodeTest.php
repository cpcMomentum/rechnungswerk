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
use OCA\Rechnungswerk\Exception\AttachmentReadException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\CustomerService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\DataResponse;
use OCP\IRequest;
use PHPUnit\Framework\Attributes\DataProvider;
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
		return new CustomerController($this->createMock(IRequest::class), $userId, $service, $this->createMock(InvoiceMapper::class), $permissions ?? $this->permissions, $this->createMock(\OCA\Rechnungswerk\Service\SettingsService::class), $this->createMock(\OCP\IL10N::class));
	}

	public function testFollowUpsOfALockedCompanyAnswerWithTheFeature(): void {
		$service = $this->createMock(InvoiceService::class);
		foreach (['createQuote', 'convertToInvoice', 'reviseQuote'] as $method) {
			$service->method($method)->willThrowException(new \OCA\Rechnungswerk\Exception\FeatureLockedException('Gesperrt', 'tenants', 'COMPANY_FEATURE_LOCKED'));
		}

		foreach ([$this->quotes($service)->create([]), $this->quotes($service)->convert(9), $this->quotes($service)->revise(9)] as $response) {
			$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
			$this->assertSame(['error' => 'Gesperrt', 'code' => 'COMPANY_FEATURE_LOCKED', 'feature' => 'tenants', 'werkplusLimit' => true], $response->getData());
		}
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

	/** @param list<mixed> $args */
	#[DataProvider('quoteErrors')]
	public function testEveryQuoteActionMapsItsErrors(string $action, array $args, string $serviceMethod, \Throwable $error, int $status, string $code): void {
		$service = $this->createMock(InvoiceService::class);
		$service->method($serviceMethod)->willThrowException($error);

		$response = $this->quotes($service)->$action(...$args);

		$this->assertInstanceOf(DataResponse::class, $response);
		$this->assertSame($status, $response->getStatus());
		$this->assertSame($code, $response->getData()['code']);
	}

	/** @return iterable<string, array{string, list<mixed>, string, \Throwable, int, string}> */
	public static function quoteErrors(): iterable {
		$actions = [
			'update' => [[9, []], 'updateQuote'],
			'destroy' => [[9], 'deleteQuote'],
			'commit' => [[9], 'commitQuote'],
			'accept' => [[9], 'markQuoteAccepted'],
			'reject' => [[9], 'markQuoteRejected'],
			'convert' => [[9], 'convertToInvoice'],
			'revise' => [[9], 'reviseQuote'],
			'download' => [[9], 'generateQuotePdf'],
			'preview' => [[9], 'generateQuotePreviewPdf'],
			'send' => [[9, 'a@example.org', 'Betreff', 'Text'], 'sendQuoteToCustomer'],
		];
		foreach ($actions as $action => [$args, $method]) {
			yield "$action not found" => [$action, $args, $method, new NotFoundException('x'), Http::STATUS_NOT_FOUND, 'QUOTE_NOT_FOUND'];
			yield "$action state" => [$action, $args, $method, new IllegalStateException('x'), Http::STATUS_CONFLICT, 'QUOTE_STATE_INVALID'];
		}
		foreach (['commit', 'send'] as $action) {
			yield "$action validation" => [$action, $actions[$action][0], $actions[$action][1], new ValidationException('x'), Http::STATUS_BAD_REQUEST, 'VALIDATION_FAILED'];
		}
		foreach (['download', 'preview'] as $action) {
			yield "$action failure" => [$action, $actions[$action][0], $actions[$action][1], new \RuntimeException('x'), Http::STATUS_INTERNAL_SERVER_ERROR, 'PDF_GENERATION_FAILED'];
		}
		yield 'send unreadable attachment' => ['send', $actions['send'][0], $actions['send'][1], new AttachmentReadException('x'), Http::STATUS_INTERNAL_SERVER_ERROR, 'MAIL_SEND_FAILED'];
		yield 'send failure' => ['send', $actions['send'][0], $actions['send'][1], new \RuntimeException('x'), Http::STATUS_INTERNAL_SERVER_ERROR, 'MAIL_SEND_FAILED'];
	}

	public function testUnknownCustomerCarriesTheCodeOnEveryRoute(): void {
		$service = $this->createMock(CustomerService::class);
		foreach (['get', 'update', 'delete'] as $method) {
			$service->method($method)->willThrowException(new NotFoundException('x'));
		}
		$controller = $this->customers($service);

		foreach ([$controller->invoices(4), $controller->update(4, []), $controller->destroy(4)] as $response) {
			$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
			$this->assertSame('CUSTOMER_NOT_FOUND', $response->getData()['code']);
		}
	}

	public function testWritingWithoutLoginOrPermissionCarriesCodes(): void {
		$denied = $this->createMock(PermissionService::class);
		$denied->method('canEdit')->willReturn(false);
		$quotes = $this->createMock(InvoiceService::class);
		$customers = $this->createMock(CustomerService::class);
		$readOnlyQuotes = new QuoteController($this->createMock(IRequest::class), 'alice', $quotes, $denied, $this->createMock(LoggerInterface::class));

		foreach ([$this->quotes($quotes, null)->create([]), $this->customers($customers, null)->create([])] as $response) {
			$this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
			$this->assertSame('NOT_AUTHENTICATED', $response->getData()['code']);
		}
		foreach ([$readOnlyQuotes->create([]), $this->customers($customers, 'alice', $denied)->create([])] as $response) {
			$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
			$this->assertSame('FORBIDDEN', $response->getData()['code']);
		}
	}

	public function testDuplicateCustomerNumberKeepsItsSpecificCode(): void {
		$duplicate = (new ValidationException('Nummer vergeben'))->withErrorCode(ErrorCode::CUSTOMER_NUMBER_EXISTS);
		$service = $this->createMock(CustomerService::class);
		$service->method('create')->willThrowException($duplicate);
		$service->method('update')->willThrowException($duplicate);

		$this->assertSame('CUSTOMER_NUMBER_EXISTS', $this->customers($service)->create([])->getData()['code']);
		$this->assertSame('CUSTOMER_NUMBER_EXISTS', $this->customers($service)->update(4, [])->getData()['code']);
	}

	public function testUnreadableQuoteNumberKeepsItsSpecificCode(): void {
		$unreadable = (new ValidationException('Menge nicht lesbar'))->withErrorCode(ErrorCode::NUMBER_FORMAT_INVALID);
		$service = $this->createMock(InvoiceService::class);
		$service->method('createQuote')->willThrowException($unreadable);

		$this->assertSame('NUMBER_FORMAT_INVALID', $this->quotes($service)->create([])->getData()['code']);
	}

	public function testCustomerLoginErrorCarriesTheCode(): void {
		$response = $this->customers($this->createMock(CustomerService::class), null)->show(1);

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
		$this->assertSame('NOT_AUTHENTICATED', $response->getData()['code']);
	}
}
