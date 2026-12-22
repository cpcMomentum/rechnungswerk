<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Controller;

use OCA\Rechnungswerk\Controller\EInvoiceCheckController;
use OCA\Rechnungswerk\Exception\EInvoiceInspectionException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Service\EInvoice\EInvoiceInspector;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Tests\Unit\TranslatorStub;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\PublicPage;
use OCP\AppFramework\Http\Attribute\UserRateLimit;
use OCP\IRequest;
use PHPUnit\Framework\Attributes\AllowMockObjectsWithoutExpectations;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/** HTTP layer of the e-invoice check: session-only access, upload pre-checks and the error mapping. */
#[AllowMockObjectsWithoutExpectations]
class EInvoiceCheckControllerTest extends TestCase {

	use TranslatorStub;

	private const REPORT = ['valid' => true, 'format' => 'xml', 'syntax' => 'UBL', 'errors' => [], 'warnings' => []];

	private IRequest $request;
	private EInvoiceInspector $inspector;
	private InvoiceService $invoices;
	private PermissionService $permissions;
	private LoggerInterface $logger;

	protected function setUp(): void {
		parent::setUp();
		$this->request = $this->createMock(IRequest::class);
		$this->inspector = $this->createMock(EInvoiceInspector::class);
		$this->invoices = $this->createMock(InvoiceService::class);
		$this->permissions = $this->createMock(PermissionService::class);
		$this->logger = $this->createMock(LoggerInterface::class);
	}

	private function controller(?string $userId = 'nutzer', bool $uploaded = true): EInvoiceCheckController {
		$controller = $this->createPartialMock(EInvoiceCheckController::class, ['isUploadedTempFile', 'serverUploadLimit', 'limitRuntime']);
		$controller->method('isUploadedTempFile')->willReturn($uploaded);
		$controller->method('serverUploadLimit')->willReturn(512 * 1024 * 1024);
		$controller->__construct($this->request, $userId, $this->inspector, $this->invoices, $this->permissions, $this->l10nStub(), $this->logger);
		return $controller;
	}

	/** @return array{name: string, type: string, tmp_name: string, error: int, size: int} */
	private function uploadedFile(string $name, string $content, int $error = UPLOAD_ERR_OK): array {
		$tmp = (string)tempnam(sys_get_temp_dir(), 'rw306ctl');
		file_put_contents($tmp, $content);
		register_shutdown_function(static function () use ($tmp): void {
			@unlink($tmp);
		});
		return ['name' => $name, 'type' => 'application/xml', 'tmp_name' => $tmp, 'error' => $error, 'size' => strlen($content)];
	}

	public function testEndpointsNeedASessionAndAreRateLimited(): void {
		foreach (['check', 'checkInvoice'] as $method) {
			$reflection = new \ReflectionMethod(EInvoiceCheckController::class, $method);
			$this->assertSame([], $reflection->getAttributes(PublicPage::class), $method);
			$this->assertCount(1, $reflection->getAttributes(NoAdminRequired::class), $method);
			$this->assertCount(1, $reflection->getAttributes(UserRateLimit::class), $method . ' ohne Rate-Limit');
		}
	}

	public function testCheckWithoutUserReturns401(): void {
		$response = $this->controller(null)->check();

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
		$this->assertSame(ErrorCode::NOT_AUTHENTICATED, $response->getData()['code']);
	}

	public function testCheckWithoutAccessReturns403(): void {
		$this->permissions->method('hasAccess')->willReturn(false);

		$response = $this->controller()->check();

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame(ErrorCode::FORBIDDEN, $response->getData()['code']);
	}

