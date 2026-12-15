<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Mcp;

use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Mcp\Core\AuthenticatedCaller;
use OCA\Rechnungswerk\Mcp\Core\McpAudit;
use OCA\Rechnungswerk\Mcp\Core\McpRateLimiter;
use OCA\Rechnungswerk\Mcp\Core\SchemaValidator;
use OCA\Rechnungswerk\Mcp\Core\ToolResult;
use OCA\Rechnungswerk\Mcp\InvoiceAccess;
use OCA\Rechnungswerk\Mcp\InvoicePresenter;
use OCA\Rechnungswerk\Mcp\RechnungsWerkMcp;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Mcp\Tools\AttachInvoiceAttachmentFromFiles;
use OCA\Rechnungswerk\Mcp\Tools\ListInvoiceAttachments;
use OCA\Rechnungswerk\Mcp\Tools\RemoveInvoiceAttachment;
use OCA\Rechnungswerk\Mcp\Tools\UploadInvoiceAttachment;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\CustomerService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\ProductService;
use OCA\Rechnungswerk\Tests\Unit\TranslatorStub;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\Files\File;
use OCP\Files\Folder;
use OCP\Files\IAppData;
use OCP\Files\IMimeTypeDetector;
use OCP\Files\IRootFolder;
use OCP\Files\NotPermittedException;
use OCP\Files\NotFoundException as FilesNotFoundException;
use OCP\Files\SimpleFS\ISimpleFile;
use OCP\Files\SimpleFS\ISimpleFolder;
use OCP\IDBConnection;
use OCP\IRequest;
use OCP\ITempManager;
use OCP\Lock\LockedException;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/** Die MCP-Anhang-Werkzeuge gegen den echten AttachmentService: dieselben Grenzen wie in der Oberfläche. */
class McpAttachmentToolsTest extends TestCase {

	use TranslatorStub;

	private const SOURCE_FILE_MESSAGE = 'Could not attach a file from this path in your own Nextcloud files. '
		. 'Files shared with you by other people cannot be attached; the user can copy them into their own files first. (error code: SOURCE_FILE_NOT_FOUND)';

	private IAppData&MockObject $appData;
	private ISimpleFolder&MockObject $folder;
	private InvoiceMapper&MockObject $invoiceMapper;
	private IMimeTypeDetector&MockObject $mimeTypeDetector;
	private McpAudit&MockObject $audit;
	private McpRateLimiter&MockObject $limiter;
	private LoggerInterface&MockObject $logger;
	private ITempManager&MockObject $tempManager;
	private InvoiceService&MockObject $invoices;
	private IRootFolder&MockObject $rootFolder;
	private Folder&MockObject $userFolder;
	/** @var list<string> */
	private array $userFoldersOpened = [];
	private bool $hasAccess = true;
	private bool $canEdit = true;
	private bool $tempFileFails = false;
	private bool $userUnknown = false;
	private InvoiceAccess $access;

	/** @var list<string> */
	private array $tmpFiles = [];

	protected function setUp(): void {
		$this->folder = $this->createMock(ISimpleFolder::class);
		$this->appData = $this->createMock(IAppData::class);
		$this->invoiceMapper = $this->createMock(InvoiceMapper::class);
		$this->mimeTypeDetector = $this->createMock(IMimeTypeDetector::class);
		$this->audit = $this->createMock(McpAudit::class);
		$this->limiter = $this->createMock(McpRateLimiter::class);
		$this->limiter->method('allowWrite')->willReturn(true);
		$this->logger = $this->createMock(LoggerInterface::class);
		$this->tempManager = $this->createMock(ITempManager::class);
		$this->tempManager->method('getTemporaryFile')->willReturnCallback(function (): string|false {
			if ($this->tempFileFails) {
				return false;
			}
			$path = (string)tempnam(sys_get_temp_dir(), 'rw490');
			$this->tmpFiles[] = $path;

			return $path;
		});

		$permissions = $this->createStub(PermissionService::class);
		$permissions->method('hasAccess')->willReturnCallback(fn (): bool => $this->hasAccess);
		$permissions->method('canEdit')->willReturnCallback(fn (): bool => $this->hasAccess && $this->canEdit);
		$request = $this->createStub(IRequest::class);
		$request->method('getHeader')->willReturn('Bearer rwmcp_secret');
		$authContext = new AuthContext($request, $this->createStub(ApiKeyService::class), null);

		$attachments = new AttachmentService(
			$this->appData,
			$this->invoiceMapper,
			$this->createStub(IDBConnection::class),
			$this->mimeTypeDetector,
			$this->l10nStub(),
			$this->createStub(LoggerInterface::class),
		);
		$this->invoices = $this->createMock(InvoiceService::class);
		// Ab Nextcloud 36 liefert getUserFolder() ein IUserFolder (Unterart von Folder).
		$this->userFolder = $this->createMock(interface_exists('OCP\\Files\\IUserFolder') ? 'OCP\\Files\\IUserFolder' : Folder::class);
		$this->rootFolder = $this->createMock(IRootFolder::class);
		$this->rootFolder->method('getUserFolder')->willReturnCallback(function (string $userId) {
			$this->userFoldersOpened[] = $userId;
			if ($this->userUnknown) {
				// Nextclouds NoUserException liegt in OC\ und ist nicht Teil der öffentlichen API.
				throw new \Exception('Backends provided no user object');
			}

			return $this->userFolder;
		});
		$this->access = new InvoiceAccess(
			$this->invoices,
			$this->createStub(CustomerService::class),
			$this->createStub(ProductService::class),
			$permissions,
			$authContext,
			$attachments,
			$this->rootFolder,
			$this->tempManager,
		);
	}

