<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Exception\AttachmentReadException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\MailAttachment;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\Files\IAppData;
use OCP\Files\IMimeTypeDetector;
use OCP\Files\NotFoundException as FilesNotFoundException;
use OCP\Files\SimpleFS\ISimpleFile;
use OCP\Files\SimpleFS\ISimpleFolder;
use OCP\IDBConnection;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/**
 * persistente Anhänge je Beleg für den Kundenversand.
 *
 * Kernregeln: Endung und Inhalt müssen zusammenpassen, gleiche Namen werden
 * abgelehnt statt still überschrieben, Größen- und Anzahlsgrenzen gelten pro
 * Beleg, und der Versand schlägt fehl, wenn ein Anhang nicht lesbar ist
 * (fail closed).
 */
class AttachmentServiceTest extends TestCase {

	use TranslatorStub;

	private IAppData $appData;
	private ISimpleFolder $folder;
	private InvoiceMapper $invoiceMapper;
	private IDBConnection $db;
	private IMimeTypeDetector $mimeTypeDetector;
	private LoggerInterface $logger;
	private AttachmentService $service;

	/** @var list<string> */
	private array $tmpFiles = [];

	protected function setUp(): void {
		parent::setUp();
		$this->folder = $this->createMock(ISimpleFolder::class);
		$this->appData = $this->createMock(IAppData::class);
		$this->appData->method('getFolder')->willReturn($this->folder);
		$this->invoiceMapper = $this->createMock(InvoiceMapper::class);
		$this->db = $this->createMock(IDBConnection::class);
		$this->mimeTypeDetector = $this->createMock(IMimeTypeDetector::class);
		$this->logger = $this->createMock(LoggerInterface::class);
		$this->service = new AttachmentService(
			$this->appData,
			$this->invoiceMapper,
			$this->db,
			$this->mimeTypeDetector,
			$this->l10nStub(),
			$this->logger,
		);
	}

	protected function tearDown(): void {
		foreach ($this->tmpFiles as $file) {
			@unlink($file);
		}
		$this->tmpFiles = [];
		parent::tearDown();
	}

	private function tmpFile(string $content): string {
		$path = tempnam(sys_get_temp_dir(), 'rw489');
		$this->assertIsString($path);
		file_put_contents($path, $content);
		$this->tmpFiles[] = $path;
		return $path;
	}

	private function document(int $id = 7, string $type = Invoice::TYPE_INVOICE, bool $exists = true): Invoice {
		$invoice = new Invoice();
		$invoice->setId($id);
		$invoice->setNumber('RE-2026-0007');
		$invoice->setInvoiceType($type);
		$invoice->setStatus(Invoice::STATUS_COMMITTED);
		if (!$exists) {
			$this->invoiceMapper->method('findOne')->willThrowException(new DoesNotExistException('not found'));
			$this->invoiceMapper->method('findOneForUpdate')->willThrowException(new DoesNotExistException('not found'));
			return $invoice;
		}
		$this->invoiceMapper->method('findOne')->willReturn($invoice);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($invoice);
		return $invoice;
	}

	private function storedFile(string $name, int $size, int $mtime): ISimpleFile {
		$file = $this->createMock(ISimpleFile::class);
		$file->method('getName')->willReturn($name);
		$file->method('getSize')->willReturn($size);
		$file->method('getMTime')->willReturn($mtime);
		return $file;
	}

	// --- list ---------------------------------------------------------------

	public function testListReturnsEntriesWithOutputMimeSortedByName(): void {
		$this->document(7);
		$this->folder->method('getDirectoryListing')->willReturn([
			$this->storedFile('Nachweis.pdf', 183422, 1765800001),
			$this->storedFile('foto.png', 2048, 1765800000),
		]);

		$list = $this->service->list(AttachmentService::KIND_INVOICE, 7);

		$this->assertSame(['foto.png', 'Nachweis.pdf'], array_column($list, 'name'));
		$this->assertSame('image/png', $list[0]['mime']);
		$this->assertSame('application/pdf', $list[1]['mime']);
		$this->assertSame(2048, $list[0]['size']);
		$this->assertSame(1765800000, $list[0]['uploadedAt']);
	}

	public function testListReturnsEmptyWhenNoFolderExists(): void {
		$this->document(7);
		$this->appData->method('getFolder')->willThrowException(new FilesNotFoundException('nope'));

		$this->assertSame([], $this->service->list(AttachmentService::KIND_INVOICE, 7));
	}

