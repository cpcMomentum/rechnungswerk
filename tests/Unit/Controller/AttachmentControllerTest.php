<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Controller;

use OCA\Rechnungswerk\Controller\AttachmentController;
use OCA\Rechnungswerk\Exception\CodedException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\RecurringService;
use OCA\Rechnungswerk\Tests\Unit\TranslatorStub;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\AppFramework\Http\Attribute\PublicPage;
use OCP\AppFramework\Http\Attribute\UserRateLimit;
use OCP\IRequest;
use PHPUnit\Framework\Attributes\AllowMockObjectsWithoutExpectations;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/**
 * HTTP-Layer der Anhänge. Geprüft werden die Zugangsregeln (nur
 * Sitzung, kein Maschinenzugang), die Upload-Vorprüfung (PHP-Fehler,
 * Größe) und die Code-zu-Status-Abbildung der Service-Fehler.
 */
#[AllowMockObjectsWithoutExpectations]
class AttachmentControllerTest extends TestCase {

	use TranslatorStub;

	private IRequest $request;
	private AttachmentService $attachments;
	private PermissionService $permissions;
	private LoggerInterface $logger;
	private RecurringService $recurring;

	protected function setUp(): void {
		parent::setUp();
		$this->request = $this->createMock(IRequest::class);
		$this->attachments = $this->createMock(AttachmentService::class);
		$this->permissions = $this->createMock(PermissionService::class);
		$this->logger = $this->createMock(LoggerInterface::class);
		$this->recurring = $this->createMock(RecurringService::class);
	}

	/**
	 * Echter Controller mit aufgebohrten Seams: is_uploaded_file() liefert in
	 * der CLI immer false und Util::uploadLimit() braucht den NC-Container.
	 */
	private function controller(?string $userId = 'nutzer', bool $uploaded = true): AttachmentController {
		$controller = $this->createPartialMock(
			AttachmentController::class,
			['isUploadedTempFile', 'serverUploadLimit'],
		);
		$controller->method('isUploadedTempFile')->willReturn($uploaded);
		$controller->method('serverUploadLimit')->willReturn(512 * 1024 * 1024);
		$controller->__construct(
			$this->request,
			$userId,
			$this->attachments,
			$this->permissions,
			$this->l10nStub(),
			$this->logger,
			$this->recurring,
		);
		return $controller;
	}

	private function uploadedFile(string $name, string $content, int $error = UPLOAD_ERR_OK): array {
		$tmp = tempnam(sys_get_temp_dir(), 'rw489ctl');
		file_put_contents($tmp, $content);
		register_shutdown_function(static function () use ($tmp): void {
			@unlink($tmp);
		});
		return ['name' => $name, 'type' => 'application/octet-stream', 'tmp_name' => $tmp, 'error' => $error, 'size' => strlen($content)];
	}

	// --- index ----------------------------------------------------------------

	public function testIndexWithoutUserReturns401(): void {
		$response = $this->controller(null)->indexInvoice(7);

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
		$this->assertSame(ErrorCode::NOT_AUTHENTICATED, $response->getData()['code']);
	}

	public function testIndexWithoutAccessReturns403(): void {
		$this->permissions->method('hasAccess')->willReturn(false);

		$response = $this->controller()->indexInvoice(7);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame(ErrorCode::FORBIDDEN, $response->getData()['code']);
	}

	public function testIndexReturnsAttachmentsAndLimits(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->attachments->method('list')
			->with(AttachmentService::KIND_INVOICE, 7)
			->willReturn([['name' => 'nachweis.pdf', 'size' => 10, 'mime' => 'application/pdf', 'uploadedAt' => 5]]);
		$this->attachments->method('limits')->willReturn(['maxCount' => 10]);

		$response = $this->controller()->indexInvoice(7);

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame('nachweis.pdf', $response->getData()['attachments'][0]['name']);
		$this->assertSame(['maxCount' => 10], $response->getData()['limits']);
	}

	public function testIndexQuoteUsesTheQuoteKind(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->attachments->expects($this->once())
			->method('list')
			->with(AttachmentService::KIND_QUOTE, 9)
			->willReturn([]);

		$this->assertSame(Http::STATUS_OK, $this->controller()->indexQuote(9)->getStatus());
	}

