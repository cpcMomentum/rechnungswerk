<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp;

use OCA\Rechnungswerk\Db\Customer;
use OCA\Rechnungswerk\Db\Product;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\CustomerService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\ProductService;
use OCP\Files\File;
use OCP\Files\IRootFolder;
use OCP\Files\NotFoundException as FilesNotFoundException;
use OCP\Files\NotPermittedException;
use OCP\ITempManager;
use OCP\Lock\LockedException;

/** Einzige Tür der Werkzeuge zu den Daten; actAs vor jedem Dienstaufruf, damit das Protokoll die Person nennt. */
class InvoiceAccess {

	public const IDEMPOTENCY_KEY_MAX = InvoiceService::IDEMPOTENCY_KEY_MAX;
	public const REPLAYED = InvoiceService::WARNING_IDEMPOTENT_REPLAY;
	public const ATTACHMENT_MAX_COUNT = AttachmentService::MAX_COUNT;
	public const ATTACHMENT_MAX_FILE_BYTES = AttachmentService::MAX_FILE_BYTES;
	public const ATTACHMENT_MAX_TOTAL_BYTES = AttachmentService::MAX_TOTAL_BYTES;

	public function __construct(
		private InvoiceService $invoices,
		private CustomerService $customers,
		private ProductService $products,
		private PermissionService $permissions,
		private AuthContext $authContext,
		private AttachmentService $attachments,
		private IRootFolder $rootFolder,
		private ITempManager $tempManager,
	) {
	}

	public function canRead(string $userId): bool {
		return $this->permissions->hasAccess($userId);
	}

	public function canEdit(string $userId): bool {
		return $this->permissions->canEdit($userId);
	}

	/** @return list<array<string, mixed>> */
	public function invoices(string $userId, array $filter): array {
		if (!$this->read($userId)) {
			return [];
		}

		return array_values($this->invoices->list($filter));
	}

	/** Null für fehlend, Angebot und ohne Zugriff gleichermaßen. */
	public function invoice(string $userId, int $id): ?array {
		if (!$this->read($userId)) {
			return null;
		}
		try {
			return $this->invoices->get($id);
		} catch (NotFoundException) {
			return null;
		}
	}

	/** @return list<Customer> */
	public function customers(string $userId): array {
		return $this->read($userId) ? array_values($this->customers->list()) : [];
	}

	public function customer(string $userId, int $id): ?Customer {
		if (!$this->read($userId)) {
			return null;
		}
		try {
			return $this->customers->get($id);
		} catch (NotFoundException) {
			return null;
		}
	}

	/** @param array<string, mixed> $data */
	public function createCustomer(string $userId, array $data): Customer {
		$this->edit($userId);

		return $this->customers->create($userId, $data);
	}

	/** @return list<Product> */
	public function products(string $userId): array {
		return $this->read($userId) ? array_values($this->products->list()) : [];
	}

	public function product(string $userId, int $id): ?Product {
		if (!$this->read($userId)) {
			return null;
		}
		try {
			return $this->products->get($id);
		} catch (NotFoundException) {
			return null;
		}
	}

	/** @return array<string, mixed> */
	public function create(string $userId, array $data, ?string $idempotencyKey = null): array {
		$this->edit($userId);

		return $this->invoices->create($userId, $data, null, $idempotencyKey);
	}

	/** @return array<string, mixed> */
	public function update(string $userId, int $id, array $data): array {
		$this->edit($userId);

		return $this->invoices->updateInvoice($id, $data);
	}

	/** @return array<string, mixed> */
	public function commit(string $userId, int $id): array {
		$this->edit($userId);

		return $this->invoices->commit($id);
	}

	/** @return array<string, mixed> die Stornorechnung */
	public function cancel(string $userId, int $id): array {
		$this->edit($userId);

		return $this->invoices->cancel($id, $userId);
	}

	/** @return list<string> die Namen der mitgesendeten Anhänge */
	public function send(string $userId, int $id, string $to, string $subject, string $body): array {
		$this->edit($userId);

		return array_values($this->invoices->sendToCustomer($id, $to, $subject, $body));
	}

	/** @return array<string, mixed> */
	public function markPaid(string $userId, int $id, ?string $date): array {
		$this->edit($userId);
		// get() meldet Angebote wie fehlende Belege, sonst verriete die Fehlermeldung ihre ids.
		$this->invoices->get($id);

		return $this->invoices->markPaid($id, $date);
	}

	/** @return list<string> */
	public static function attachmentExtensions(): array {
		return array_keys(AttachmentService::TYPES);
	}

	/**
	 * Null für fehlend, Angebot und ohne Zugriff gleichermaßen.
	 *
	 * @return list<array{name: string, size: int, mime: string, uploadedAt: int}>|null
	 */
	public function attachments(string $userId, int $id): ?array {
		if (!$this->read($userId)) {
			return null;
		}
		try {
			return $this->attachments->list(AttachmentService::KIND_INVOICE, $id);
		} catch (NotFoundException) {
			return null;
		}
	}

