<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCP\Files\IAppData;
use OCP\Files\NotFoundException as FilesNotFoundException;
use OCP\Files\SimpleFS\ISimpleFolder;
use OCP\IL10N;
use Psr\Log\LoggerInterface;

/** Frozen pain.008 files like DocumentStore; they carry full IBANs, so they stay out of the user's file tree. */
class SepaFileStore {

	private const FOLDER = 'sepa';

	public function __construct(
		private readonly IAppData $appData,
		private readonly LoggerInterface $logger,
		private readonly IL10N $l10n,
	) {
	}

	/** @return string SHA-256 of the stored file */
	public function freeze(string $msgId, string $xml): string {
		$folder = $this->folder();
		$name = $this->fileName($msgId);
		if ($folder->fileExists($name)) {
			throw new IllegalStateException($this->l10n->t('Die Sammeldatei %s existiert bereits und wird nicht überschrieben.', [$msgId]));
		}
		$folder->newFile($name, $xml);
		return hash('sha256', $xml);
	}

	/** The stored file, or null when it is missing; a changed file is refused, never served. */
	public function read(string $msgId, ?string $expectedSha256): ?string {
		try {
			$folder = $this->folder();
			if (!$folder->fileExists($this->fileName($msgId))) {
				return null;
			}
			$content = $folder->getFile($this->fileName($msgId))->getContent();
		} catch (\Throwable $e) {
			$this->logger->warning('Rechnungswerk: SEPA file not readable', ['msgId' => $msgId, 'exception' => $e]);
			return null;
		}
		if ($expectedSha256 === null || $expectedSha256 === '' || !hash_equals($expectedSha256, hash('sha256', $content))) {
			$this->logger->error('Rechnungswerk: checksum of the frozen SEPA file does not match', ['msgId' => $msgId]);
			throw (new IllegalStateException($this->l10n->t('Die gespeicherte Sammeldatei wurde verändert und wird nicht ausgeliefert.')))
				->withErrorCode(ErrorCode::SEPA_FILE_INTEGRITY);
		}
		return $content;
	}

	/** Removes the file of a discarded batch; a missing file is fine. */
	public function delete(string $msgId): void {
		try {
			$folder = $this->folder();
			if ($folder->fileExists($this->fileName($msgId))) {
				$folder->getFile($this->fileName($msgId))->delete();
			}
		} catch (\Throwable $e) {
			$this->logger->error('Rechnungswerk: SEPA file could not be removed', ['msgId' => $msgId, 'exception' => $e]);
		}
	}

	private function folder(): ISimpleFolder {
		try {
			return $this->appData->getFolder(self::FOLDER);
		} catch (FilesNotFoundException) {
			return $this->appData->newFolder(self::FOLDER);
		}
	}

	private function fileName(string $msgId): string {
		return preg_replace('/[^A-Za-z0-9-]/', '', $msgId) . '.xml';
	}
}
