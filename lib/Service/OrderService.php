<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use InvalidArgumentException;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCP\IDBConnection;
use OCP\IL10N;

/** Orders and the advance invoices billed against them. */
class OrderService {

	/** Placeholder until the WerkPlus registry names the flag; must not be merged like this. */
	public const FLAG = 'rw_flag_name_pending';
	public const STATUS_RUNNING = 'running';
	public const STATUS_SETTLED = 'settled';

	/** Up to a tax rate of 99.9 % the gross amount stays below ProgressBilling::MAX_CENTS. */
	private const MAX_ADVANCE_NET_CENTS = 1_500_000_000;
	private const LABEL_MAX = 255;

	public function __construct(
		private readonly InvoiceService $invoices,
		private readonly InvoiceMapper $mapper,
		private readonly SettingsService $settings,
		private readonly EntitlementService $entitlements,
		private readonly AuditService $audit,
		private readonly IDBConnection $db,
		private readonly IL10N $l10n,
	) {
	}

	/** @return list<array<string, mixed>> */
	public function list(): array {
		$orders = $this->mapper->findByTypes([Invoice::TYPE_ORDER]);
		$byOrder = $this->mapper->findByOrderIds(array_map(static fn (Invoice $order): int => (int)$order->getId(), $orders));
		return array_values(array_map(
			fn (Invoice $order): array => $order->jsonSerialize() + $this->billing($order, $byOrder[(int)$order->getId()] ?? []),
			$orders,
		));
	}

	/**
	 * @return array<string, mixed>
	 * @throws NotFoundException
	 */
	public function get(int $id): array {
		return $this->withInvoices($this->invoices->getOrder($id));
	}

	/**
	 * With quoteId the order takes over the content of that quote, otherwise it is built from the submitted fields.
	 *
	 * @param array<string, mixed> $data
	 * @return array<string, mixed>
	 * @throws FeatureLockedException|NotFoundException|IllegalStateException|ValidationException
	 */
	public function create(string $userId, array $data): array {
		$this->assertEnabled();
		$quoteId = $data['quoteId'] ?? null;
		if ($quoteId !== null && $quoteId !== '') {
			return $this->withInvoices($this->invoices->createOrderFromQuote((int)$quoteId, $userId, $data['orderTitle'] ?? null));
		}
		return $this->withInvoices($this->invoices->createOrder($userId, $data));
	}

	/**
	 * @param array<string, mixed> $data
	 * @return array<string, mixed>
	 * @throws NotFoundException|IllegalStateException|ValidationException
	 */
	public function update(int $id, array $data): array {
		return $this->withInvoices($this->invoices->updateOrder($id, $data));
	}

	/** @throws NotFoundException|IllegalStateException */
	public function delete(int $id): void {
		$this->invoices->deleteOrder($id);
	}

	/**
	 * @param array<string, mixed> $data label and net amount in euro as typed
	 * @return array<string, mixed> the new invoice draft
	 * @throws FeatureLockedException|NotFoundException|IllegalStateException|ValidationException
	 */
	public function createAdvance(int $id, string $userId, array $data): array {
		$this->assertEnabled();
		$label = is_scalar($data['label'] ?? null) ? trim((string)$data['label']) : '';
		if ($label === '' || mb_strlen($label) > self::LABEL_MAX) {
			throw new ValidationException($this->l10n->t('Bitte angeben, wofür der Abschlag ist (höchstens 255 Zeichen).'));
		}
		$netCents = $this->invoices->parseEuroCents($data['netInput'] ?? null);
		if ($netCents < 1) {
			throw new ValidationException($this->l10n->t('Bitte einen Betrag über 0 € eingeben.'));
		}
		if ($netCents > self::MAX_ADVANCE_NET_CENTS) {
			throw new ValidationException($this->l10n->t('Ein Abschlag darf höchstens %1$s € netto betragen.', [InvoiceService::euro(self::MAX_ADVANCE_NET_CENTS)]));
		}
		$settings = $this->settings->getCompany();

		$this->db->beginTransaction();
		try {
			$order = $this->invoices->lockOrder($id);
			$this->invoices->assertOrderTaxation($order, $settings);
			$live = $this->live($this->mapper->findByOrderIds([$id])[$id] ?? []);
			$this->assertRunning($live);
			$remaining = ProgressBilling::remaining($order, $live);
			$left = array_sum(array_column($remaining, 'netCents'));
			if ($netCents > $left) {
				throw new ValidationException($this->l10n->t('Der Betrag ist höher als der noch nicht berechnete Rest von %1$s € netto.', [InvoiceService::euro($left)]));
			}
			$created = $this->invoices->insertAdvance($order, $userId, $label, $this->split($remaining, $netCents));
			$this->db->commit();
			$this->audit->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->audit->discard();
			throw $e;
		}
		return ['warnings' => $created['warnings']] + $this->invoices->get((int)$created['invoice']->getId());
	}

