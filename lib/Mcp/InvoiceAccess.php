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
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\CustomerService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\ProductService;

/** Einzige Tür der Werkzeuge zu den Daten; actAs vor jedem Dienstaufruf, damit das Protokoll die Person nennt. */
class InvoiceAccess {

	public const IDEMPOTENCY_KEY_MAX = InvoiceService::IDEMPOTENCY_KEY_MAX;
	public const REPLAYED = InvoiceService::WARNING_IDEMPOTENT_REPLAY;

	public function __construct(
		private InvoiceService $invoices,
		private CustomerService $customers,
		private ProductService $products,
		private PermissionService $permissions,
		private AuthContext $authContext,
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

	public function send(string $userId, int $id, string $to, string $subject, string $body): void {
		$this->edit($userId);
		$this->invoices->sendToCustomer($id, $to, $subject, $body);
	}

	/** @return array<string, mixed> */
	public function markPaid(string $userId, int $id, ?string $date): array {
		$this->edit($userId);
		// get() meldet Angebote wie fehlende Belege, sonst verriete die Fehlermeldung ihre ids.
		$this->invoices->get($id);

		return $this->invoices->markPaid($id, $date);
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
			throw new AccessDenied('You may not change invoices in RechnungsWerk.');
		}
		$this->authContext->actAs($userId);
	}
}
