<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Service\SepaFileStore;
use OCP\Files\IAppData;
use OCP\Files\NotFoundException as FilesNotFoundException;
use OCP\Files\SimpleFS\ISimpleFile;
use OCP\Files\SimpleFS\ISimpleFolder;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class SepaFileStoreTest extends TestCase {

	use TranslatorStub;

	private IAppData&MockObject $appData;
	private ISimpleFolder&MockObject $folder;
	private LoggerInterface&MockObject $logger;

	protected function setUp(): void {
		parent::setUp();
		$this->folder = $this->createMock(ISimpleFolder::class);
		$this->appData = $this->createMock(IAppData::class);
		$this->appData->method('getFolder')->with('sepa')->willReturn($this->folder);
		$this->logger = $this->createMock(LoggerInterface::class);
	}

	private function store(): SepaFileStore {
		return new SepaFileStore($this->appData, $this->logger, $this->l10nStub());
	}

	public function testFreezeWritesOnceAndReturnsTheChecksum(): void {
		$this->folder->method('fileExists')->with('RW20261216120000ABCDEF.xml')->willReturn(false);
		$this->folder->expects($this->once())->method('newFile')->with('RW20261216120000ABCDEF.xml', '<xml/>');

		$this->assertSame(hash('sha256', '<xml/>'), $this->store()->freeze('RW20261216120000ABCDEF', '<xml/>'));
	}

	public function testFreezeNeverOverwrites(): void {
		$this->folder->method('fileExists')->willReturn(true);
		$this->folder->expects($this->never())->method('newFile');

		$this->expectException(IllegalStateException::class);
		$this->store()->freeze('RW1', '<xml/>');
	}

	public function testTheFolderIsCreatedOnFirstUse(): void {
		$appData = $this->createMock(IAppData::class);
		$appData->method('getFolder')->willThrowException(new FilesNotFoundException());
		$appData->expects($this->once())->method('newFolder')->with('sepa')->willReturn($this->folder);
		$this->folder->method('fileExists')->willReturn(false);

		(new SepaFileStore($appData, $this->logger, $this->l10nStub()))->freeze('RW1', '<xml/>');
	}

	public function testReadReturnsTheStoredBytes(): void {
		$file = $this->createMock(ISimpleFile::class);
		$file->method('getContent')->willReturn('<xml/>');
		$this->folder->method('fileExists')->willReturn(true);
		$this->folder->method('getFile')->with('RW1.xml')->willReturn($file);
		$this->logger->expects($this->never())->method('error');

		$this->assertSame('<xml/>', $this->store()->read('RW1', hash('sha256', '<xml/>')));
	}

	public function testATamperedFileIsRefused(): void {
		$file = $this->createMock(ISimpleFile::class);
		$file->method('getContent')->willReturn('<changed/>');
		$this->folder->method('fileExists')->willReturn(true);
		$this->folder->method('getFile')->willReturn($file);
		$this->logger->expects($this->once())->method('error');

		try {
			$this->store()->read('RW1', hash('sha256', '<xml/>'));
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::SEPA_FILE_INTEGRITY, $e->getErrorCode());
		}
	}

	public function testDeleteRemovesTheFileAndToleratesAMissingOne(): void {
		$file = $this->createMock(ISimpleFile::class);
		$file->expects($this->once())->method('delete');
		$this->folder->method('fileExists')->willReturnOnConsecutiveCalls(true, false);
		$this->folder->method('getFile')->with('RW1.xml')->willReturn($file);

		$this->store()->delete('RW1');
		$this->store()->delete('RW1');
	}

	public function testMissingOrUnreadableFilesAreNull(): void {
		$this->folder->method('fileExists')->willReturnOnConsecutiveCalls(false, true);
		$this->folder->method('getFile')->willThrowException(new \RuntimeException('disk'));
		$this->logger->expects($this->once())->method('warning');

		$this->assertNull($this->store()->read('RW1', null));
		$this->assertNull($this->store()->read('RW1', null));
	}

	public function testTheFileNameKeepsOnlySafeCharacters(): void {
		$this->folder->method('fileExists')->with('RW1etcpasswd.xml')->willReturn(false);
		$this->folder->expects($this->once())->method('newFile')->with('RW1etcpasswd.xml', '<xml/>');

		$this->store()->freeze('RW1/../etc/passwd', '<xml/>');
	}

	/** @return array<string, array{?string}> */
	public static function missingChecksums(): array {
		return ['null' => [null], 'empty' => ['']];
	}

	#[\PHPUnit\Framework\Attributes\DataProvider('missingChecksums')]
	public function testAFileWithoutStoredChecksumIsRefused(?string $sha): void {
		$file = $this->createMock(ISimpleFile::class);
		$file->method('getContent')->willReturn('<xml/>');
		$this->folder->method('fileExists')->willReturn(true);
		$this->folder->method('getFile')->willReturn($file);

		try {
			$this->store()->read('RW1', $sha);
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::SEPA_FILE_INTEGRITY, $e->getErrorCode());
		}
	}
}