	/**
	 * @param array<string, mixed> $order
	 * @return array<string, mixed>
	 */
	private function withInvoices(array $order): array {
		$id = (int)$order['id'];
		$invoices = $this->mapper->findByOrderIds([$id])[$id] ?? [];
		return $order + $this->billing($this->mapper->findOne($id), $invoices) + ['invoices' => $this->invoices->withPaymentStatus($invoices)];
	}

	/**
	 * @param Invoice[] $invoices
	 * @return array{orderStatus: string, invoicedNetCents: int, draftNetCents: int, receivedNetCents: int, remainingNetCents: int}
	 */
	private function billing(Invoice $order, array $invoices): array {
		$live = $this->live($invoices);
		$invoiced = $draft = $received = 0;
		foreach ($live as $invoice) {
			if (!$invoice->isAdvance()) {
				continue;
			}
			if ($invoice->getStatus() === Invoice::STATUS_DRAFT) {
				$draft += (int)$invoice->getSubtotalCents();
				continue;
			}
			$invoiced += (int)$invoice->getSubtotalCents();
			if ($invoice->getPaidAt() !== null) {
				$received += array_sum(array_column(ProgressBilling::received($invoice), 'netCents'));
			}
		}
		return [
			'orderStatus' => $this->isSettled($live) ? self::STATUS_SETTLED : self::STATUS_RUNNING,
			'invoicedNetCents' => $invoiced,
			'draftNetCents' => $draft,
			'receivedNetCents' => $received,
			'remainingNetCents' => (int)$order->getSubtotalCents() - $invoiced - $draft,
		];
	}

	/**
	 * @param Invoice[] $invoices
	 * @return list<Invoice>
	 */
	private function live(array $invoices): array {
		return array_values(array_filter($invoices, static fn (Invoice $i): bool => $i->getStatus() !== Invoice::STATUS_CANCELLED));
	}

	/** @param list<Invoice> $live */
	private function isSettled(array $live): bool {
		foreach ($live as $invoice) {
			if ($invoice->isFinalInvoice() && $invoice->getStatus() === Invoice::STATUS_COMMITTED) {
				return true;
			}
		}
		return false;
	}

	/**
	 * @param list<Invoice> $live
	 * @throws IllegalStateException
	 */
	private function assertRunning(array $live): void {
		if ($this->isSettled($live)) {
			throw (new IllegalStateException($this->l10n->t('Dieser Auftrag ist schon abgerechnet.')))->withErrorCode(ErrorCode::ORDER_STATE_INVALID);
		}
	}

	/**
	 * @param list<array{rateBp: int, netCents: int}> $remaining
	 * @return list<array{rateBp: int, netCents: int}>
	 * @throws ValidationException
	 */
	private function split(array $remaining, int $netCents): array {
		try {
			return ProgressBilling::splitNet($remaining, $netCents);
		} catch (InvalidArgumentException) {
			throw new ValidationException($this->l10n->t('Der Betrag lässt sich nicht auf die Steuersätze des Auftrags verteilen. Je Steuersatz darf die Summe der Positionen nicht negativ sein, und mehr als 30 Mio. € je Auftrag sind nicht möglich.'));
		}
	}

	/** Only new business is locked: a started order can still be edited, paid and settled without WerkPlus. */
	private function assertEnabled(): void {
		if (!$this->entitlements->hasFeature(self::FLAG)) {
			throw new FeatureLockedException($this->l10n->t('Abschlagsrechnungen sind Teil von WerkPlus.'), self::FLAG, ErrorCode::ORDER_FEATURE_LOCKED);
		}
	}
}
