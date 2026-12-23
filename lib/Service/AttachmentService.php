<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Exception\AttachmentReadException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\Files\IAppData;
use OCP\Files\IMimeTypeDetector;
use OCP\Files\NotFoundException as FilesNotFoundException;
use OCP\Files\SimpleFS\ISimpleFile;
use OCP\Files\SimpleFS\ISimpleFolder;
use OCP\IDBConnection;
use OCP\IL10N;
use OCP\Util;
use Psr\Log\LoggerInterface;

/**
 * Persistente Anhänge je Beleg für den Kundenversand.
 *
 * Ablage im App-Speicher unter `attachments/<dokument-id>/`, keine DB-Migration:
 * die Verzeichnisliste ist die Anhang-Liste. Rechnungen, Storno und Angebote
 * teilen sich den ID-Raum; die Typtrennung leistet die Prüfung pro Endpunkt.
 */
class AttachmentService {

	public const KIND_INVOICE = 'invoice';
	public const KIND_QUOTE = 'quote';
	/** The template of a series; its files are copied to every invoice the series creates. */
	public const KIND_RECURRING = 'recurring';
	public const ROOT = 'attachments';

	public const MAX_FILE_BYTES = 10 * 1024 * 1024;
	public const MAX_COUNT = 10;
	public const MAX_TOTAL_BYTES = 20 * 1024 * 1024;

