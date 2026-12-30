<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Controller\InvoiceController;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\NumberFormatException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\NumberFormatMessage;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\AppFramework\Http;
use OCP\IRequest;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/** Jeder Fehlerpfad der Rechnungs-API traegt neben dem Text einen stabilen Code. */
class InvoiceControllerErrorCodeTest extends TestCase {

	use TranslatorStub;
	use ResponseHeaders;

	private InvoiceService&MockObject $service;
	private IRequest&MockObject $request;

	private function controller(?string $userId = 'alice', bool $allowed = true): InvoiceController {
		$this->service = $this->createMock(InvoiceService::class);
		$this->request = $this->createMock(IRequest::class);

		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('hasAccess')->willReturn($allowed);
		$permissions->method('canEdit')->willReturn($allowed);

		$authContext = $this->createMock(AuthContext::class);
		$authContext->method('getUserId')->willReturn($userId);
		$authContext->method('isMachine')->willReturn(false);
		$authContext->method('rejection')->willReturn(null);

		return new InvoiceController(
			$this->request,
			$authContext,
			$this->service,
			$permissions,
			$this->createMock(LoggerInterface::class),
		);
	}

	public function testUnknownIdAnswersInvoiceNotFound(): void {
		$controller = $this->controller();
		$this->service->method('get')->willThrowException(new NotFoundException('Rechnung nicht gefunden.'));

		$response = $controller->show(7);

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
		$this->assertSame(['error' => 'Rechnung nicht gefunden.', 'code' => ErrorCode::INVOICE_NOT_FOUND], $response->getData());
	}

	public function testStateConflictKeepsTheCodeOfTheThrowSite(): void {
		$controller = $this->controller();
		$this->service->method('commit')->willThrowException(
			(new IllegalStateException('Schon festgeschrieben.'))->withErrorCode(ErrorCode::INVOICE_ALREADY_COMMITTED)
		);

		$response = $controller->commit(7);

		$this->assertSame(Http::STATUS_CONFLICT, $response->getStatus());
		$this->assertSame(ErrorCode::INVOICE_ALREADY_COMMITTED, $response->getData()['code']);
		$this->assertSame('Schon festgeschrieben.', $response->getData()['error']);
	}

	public function testStateConflictWithoutCodeFallsBackToTheGeneralOne(): void {
		$controller = $this->controller();
		$this->service->method('duplicate')->willThrowException(new IllegalStateException('Geht nicht.'));

		$response = $controller->duplicate(7);

		$this->assertSame(ErrorCode::INVOICE_STATE_INVALID, $response->getData()['code']);
	}

	public function testDuplicateInAnArchivedCompanyAnswersTheReason(): void {
		$controller = $this->controller();
		$this->service->method('duplicate')->willThrowException(new ValidationException('Diese Firma ist archiviert.'));

		$response = $controller->duplicate(7);

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(['error' => 'Diese Firma ist archiviert.', 'code' => ErrorCode::VALIDATION_FAILED], $response->getData());
	}

	public function testUnreadableAmountIsTellableFromAMissingField(): void {
		$unreadable = (new NumberFormatMessage($this->l10nStub()))
			->asValidationException(new NumberFormatException('149.00', NumberFormatException::KIND_PRICE));
		$controller = $this->controller();
		$this->service->method('create')->willThrowException($unreadable);

		$response = $controller->create(['items' => []]);

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::NUMBER_FORMAT_INVALID, $response->getData()['code']);

		$controller = $this->controller();
		$this->service->method('create')->willThrowException(new ValidationException('Pflichtangabe fehlt.'));