	/**
	 * Nur Rechnungen und Stornos: eine Angebots-id meldet der Dienst als nicht gefunden.
	 *
	 * @return array{name: string, size: int, mime: string, uploadedAt: int}
	 */
	public function addAttachment(string $userId, int $id, string $name, string $path): array {
		$this->edit($userId);

		return $this->attachments->add(AttachmentService::KIND_INVOICE, $id, $name, $path);
	}

	/** Nur Rechnungen und Stornos: eine Angebots-id meldet der Dienst als nicht gefunden. */
	public function removeAttachment(string $userId, int $id, string $name): void {
		$this->edit($userId);
		$this->attachments->remove(AttachmentService::KIND_INVOICE, $id, $name);
	}

	/**
	 * Hängt eine Kopie einer Datei aus den eigenen Nextcloud-Dateien an; die Quelle wird nur gelesen.
	 * Nur Rechnungen und Stornos: Angebote und fremde ids enden vor jedem Dateizugriff als nicht gefunden.
	 *
	 * @return array{name: string, size: int, mime: string, uploadedAt: int}
	 * @throws SourceFileUnavailable
	 */
	public function attachFromFiles(string $userId, int $id, string $path): array {
		$this->edit($userId);
		$this->invoices->get($id);
		$source = $this->ownFile($userId, $path);

		$tmp = $this->tempManager->getTemporaryFile();
		if ($tmp === false) {
			throw new \RuntimeException('No temporary file for the attachment copy.');
		}
		try {
			$this->copyAtMostOneByteOverTheLimit($source, $tmp);

			return $this->attachments->add(AttachmentService::KIND_INVOICE, $id, $source->getName(), $tmp);
		} finally {
			if (is_file($tmp)) {
				unlink($tmp);
			}
		}
	}

	private function read(string $userId): bool {
		if (!$this->permissions->hasAccess($userId)) {
			return false;
		}
		$this->authContext->actAs($userId);

		return true;
	}

	/** @throws AccessDenied */
	private function edit(string $userId): void {
		if (!$this->permissions->canEdit($userId)) {
			throw new AccessDenied('You may not make changes in RechnungsWerk.');
		}
		$this->authContext->actAs($userId);
	}

	/** @throws SourceFileUnavailable */
	private function ownFile(string $userId, string $path): File {
		$clean = trim($path, " \t\n\r\0\x0B/");
		// Eigene Prüfung vor Nextclouds Pfadprüfung: kein Segment „..“, keine Steuerzeichen.
		if ($clean === '' || preg_match('/[\x00-\x1f\x7f]/', $clean) === 1
			|| in_array('..', explode('/', str_replace('\\', '/', $clean)), true)) {
			throw new SourceFileUnavailable(SourceFileUnavailable::INVALID_PATH);
		}
		try {
			$home = $this->rootFolder->getUserFolder($userId);
		} catch (\Exception) {
			// Bis Nextcloud 35 wirft das OC\User\NoUserException (nicht öffentlich), ab 36 UserNotFoundException.
			throw new SourceFileUnavailable(SourceFileUnavailable::NO_ACCOUNT);
		}
		try {
			$node = $home->get($clean);
		} catch (FilesNotFoundException|NotPermittedException) {
			throw new SourceFileUnavailable(SourceFileUnavailable::NOT_FOUND);
		}
		if (!$node instanceof File || !$node->isReadable()) {
			throw new SourceFileUnavailable(SourceFileUnavailable::NOT_A_READABLE_FILE);
		}
		// Freigaben anderer Personen nicht: dort kann der Download gesperrt sein.
		if ($node->isShared()) {
			throw new SourceFileUnavailable(SourceFileUnavailable::SHARED);
		}

		return $node;
	}

	/** Über der Grenze genügt ein Byte zu viel; die Ablehnung leistet AttachmentService::add(). */
	private function copyAtMostOneByteOverTheLimit(File $source, string $tmp): void {
		try {
			$in = $source->fopen('rb');
		} catch (LockedException) {
			throw new SourceFileUnavailable(SourceFileUnavailable::LOCKED);
		} catch (NotPermittedException) {
			throw new SourceFileUnavailable(SourceFileUnavailable::NOT_READABLE);
		}
		if ($in === false) {
			throw new SourceFileUnavailable(SourceFileUnavailable::NOT_READABLE);
		}
		$out = fopen($tmp, 'wb');
		try {
			if ($out === false || stream_copy_to_stream($in, $out, self::ATTACHMENT_MAX_FILE_BYTES + 1) === false) {
				throw new \RuntimeException('Copying the attachment source failed.');
			}
		} finally {
			if (is_resource($in)) {
				fclose($in);
			}
			if (is_resource($out)) {
				fclose($out);
			}
		}
	}
}