	public function testListRejectsQuoteIdUnderInvoiceKind(): void {
		$this->document(7, Invoice::TYPE_QUOTE);

		try {
			$this->service->list(AttachmentService::KIND_INVOICE, 7);
			$this->fail('Falscher Typ wurde nicht abgelehnt');
		} catch (NotFoundException $e) {
			$this->assertSame('Rechnung nicht gefunden.', $e->getMessage());
			$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $e->getErrorCode());
		}
	}

	public function testListRejectsInvoiceIdUnderQuoteKind(): void {
		$this->document(7, Invoice::TYPE_INVOICE);

		try {
			$this->service->list(AttachmentService::KIND_QUOTE, 7);
			$this->fail('Falscher Typ wurde nicht abgelehnt');
		} catch (NotFoundException $e) {
			$this->assertSame('Angebot nicht gefunden.', $e->getMessage());
			$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $e->getErrorCode());
		}
	}

	public function testListRejectsRecurringTemplateAsInvoiceNotFound(): void {
		$this->document(7, Invoice::TYPE_RECURRING_TEMPLATE);
		$this->appData->expects($this->never())->method('getFolder');

		try {
			$this->service->list(AttachmentService::KIND_INVOICE, 7);
			$this->fail('Serienvorlage wurde als Rechnung akzeptiert');
		} catch (NotFoundException $e) {
			$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $e->getErrorCode());
		}
	}

	public function testListAcceptsCancellation(): void {
		$this->document(7, Invoice::TYPE_CANCELLATION);
		$this->folder->method('getDirectoryListing')->willReturn([]);

		$this->assertSame([], $this->service->list(AttachmentService::KIND_INVOICE, 7));
	}

	public function testListAcceptsQuoteUnderTheQuoteKind(): void {
		$this->document(7, Invoice::TYPE_QUOTE);
		$this->folder->method('getDirectoryListing')->willReturn([]);

		$this->assertSame([], $this->service->list(AttachmentService::KIND_QUOTE, 7));
	}

	public function testListThrowsNotFoundForUnknownId(): void {
		$this->document(7, Invoice::TYPE_INVOICE, false);

		try {
			$this->service->list(AttachmentService::KIND_INVOICE, 7);
			$this->fail('Unbekannte ID wurde nicht abgelehnt');
		} catch (NotFoundException $e) {
			$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $e->getErrorCode());
		}
	}

	// --- add ----------------------------------------------------------------

	public function testAddWritesStreamAndReturnsTheNewEntry(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');

		$content = str_repeat('%PDF-1.4 Beispiel', 10);
		$tmp = $this->tmpFile($content);
		// Die Endung wird kleingeschrieben, der Basisname behält seine Schreibweise.
		$created = $this->storedFile('Nachweis.pdf', strlen($content), 1765800000);

		$this->folder->expects($this->once())->method('newFile')
			->will($this->returnCallback(function (string $name, $content) use ($created): ISimpleFile {
				$this->assertTrue(is_resource($content), 'Erwartet: Stream statt String');
				// NCs View::file_put_contents konsumiert und schließt den Quell-Stream selbst.
				if (is_resource($content)) {
					fclose($content);
				}
				$this->assertSame('Nachweis.pdf', $name);
				return $created;
			}));
		$this->db->expects($this->once())->method('beginTransaction');
		$this->db->expects($this->once())->method('commit');

		$entry = $this->service->add(AttachmentService::KIND_INVOICE, 7, 'Nachweis.PDF', $tmp);

		$this->assertSame('Nachweis.pdf', $entry['name']);
		$this->assertSame(strlen($content), $entry['size']);
		$this->assertSame('application/pdf', $entry['mime']);
		$this->assertSame(1765800000, $entry['uploadedAt']);
	}

	public function testAddLocksTheRowWhileWriting(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->method('newFile')->willReturn($this->storedFile('x.pdf', 10, 1));
		$this->invoiceMapper->expects($this->once())->method('findOneForUpdate');

		$this->service->add(AttachmentService::KIND_INVOICE, 7, 'x.pdf', $this->tmpFile('data'));
	}

	public function testAddRejectsDuplicateNameIgnoringCase(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(true);
		$this->folder->method('getDirectoryListing')->willReturn([$this->storedFile('nachweis.pdf', 10, 1)]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->expects($this->never())->method('newFile');
		// Regression: der 409-Pfad darf KEINE vorhandene Datei löschen.
		$this->folder->expects($this->never())->method('getFile');
		$this->db->expects($this->once())->method('rollBack');

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'Nachweis.PDF', $this->tmpFile('data'));
			$this->fail('Doppelter Name wurde nicht abgelehnt');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_EXISTS, $e->getErrorCode());
			$this->assertSame('Ein Anhang mit diesem Namen ist bereits vorhanden. Bitte den vorhandenen zuerst entfernen.', $e->getMessage());
		}
	}

	public function testAddRejectsFileLargerThanTheLimit(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->expects($this->never())->method('newFile');

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'gross.pdf', $this->tmpFile(str_repeat('a', AttachmentService::MAX_FILE_BYTES + 1)));
			$this->fail('Zu große Datei wurde nicht abgelehnt');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_TOO_LARGE, $e->getErrorCode());
		}
	}

	public function testAddRejectsEmptyFile(): void {
		$this->document(7);

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'leer.pdf', $this->tmpFile(''));
			$this->fail('Leere Datei wurde nicht abgelehnt');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::VALIDATION_FAILED, $e->getErrorCode());
		}
	}

	public function testAddRejectsRecurringTemplateBeforeWriting(): void {
		$this->document(7, Invoice::TYPE_RECURRING_TEMPLATE);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->appData->expects($this->never())->method('getFolder');
		$this->folder->expects($this->never())->method('newFile');

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'nachweis.pdf', $this->tmpFile('%PDF-1.4'));
			$this->fail('Serienvorlage wurde für einen Anhang akzeptiert');
		} catch (NotFoundException $e) {
			$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $e->getErrorCode());
		}
	}

	/** @dataProvider disallowedExtensionProvider */
	public function testAddRejectsExtensionNotOnWhitelist(string $name): void {
		$this->document(7);
		$this->folder->expects($this->never())->method('newFile');

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, $name, $this->tmpFile('inhalt'));
			$this->fail("Endung von '$name' wurde nicht abgelehnt");
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED, $e->getErrorCode());
		}
	}

	public static function disallowedExtensionProvider(): array {
		return [
			'svg' => ['skript.svg'],
			'macro docm' => ['makro.docm'],
			'macro xlsm' => ['makro.xlsm'],
			'legacy doc' => ['alt.doc'],
			'txt' => ['notiz.txt'],
			'ohne Endung' => ['ohneendung'],
			'csv' => ['tabelle.csv'],
		];
	}

	public function testAddRejectsContentThatDoesNotMatchTheExtension(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->expects($this->never())->method('newFile');

		$this->mimeTypeDetector->method('detectContent')->willReturn('text/plain');
		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'getauscht.pdf', $this->tmpFile('nur text'));
			$this->fail('Inhaltsprüfung wurde übersprungen');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED, $e->getErrorCode());
		}
	}

	public function testAddNeverAcceptsOctetStream(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/octet-stream');

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'unbekannt.pdf', $this->tmpFile('rahwasser'));
			$this->fail('octet-stream wurde akzeptiert');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED, $e->getErrorCode());
		}
	}

	public function testAddAcceptsOoxmlDetectedAsZipAndReportsTheOutputMime(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/zip');
		$this->folder->method('newFile')->willReturn($this->storedFile('tabelle.xlsx', 100, 5));

		$entry = $this->service->add(AttachmentService::KIND_INVOICE, 7, 'tabelle.xlsx', $this->zipFile(['xl/workbook.xml' => '<workbook/>']));

		$this->assertSame('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', $entry['mime']);
	}

	public function testAddAcceptsBenignOfficeContainer(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/zip');
		$this->folder->method('newFile')->willReturn($this->storedFile('tale.docx', 100, 5));

		$tmp = $this->zipFile(['word/document.xml' => '<w:document/>']);
		$entry = $this->service->add(AttachmentService::KIND_INVOICE, 7, 'tale.docx', $tmp);

		$this->assertSame('application/vnd.openxmlformats-officedocument.wordprocessingml.document', $entry['mime']);
	}

	public function testAddRejectsOfficeContainerWithMacroProject(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->expects($this->never())->method('newFile');
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/zip');

		// Umbenanntes docm: der Makro-Stream im ZIP ist die eigentliche Gefahr.
		$tmp = $this->zipFile(['word/vbaProject.bin' => 'makrodaten', 'word/document.xml' => '<w:document/>']);

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'nachweis.docx', $tmp);
			$this->fail('Makro-Inhalt wurde nicht abgelehnt');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED, $e->getErrorCode());
			$this->assertSame('Dateien mit Makros sind nicht erlaubt.', $e->getMessage());
		}
	}

	public function testAddRejectsMacroEnabledContentType(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->expects($this->never())->method('newFile');
		$this->mimeTypeDetector->method('detectContent')->willReturn(
			'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
		);

		$contentTypes = '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
			. '<Override PartName="/word/document.xml" ContentType="application/vnd.ms-word.document.macroEnabled.main+xml"/></Types>';
		$tmp = $this->zipFile(['word/document.xml' => '<w:document/>'], $contentTypes);

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'nachweis.docx', $tmp);
			$this->fail('macroEnabled-Content-Typ wurde nicht abgelehnt');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED, $e->getErrorCode());
		}
	}

	public function testAddRejectsOdfWithBasicScripts(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->expects($this->never())->method('newFile');
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/vnd.oasis.opendocument.text');

		$tmp = $this->zipFile(['Basic/script.xml' => '<script/>', 'content.xml' => '<office:document-content/>']);

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'lage.odt', $tmp);
			$this->fail('ODF-Basic-Skripte wurden nicht abgelehnt');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED, $e->getErrorCode());
		}
	}

	public function testAddRejectsOfficeExtensionOnContentThatIsNotAZip(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->expects($this->never())->method('newFile');
		$this->mimeTypeDetector->method('detectContent')->willReturn(
			'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
		);

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'tale.docx', $this->tmpFile('nur text, kein zip'));
			$this->fail('Nicht entpackbarer Container wurde nicht abgelehnt');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED, $e->getErrorCode());
		}
	}

	public function testAddRejectsOversizedContentTypeEntry(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->expects($this->never())->method('newFile');
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/zip');

		// Entpack-Bombe: eine überdimensionierte [Content_Types].xml wird nie gelesen.
		$contentTypes = str_repeat('<x/>', 300_000);
		$tmp = $this->zipFile(['word/document.xml' => '<w:document/>'], $contentTypes);

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'tale.docx', $tmp);
			$this->fail('Überdimensionierter Content-Typ wurde nicht abgelehnt');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED, $e->getErrorCode());
		}
	}

	/** @param array<string, string> $entries */
	private function zipFile(array $entries, ?string $contentTypes = null): string {
		$path = tempnam(sys_get_temp_dir(), 'rw489zip');
		$this->assertIsString($path);
		$this->tmpFiles[] = $path;
		$zip = new \ZipArchive();
		$zip->open($path, \ZipArchive::CREATE | \ZipArchive::OVERWRITE);
		$default = '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
			. '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
			. '<Default Extension="xml" ContentType="application/xml"/>'
			. '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
			. '</Types>';
		$zip->addFromString('[Content_Types].xml', $contentTypes ?? $default);
		foreach ($entries as $name => $content) {
			$zip->addFromString($name, $content);
		}
		$zip->close();
		return $path;
	}

	public function testAddRejectsWhenTheCountLimitIsReached(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$existing = [];
		for ($i = 0; $i < AttachmentService::MAX_COUNT; $i++) {
			$existing[] = $this->storedFile('anhang-' . $i . '.pdf', 10, $i);
		}
		$this->folder->method('getDirectoryListing')->willReturn($existing);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->expects($this->never())->method('newFile');

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'elfter.pdf', $this->tmpFile('daten'));
			$this->fail('Anzahlsgrenze wurde nicht erzwungen');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_LIMIT_REACHED, $e->getErrorCode());
		}
	}

	public function testAddRejectsWhenTheTotalSizeLimitIsReached(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->method('getDirectoryListing')->willReturn([
			$this->storedFile('gross1.pdf', AttachmentService::MAX_TOTAL_BYTES - 100, 1),
			$this->storedFile('gross2.pdf', 100, 2),
		]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->expects($this->never())->method('newFile');

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'zusaetzlich.pdf', $this->tmpFile('daten'));
			$this->fail('Summengrenze wurde nicht erzwungen');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_LIMIT_REACHED, $e->getErrorCode());
		}
	}

	public function testAddCreatesTheFolderWhenItIsMissing(): void {
		$this->document(7);
		$newFolder = $this->createMock(ISimpleFolder::class);
		$newFolder->method('fileExists')->willReturn(false);
		$newFolder->method('getDirectoryListing')->willReturn([]);
		$newFolder->method('newFile')->willReturn($this->storedFile('x.pdf', 5, 1));
		$this->appData->method('getFolder')->willThrowException(new FilesNotFoundException('nope'));
		$this->appData->expects($this->once())->method('newFolder')->with('attachments/7')->willReturn($newFolder);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');

		$entry = $this->service->add(AttachmentService::KIND_INVOICE, 7, 'x.pdf', $this->tmpFile('daten'));

		$this->assertSame('x.pdf', $entry['name']);
	}

	public function testAddRollsBackWhenTheWriteFails(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->method('newFile')->willThrowException(new \RuntimeException('storage down'));
		$this->db->expects($this->once())->method('rollBack');

		$this->expectException(\RuntimeException::class);
		$this->service->add(AttachmentService::KIND_INVOICE, 7, 'kaputt.pdf', $this->tmpFile('daten'));
	}

	public function testAddRemovesAPartialFileWhenTheWriteFails(): void {
		$this->document(7);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$partial = $this->createMock(ISimpleFile::class);
		$partial->expects($this->once())->method('delete');
		$this->folder->method('fileExists')->with('kaputt.pdf')->willReturn(true);
		$this->folder->method('getFile')->with('kaputt.pdf')->willReturn($partial);
		$this->folder->method('newFile')->willThrowException(new \RuntimeException('storage down'));
		$this->db->expects($this->once())->method('rollBack');

		$this->expectException(\RuntimeException::class);
		$this->service->add(AttachmentService::KIND_INVOICE, 7, 'kaputt.pdf', $this->tmpFile('daten'));
	}

	public function testAddLogsWhenCleanupFailsAndKeepsTheOriginalError(): void {
		$this->document(7);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->mimeTypeDetector->method('detectContent')->willReturn('application/pdf');
		$this->folder->method('newFile')->willThrowException(new \RuntimeException('storage down'));
		$this->folder->method('fileExists')->willThrowException(new \RuntimeException('cleanup down'));
		$this->logger->expects($this->once())->method('warning');
		$this->db->expects($this->once())->method('rollBack');

		try {
			$this->service->add(AttachmentService::KIND_INVOICE, 7, 'kaputt.pdf', $this->tmpFile('daten'));
			$this->fail('Der ursprüngliche Fehler ging verloren');
		} catch (\RuntimeException $e) {
			$this->assertSame('storage down', $e->getMessage());
		}
	}

	// --- sanitizeName ---------------------------------------------------------

	/** @dataProvider sanitizeNameProvider */
	public function testSanitizeName(string $input, string $expected): void {
		$this->assertSame($expected, AttachmentService::sanitizeName($input));
	}

	public static function sanitizeNameProvider(): array {
		return [
			'-right-to-left-override entfernt' => ["re\u{202E}chnung.pdf", 'rechnung.pdf'],
			'Nullbreite entfernt' => ["anhang\u{200B}.pdf", 'anhang.pdf'],
			'Pfad vorangestellt' => ['../../etc/passwd.pdf', 'passwd.pdf'],
			'Windows-Pfad' => ['C:\\Users\\x\\beleg.pdf', 'beleg.pdf'],
			'Steuerzeichen' => ["rev\nachweis.pdf", 'rev-achweis.pdf'],
			'Steuerzeichen am Ende der Endung' => ["dokument.pdf\r\n", 'dokument.pdf'],
			'Doppelpunkt' => ['RE-2026:0001.pdf', 'RE-2026-0001.pdf'],
			'.htaccess wird harmlos' => ['.htaccess', 'anhang.htaccess'],
			'Nur Punkte' => ['..', 'anhang'],
			'Leer' => ['', 'anhang'],
			'Nur Leerzeichen' => ['   ', 'anhang'],
			'Endung kleingeschrieben' => ['FOTO.PNG', 'FOTO.png'],
			'Ohne Endung bleibt bereinigt' => ['noextension', 'noextension'],
			'300 Zeichen mit Endung' => [str_repeat('a', 296) . '.pdf', str_repeat('a', 116) . '.pdf'],
		];
	}

	public function testSanitizeNameKeepsTheResultWithinTheLengthLimit(): void {
		$name = AttachmentService::sanitizeName(str_repeat('b', 300) . '.jpeg');
		$this->assertLessThanOrEqual(120, mb_strlen($name));
		$this->assertStringEndsWith('.jpeg', $name);
	}

	public function testSanitizeNameNormalizesNfdWhenIntlIsAvailable(): void {
		$input = "cafe\u{0301}.pdf";
		$result = AttachmentService::sanitizeName($input);
		if (class_exists(\Normalizer::class)) {
			$this->assertSame('café.pdf', $result);
		} else {
			// Ohne intl entfällt der Normalisierungsschritt (dokumentierter Fallback).
			$this->assertSame($input, $result);
		}
	}

	public function testSanitizeNameFailsClosedOnInvalidUtf8(): void {
		// Ungültiges UTF-8 lässt die /u-Regex auf null kippen; der Name wird
		// „anhang" ohne Whitelist-Endung und scheitert damit in add() (415).
		$this->assertSame('anhang', AttachmentService::sanitizeName("\xFF\xFE.pdf"));
	}

	// --- remove -------------------------------------------------------------

	public function testRemoveDeletesTheFile(): void {
		$this->document(7);
		$file = $this->createMock(ISimpleFile::class);
		$file->expects($this->once())->method('delete');
		$this->folder->method('fileExists')->with('nachweis.pdf')->willReturn(true);
		$this->folder->method('getFile')->with('nachweis.pdf')->willReturn($file);

		$this->service->remove(AttachmentService::KIND_INVOICE, 7, 'nachweis.pdf');
	}

	public function testRemoveRejectsRecurringTemplateBeforeDeleting(): void {
		$this->document(7, Invoice::TYPE_RECURRING_TEMPLATE);
		$this->appData->expects($this->never())->method('getFolder');

		try {
			$this->service->remove(AttachmentService::KIND_INVOICE, 7, 'nachweis.pdf');
			$this->fail('Serienvorlage wurde für das Löschen eines Anhangs akzeptiert');
		} catch (NotFoundException $e) {
			$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $e->getErrorCode());
		}
	}

	public function testRemoveRejectsUnknownName(): void {
		$this->document(7);
		$this->folder->method('fileExists')->willReturn(false);

		try {
			$this->service->remove(AttachmentService::KIND_INVOICE, 7, 'gibt-es-nicht.pdf');
			$this->fail('Unbekannter Name wurde nicht abgelehnt');
		} catch (NotFoundException $e) {
			$this->assertSame(ErrorCode::ATTACHMENT_NOT_FOUND, $e->getErrorCode());
		}
	}

	public function testRemoveRejectsNamesWithControlCharacters(): void {
		$this->invoiceMapper->expects($this->never())->method('findOneForUpdate');
		$this->appData->expects($this->never())->method('getFolder');

		foreach (["beleg.pdf\0.png", "beleg\0.pdf", "beleg\n.pdf", "beleg\x7f.pdf"] as $name) {
			try {
				$this->service->remove(AttachmentService::KIND_INVOICE, 7, $name);
				$this->fail('Steuerzeichen im Namen wurde nicht abgelehnt: ' . bin2hex($name));
			} catch (NotFoundException $e) {
				$this->assertSame(ErrorCode::ATTACHMENT_NOT_FOUND, $e->getErrorCode());
			}
		}
	}

	public function testRemoveRejectsNamesWithSeparators(): void {
		$this->document(7);
		$this->folder->expects($this->never())->method('getFile');

		foreach (['../etc/passwd.pdf', 'ordner\\beleg.pdf', 'a/b.pdf'] as $name) {
			try {
				$this->service->remove(AttachmentService::KIND_INVOICE, 7, $name);
				$this->fail("Trennzeichen in '$name' wurde nicht abgelehnt");
			} catch (NotFoundException $e) {
				$this->assertSame(ErrorCode::ATTACHMENT_NOT_FOUND, $e->getErrorCode());
			}
		}
	}

	public function testRemoveRejectsDotNames(): void {
		$this->document(7);
		$this->folder->expects($this->never())->method('getFile');

		foreach (['.', '..'] as $name) {
			try {
				$this->service->remove(AttachmentService::KIND_INVOICE, 7, $name);
				$this->fail("Sondername '$name' wurde nicht abgelehnt");
			} catch (NotFoundException $e) {
				$this->assertSame(ErrorCode::ATTACHMENT_NOT_FOUND, $e->getErrorCode());
			}
		}
	}

	// --- removeAll ----------------------------------------------------------

	public function testRemoveAllDeletesFilesAndFolder(): void {
		$file1 = $this->createMock(ISimpleFile::class);
		$file1->expects($this->once())->method('delete');
		$file2 = $this->createMock(ISimpleFile::class);
		$file2->expects($this->once())->method('delete');
		$this->folder->method('getDirectoryListing')->willReturn([$file1, $file2]);
		$this->folder->expects($this->once())->method('delete');

		$this->service->removeAll($this->document(7));
	}

	public function testRemoveAllIsQuietWithoutAFolder(): void {
		$this->appData->method('getFolder')->willThrowException(new FilesNotFoundException('nope'));

		$this->service->removeAll($this->document(7));
		$this->addToAssertionCount(1);
	}

	// --- forMail ------------------------------------------------------------

	public function testForMailReturnsAttachmentsSortedWithOutputMime(): void {
		$this->folder->method('getDirectoryListing')->willReturn([
			$this->contentFile('Nachweis.pdf', 'application/pdf', 'PDFINHALT'),
			$this->contentFile('foto.png', 'image/png', 'PNGINHALT'),
		]);

		$attachments = $this->service->forMail($this->document(7), 'RE-2026-0007.pdf');

		$this->assertCount(2, $attachments);
		$this->assertContainsOnlyInstancesOf(MailAttachment::class, $attachments);
		$this->assertSame(['foto.png', 'Nachweis.pdf'], array_map(static fn (MailAttachment $a): string => $a->name, $attachments));
		$this->assertSame('image/png', $attachments[0]->mime);
		$this->assertSame('PNGINHALT', $attachments[0]->content);
	}

	public function testForMailPrefixesAnlageOnCollisionWithTheDocumentName(): void {
		$this->folder->method('getDirectoryListing')->willReturn([
			$this->contentFile('RE-2026-0007.pdf', 'application/pdf', 'ANHANG'),
		]);

		$attachments = $this->service->forMail($this->document(7), 'RE-2026-0007.pdf');

		$this->assertSame('Anlage-RE-2026-0007.pdf', $attachments[0]->name);
		$this->assertSame('ANHANG', $attachments[0]->content);
	}

	public function testForMailPrefixesCaseInsensitively(): void {
		$this->folder->method('getDirectoryListing')->willReturn([
			$this->contentFile('Nachweis.pdf', 'application/pdf', 'X'),
		]);

		$attachments = $this->service->forMail($this->document(7), 'nachweis.pdf');

		$this->assertSame('Anlage-Nachweis.pdf', $attachments[0]->name);
	}

	public function testForMailFailsClosedWhenAFileIsUnreadable(): void {
		$broken = $this->createMock(ISimpleFile::class);
		$broken->method('getName')->willReturn('kaputt.pdf');
		$broken->method('getContent')->willThrowException(new \RuntimeException('storage down'));
		$this->folder->method('getDirectoryListing')->willReturn([$broken]);

		try {
			$this->service->forMail($this->document(7), 'RE-2026-0007.pdf');
			$this->fail('Unlesbarer Anhang wurde nicht bemerkt');
		} catch (AttachmentReadException $e) {
			$this->assertSame('Ein Anhang konnte nicht gelesen werden. Es wurde nichts versendet.', $e->getMessage());
		}
	}

	public function testForMailReturnsEmptyWithoutAFolder(): void {
		$this->appData->method('getFolder')->willThrowException(new FilesNotFoundException('nope'));

		$this->assertSame([], $this->service->forMail($this->document(7), 'RE-2026-0007.pdf'));
	}

	private function contentFile(string $name, string $mime, string $content): ISimpleFile {
		$file = $this->createMock(ISimpleFile::class);
		$file->method('getName')->willReturn($name);
		$file->method('getSize')->willReturn(strlen($content));
		$file->method('getMTime')->willReturn(1765800000);
		$file->method('getContent')->willReturn($content);
		return $file;
	}

	// --- limits ---------------------------------------------------------------

	public function testLimitsReportTheSmallerOfOwnAndServerLimit(): void {
		$service = $this->serviceWithServerLimit(512 * 1024 * 1024);
		$limits = $service->limits();

		$this->assertSame(AttachmentService::MAX_FILE_BYTES, $limits['maxFileSize']);
		$this->assertSame(AttachmentService::MAX_COUNT, $limits['maxCount']);
		$this->assertSame(AttachmentService::MAX_TOTAL_BYTES, $limits['maxTotalSize']);
		$this->assertContains('pdf', $limits['extensions']);
		$this->assertContains('zip', $limits['extensions']);
		$this->assertNotContains('svg', $limits['extensions']);
		$this->assertNotContains('docm', $limits['extensions']);
	}

	public function testLimitsFollowALowerServerLimit(): void {
		$service = $this->serviceWithServerLimit(2 * 1024 * 1024);

		$this->assertSame(2 * 1024 * 1024, $service->limits()['maxFileSize']);
	}

	private function serviceWithServerLimit(int $limit): AttachmentService {
		$service = $this->createPartialMock(AttachmentService::class, ['serverUploadLimit']);
		$service->method('serverUploadLimit')->willReturn($limit);
		$service->__construct(
			$this->appData,
			$this->invoiceMapper,
			$this->db,
			$this->mimeTypeDetector,
			$this->l10nStub(),
			$this->logger,
		);
		return $service;
	}

	// --- copyAll ------------------------------------------------------------

	private function invoiceWithId(int $id): Invoice {
		$invoice = new Invoice();
		$invoice->setId($id);
		return $invoice;
	}

	/** @param array<string, ISimpleFolder> $folders by path */
	private function folders(array $folders): void {
		$appData = $this->createMock(IAppData::class);
		$appData->method('getFolder')->willReturnCallback(
			static fn (string $path): ISimpleFolder => $folders[$path] ?? throw new FilesNotFoundException('nope'),
		);
		$appData->method('newFolder')->willReturn($this->createMock(ISimpleFolder::class));
		$this->service = new AttachmentService($appData, $this->invoiceMapper, $this->db, $this->mimeTypeDetector, $this->l10nStub(), $this->logger);
	}

	public function testCopyAllTakesEveryFileOverAndDropsLeftovers(): void {
		$copied = [];
		$file = $this->storedFile('Preisliste.pdf', 4, 1);
		$file->method('read')->willReturnCallback(static function () {
			$handle = fopen('php://memory', 'r+b');
			fwrite($handle, 'PDF!');
			rewind($handle);
			return $handle;
		});
		$source = $this->createMock(ISimpleFolder::class);
		$source->method('getDirectoryListing')->willReturn([$file]);
		$source->expects($this->never())->method('delete');
		$leftover = $this->storedFile('fremd.pdf', 1, 1);
		$leftover->expects($this->once())->method('delete');
		$old = $this->createMock(ISimpleFolder::class);
		$old->method('getDirectoryListing')->willReturn([$leftover]);
		$old->method('newFile')->willReturnCallback(function (string $name, $content) use (&$copied): ISimpleFile {
			$copied[$name] = stream_get_contents($content);
			return $this->createMock(ISimpleFile::class);
		});
		$this->folders(['attachments/11' => $source, 'attachments/500' => $old]);

		$this->service->copyAll($this->invoiceWithId(11), $this->invoiceWithId(500));

		$this->assertSame(['Preisliste.pdf' => 'PDF!'], $copied);
	}

	public function testCopyAllFailsWhenAFileCannotBeRead(): void {
		$file = $this->storedFile('Preisliste.pdf', 4, 1);
		$file->method('read')->willReturn(false);
		$source = $this->createMock(ISimpleFolder::class);
		$source->method('getDirectoryListing')->willReturn([$file]);
		$this->folders(['attachments/11' => $source]);

		$this->expectException(AttachmentReadException::class);
		$this->service->copyAll($this->invoiceWithId(11), $this->invoiceWithId(500));
	}

	public function testATemplateIsOnlyReachableAsASeries(): void {
		$this->document(11, Invoice::TYPE_RECURRING_TEMPLATE);
		$this->folder->method('getDirectoryListing')->willReturn([]);
		$this->assertSame([], $this->service->list(AttachmentService::KIND_RECURRING, 11));

		$this->expectException(NotFoundException::class);
		$this->service->list(AttachmentService::KIND_INVOICE, 11);
	}
}