		$this->assertSame(ErrorCode::VALIDATION_FAILED, $controller->create([])->getData()['code']);
	}

	public function testFailedMailAnswersMailSendFailed(): void {
		$controller = $this->controller();
		$this->service->method('sendToCustomer')->willThrowException(new \RuntimeException('SMTP down'));

		$response = $controller->send(7, 'kunde@example.org', 'Betreff', 'Text');

		$this->assertSame(Http::STATUS_INTERNAL_SERVER_ERROR, $response->getStatus());
		$this->assertSame(ErrorCode::MAIL_SEND_FAILED, $response->getData()['code']);
	}

	public function testFailedPdfAnswersPdfGenerationFailed(): void {
		$controller = $this->controller();
		$this->service->method('generatePdf')->willThrowException(new \RuntimeException('dompdf'));

		$response = $controller->download(7);

		$this->assertSame(ErrorCode::PDF_GENERATION_FAILED, $response->getData()['code']);
	}

	public function testMissingLoginAndMissingRightCarryCodes(): void {
		$this->assertSame(ErrorCode::NOT_AUTHENTICATED, $this->controller(userId: null)->index()->getData()['code']);
		$this->assertSame(ErrorCode::FORBIDDEN, $this->controller(allowed: false)->index()->getData()['code']);
		$this->assertSame(ErrorCode::FORBIDDEN, $this->controller(allowed: false)->commit(7)->getData()['code']);
	}

	public function testListPassesTheFiltersAndRefusesUnreadableOnes(): void {
		$controller = $this->controller();
		$this->request->method('getParam')->willReturnMap([['companyId', null, '8'], ['orderNumber', null, 'WP-1'], ['referenceNumber', null, 'WP-2026-000123'], ['status', null, ['draft']]]);
		$this->service->expects($this->once())->method('list')
			->with(['companyId' => '8', 'orderNumber' => 'WP-1', 'referenceNumber' => 'WP-2026-000123', 'status' => ['draft'], 'from' => null, 'to' => null, 'limit' => null, 'offset' => null, 'search' => null, 'customerId' => null, 'paymentStatus' => null, 'recurringId' => null])
			->willReturn([]);

		$response = $controller->index();

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame([], $response->getData());

		$controller = $this->controller();
		$this->service->method('list')->willThrowException(new ValidationException('Unbekannter Status.'));

		$response = $controller->index();

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);
	}

	public function testDuplicatingForALockedCompanyAnswersWithTheFeature(): void {
		$controller = $this->controller();
		$this->service->method('duplicate')->willThrowException(new \OCA\Rechnungswerk\Exception\FeatureLockedException('Gesperrt.', 'tenants', ErrorCode::COMPANY_FEATURE_LOCKED));

		$response = $controller->duplicate(7);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame('tenants', $response->getData()['feature']);
	}

	public function testListAnswersTheTotalCountInAHeader(): void {
		$controller = $this->controller();
		$this->service->method('list')->willReturn([['id' => 1]]);
		$this->service->expects($this->once())->method('count')->willReturn(42);

		$response = $controller->index();

		$this->assertSame('42', $this->ownHeaders($response)['X-Total-Count']);
	}

	public function testListPassesSearchCustomerAndPaymentStatusOn(): void {
		$controller = $this->controller();
		$this->request->method('getParam')->willReturnMap([['search', null, 'Muster'], ['customerId', null, '7'], ['paymentStatus', null, 'overdue']]);
		$captured = null;
		$this->service->method('list')->willReturnCallback(function (array $q) use (&$captured): array {
			$captured = $q;
			return [];
		});

		$controller->index();

		$this->assertSame('Muster', $captured['search']);
		$this->assertSame('7', $captured['customerId']);
		$this->assertSame('overdue', $captured['paymentStatus']);
	}

	public function testOpenSummaryAnswersTheFigures(): void {
		$controller = $this->controller();
		$this->request->method('getParam')->willReturnMap([['customerId', null, '7'], ['companyId', null, '8']]);
		$this->service->expects($this->once())->method('openSummary')->with(['customerId' => '7', 'companyId' => '8'])->willReturn(['openCount' => 2]);

		$response = $controller->openSummary();

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame(['openCount' => 2], $response->getData());
	}

	public function testOpenSummaryRefusesUnreadableCustomerWithACode(): void {
		$controller = $this->controller();
		$this->service->method('openSummary')->willThrowException(new ValidationException('Kunde unlesbar.'));

		$response = $controller->openSummary();

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);
	}

	public function testOpenSummaryNeedsLoginAndRight(): void {
		$this->assertSame(ErrorCode::NOT_AUTHENTICATED, $this->controller(userId: null)->openSummary()->getData()['code']);
		$this->assertSame(ErrorCode::FORBIDDEN, $this->controller(allowed: false)->openSummary()->getData()['code']);
	}

	public function testCreatePassesTheIdempotencyKeyHeaderOn(): void {
		$controller = $this->controller();
		$this->request->method('getHeader')->willReturnMap([['Idempotency-Key', 'bestellung-4711']]);
		$this->service->expects($this->once())->method('create')
			->with('alice', ['recipientName' => 'Kunde AG'], null, 'bestellung-4711')
			->willReturn(['id' => 7]);

		$response = $controller->create(['recipientName' => 'Kunde AG']);

		$this->assertSame(Http::STATUS_CREATED, $response->getStatus());
	}

	public function testDatevResendAnswersEveryFailurePathWithItsCode(): void {
		$controller = $this->controller();
		$this->service->method('resendToDatev')->willThrowException(new NotFoundException('Rechnung nicht gefunden.'));
		$response = $controller->sendToDatev(7);
		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
		$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $response->getData()['code']);

		$controller = $this->controller();
		$this->service->method('resendToDatev')->willThrowException(
			(new IllegalStateException('Schon gesendet.'))->withErrorCode(ErrorCode::INVOICE_STATE_INVALID)
		);
		$response = $controller->sendToDatev(7);
		$this->assertSame(Http::STATUS_CONFLICT, $response->getStatus());
		$this->assertSame(ErrorCode::INVOICE_STATE_INVALID, $response->getData()['code']);

		$controller = $this->controller();
		$this->service->method('resendToDatev')->willThrowException(new ValidationException('Keine Adresse.'));
		$response = $controller->sendToDatev(7);
		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);

		$controller = $this->controller();
		$this->service->method('resendToDatev')->willThrowException(new \Exception('SMTP down'));
		$response = $controller->sendToDatev(7);
		$this->assertSame(Http::STATUS_INTERNAL_SERVER_ERROR, $response->getStatus());
		$this->assertSame(ErrorCode::MAIL_SEND_FAILED, $response->getData()['code']);
	}

	public function testDatevResendReportsAFailedMailAsSentFalse(): void {
		$controller = $this->controller();
		$this->service->method('resendToDatev')->willReturn(false);

		$response = $controller->sendToDatev(7);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame(['sent' => false], $response->getData());
	}

	public function testDatevResendNeedsEditRights(): void {
		$this->assertSame(ErrorCode::FORBIDDEN, $this->controller(allowed: false)->sendToDatev(7)->getData()['code']);
		$this->assertSame(ErrorCode::NOT_AUTHENTICATED, $this->controller(userId: null)->sendToDatev(7)->getData()['code']);
	}

	public function testDirectDebitWithoutTheLicenseAnswers403OnCreateUpdateAndCommit(): void {
		$controller = $this->controller();
		$locked = new \OCA\Rechnungswerk\Exception\FeatureLockedException('Für SEPA-Lastschriften ist WerkPlus nötig.', 'sepa_export');
		$this->service->method('create')->willThrowException($locked);
		$this->service->method('updateInvoice')->willThrowException($locked);
		$this->service->method('commit')->willThrowException($locked);

		foreach ([$controller->create(['paymentMethod' => 'sepa_dd']), $controller->update(7, ['paymentMethod' => 'sepa_dd']), $controller->commit(7)] as $response) {
			$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
			$this->assertSame('KEY_GATE_CLOSED', $response->getData()['code']);
			$this->assertSame('sepa_export', $response->getData()['feature']);
			$this->assertTrue($response->getData()['werkplusLimit']);
		}
	}

	public function testAnIncompleteDirectDebitAnswers409WithItsOwnCode(): void {
		$controller = $this->controller();
		$this->service->method('commit')->willThrowException(
			(new IllegalStateException('Das Mandat ist widerrufen.'))->withErrorCode(\OCA\Rechnungswerk\Exception\ErrorCode::DIRECT_DEBIT_NOT_READY)
		);

		$response = $controller->commit(7);

		$this->assertSame(Http::STATUS_CONFLICT, $response->getStatus());
		$this->assertSame('DIRECT_DEBIT_NOT_READY', $response->getData()['code']);
	}
}