	protected function tearDown(): void {
		foreach ($this->tmpFiles as $file) {
			@unlink($file);
		}
	}

	// --- Hochladen -----------------------------------------------------------

	public function testUploadStoresTheDecodedFileAndIsAudited(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$content = '%PDF-1.4 Leistungsnachweis';
		$this->folder->expects($this->once())->method('newFile')->willReturnCallback(function (string $name, $handle) use ($content): ISimpleFile {
			$this->assertSame('Nachweis.pdf', $name);
			$this->assertTrue(is_resource($handle));
			$this->assertSame($content, stream_get_contents($handle));
			fclose($handle);

			return $this->storedFile('Nachweis.pdf', strlen($content), 1765800000);
		});
		$this->audit->expects($this->once())->method('record')->with($this->anything(), 'upload_invoice_attachment', 'invoice 5');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'Nachweis.PDF', 'content_base64' => base64_encode($content)]);

		$this->assertFalse($result->isError(), $result->text());
		$this->assertSame(5, $result->structured()['invoice_id']);
		$this->assertSame([
			'name' => 'Nachweis.pdf',
			'size_bytes' => strlen($content),
			'mime' => 'application/pdf',
			'uploaded_at' => '2025-12-15T12:00:00+00:00',
		], $result->structured()['attachment']);
		$this->assertTempFilesRemoved();
	}

	public function testUploadAcceptsLineWrappedBase64(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$content = str_repeat('%PDF-1.4 ', 20);
		$this->folder->expects($this->once())->method('newFile')->willReturnCallback(function (string $name, $handle) use ($content): ISimpleFile {
			$this->assertSame($content, stream_get_contents($handle));
			fclose($handle);

			return $this->storedFile($name, strlen($content), 1);
		});

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'a.pdf', 'content_base64' => chunk_split(base64_encode($content), 76, "\r\n")]);

		$this->assertFalse($result->isError(), $result->text());
	}

	public function testUploadRefusesANameThatExistsIgnoringCase(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('getDirectoryListing')->willReturn([$this->storedFile('nachweis.pdf', 10, 1)]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->expects($this->never())->method('newFile');
		// Der Kollisionspfad darf die vorhandene Datei nie anfassen.
		$this->folder->expects($this->never())->method('getFile');
		$this->audit->expects($this->never())->method('record');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'Nachweis.PDF', 'content_base64' => base64_encode('%PDF-1.4')]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('bereits vorhanden', $result->text());
		$this->assertStringEndsWith('(error code: ATTACHMENT_EXISTS)', $result->text());
		$this->assertTempFilesRemoved();
	}

	public function testUploadRefusesTheEleventhAttachment(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$existing = [];
		for ($i = 0; $i < AttachmentService::MAX_COUNT; $i++) {
			$existing[] = $this->storedFile('anhang-' . $i . '.pdf', 10, $i);
		}
		$this->folder->method('getDirectoryListing')->willReturn($existing);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->expects($this->never())->method('newFile');
		$this->audit->expects($this->never())->method('record');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'elfter.pdf', 'content_base64' => base64_encode('%PDF-1.4')]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('höchstens 10 Anhänge', $result->text());
		$this->assertStringEndsWith('(error code: ATTACHMENT_LIMIT_REACHED)', $result->text());
	}

	public function testUploadRefusesTheTotalSizeLimit(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('getDirectoryListing')->willReturn([$this->storedFile('gross.pdf', AttachmentService::MAX_TOTAL_BYTES - 2, 1)]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->expects($this->never())->method('newFile');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'klein.pdf', 'content_base64' => base64_encode('%PDF-1.4')]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('Gesamtgröße', $result->text());
		$this->assertStringEndsWith('(error code: ATTACHMENT_LIMIT_REACHED)', $result->text());
	}

	public function testUploadRefusesAnExtensionOffTheWhitelist(): void {
		$this->invoiceMapper->expects($this->never())->method('findOneForUpdate');
		$this->audit->expects($this->never())->method('record');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'skript.svg', 'content_base64' => base64_encode('<svg/>')]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('Dateityp ist nicht erlaubt', $result->text());
		$this->assertStringEndsWith('(error code: ATTACHMENT_TYPE_NOT_ALLOWED)', $result->text());
		$this->assertTempFilesRemoved();
	}

	public function testUploadRefusesContentThatDoesNotMatchTheExtension(): void {
		$this->mimeTypeDetector->method('detectContent')->willReturn('text/html');
		$this->invoiceMapper->expects($this->never())->method('findOneForUpdate');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'rechnung.pdf', 'content_base64' => base64_encode('<html></html>')]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('passt nicht zur Dateiendung', $result->text());
	}

	public function testUploadRefusesAnOfficeFileWithMacros(): void {
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/zip');
		$this->invoiceMapper->expects($this->never())->method('findOneForUpdate');
		$this->audit->expects($this->never())->method('record');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'brief.docx', 'content_base64' => base64_encode($this->zip(['word/vbaProject.bin' => 'x']))]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('Makros', $result->text());
		$this->assertStringEndsWith('(error code: ATTACHMENT_TYPE_NOT_ALLOWED)', $result->text());
	}

	public function testUploadToAnUnknownInvoiceIsNotFound(): void {
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->invoiceMapper->method('findOneForUpdate')->willThrowException(new DoesNotExistException('x'));
		$this->audit->expects($this->never())->method('record');

		$result = $this->upload(['invoice_id' => 99, 'file_name' => 'a.pdf', 'content_base64' => base64_encode('%PDF-1.4')]);

		$this->assertSame(ToolResult::NOT_FOUND, $result->text());
	}

	public function testUploadToAQuoteIsNotFound(): void {
		$this->document(5, Invoice::TYPE_QUOTE);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->expects($this->never())->method('newFile');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'a.pdf', 'content_base64' => base64_encode('%PDF-1.4')]);

		$this->assertSame(ToolResult::NOT_FOUND, $result->text());
	}

	public function testUploadToACancellationIsAllowed(): void {
		$this->document(5, Invoice::TYPE_CANCELLATION);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->method('newFile')->willReturn($this->storedFile('a.pdf', 8, 1));

		$this->assertFalse($this->upload(['invoice_id' => 5, 'file_name' => 'a.pdf', 'content_base64' => base64_encode('%PDF-1.4')])->isError());
	}

	public function testUploadRefusesInvalidBase64BeforeTheLimit(): void {
		$this->limiter->expects($this->never())->method('allowWrite');
		$this->tempManager->expects($this->never())->method('getTemporaryFile');

		foreach (['data:application/pdf;base64,JVBERi0=', 'JVBERi0xLjQ*', 'JVB', '===='] as $content) {
			$result = $this->upload(['invoice_id' => 5, 'file_name' => 'a.pdf', 'content_base64' => $content]);
			$this->assertTrue($result->isError(), $content);
			$this->assertStringContainsString('content_base64', $result->text(), $content);
		}
	}

	public function testUploadRefusesAFileOverTheLimitBeforeDecoding(): void {
		$this->limiter->expects($this->never())->method('allowWrite');
		$this->tempManager->expects($this->never())->method('getTemporaryFile');

		foreach ([UploadInvoiceAttachment::MAX_ENCODED_LENGTH + 4, UploadInvoiceAttachment::MAX_BASE64_LENGTH + 4] as $length) {
			$result = $this->upload(['invoice_id' => 5, 'file_name' => 'a.pdf', 'content_base64' => str_repeat('A', $length)]);
			$this->assertTrue($result->isError(), (string)$length);
			$this->assertStringContainsString('10485760 bytes', $result->text());
			$this->assertStringEndsWith('(error code: ATTACHMENT_TOO_LARGE)', $result->text());
		}
	}

	public function testUploadAcceptsExactlyTheLimitOfTheUserInterface(): void {
		$content = '%PDF-1.4 ' . str_repeat('x', AttachmentService::MAX_FILE_BYTES - 9);
		$this->expectStoredFile($content);

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'gross.pdf', 'content_base64' => base64_encode($content)]);

		$this->assertFalse($result->isError(), $result->text());
		$this->assertSame(AttachmentService::MAX_FILE_BYTES, $result->structured()['attachment']['size_bytes']);
	}

	public function testUploadAcceptsLineWrappedBase64UpToTheLimit(): void {
		$content = '%PDF-1.4 ' . str_repeat('y', AttachmentService::MAX_FILE_BYTES - 9);
		$this->expectStoredFile($content);
		$wrapped = chunk_split(base64_encode($content), 76, "\r\n");
		$schema = $this->uploadTool()->inputSchema();

		$this->assertSame([], (new SchemaValidator())->validate($schema, ['invoice_id' => 5, 'file_name' => 'a.pdf', 'content_base64' => $wrapped]));
		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'gross.pdf', 'content_base64' => $wrapped]);

		$this->assertFalse($result->isError(), $result->text());
	}

	public function testUploadRefusesOneByteOverTheLimit(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->expects($this->never())->method('newFile');
		$this->audit->expects($this->never())->method('record');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'gross.pdf', 'content_base64' => base64_encode('%PDF-1.4 ' . str_repeat('z', AttachmentService::MAX_FILE_BYTES - 8))]);

		$this->assertTrue($result->isError());
		$this->assertStringEndsWith('(error code: ATTACHMENT_TOO_LARGE)', $result->text());
		$this->assertTempFilesRemoved();
	}

	public function testUploadLimitFollowsTheUserInterfaceAndFitsIntoTheMcpRequest(): void {
		$this->assertSame(AttachmentService::MAX_FILE_BYTES, UploadInvoiceAttachment::MAX_FILE_BYTES);
		$this->assertSame((int)ceil(AttachmentService::MAX_FILE_BYTES / 3) * 4, UploadInvoiceAttachment::MAX_ENCODED_LENGTH);
		$this->assertSame(UploadInvoiceAttachment::MAX_BASE64_LENGTH, $this->uploadTool()->inputSchema()['properties']['content_base64']['maxLength']);
		$this->assertGreaterThanOrEqual(strlen(chunk_split(str_repeat('A', UploadInvoiceAttachment::MAX_ENCODED_LENGTH), 64, "\r\n")), UploadInvoiceAttachment::MAX_BASE64_LENGTH);

		// Ungünstiger Rumpf: Umbruch nach 64 Zeichen, im JSON als \r\n maskiert, und wie im Mittel jedes 64. Zeichen ein maskiertes „/“.
		$worst = (string)json_encode([
			'jsonrpc' => '2.0', 'id' => 1, 'method' => 'tools/call',
			'params' => ['name' => 'upload_invoice_attachment', 'arguments' => [
				'invoice_id' => 2147483647,
				'file_name' => str_repeat('n', 251) . '.pdf',
				'content_base64' => chunk_split(str_repeat('/', intdiv(UploadInvoiceAttachment::MAX_ENCODED_LENGTH, 64)) . str_repeat('A', UploadInvoiceAttachment::MAX_ENCODED_LENGTH - intdiv(UploadInvoiceAttachment::MAX_ENCODED_LENGTH, 64)), 64, "\r\n"),
			]],
		]);
		$this->assertLessThanOrEqual(RechnungsWerkMcp::MAX_REQUEST_BYTES, strlen($worst));
	}

	public function testUploadRefusesABlankFileName(): void {
		$this->limiter->expects($this->never())->method('allowWrite');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => '   ', 'content_base64' => base64_encode('%PDF-1.4')]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('file_name', $result->text());
	}

	public function testUploadReportsAnUnexpectedFailureWithoutDetails(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->method('newFile')->willThrowException(new \RuntimeException('/var/www/data/appdata_x/full disk'));
		$this->logger->expects($this->once())->method('error');
		$this->audit->expects($this->never())->method('record');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'a.pdf', 'content_base64' => base64_encode('%PDF-1.4')]);

		$this->assertTrue($result->isError());
		$this->assertStringNotContainsString('/var/www', $result->text());
		$this->assertStringContainsString('Nothing was stored', $result->text());
		$this->assertTempFilesRemoved();
	}

	public function testUploadWithoutATemporaryFileFailsClosed(): void {
		$tempManager = $this->createStub(ITempManager::class);
		$tempManager->method('getTemporaryFile')->willReturn(false);
		$this->tempManager = $tempManager;
		$this->invoiceMapper->expects($this->never())->method('findOneForUpdate');
		$this->logger->expects($this->once())->method('error');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'a.pdf', 'content_base64' => base64_encode('%PDF-1.4')]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('Nothing was stored', $result->text());
	}

	public function testUploadFailsClosedWhenTheTemporaryFileCannotBeWritten(): void {
		$missing = sys_get_temp_dir() . '/rw490-missing-' . bin2hex(random_bytes(4)) . '/upload';
		$tempManager = $this->createStub(ITempManager::class);
		$tempManager->method('getTemporaryFile')->willReturn($missing);
		$this->tempManager = $tempManager;
		$this->invoiceMapper->expects($this->never())->method('findOneForUpdate');
		$this->folder->expects($this->never())->method('newFile');
		$this->logger->expects($this->once())->method('error');
		$this->audit->expects($this->never())->method('record');

		$result = $this->upload(['invoice_id' => 5, 'file_name' => 'a.pdf', 'content_base64' => base64_encode('%PDF-1.4')]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('Nothing was stored', $result->text());
		$this->assertFileDoesNotExist($missing);
	}

	public function testUploadNeedsTheEditRight(): void {
		$this->canEdit = false;
		$this->tempManager->expects($this->never())->method('getTemporaryFile');
		$this->audit->expects($this->never())->method('record');

		$this->assertTrue($this->upload(['invoice_id' => 5, 'file_name' => 'a.pdf', 'content_base64' => base64_encode('%PDF-1.4')])->isError());
	}

	// --- Aus den eigenen Nextcloud-Dateien ---------------------------------------

	public function testAttachCopiesTheOwnFileAndLeavesTheSourceAlone(): void {
		$content = '%PDF-1.4 Leistungsnachweis aus den Dateien';
		$source = $this->sourceFile('Nachweis.pdf', $content);
		$source->expects($this->never())->method('delete');
		$source->expects($this->never())->method('move');
		$source->expects($this->never())->method('putContent');
		$source->expects($this->once())->method('fopen')->with('rb')->willReturnCallback(fn () => $this->memoryStream($content));
		$this->userFolder->expects($this->once())->method('get')->with('Dokumente/Nachweis.pdf')->willReturn($source);
		$this->expectStoredFile($content);
		$this->audit->expects($this->once())->method('record')->with($this->anything(), 'attach_invoice_attachment_from_files', 'invoice 5');

		$result = $this->attach(['invoice_id' => 5, 'path' => '/Dokumente/Nachweis.pdf']);

		$this->assertFalse($result->isError(), $result->text());
		$this->assertSame(5, $result->structured()['invoice_id']);
		$this->assertSame('Nachweis.pdf', $result->structured()['attachment']['name']);
		$this->assertSame(['vera'], $this->userFoldersOpened);
		$this->assertTempFilesRemoved();
	}

	public function testAttachTakesLargeFilesUpToTheLimitWithoutBase64(): void {
		$content = '%PDF-1.4 ' . str_repeat('x', AttachmentService::MAX_FILE_BYTES - 9);
		$source = $this->sourceFile('gross.pdf', $content);
		$source->method('fopen')->willReturnCallback(fn () => $this->memoryStream($content));
		$this->userFolder->method('get')->willReturn($source);
		$this->expectStoredFile($content);

		$this->assertFalse($this->attach(['invoice_id' => 5, 'path' => 'gross.pdf'])->isError());
	}

	public function testAttachRefusesAFileOverTheLimitAndCopiesOnlyOneByteMore(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->expects($this->never())->method('newFile');
		$this->audit->expects($this->never())->method('record');
		// Eine sehr große Quelle wird nur bis knapp über die Grenze gelesen.
		ByteCountingStream::$data = '%PDF-1.4 ' . str_repeat('z', AttachmentService::MAX_FILE_BYTES + 5 * 1024 * 1024);
		ByteCountingStream::$read = 0;
		stream_wrapper_register('rw505count', ByteCountingStream::class);
		$source = $this->sourceFile('riesig.pdf', ByteCountingStream::$data);
		$source->method('fopen')->willReturnCallback(static fn () => fopen('rw505count://quelle', 'rb'));
		$this->userFolder->method('get')->willReturn($source);

		try {
			$result = $this->attach(['invoice_id' => 5, 'path' => 'riesig.pdf']);
		} finally {
			stream_wrapper_unregister('rw505count');
		}

		$this->assertTrue($result->isError());
		$this->assertStringEndsWith('(error code: ATTACHMENT_TOO_LARGE)', $result->text());
		$this->assertLessThanOrEqual(AttachmentService::MAX_FILE_BYTES + 1 + 65536, ByteCountingStream::$read);
		$this->assertTempFilesRemoved();
	}

	public function testAttachRefusesWrongTypesAndMacrosLikeTheUpload(): void {
		$this->mimeTypeDetector->method('detectContent')->willReturnCallback(static fn (string $path): string => str_contains((string)file_get_contents($path), 'PK') ? 'application/zip' : 'text/plain');
		$this->audit->expects($this->never())->method('record');
		$macro = $this->zip(['word/vbaProject.bin' => 'x']);
		$files = [
			'notiz.txt' => $this->sourceFile('notiz.txt', 'hallo'),
			'brief.docx' => $this->sourceFile('brief.docx', $macro),
		];
		$files['notiz.txt']->method('fopen')->willReturnCallback(fn () => $this->memoryStream('hallo'));
		$files['brief.docx']->method('fopen')->willReturnCallback(fn () => $this->memoryStream($macro));
		$this->userFolder->method('get')->willReturnCallback(static fn (string $path): File => $files[$path]);

		$this->assertStringEndsWith('(error code: ATTACHMENT_TYPE_NOT_ALLOWED)', $this->attach(['invoice_id' => 5, 'path' => 'notiz.txt'])->text());
		$macroResult = $this->attach(['invoice_id' => 5, 'path' => 'brief.docx'])->text();
		$this->assertStringContainsString('Makros', $macroResult);
		$this->assertStringEndsWith('(error code: ATTACHMENT_TYPE_NOT_ALLOWED)', $macroResult);
	}

	public function testAttachNeverLeavesTheOwnFiles(): void {
		$this->userFolder->expects($this->never())->method('get');
		$this->audit->expects($this->never())->method('record');

		foreach (['../bob/files/geheim.pdf', 'Dokumente/../../bob/geheim.pdf', '/..', '..\\geheim.pdf', "Dokumente/\0/a.pdf", "a\n.pdf", '   ', '///'] as $path) {
			$result = $this->attach(['invoice_id' => 5, 'path' => $path]);
			$this->assertTrue($result->isError(), $path);
			$this->assertStringEndsWith('(error code: SOURCE_FILE_NOT_FOUND)', $result->text(), $path);
		}
		$this->assertSame([], $this->userFoldersOpened);
	}

	public function testAnAbsolutePathStaysInsideTheOwnFiles(): void {
		$this->userFolder->expects($this->once())->method('get')->with('etc/passwd')->willThrowException(new \OCP\Files\NotFoundException('x'));

		$result = $this->attach(['invoice_id' => 5, 'path' => '/etc/passwd']);

		$this->assertStringEndsWith('(error code: SOURCE_FILE_NOT_FOUND)', $result->text());
		$this->assertSame(['vera'], $this->userFoldersOpened);
	}

	public function testAttachRefusesWhatIsNotAnOwnReadableFile(): void {
		$folder = $this->createStub(Folder::class);
		$unreadable = $this->sourceFile('a.pdf', '%PDF', readable: false);
		$shared = $this->sourceFile('b.pdf', '%PDF', shared: true);
		$shared->expects($this->never())->method('fopen');
		$this->userFolder->method('get')->willReturnCallback(fn (string $path) => match ($path) {
			'ordner' => $folder,
			'a.pdf' => $unreadable,
			'b.pdf' => $shared,
			'kaputt' => throw new NotPermittedException('Invalid path'),
			default => throw new \OCP\Files\NotFoundException('x'),
		});
		$this->audit->expects($this->never())->method('record');

		foreach (['ordner', 'a.pdf', 'b.pdf', 'kaputt', 'fehlt.pdf'] as $path) {
			$result = $this->attach(['invoice_id' => 5, 'path' => $path]);
			$this->assertSame(
				self::SOURCE_FILE_MESSAGE,
				$result->text(),
				$path,
			);
		}
	}

	public function testAttachTreatsAnUnknownAccountLikeAMissingFile(): void {
		$this->userUnknown = true;
		$this->userFolder->expects($this->never())->method('get');
		$this->audit->expects($this->never())->method('record');

		$this->assertSame(self::SOURCE_FILE_MESSAGE, $this->attach(['invoice_id' => 5, 'path' => 'a.pdf'])->text());
	}

	public function testAttachOfALockedFileGivesTheSameMessageAndLogsTheReason(): void {
		$source = $this->sourceFile('gesperrt.pdf', '%PDF');
		$source->method('fopen')->willThrowException(new LockedException('files/vera/gesperrt.pdf'));
		$this->userFolder->method('get')->willReturn($source);
		$this->logger->expects($this->never())->method('error');
		$this->logger->expects($this->once())->method('info')->with($this->anything(), $this->callback(function (array $context): bool {
			$this->assertSame(5, $context['invoice']);
			$this->assertSame('locked', $context['reason']);
			$this->assertStringNotContainsString('gesperrt', (string)json_encode($context));

			return true;
		}));
		$this->audit->expects($this->never())->method('record');

		$this->assertSame(self::SOURCE_FILE_MESSAGE, $this->attach(['invoice_id' => 5, 'path' => 'gesperrt.pdf'])->text());
		$this->assertTempFilesRemoved();
	}

	public function testAttachWithoutATemporaryFileFailsClosed(): void {
		$this->tempFileFails = true;
		$source = $this->sourceFile('a.pdf', '%PDF');
		$source->expects($this->never())->method('fopen');
		$this->userFolder->method('get')->willReturn($source);
		$this->logger->expects($this->once())->method('error');
		$this->audit->expects($this->never())->method('record');

		$this->assertSame('Attaching failed. Nothing was stored; the user can attach the file in RechnungsWerk.', $this->attach(['invoice_id' => 5, 'path' => 'a.pdf'])->text());
	}

	public function testAttachRespectsTheAttachmentCountLikeTheUpload(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$existing = [];
		for ($i = 0; $i < AttachmentService::MAX_COUNT; $i++) {
			$existing[] = $this->storedFile('anhang-' . $i . '.pdf', 10, $i);
		}
		$this->folder->method('getDirectoryListing')->willReturn($existing);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->expects($this->never())->method('newFile');
		$source = $this->sourceFile('elfter.pdf', '%PDF-1.4');
		$source->method('fopen')->willReturnCallback(fn () => $this->memoryStream('%PDF-1.4'));
		$this->userFolder->method('get')->willReturn($source);
		$this->audit->expects($this->never())->method('record');

		$this->assertStringEndsWith('(error code: ATTACHMENT_LIMIT_REACHED)', $this->attach(['invoice_id' => 5, 'path' => 'elfter.pdf'])->text());
	}

	public function testAttachToAnUnknownInvoiceOrAQuoteLooksTheSameAndReadsNothing(): void {
		$this->invoices->method('get')->willThrowException(new NotFoundException('Rechnung nicht gefunden.'));
		$this->userFolder->expects($this->never())->method('get');
		$this->tempManager->expects($this->never())->method('getTemporaryFile');

		$unknown = $this->attach(['invoice_id' => 999999, 'path' => 'a.pdf']);
		$quote = $this->attach(['invoice_id' => 56, 'path' => 'a.pdf']);

		$this->assertSame(ToolResult::NOT_FOUND, $unknown->text());
		$this->assertSame($unknown->text(), $quote->text());
	}

	public function testAttachNeedsWriteAccess(): void {
		$this->invoices->expects($this->never())->method('get');
		$this->userFolder->expects($this->never())->method('get');

		$readOnly = $this->attachTool()->call(new AuthenticatedCaller('vera', 'claude', AuthenticatedCaller::VIA_KEY, true), ['invoice_id' => 5, 'path' => 'a.pdf']);
		$this->canEdit = false;
		$noRight = $this->attach(['invoice_id' => 5, 'path' => 'a.pdf']);

		$this->assertTrue($readOnly->isError());
		$this->assertTrue($noRight->isError());
	}

	public function testAttachReportsAnUnexpectedFailureWithoutDetails(): void {
		$source = $this->sourceFile('a.pdf', '%PDF');
		$source->method('fopen')->willThrowException(new \RuntimeException('/var/www/data/vera/files/a.pdf storage gone'));
		$this->userFolder->method('get')->willReturn($source);
		$this->logger->expects($this->once())->method('error');
		$this->audit->expects($this->never())->method('record');

		$result = $this->attach(['invoice_id' => 5, 'path' => 'a.pdf']);

		$this->assertSame('Attaching failed. Nothing was stored; the user can attach the file in RechnungsWerk.', $result->text());
		$this->assertTempFilesRemoved();
	}

	public function testAttachToolSchemaAndDescription(): void {
		$tool = $this->attachTool();
		$schema = $tool->inputSchema();

		$this->assertFalse($tool->annotations()['readOnlyHint']);
		$this->assertSame(['invoice_id', 'path'], $schema['required']);
		$this->assertSame([], (new SchemaValidator())->validate($schema, ['invoice_id' => 5, 'path' => 'Dokumente/a.pdf']));
		$this->assertNotSame([], (new SchemaValidator())->validate($schema, ['invoice_id' => 5, 'path' => '']));
		foreach (['not quotes', 'stays unchanged', 'explicitly named', 'send_invoice', '10485760 bytes'] as $phrase) {
			$this->assertStringContainsString($phrase, $tool->description());
		}
	}

	// --- Entfernen -----------------------------------------------------------

	public function testRemoveDeletesTheFileAndIsAudited(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('fileExists')->with('Nachweis.pdf')->willReturn(true);
		$file = $this->createMock(ISimpleFile::class);
		$file->expects($this->once())->method('delete');
		$this->folder->method('getFile')->with('Nachweis.pdf')->willReturn($file);
		$this->audit->expects($this->once())->method('record')->with($this->anything(), 'remove_invoice_attachment', 'invoice 5');

		$result = $this->remove(['invoice_id' => 5, 'file_name' => 'Nachweis.pdf']);

		$this->assertFalse($result->isError(), $result->text());
		$this->assertSame(['invoice_id' => 5, 'removed' => 'Nachweis.pdf'], $result->structured());
	}

	public function testRemoveOfAMissingNameIsAnAttachmentError(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->expects($this->never())->method('getFile');
		$this->audit->expects($this->never())->method('record');

		$result = $this->remove(['invoice_id' => 5, 'file_name' => 'fehlt.pdf']);

		$this->assertTrue($result->isError());
		$this->assertNotSame(ToolResult::NOT_FOUND, $result->text());
		$this->assertStringContainsString('Anhang nicht gefunden', $result->text());
		$this->assertStringContainsString('list_invoice_attachments', $result->text());
		$this->assertStringEndsWith('(error code: ATTACHMENT_NOT_FOUND)', $result->text());
	}

	public function testRemoveNeverReachesTheFileTreeWithAPathName(): void {
		$this->invoiceMapper->expects($this->never())->method('findOneForUpdate');
		$this->appData->expects($this->never())->method('getFolder');

		foreach (['../5/Nachweis.pdf', 'a/b.pdf', '..', "Nachweis.pdf\0.png"] as $name) {
			$result = $this->remove(['invoice_id' => 5, 'file_name' => $name]);
			$this->assertStringEndsWith('(error code: ATTACHMENT_NOT_FOUND)', $result->text(), $name);
		}
	}

	public function testRemoveReportsAnUnexpectedFailureWithoutDetails(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('fileExists')->willReturn(true);
		// Zwischen fileExists und getFile verschwunden: der Dateibaum wirft seine eigene Ausnahme.
		$this->folder->method('getFile')->willThrowException(new \RuntimeException('/var/www/data/appdata_x/attachments/5 gone'));
		$this->logger->expects($this->once())->method('error');
		$this->audit->expects($this->never())->method('record');

		$result = $this->remove(['invoice_id' => 5, 'file_name' => 'Nachweis.pdf']);

		$this->assertTrue($result->isError());
		$this->assertSame('Removal failed. The user can remove the attachment in RechnungsWerk.', $result->text());
	}

	public function testRemoveOnAnUnknownInvoiceAndOnAQuoteLooksTheSame(): void {
		$this->invoiceMapper->method('findOneForUpdate')->willReturnCallback(function (int $id): Invoice {
			if ($id !== 56) {
				throw new DoesNotExistException('x');
			}

			return $this->invoice(56, Invoice::TYPE_QUOTE);
		});
		$this->folder->expects($this->never())->method('getFile');
		$this->audit->expects($this->never())->method('record');

		$unknown = $this->remove(['invoice_id' => 999999, 'file_name' => 'a.pdf']);
		$quote = $this->remove(['invoice_id' => 56, 'file_name' => 'a.pdf']);

		$this->assertSame(ToolResult::NOT_FOUND, $unknown->text());
		$this->assertSame($unknown->text(), $quote->text());
	}

	public function testRemoveNeedsWriteAccess(): void {
		$this->folder->expects($this->never())->method('getFile');
		$this->audit->expects($this->never())->method('record');

		$readOnly = $this->removeTool()->call(new AuthenticatedCaller('vera', 'claude', AuthenticatedCaller::VIA_KEY, true), ['invoice_id' => 5, 'file_name' => 'a.pdf']);
		$this->canEdit = false;
		$noRight = $this->remove(['invoice_id' => 5, 'file_name' => 'a.pdf']);

		$this->assertTrue($readOnly->isError());
		$this->assertTrue($noRight->isError());
	}

	public function testRemoveIsDestructiveAndNeedsTheExactName(): void {
		$tool = $this->removeTool();
		$schema = $tool->inputSchema();

		$this->assertFalse($tool->annotations()['readOnlyHint']);
		$this->assertTrue($tool->annotations()['destructiveHint']);
		$this->assertSame(['invoice_id', 'file_name'], $schema['required']);
		$this->assertSame([], (new SchemaValidator())->validate($schema, ['invoice_id' => 5, 'file_name' => 'a.pdf']));
		$this->assertNotSame([], (new SchemaValidator())->validate($schema, ['invoice_id' => 5, 'file_name' => '']));
		$this->assertStringContainsString('not quotes', $tool->description());
		$this->assertStringContainsString('list_invoice_attachments', $tool->description());
	}

	// --- Auflisten -----------------------------------------------------------

	public function testListWithoutAttachmentsIsEmpty(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willThrowException(new FilesNotFoundException('none'));

		$result = $this->listTool()->call($this->caller(), ['invoice_id' => 5]);

		$this->assertFalse($result->isError(), $result->text());
		$this->assertSame(0, $result->structured()['count']);
		$this->assertSame([], $result->structured()['attachments']);
	}

	public function testListShowsNameSizeAndMimeSortedAndTheLimits(): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('getDirectoryListing')->willReturn([
			$this->storedFile('Nachweis.pdf', 183422, 1765800000),
			$this->storedFile('foto.png', 2048, 1765800000),
		]);

		$result = $this->listTool()->call($this->caller(), ['invoice_id' => 5])->structured();

		$this->assertSame(5, $result['invoice_id']);
		$this->assertSame(2, $result['count']);
		$this->assertSame(['name' => 'foto.png', 'size_bytes' => 2048, 'mime' => 'image/png', 'uploaded_at' => '2025-12-15T12:00:00+00:00'], $result['attachments'][0]);
		$this->assertSame('application/pdf', $result['attachments'][1]['mime']);
		$this->assertSame(AttachmentService::MAX_COUNT, $result['limits']['max_count']);
		$this->assertSame(AttachmentService::MAX_TOTAL_BYTES, $result['limits']['max_total_bytes']);
		$this->assertSame(UploadInvoiceAttachment::MAX_FILE_BYTES, $result['limits']['max_file_bytes']);
		$this->assertSame(array_keys(AttachmentService::TYPES), $result['limits']['extensions']);
	}

	public function testListOfAQuoteOrUnknownIdIsNotFound(): void {
		$this->document(5, Invoice::TYPE_QUOTE);

		$this->assertSame(ToolResult::NOT_FOUND, $this->listTool()->call($this->caller(), ['invoice_id' => 5])->text());
	}

	public function testListShowsNothingWithoutRole(): void {
		$this->hasAccess = false;
		$this->invoiceMapper->expects($this->never())->method('findOne');

		$this->assertSame(ToolResult::NOT_FOUND, $this->listTool()->call($this->caller(), ['invoice_id' => 5])->text());
	}

	public function testListIsReadOnlyAndUploadIsNotDestructive(): void {
		$this->assertTrue($this->listTool()->annotations()['readOnlyHint']);
		$this->assertFalse($this->uploadTool()->annotations()['readOnlyHint']);
		$this->assertFalse($this->uploadTool()->annotations()['destructiveHint']);
		$this->assertStringContainsString('not quotes', $this->uploadTool()->description());
		$this->assertStringContainsString('tell the user that this file will be sent along', $this->uploadTool()->description());
		$this->assertStringContainsString('10485760 bytes', $this->uploadTool()->description());
		$this->assertStringContainsString('remove_invoice_attachment', $this->uploadTool()->description());
	}

	// --- Hilfen --------------------------------------------------------------

	private function upload(array $arguments): ToolResult {
		return $this->uploadTool()->call($this->caller(), $arguments);
	}

	private function uploadTool(): UploadInvoiceAttachment {
		return new UploadInvoiceAttachment($this->access, new InvoicePresenter(), $this->limiter, $this->audit, $this->tempManager, $this->logger);
	}

	private function attach(array $arguments): ToolResult {
		return $this->attachTool()->call($this->caller(), $arguments);
	}

	private function attachTool(): AttachInvoiceAttachmentFromFiles {
		return new AttachInvoiceAttachmentFromFiles($this->access, new InvoicePresenter(), $this->limiter, $this->audit, $this->logger);
	}

	private function sourceFile(string $name, string $content, bool $readable = true, bool $shared = false): File&MockObject {
		$file = $this->createMock(File::class);
		$file->method('getName')->willReturn($name);
		$file->method('getSize')->willReturn(strlen($content));
		$file->method('isReadable')->willReturn($readable);
		$file->method('isShared')->willReturn($shared);

		return $file;
	}

	/** @return resource */
	private function memoryStream(string $content) {
		$stream = fopen('php://memory', 'w+b');
		fwrite($stream, $content);
		rewind($stream);

		return $stream;
	}

	private function remove(array $arguments): ToolResult {
		return $this->removeTool()->call($this->caller(), $arguments);
	}

	private function removeTool(): RemoveInvoiceAttachment {
		return new RemoveInvoiceAttachment($this->access, new InvoicePresenter(), $this->limiter, $this->audit, $this->logger);
	}

	private function listTool(): ListInvoiceAttachments {
		return new ListInvoiceAttachments($this->access, new InvoicePresenter());
	}

	private function caller(): AuthenticatedCaller {
		return new AuthenticatedCaller('vera', 'claude');
	}

	private function expectStoredFile(string $content): void {
		$this->document(5);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->expects($this->once())->method('newFile')->willReturnCallback(function (string $name, $handle) use ($content): ISimpleFile {
			$this->assertSame(hash('sha256', $content), hash('sha256', (string)stream_get_contents($handle)));
			fclose($handle);

			return $this->storedFile($name, strlen($content), 1);
		});
		$this->audit->expects($this->once())->method('record');
	}

	private function assertTempFilesRemoved(): void {
		$this->assertNotSame([], $this->tmpFiles);
		foreach ($this->tmpFiles as $file) {
			$this->assertFileDoesNotExist($file);
		}
	}

	private function document(int $id, string $type = Invoice::TYPE_INVOICE): void {
		$invoice = $this->invoice($id, $type);
		$this->invoiceMapper->method('findOne')->willReturn($invoice);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($invoice);
	}

	private function invoice(int $id, string $type = Invoice::TYPE_INVOICE): Invoice {
		$invoice = new Invoice();
		$invoice->setId($id);
		$invoice->setInvoiceType($type);
		$invoice->setStatus(Invoice::STATUS_COMMITTED);

		return $invoice;
	}

	private function storedFile(string $name, int $size, int $mtime): ISimpleFile {
		$file = $this->createStub(ISimpleFile::class);
		$file->method('getName')->willReturn($name);
		$file->method('getSize')->willReturn($size);
		$file->method('getMTime')->willReturn($mtime);

		return $file;
	}

	/** @param array<string, string> $entries */
	private function zip(array $entries): string {
		$path = (string)tempnam(sys_get_temp_dir(), 'rw490zip');
		$zip = new \ZipArchive();
		$zip->open($path, \ZipArchive::CREATE | \ZipArchive::OVERWRITE);
		foreach ($entries as $name => $content) {
			$zip->addFromString($name, $content);
		}
		$zip->close();
		$content = (string)file_get_contents($path);
		unlink($path);

		return $content;
	}
}

/** Zählt gelesene Bytes, damit der Test die begrenzte Kopie belegen kann. */
final class ByteCountingStream {

	public static string $data = '';
	public static int $read = 0;
	/** @var resource|null */
	public $context;
	private int $position = 0;

	public function stream_open(string $path, string $mode, int $options, ?string &$openedPath): bool {
		$this->position = 0;

		return true;
	}

	public function stream_read(int $count): string {
		$chunk = substr(self::$data, $this->position, $count);
		$this->position += strlen($chunk);
		self::$read += strlen($chunk);

		return $chunk;
	}

	public function stream_eof(): bool {
		return $this->position >= strlen(self::$data);
	}

	/** @return array<int|string, int> */
	public function stream_stat(): array {
		return [];
	}
}
