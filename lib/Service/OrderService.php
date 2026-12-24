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

/** Orders and the advance and final invoices billed against them. */
class OrderService {

	public const FLAG = 'rw_progress_invoices';
	public const STATUS_RUNNING = 'running';
	public const STATUS_SETTLED = 'settled';

	/** Up to a tax rate of 99.9 % the gross amount stays below ProgressBilling::MAX_CENTS. */
	private const MAX_ADVANCE_NET_CENTS = 1_500_000_000;
	private const LABEL_MAX = 255;

	public function __construct(
		private readonly InvoiceService $invoices,
		private readonly InvoiceMapper $mapper,
		private readonly SettingsService $settings,
		private readonly AuditService $audit,
		private readonly IDBConnection $db,
		private readonly IL10N $l10n,
	) {
	}

	/**
	 * @return list<array<string, mixed>>
	 * @throws ValidationException
	 */
	public function list(mixed $companyId = null): array {
		$company = CompanyChoice::of($companyId, $this->settings, $this->l10n);
		$orders = $this->mapper->findByTypes([Invoice::TYPE_ORDER], (int)$company->getId());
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
		$this->invoices->assertAdvancesEnabled();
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
		$this->invoices->assertAdvancesEnabled();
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

		$this->db->beginTransaction();
		try {
			$order = $this->invoices->lockOrder($id);
			$this->invoices->assertOrderTaxation($order, $this->settings->getCompany($order->getCompanyId()));
			$this->assertRecipient($order);
			$live = $this->live($this->mapper->findByOrderIds([$id])[$id] ?? []);
			$this->assertNoFinalInvoice($live);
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
	 * A started order can be finished without WerkPlus, also after its advances were cancelled.
	 *
	 * @return array<string, mixed> the new invoice draft
	 * @throws FeatureLockedException|NotFoundException|IllegalStateException|ValidationException
	 */
	public function createFinal(int $id, string $userId): array {
		$this->db->beginTransaction();
		try {
			$order = $this->invoices->lockOrder($id);
			$invoices = $this->mapper->findByOrderIds([$id])[$id] ?? [];
			if (!$this->isStarted($invoices)) {
				$this->invoices->assertAdvancesEnabled();
				$this->invoices->assertFollowUpAllowed($order);
			}
			$live = $this->live($invoices);
			$this->assertNoFinalInvoice($live);
			$this->invoices->assertOrderTaxation($order, $this->settings->getCompany($order->getCompanyId()));
			$this->assertRecipient($order);
			$created = $this->invoices->insertFinal($order, $userId, $live);
			$this->db->commit();
			$this->audit->flush();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			$this->audit->discard();
			throw $e;
		}
		return ['warnings' => $created['warnings']] + $this->invoices->get((int)$created['invoice']->getId());
	}

	/** @param Invoice[] $invoices */
	private function isStarted(array $invoices): bool {
		foreach ($invoices as $invoice) {
			if ($invoice->isAdvance() && $invoice->getStatus() !== Invoice::STATUS_DRAFT) {
				return true;
			}
		}
		return false;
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
	 * @return array{orderStatus: string, invoicedNetCents: int, draftNetCents: int, receivedNetCents: int, remainingNetCents: int, finalNetCents: ?int, started: bool}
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
		$final = ProgressBilling::settledBy($live);
		return [
			'orderStatus' => $final !== null ? self::STATUS_SETTLED : self::STATUS_RUNNING,
			'invoicedNetCents' => $invoiced,
			'draftNetCents' => $draft,
			'receivedNetCents' => $received,
			'remainingNetCents' => $final !== null ? 0 : (int)$order->getSubtotalCents() - $invoiced - $draft,
			'finalNetCents' => $final !== null ? (int)$final->getSubtotalCents() + $received : null,
			'started' => $this->isStarted($invoices),
		];
	}

	/**
	 * @param Invoice[] $invoices
	 * @return list<Invoice>
	 */
	private function live(array $invoices): array {
		return array_values(array_filter($invoices, static fn (Invoice $i): bool => $i->getStatus() !== Invoice::STATUS_CANCELLED));
	}

	/**
	 * @param list<Invoice> $live
	 * @throws IllegalStateException
	 */
	private function assertNoFinalInvoice(array $live): void {
		$this->invoices->assertNotSettled($live);
		foreach ($live as $invoice) {
			if ($invoice->isFinalInvoice()) {
				throw (new IllegalStateException($this->l10n->t('Zu diesem Auftrag gibt es schon einen Entwurf der Schlussrechnung. Schreibe ihn fest oder lösche ihn zuerst.')))->withErrorCode(ErrorCode::ORDER_STATE_INVALID);
			}
		}
	}

	/** @throws ValidationException */
	private function assertRecipient(Invoice $order): void {
		if (trim((string)$order->getRecipientName()) === '') {
			throw new ValidationException($this->l10n->t('Bitte zuerst im Auftrag den Empfänger angeben.'));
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
}