	public function testIndexPropagatesNotFound(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->attachments->method('list')->willThrowException(
			(new NotFoundException('Rechnung nicht gefunden.'))->withErrorCode(ErrorCode::INVOICE_NOT_FOUND)
		);

		$response = $this->controller()->indexInvoice(7);

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
		$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $response->getData()['code']);
	}

	// --- upload ---------------------------------------------------------------

	public function testUploadWithoutUserReturns401(): void {
		$this->permissions->method('canEdit')->willReturn(true);

		$response = $this->controller(null)->uploadInvoice(7);

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
		$this->assertSame(ErrorCode::NOT_AUTHENTICATED, $response->getData()['code']);
	}

	public function testUploadWithoutEditRightReturns403(): void {
		$this->permissions->method('canEdit')->willReturn(false);

		$response = $this->controller()->uploadInvoice(7);

		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame(ErrorCode::FORBIDDEN, $response->getData()['code']);
	}

	public function testUploadWithoutFileFieldReturns400(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$this->request->method('getUploadedFile')->with('file')->willReturn(null);
		$this->request->method('getHeader')->with('Content-Length')->willReturn('');

		$response = $this->controller()->uploadInvoice(7);

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);
	}

	public function testUploadBeyondPostMaxSizeReturns413(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$this->request->method('getUploadedFile')->with('file')->willReturn(null);
		// Mehr als das Serverlimit (Seam: 512 MB): PHP hat $_FILES verworfen.
		$this->request->method('getHeader')->with('Content-Length')->willReturn('600000000');

		$response = $this->controller()->uploadInvoice(7);

		$this->assertSame(Http::STATUS_REQUEST_ENTITY_TOO_LARGE, $response->getStatus());
		$this->assertSame(ErrorCode::ATTACHMENT_TOO_LARGE, $response->getData()['code']);
	}

	public function testUploadWithoutFileFieldButSmallContentLengthReturns400(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$this->request->method('getUploadedFile')->with('file')->willReturn(null);
		// Kleine Anfrage ohne Datei-Feld: fehlbenannt oder leer, kein Größenproblem.
		$this->request->method('getHeader')->with('Content-Length')->willReturn('1000');

		$response = $this->controller()->uploadInvoice(7);

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);
	}

	public function testUploadIniSizeErrorReturns413(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('gross.pdf', 'x', UPLOAD_ERR_INI_SIZE));

		$response = $this->controller()->uploadInvoice(7);

		$this->assertSame(Http::STATUS_REQUEST_ENTITY_TOO_LARGE, $response->getStatus());
		$this->assertSame(ErrorCode::ATTACHMENT_TOO_LARGE, $response->getData()['code']);
	}

	public function testUploadPartialErrorReturns400(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('teil.pdf', 'x', UPLOAD_ERR_PARTIAL));

		$response = $this->controller()->uploadInvoice(7);

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);
	}

	public function testUploadRejectsATempFileThatIsNotAnUpload(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('fremd.pdf', 'x'));
		$this->attachments->expects($this->never())->method('add');

		$response = $this->controller('nutzer', false)->uploadInvoice(7);

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);
	}

	public function testUploadTooLargeFileReturns413BeforeTheService(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$file = $this->uploadedFile('gross.pdf', str_repeat('a', AttachmentService::MAX_FILE_BYTES + 1));
		$this->request->method('getUploadedFile')->willReturn($file);
		$this->attachments->expects($this->never())->method('add');

		$response = $this->controller()->uploadInvoice(7);

		$this->assertSame(Http::STATUS_REQUEST_ENTITY_TOO_LARGE, $response->getStatus());
		$this->assertSame(ErrorCode::ATTACHMENT_TOO_LARGE, $response->getData()['code']);
	}

	public function testUploadEmptyFileReturns400(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('leer.pdf', ''));
		$this->attachments->expects($this->never())->method('add');

		$response = $this->controller()->uploadInvoice(7);

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);
	}

	public function testUploadSuccessReturns201WithTheEntry(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$file = $this->uploadedFile('Nachweis.PDF', 'PDFBYTES');
		$this->request->method('getUploadedFile')->willReturn($file);
		$this->attachments->expects($this->once())
			->method('add')
			->with(AttachmentService::KIND_INVOICE, 7, 'Nachweis.PDF', $file['tmp_name'])
			->willReturn(['name' => 'nachweis.pdf', 'size' => 8, 'mime' => 'application/pdf', 'uploadedAt' => 5]);

		$response = $this->controller()->uploadInvoice(7);

		$this->assertSame(Http::STATUS_CREATED, $response->getStatus());
		$this->assertSame('nachweis.pdf', $response->getData()['name']);
	}

	public function testUploadQuoteUsesTheQuoteKind(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$file = $this->uploadedFile('foto.png', 'PNG');
		$this->request->method('getUploadedFile')->willReturn($file);
		$this->attachments->expects($this->once())
			->method('add')
			->with(AttachmentService::KIND_QUOTE, 9, 'foto.png', $file['tmp_name'])
			->willReturn(['name' => 'foto.png']);

		$this->assertSame(Http::STATUS_CREATED, $this->controller()->uploadQuote(9)->getStatus());
	}

	/** @dataProvider serviceErrorProvider */
	public function testServiceErrorsMapToStatusCodes(CodedException $exception, int $expectedStatus, string $expectedCode): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$file = $this->uploadedFile('x.pdf', 'daten');
		$this->request->method('getUploadedFile')->willReturn($file);
		$this->attachments->method('add')->willThrowException($exception);

		$response = $this->controller()->uploadInvoice(7);

		$this->assertSame($expectedStatus, $response->getStatus());
		$this->assertSame($expectedCode, $response->getData()['code']);
	}

	public static function serviceErrorProvider(): array {
		return [
			'Endung nicht erlaubt' => [
				(new ValidationException('nicht erlaubt'))->withErrorCode(ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED),
				Http::STATUS_UNSUPPORTED_MEDIA_TYPE,
				ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED,
			],
			'Zu groß (Service)' => [
				(new ValidationException('zu groß'))->withErrorCode(ErrorCode::ATTACHMENT_TOO_LARGE),
				Http::STATUS_REQUEST_ENTITY_TOO_LARGE,
				ErrorCode::ATTACHMENT_TOO_LARGE,
			],
			'Validierung ohne Code' => [
				new ValidationException('ungültig'),
				Http::STATUS_BAD_REQUEST,
				ErrorCode::VALIDATION_FAILED,
			],
			'Name vorhanden' => [
				(new IllegalStateException('vorhanden'))->withErrorCode(ErrorCode::ATTACHMENT_EXISTS),
				Http::STATUS_CONFLICT,
				ErrorCode::ATTACHMENT_EXISTS,
			],
			'Limit erreicht' => [
				(new IllegalStateException('Limit'))->withErrorCode(ErrorCode::ATTACHMENT_LIMIT_REACHED),
				Http::STATUS_CONFLICT,
				ErrorCode::ATTACHMENT_LIMIT_REACHED,
			],
			'Beleg nicht gefunden' => [
				(new NotFoundException('nicht gefunden'))->withErrorCode(ErrorCode::INVOICE_NOT_FOUND),
				Http::STATUS_NOT_FOUND,
				ErrorCode::INVOICE_NOT_FOUND,
			],
		];
	}

	// --- destroy --------------------------------------------------------------

	public function testDestroyWithoutNameReturns400(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$this->attachments->expects($this->never())->method('remove');

		$response = $this->controller()->destroyInvoice(7, '');

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);
	}

	public function testDestroySuccessReturns204(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$this->attachments->expects($this->once())->method('remove')
			->with(AttachmentService::KIND_INVOICE, 7, 'nachweis.pdf');

		$response = $this->controller()->destroyInvoice(7, 'nachweis.pdf');

		$this->assertSame(Http::STATUS_NO_CONTENT, $response->getStatus());
	}

	public function testDestroyUnknownNameReturns404(): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$this->attachments->method('remove')->willThrowException(
			(new NotFoundException('nicht gefunden'))->withErrorCode(ErrorCode::ATTACHMENT_NOT_FOUND)
		);

		$response = $this->controller()->destroyQuote(9, 'gibts-nicht.pdf');

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus());
		$this->assertSame(ErrorCode::ATTACHMENT_NOT_FOUND, $response->getData()['code']);
	}

	/** @dataProvider invoiceAttachmentNotFoundProvider */
	public function testInvoiceAttachmentRoutesReturnInvoiceNotFound(string $action): void {
		$error = (new NotFoundException('Rechnung nicht gefunden.'))->withErrorCode(ErrorCode::INVOICE_NOT_FOUND);

		if ($action === 'indexInvoice') {
			$this->permissions->method('hasAccess')->willReturn(true);
			$this->attachments->method('list')->willThrowException($error);
			$response = $this->controller()->indexInvoice(7);
		} elseif ($action === 'uploadInvoice') {
			$this->permissions->method('canEdit')->willReturn(true);
			$file = $this->uploadedFile('nachweis.pdf', '%PDF-1.4');
			$this->request->method('getUploadedFile')->willReturn($file);
			$this->attachments->method('add')->willThrowException($error);
			$response = $this->controller()->uploadInvoice(7);
		} else {
			$this->permissions->method('canEdit')->willReturn(true);
			$this->attachments->method('remove')->willThrowException($error);
			$response = $this->controller()->destroyInvoice(7, 'nachweis.pdf');
		}

		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus(), $action);
		$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $response->getData()['code'], $action);
	}

	public static function invoiceAttachmentNotFoundProvider(): array {
		return [
			'list' => ['indexInvoice'],
			'upload' => ['uploadInvoice'],
			'remove' => ['destroyInvoice'],
		];
	}

	// --- Attributes -----------------------------------------------------------

	public function testActionsAreSessionOnlyGuardedAndUploadsRateLimited(): void {
		$reflection = new \ReflectionClass(AttachmentController::class);
		$actions = ['indexInvoice', 'uploadInvoice', 'destroyInvoice', 'indexQuote', 'uploadQuote', 'destroyQuote'];

		foreach ($actions as $action) {
			$method = $reflection->getMethod($action);
			$this->assertTrue($method->isPublic(), $action . ' ist nicht öffentlich');
			$this->assertNotEmpty($method->getAttributes(NoAdminRequired::class), $action . ' ohne NoAdminRequired');
			$this->assertEmpty($method->getAttributes(PublicPage::class), $action . ' trägt PublicPage');
			$this->assertEmpty($method->getAttributes(NoCSRFRequired::class), $action . ' trägt NoCSRFRequired');
			if (str_starts_with($action, 'upload')) {
				$this->assertNotEmpty($method->getAttributes(UserRateLimit::class), $action . ' ohne UserRateLimit');
			} else {
				$this->assertEmpty($method->getAttributes(UserRateLimit::class), $action . ' trägt UserRateLimit');
			}
		}
	}

	// --- Serien -----------------------------------------------------------------

	public function testSeriesFilesAreStoredUnderTheTemplate(): void {
		$this->permissions->method('hasAccess')->willReturn(true);
		$this->permissions->method('canEdit')->willReturn(true);
		$this->recurring->method('templateId')->with(9)->willReturn(11);
		$this->recurring->expects($this->exactly(2))->method('claimTemplateForSession')->with(9)->willReturn(11);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('a.pdf', 'x'));
		$this->attachments->expects($this->once())->method('list')->with('recurring', 11)->willReturn([]);
		$this->attachments->expects($this->once())->method('add')->with('recurring', 11, 'a.pdf')->willReturn(['name' => 'a.pdf']);
		$this->attachments->expects($this->once())->method('remove')->with('recurring', 11, 'a.pdf');

		$this->assertSame(200, $this->controller()->indexRecurring(9)->getStatus());
		$this->assertSame(201, $this->controller()->uploadRecurring(9)->getStatus());
		$this->assertSame(204, $this->controller()->destroyRecurring(9, 'a.pdf')->getStatus());
	}

	/** @return array<string, array{\Throwable, int, string}> */
	public static function refusedSeries(): array {
		return [
			'locked' => [new FeatureLockedException('WerkPlus', 'rw_recurring', ErrorCode::RECURRING_FEATURE_LOCKED), 403, 'RECURRING_FEATURE_LOCKED'],
			'ended' => [(new IllegalStateException('beendet'))->withErrorCode(ErrorCode::RECURRING_STATE_INVALID), 409, 'RECURRING_STATE_INVALID'],
			'missing' => [(new NotFoundException('weg'))->withErrorCode(ErrorCode::RECURRING_NOT_FOUND), 404, 'RECURRING_NOT_FOUND'],
		];
	}

	#[DataProvider('refusedSeries')]
	public function testFilesOfARefusedSeriesStayUntouched(\Throwable $reason, int $status, string $code): void {
		$this->permissions->method('canEdit')->willReturn(true);
		$this->recurring->method('claimTemplateForSession')->willThrowException($reason);
		$this->request->method('getUploadedFile')->willReturn($this->uploadedFile('a.pdf', 'x'));
		$this->attachments->expects($this->never())->method('add');
		$this->attachments->expects($this->never())->method('remove');

		foreach ([$this->controller()->uploadRecurring(9), $this->controller()->destroyRecurring(9, 'a.pdf')] as $response) {
			$this->assertSame([$status, $code], [$response->getStatus(), $response->getData()['code']]);
		}
	}
}