	/**
	 * Endung => Ausgabe-MIME (geht in die Mail) und die erkannten Typen,
	 * die für die Endung akzeptiert werden. Bewusst nicht enthalten: SVG
	 * (Skript-Träger), alte Binärformate (doc/xls/ppt) und Makro-Formate
	 * (docm/xlsm/pptm), heic, txt/csv. application/octet-stream wird nie
	 * akzeptiert. OOXML/ODF akzeptieren application/zip, weil libmagic je
	 * nach Version Office-Container nur als ZIP erkennt (Messprotokoll im
	 * Plan, Phase 1).
	 */
	public const TYPES = [
		'pdf' => ['mime' => 'application/pdf', 'accept' => ['application/pdf']],
		'png' => ['mime' => 'image/png', 'accept' => ['image/png']],
		'jpg' => ['mime' => 'image/jpeg', 'accept' => ['image/jpeg']],
		'jpeg' => ['mime' => 'image/jpeg', 'accept' => ['image/jpeg']],
		'gif' => ['mime' => 'image/gif', 'accept' => ['image/gif']],
		'webp' => ['mime' => 'image/webp', 'accept' => ['image/webp']],
		'docx' => ['mime' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'accept' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip']],
		'xlsx' => ['mime' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'accept' => ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/zip']],
		'pptx' => ['mime' => 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'accept' => ['application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/zip']],
		'odt' => ['mime' => 'application/vnd.oasis.opendocument.text', 'accept' => ['application/vnd.oasis.opendocument.text', 'application/zip']],
		'ods' => ['mime' => 'application/vnd.oasis.opendocument.spreadsheet', 'accept' => ['application/vnd.oasis.opendocument.spreadsheet', 'application/zip']],
		'odp' => ['mime' => 'application/vnd.oasis.opendocument.presentation', 'accept' => ['application/vnd.oasis.opendocument.presentation', 'application/zip']],
		'zip' => ['mime' => 'application/zip', 'accept' => ['application/zip']],
	];

	public function __construct(
		private readonly IAppData $appData,
		private readonly InvoiceMapper $invoiceMapper,
		private readonly IDBConnection $db,
		private readonly IMimeTypeDetector $mimeTypeDetector,
		private readonly IL10N $l10n,
		private readonly LoggerInterface $logger,
	) {
	}

	/**
	 * @return list<array{name: string, size: int, mime: string, uploadedAt: int}>
	 * @throws NotFoundException
	 */
	public function list(string $kind, int $id): array {
		$document = $this->document($kind, $id, false);
		$folder = $this->folder($document, false);
		if ($folder === null) {
			return [];
		}
		$entries = [];
		foreach ($folder->getDirectoryListing() as $file) {
			$entries[] = $this->entry($file);
		}
		usort($entries, static fn (array $a, array $b): int => strcasecmp($a['name'], $b['name']));
		return $entries;
	}

	/**
	 * Eine Datei pro Aufruf aus der PHP-Temp-Datei des Uploads übernehmen.
	 * Größe, Endung und Inhalt werden geprüft, bevor geschrieben wird;
	 * Kollisions- und Gesamtgrenzen-Prüfung laufen unter Zeilensperre.
	 *
	 * @return array{name: string, size: int, mime: string, uploadedAt: int}
	 * @throws NotFoundException|ValidationException|IllegalStateException
	 */
	public function add(string $kind, int $id, string $clientName, string $tmpPath): array {
		$name = self::sanitizeName($clientName);
		$extension = self::extensionOf($name);
		if ($extension === '' || !isset(self::TYPES[$extension])) {
			$allowed = implode(', ', array_map(static fn (string $ext): string => strtoupper($ext), array_keys(self::TYPES)));
			throw (new ValidationException($this->l10n->t('Dieser Dateityp ist nicht erlaubt. Erlaubt sind: %s.', [$allowed])))
				->withErrorCode(ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED);
		}

		// Eigene Grenze gegen die Konstante, nicht gegen die Client-Angabe:
		// für den späteren Maschinenzugang  gilt dieselbe Regel.
		$size = @filesize($tmpPath);
		if ($size === false || $size === 0) {
			throw (new ValidationException($size === false
				? $this->l10n->t('Die Datei ist nicht vollständig angekommen.')
				: $this->l10n->t('Die Datei ist leer.')))
				->withErrorCode(ErrorCode::VALIDATION_FAILED);
		}
		if ($size > self::MAX_FILE_BYTES) {
			throw (new ValidationException($this->l10n->t('Die Datei überschreitet die Grenze von %s.', [Util::humanFileSize(self::MAX_FILE_BYTES)])))
				->withErrorCode(ErrorCode::ATTACHMENT_TOO_LARGE);
		}
		$mime = $this->typeFor($extension, $tmpPath);
		$this->assertNoMacroContent($extension, $tmpPath);

		$folder = null;
		$writeAttempted = false;
		$this->db->beginTransaction();
		try {
			$document = $this->document($kind, $id, true);
			$folder = $this->folder($document, true);

			$existing = $folder->getDirectoryListing();
			$lowerName = mb_strtolower($name);
			foreach ($existing as $file) {
				// Vergleich ohne Groß-/Kleinschreibung: Windows-Empfänger und viele
				// Mailprogramme behandeln Nachweis.pdf und nachweis.PDF als dieselbe Datei.
				if (mb_strtolower($file->getName()) === $lowerName) {
					throw (new IllegalStateException($this->l10n->t('Ein Anhang mit diesem Namen ist bereits vorhanden. Bitte den vorhandenen zuerst entfernen.')))
						->withErrorCode(ErrorCode::ATTACHMENT_EXISTS);
				}
			}
			if (count($existing) >= self::MAX_COUNT) {
				throw (new IllegalStateException($this->l10n->t('Pro Beleg sind höchstens %s Anhänge möglich.', [(string)self::MAX_COUNT])))
					->withErrorCode(ErrorCode::ATTACHMENT_LIMIT_REACHED);
			}
			$total = 0;
			foreach ($existing as $file) {
				$total += (int)$file->getSize();
			}
			if ($total + $size > self::MAX_TOTAL_BYTES) {
				throw (new IllegalStateException($this->l10n->t('Die Anhänge überschreiten die Gesamtgröße von %s.', [Util::humanFileSize(self::MAX_TOTAL_BYTES)])))
					->withErrorCode(ErrorCode::ATTACHMENT_LIMIT_REACHED);
			}

			// Per Strom schreiben: die Datei liegt nie als PHP-String im Speicher.
			$handle = fopen($tmpPath, 'rb');
			if ($handle === false) {
				throw (new ValidationException($this->l10n->t('Die Datei ist nicht vollständig angekommen.')))
					->withErrorCode(ErrorCode::VALIDATION_FAILED);
			}
			try {
				$writeAttempted = true;
				$file = $folder->newFile($name, $handle);
			} finally {
				// NCs View::file_put_contents konsumiert und schließt den
				// Quell-Stream selbst; schließen bleibt nur den frühen
				// Fehlerpfaden (vor file_put_contents) vorbehalten.
				if (is_resource($handle)) {
					fclose($handle);
				}
			}
			$this->db->commit();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			// Nur die eigene Teildatei aufräumen: der 409-Pfad würde sonst eine vorhandene Datei löschen.
			if ($folder !== null && $writeAttempted) {
				try {
					if ($folder->fileExists($name)) {
						$folder->getFile($name)->delete();
					}
				} catch (\Throwable $cleanupError) {
					$this->logger->warning('Rechnungswerk: Aufräumen der Teildatei fehlgeschlagen', [
						'document' => $id,
						'exception' => $cleanupError,
					]);
				}
			}
			throw $e;
		}
		return $this->entry($file);
	}

	/**
	 * @throws NotFoundException|IllegalStateException
	 */
	public function remove(string $kind, int $id, string $name): void {
		// Nur exakte, bereits bereinigte Namen: kein Trenn- oder Steuerzeichen und kein
		// Sondername erreicht den Dateibaum (NCs validateFilename würde sonst
		// mit 500 statt 404 antworten).
		if ($name === '' || $name === '.' || $name === '..' || preg_match('/[\x00-\x1f\x7f]/', $name) === 1
			|| basename($name) !== $name || str_contains($name, '/') || str_contains($name, '\\')) {
			throw (new NotFoundException($this->l10n->t('Anhang nicht gefunden.')))
				->withErrorCode(ErrorCode::ATTACHMENT_NOT_FOUND);
		}
		$this->db->beginTransaction();
		try {
			$document = $this->document($kind, $id, true);
			$folder = $this->folder($document, false);
			if ($folder === null || !$folder->fileExists($name)) {
				throw (new NotFoundException($this->l10n->t('Anhang nicht gefunden.')))
					->withErrorCode(ErrorCode::ATTACHMENT_NOT_FOUND);
			}
			$folder->getFile($name)->delete();
			$this->db->commit();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			throw $e;
		}
	}

	/**
	 * Löscht die komplette Anhang-Ablage eines Belegs. Pflicht beim Löschen
	 * eines Entwurfs: würde die ID einmal wiederverwendet, hinge ein fremder
	 * Anhang an einem neuen Beleg und ginge an dessen Kunden.
	 *
	 * Fehler propagieren; der Aufrufer (InvoiceService::delete) logged sie,
	 * damit das Löschen des Belegs nicht daran scheitert.
	 */
	public function removeAll(Invoice $document): void {
		$folder = $this->folder($document, false);
		if ($folder === null) {
			return;
		}
		foreach ($folder->getDirectoryListing() as $file) {
			$file->delete();
		}
		$folder->delete();
	}

	/** Replaces whatever $to holds, so files left over from an aborted run never reach a customer. */
	public function copyAll(Invoice $from, Invoice $to): void {
		$this->removeAll($to);
		$source = $this->folder($from, false);
		$files = $source?->getDirectoryListing() ?? [];
		if ($files === []) {
			return;
		}
		$target = $this->folder($to, true);
		foreach ($files as $file) {
			$handle = $file->read();
			if ($handle === false) {
				throw new AttachmentReadException($this->l10n->t('Ein Anhang der Serie konnte nicht gelesen werden.'));
			}
			try {
				$target->newFile($file->getName(), $handle);
			} finally {
				if (is_resource($handle)) {
					fclose($handle);
				}
			}
		}
	}

	/**
	 * Liefert die Anhänge für den Kundenversand. Steckt ein Anhang mit dem
	 * Namen des Beleg-PDFs, bekommt er beim Versand das Präfix „Anlage-".
	 * Ist ein Anhang nicht lesbar, wird nichts zurückgegeben und keine Mail
	 * versendet (fail closed): der Empfänger erwartet die Anhänge.
	 *
	 * @return list<MailAttachment>
	 */
	public function forMail(Invoice $document, string $documentFileName): array {
		$folder = $this->folder($document, false);
		if ($folder === null) {
			return [];
		}
		$attachments = [];
		foreach ($folder->getDirectoryListing() as $file) {
			try {
				$content = $file->getContent();
			} catch (\Throwable $e) {
				$this->logger->warning('Rechnungswerk: Anhang für den Versand nicht lesbar', [
					'document' => $document->getId(),
					'exception' => $e,
				]);
				throw new AttachmentReadException($this->l10n->t('Ein Anhang konnte nicht gelesen werden. Es wurde nichts versendet.'));
			}
			$name = $file->getName();
			if ($documentFileName !== '' && mb_strtolower($name) === mb_strtolower($documentFileName)) {
				$name = 'Anlage-' . $name;
			}
			$attachments[] = new MailAttachment($name, $this->mimeFor($name), $content);
		}
		usort($attachments, static fn (MailAttachment $a, MailAttachment $b): int => strcasecmp($a->name, $b->name));
		return $attachments;
	}

	/**
	 * Die effektive Dateigröße für die Oberfläche: kleinste Grenze aus
	 * eigener Konstante und Serverlimit (upload_max_filesize/post_max_size).
	 *
	 * @return array{maxFileSize: int, maxCount: int, maxTotalSize: int, extensions: list<string>}
	 */
	public function limits(): array {
		return [
			'maxFileSize' => min(self::MAX_FILE_BYTES, $this->serverUploadLimit()),
			'maxCount' => self::MAX_COUNT,
			'maxTotalSize' => self::MAX_TOTAL_BYTES,
			'extensions' => array_keys(self::TYPES),
		];
	}

	/** Seam für Tests: Util::uploadLimit() braucht den NC-Container (IniGetWrapper). */
	protected function serverUploadLimit(): int {
		return (int)Util::uploadLimit();
	}

	/**
	 * Bereinigt einen vom Browser kommenden Dateinamen: NFC-Normalisierung
	 * (nur mit intl), unsichtbare und richtungsumkehrende Zeichen raus,
	 * Basename, Basis über InvoiceCalculator::sanitizeFileName, leere Basis
	 * wird „anhang". Name und Endung werden getrennt behandelt, damit die
	 * Kürzung die Endung nicht abschneidet. Die Whitelist-Prüfung der Endung
	 * leistet add(); hier entsteht nur der gespeicherte Name.
	 */
	public static function sanitizeName(string $name): string {
		if (class_exists(\Normalizer::class)) {
			$normalized = \Normalizer::normalize($name, \Normalizer::FORM_C);
			if ($normalized !== false) {
				$name = $normalized;
			}
		}
		// \p{Cf}: u. a. U+202E (RLO), U+200B (Nullbreite), U+FEFF — sie können
		// einen Namen im Mailprogramm umdrehen oder verstecken.
		$name = (string)preg_replace('/\p{Cf}/u', '', $name);
		// Browser schicken teils Pfade mit: nur der Basename bleibt.
		$name = (string)preg_replace('/^.*[\/\\\\]/u', '', $name);

		$dot = mb_strrpos($name, '.');
		$extension = '';
		$base = $name;
		if ($dot !== false && $dot < mb_strlen($name) - 1) {
			$extension = mb_strtolower(mb_substr($name, $dot + 1));
			// Steuerzeichen im Endungs-Segment byte-sicher entfernen (ohne /u,
			// sonst kippt ungültiges UTF-8). CR/LF sind Cc, nicht Cf; die
			// Endungs-Whitelist bleibt die Barriere, aber sie soll nicht erst
			// an einem späteren Umbau der Name-Zusammensetzung scheitern.
			$extension = (string)preg_replace('/[\x00-\x1f\x7f]/', '', $extension);
			$base = mb_substr($name, 0, $dot);
		}

		$limit = 120 - strlen('.' . $extension);
		$base = InvoiceCalculator::sanitizeFileName(mb_substr($base, 0, $limit));
		if ($base === '') {
			$base = 'anhang';
		}
		return $extension === '' ? $base : $base . '.' . $extension;
	}

	private function document(string $kind, int $id, bool $forUpdate): Invoice {
		$notFoundText = match ($kind) {
			self::KIND_QUOTE => $this->l10n->t('Angebot nicht gefunden.'),
			self::KIND_RECURRING => $this->l10n->t('Serie nicht gefunden.'),
			default => $this->l10n->t('Rechnung nicht gefunden.'),
		};
		try {
			$document = $forUpdate
				? $this->invoiceMapper->findOneForUpdate($id)
				: $this->invoiceMapper->findOne($id);
		} catch (DoesNotExistException) {
			throw (new NotFoundException($notFoundText))->withErrorCode(ErrorCode::INVOICE_NOT_FOUND);
		}
		// Typ-Prüfung pro Endpunkt: eine Rechnungs-ID am Angebots-Endpunkt ergibt
		// 404 (keine ID-Ausspähung), und der Ordnername passt zum Dokumenttyp.
		$types = match ($kind) {
			self::KIND_QUOTE => [Invoice::TYPE_QUOTE],
			self::KIND_RECURRING => [Invoice::TYPE_RECURRING_TEMPLATE],
			default => Invoice::INVOICE_TYPES,
		};
		if (!in_array($document->getInvoiceType(), $types, true)) {
			throw (new NotFoundException($notFoundText))->withErrorCode(ErrorCode::INVOICE_NOT_FOUND);
		}
		return $document;
	}

	/**
	 * Office-Container können Makros tragen: ein umbenanntes docm/xlsm/pptm
	 * passiert die Endungs-Whitelist, und libmagic erkennt den Container oft
	 * nur als ZIP. Darum schaut bei den sechs Office-Endungen in den ZIP:
	 * vbaProject-Einträge, macroEnabled-Content-Typen und ODF-Basic-Skripte
	 * werden abgelehnt. Plain ZIP bleibt bewusst ohne Prüfung (wer ein ZIP
	 * hochlädt, will ein ZIP versenden). ext-zip ist von Nextcloud Pflicht.
	 */
	private function assertNoMacroContent(string $extension, string $tmpPath): void {
		if (!in_array($extension, ['docx', 'xlsx', 'pptx', 'odt', 'ods', 'odp'], true)) {
			return;
		}
		$zip = new \ZipArchive();
		if ($zip->open($tmpPath) !== true) {
			throw $this->contentMismatch();
		}
		try {
			for ($i = 0; $i < $zip->numFiles; $i++) {
				$entry = (string)$zip->getNameIndex($i);
				if (stripos($entry, 'vbaProject') !== false || str_starts_with($entry, 'Basic/')) {
					throw $this->macroNotAllowed();
				}
				if ($entry === '[Content_Types].xml') {
					// Legale Content-Typ-Dateien sind klein; eine überdimensionierte
					// Datei wäre ein Entpack-Bomben-Versuch und wird nicht gelesen.
					$stat = $zip->statIndex($i);
					if ($stat === false || (int)($stat['size'] ?? 0) > 1_000_000) {
						throw $this->contentMismatch();
					}
					$types = (string)$zip->getFromIndex($i);
					if (stripos($types, 'macroEnabled') !== false || stripos($types, 'vbaProject') !== false) {
						throw $this->macroNotAllowed();
					}
				}
			}
		} finally {
			$zip->close();
		}
	}

	private function contentMismatch(): ValidationException {
		return (new ValidationException($this->l10n->t('Der Inhalt der Datei passt nicht zur Dateiendung.')))
			->withErrorCode(ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED);
	}

	private function macroNotAllowed(): ValidationException {
		return (new ValidationException($this->l10n->t('Dateien mit Makros sind nicht erlaubt.')))
			->withErrorCode(ErrorCode::ATTACHMENT_TYPE_NOT_ALLOWED);
	}

	private function folder(Invoice $document, bool $create): ?ISimpleFolder {
		// Nur die Entity-ID, nie ein Request-String: kein Pfad aus User-Eingaben.
		$path = self::ROOT . '/' . (string)$document->getId();
		try {
			return $this->appData->getFolder($path);
		} catch (FilesNotFoundException) {
			if (!$create) {
				return null;
			}
			return $this->appData->newFolder($path);
		}
	}

	private function typeFor(string $extension, string $tmpPath): string {
		$detected = $this->mimeTypeDetector->detectContent($tmpPath);
		if ($detected === 'application/octet-stream'
			|| !in_array($detected, self::TYPES[$extension]['accept'], true)) {
			throw $this->contentMismatch();
		}
		return self::TYPES[$extension]['mime'];
	}

	/** @return array{name: string, size: int, mime: string, uploadedAt: int} */
	private function entry(ISimpleFile $file): array {
		return [
			'name' => $file->getName(),
			'size' => (int)$file->getSize(),
			'mime' => $this->mimeFor($file->getName()),
			'uploadedAt' => $file->getMTime(),
		];
	}

	private function mimeFor(string $name): string {
		// Ausgabe-MIME aus der Whitelist, nicht die FC-Erkennung des Dateispeichers.
		return self::TYPES[self::extensionOf($name)]['mime'] ?? 'application/octet-stream';
	}

	private static function extensionOf(string $name): string {
		$dot = mb_strrpos($name, '.');
		if ($dot === false || $dot >= mb_strlen($name) - 1) {
			return '';
		}
		return mb_strtolower(mb_substr($name, $dot + 1));
	}
}