	public function testCheckWithoutFileReturns400(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->request->method('getUploadedFile')->with('file')->willReturn(null);
		$this->request->method('getHeader')->with('Content-Length')->willReturn('100');

		$response = $this->controller()->check();

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);
	}

	public function testCheckBeyondPostMaxSizeReturns413(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->request->method('getUploadedFile')->with('file')->willReturn(null);
		$this->request->method('getHeader')->with('Content-Length')->willReturn('600000000');

		$response = $this->controller()->check();

		$this->assertSame(Http::STATUS_REQUEST_ENTITY_TOO_LARGE, $response->getStatus());
		$this->assertSame(ErrorCode::EINVOICE_TOO_LARGE, $response->getData()['code']);
	}

	public function testCheckIniSizeErrorReturns413(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('gross.xml', 'x', UPLOAD_ERR_INI_SIZE));

		$this->assertSame(Http::STATUS_REQUEST_ENTITY_TOO_LARGE, $this->controller()->check()->getStatus());
	}

	public function testCheckPartialUploadReturns400(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('halb.xml', 'x', UPLOAD_ERR_PARTIAL));

		$this->assertSame(Http::STATUS_BAD_REQUEST, $this->controller()->check()->getStatus());
	}

	public function testCheckRejectsFilesThatWereNotUploaded(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('a.xml', '<a/>'));
		$this->inspector->expects($this->never())->method('inspect');

		$this->assertSame(Http::STATUS_BAD_REQUEST, $this->controller(uploaded: false)->check()->getStatus());
	}

	public function testCheckRejectsEmptyFile(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('leer.xml', ''));

		$this->assertSame(Http::STATUS_BAD_REQUEST, $this->controller()->check()->getStatus());
	}

	public function testCheckRejectsFilesAboveTheLimitWithoutReadingThem(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('gross.xml', str_repeat(' ', EInvoiceInspector::MAX_BYTES + 1)));
		$this->inspector->expects($this->never())->method('inspect');

		$response = $this->controller()->check();

		$this->assertSame(Http::STATUS_REQUEST_ENTITY_TOO_LARGE, $response->getStatus());
		$this->assertSame(ErrorCode::EINVOICE_TOO_LARGE, $response->getData()['code']);
	}

	public function testCheckReturnsTheReportWithTheFileName(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('../rechnung.xml', '<x/>'));
		$this->inspector->expects($this->once())->method('inspect')->with('<x/>')->willReturn(self::REPORT);

		$response = $this->controller()->check();

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame('UBL', $response->getData()['syntax']);
		$this->assertSame('rechnung.xml', $response->getData()['fileName']);
	}

	public function testCheckMapsUnreadableContentTo422(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('bild.png', 'PNG'));
		$this->inspector->method('inspect')->willThrowException(
			(new EInvoiceInspectionException('Keine E-Rechnung.'))->withErrorCode(ErrorCode::EINVOICE_NOT_FOUND)
		);

		$response = $this->controller()->check();

		$this->assertSame(Http::STATUS_UNPROCESSABLE_ENTITY, $response->getStatus());
		$this->assertSame(ErrorCode::EINVOICE_NOT_FOUND, $response->getData()['code']);
		$this->assertSame('Keine E-Rechnung.', $response->getData()['error']);
	}

	public function testCheckLogsUnexpectedFailures(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('a.xml', '<a/>'));
		$this->inspector->method('inspect')->willThrowException(new \RuntimeException('kaputt'));
		$this->logger->expects($this->once())->method('error');

		$response = $this->controller()->check();

		$this->assertSame(Http::STATUS_INTERNAL_SERVER_ERROR, $response->getStatus());
		$this->assertStringNotContainsString('kaputt', $response->getData()['error']);
	}

	public function testCheckInvoiceWithoutAccessReturns403(): void {
		$this->permissions->method('hasAccess')->willReturn(false);
		$this->invoices->expects($this->never())->method('generatePdf');

		$this->assertSame(Http::STATUS_FORBIDDEN, $this->controller()->checkInvoice(5)->getStatus());
	}

	public function testCheckInvoiceWithoutUserReturns401(): void {
		$this->assertSame(Http::STATUS_UNAUTHORIZED, $this->controller(null)->checkInvoice(5)->getStatus());
	}

	public function testCheckInvoiceInspectsTheStoredDocument(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->invoices->method('generatePdf')->with(5)->willReturn(['filename' => 'RE-1.pdf', 'content' => '%PDF-1.7']);
		$this->inspector->expects($this->once())->method('inspect')->with('%PDF-1.7')->willReturn(self::REPORT);

		$response = $this->controller()->checkInvoice(5);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame('RE-1.pdf', $response->getData()['fileName']);
	}

	public function testBothChecksLimitTheirRuntime(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('a.xml', '<x/>'));
		$this->inspector->method('inspect')->willReturn(self::REPORT);
		$this->invoices->method('generatePdf')->willReturn(['content' => '%PDF', 'filename' => 'a.pdf']);
		$controller = $this->controller();
		$controller->expects($this->exactly(2))->method('limitRuntime');

		$controller->check();
		$controller->checkInvoice(5);
	}

	public function testCheckInvoiceNotFound(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->invoices->method('generatePdf')->willThrowException(
			(new NotFoundException('Nicht gefunden.'))->withErrorCode(ErrorCode::INVOICE_NOT_FOUND)
		);

		$response = $this->controller()->checkInvoice(5);

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
		$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $response->getData()['code']);
	}

	public function testCheckInvoiceDraftIsAConflict(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->invoices->method('generatePdf')->willThrowException(
			(new IllegalStateException('Nur festgeschriebene.'))->withErrorCode(ErrorCode::INVOICE_NOT_COMMITTED)
		);

		$response = $this->controller()->checkInvoice(5);

		$this->assertSame(Http::STATUS_CONFLICT, $response->getStatus());
		$this->assertSame(ErrorCode::INVOICE_NOT_COMMITTED, $response->getData()['code']);
	}

	public function testCheckInvoiceMapsInspectionErrorsTo422(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->invoices->method('generatePdf')->willReturn(['filename' => 'RE-1.pdf', 'content' => '%PDF']);
		$this->inspector->method('inspect')->willThrowException(
			(new EInvoiceInspectionException('Keine E-Rechnung.'))->withErrorCode(ErrorCode::EINVOICE_NOT_FOUND)
		);

		$this->assertSame(Http::STATUS_UNPROCESSABLE_ENTITY, $this->controller()->checkInvoice(5)->getStatus());
	}

	public function testCheckInvoiceLogsUnexpectedFailures(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->invoices->method('generatePdf')->willThrowException(new \RuntimeException('kaputt'));
		$this->logger->expects($this->once())->method('error');

		$this->assertSame(Http::STATUS_INTERNAL_SERVER_ERROR, $this->controller()->checkInvoice(5)->getStatus());
	}
}
