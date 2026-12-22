<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItem;
use OCA\Rechnungswerk\Db\InvoiceItemMapper;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\ArchiveService;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\CountryService;
use OCA\Rechnungswerk\Service\DirectDebitService;
use OCA\Rechnungswerk\Service\DocumentStore;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\MailService;
use OCA\Rechnungswerk\Service\NumberFormatMessage;
use OCA\Rechnungswerk\Service\SettingsService;
use OCA\Rechnungswerk\Service\ZugferdService;
use OCP\IDBConnection;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class InvoiceServiceRecurringTemplateTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private InvoiceMapper&MockObject $invoiceMapper;
	private InvoiceItemMapper&MockObject $itemMapper;
	private AuditService&MockObject $audit;
	private InvoiceService $service;
	private ?Invoice $current = null;
	private ?Invoice $locked = null;
	/** @var array<int, Invoice> */
	private array $stored = [];
	/** @var array<int, InvoiceItem[]> */
	private array $items = [];

	protected function setUp(): void {
		parent::setUp();
		$this->current = null;
		$this->locked = null;
		$this->invoiceMapper = $this->createMock(InvoiceMapper::class);
		$this->itemMapper = $this->createMock(InvoiceItemMapper::class);
		$this->audit = $this->createMock(AuditService::class);
		$settingsService = $this->createMock(SettingsService::class);
		$settingsService->method('getCompany')->willReturn(new Settings());
		$directDebit = $this->createMock(DirectDebitService::class);
		$directDebit->method('carryOver')->willReturnCallback(static function (Invoice $from, Invoice $to): ?string {
			$to->setPaymentMethod($from->getPaymentMethod());
			$to->setMandateId($from->getMandateId());
			$to->setSepaMandateRef($from->getSepaMandateRef());
			$to->setSepaDebtorIban($from->getSepaDebtorIban());
			$to->setSepaCreditorId($from->getSepaCreditorId());
			$to->setSepaScheme($from->getSepaScheme());
			return null;
		});

		$this->invoiceMapper->method('findOne')->willReturnCallback(fn (): ?Invoice => $this->current);
		$this->invoiceMapper->method('findOneForUpdate')->willReturnCallback(fn (): ?Invoice => $this->locked ?? $this->current);
		$this->invoiceMapper->method('insert')->willReturnCallback(function (Invoice $invoice): Invoice {
			$invoice->setId(100 + count($this->stored));
			$this->stored[$invoice->getId()] = $invoice;
			return $invoice;
		});
		$this->invoiceMapper->method('update')->willReturnArgument(0);
		$this->itemMapper->method('findByInvoice')->willReturnCallback(fn (int $id): array => $this->items[$id] ?? []);
		$this->itemMapper->method('deleteByInvoice')->willReturnCallback(function (int $id): void {
			$this->items[$id] = [];
		});
		$this->itemMapper->method('insert')->willReturnCallback(function (InvoiceItem $item): InvoiceItem {
			$item->setId(count($this->items[$item->getInvoiceId()] ?? []) + 1);
			$this->items[$item->getInvoiceId()][] = $item;
			return $item;
		});

		$this->service = new InvoiceService(
			$this->invoiceMapper,
			$this->itemMapper,
			$settingsService,
			$this->createMock(ZugferdService::class),
			$this->createMock(ArchiveService::class),
			$this->createMock(DocumentStore::class),
			$this->createMock(MailService::class),
			$this->createMock(CountryService::class),
			$this->createMock(IDBConnection::class),
			$this->createMock(LoggerInterface::class),
			new NumberFormatMessage($this->l10nStub()),
			$this->l10nStub(),
			$this->audit,
			$this->companyClock('2026-12-21T10:00:00Z'),
			$this->createMock(AttachmentService::class),
			$directDebit,
			$this->createMock(\OCA\Rechnungswerk\Service\TextSnippetService::class),
		);
	}

	private function template(int $id = 7): Invoice {
		$invoice = new Invoice();
		$invoice->setId($id);
		$invoice->setOwnerUserId('alice');
		$invoice->setInvoiceType(Invoice::TYPE_RECURRING_TEMPLATE);
		$invoice->setStatus(Invoice::STATUS_DRAFT);
		$invoice->setCreatedAt(new DateTime('2026-12-01'));
		$invoice->setUpdatedAt(new DateTime('2026-12-01'));
		return $invoice;
	}

	private function sourceInvoice(): Invoice {
		$invoice = new Invoice();
		$invoice->setId(3);
		$invoice->setOwnerUserId('alice');
		$invoice->setInvoiceType(Invoice::TYPE_INVOICE);
		$invoice->setStatus(Invoice::STATUS_COMMITTED);
		$invoice->setNumber('RE-2026-0003');
		$invoice->setRecipientName('Kunde AG');
		$invoice->setRecipientCountry('DE');
		$invoice->setOrderNumber('WP-3');
		$invoice->setPaymentTermDays(14);
		$invoice->setCreatedAt(new DateTime('2026-11-01'));
		$invoice->setUpdatedAt(new DateTime('2026-11-01'));
		$item = new InvoiceItem();
		$item->setInvoiceId(3);
		$item->setName('Miete');
		$item->setQuantity('1.000');
		$item->setUnitCode(InvoiceItem::UNIT_MONTH);
		$item->setUnitPriceE4(1200000);
		$item->setTaxRateBp(1900);
		$item->setLineTotalCents(120000);
		$item->setSortOrder(0);
		$this->items[3] = [$item];
		return $invoice;
	}

	public function testEveryInvoiceEntryPointRejectsATemplateAsNotFound(): void {
		$this->current = $this->template();
		$calls = [
			fn () => $this->service->get(7),
			fn () => $this->service->updateInvoice(7, ['name' => 'x']),
			fn () => $this->service->deleteInvoice(7),
			fn () => $this->service->commit(7),
			fn () => $this->service->cancel(7, 'alice'),
			fn () => $this->service->duplicate(7, 'alice'),
			fn () => $this->service->generatePdf(7),
			fn () => $this->service->generatePreviewPdf(7),
			fn () => $this->service->sendToCustomer(7, 'a@example.test', 'Betreff', 'Text'),
			fn () => $this->service->resendToDatev(7),
			fn () => $this->service->markPaid(7),
			fn () => $this->service->markUnpaid(7),
		];

		foreach ($calls as $call) {
			try {
				$call();
				$this->fail('Template wurde durch einen Rechnungs-Einstieg akzeptiert.');
			} catch (NotFoundException) {
				$this->addToAssertionCount(1);
			}
		}
	}

	public function testTemplateCanBeCreatedReadUpdatedAndDeletedWithoutTouchingTheSource(): void {
		$source = $this->sourceInvoice();
		$this->current = $source;

		$created = $this->service->createRecurringTemplateFromInvoice(3, 'alice', ['orderNumber' => 'WP-VORLAGE']);

		$this->assertSame(Invoice::TYPE_RECURRING_TEMPLATE, $created['invoiceType']);
		$this->assertSame('WP-VORLAGE', $created['orderNumber']);
		$this->assertSame('Kunde AG', $created['recipientName']);
		$this->assertCount(1, $created['items']);
		$this->assertSame('RE-2026-0003', $source->getNumber());
		$this->assertSame(Invoice::STATUS_COMMITTED, $source->getStatus());
		$this->assertSame(3, $this->items[3][0]->getInvoiceId());

		$templateId = (int)$created['id'];
		$this->current = $this->stored[$templateId];
		$read = $this->service->getRecurringTemplate($templateId);
		$this->assertSame($templateId, $read['id']);

		$updated = $this->service->updateRecurringTemplate($templateId, ['recipientName' => 'Neuer Kunde']);
		$this->assertSame('Neuer Kunde', $updated['recipientName']);
		$this->assertSame('Kunde AG', $source->getRecipientName());

		$this->service->deleteRecurringTemplate($templateId);
		$this->assertSame(Invoice::STATUS_COMMITTED, $source->getStatus());
	}

	public function testTemplateFromInvoiceNeverCarriesSepaData(): void {
		$source = $this->sourceInvoice();
		$source->setPaymentMethod(Invoice::PAYMENT_METHOD_DIRECT_DEBIT);
		$source->setMandateId(7);
		$source->setSepaMandateRef('MANDATE-7');
		$source->setSepaDebtorIban('DE02120300000000202051');
		$source->setSepaCreditorId('DE98ZZZ09999999999');
		$source->setSepaScheme('CORE');
		$this->current = $source;

		$created = $this->service->createRecurringTemplateFromInvoice(3, 'alice', []);
		$template = $this->stored[(int)$created['id']];

		$this->assertSame(Invoice::PAYMENT_METHOD_TRANSFER, $template->getPaymentMethod());
		$this->assertNull($template->getMandateId());
		$this->assertNull($template->getSepaMandateRef());
		$this->assertNull($template->getSepaDebtorIban());
		$this->assertNull($template->getSepaCreditorId());
		$this->assertNull($template->getSepaScheme());
	}

	public function testTemplateFromCashInvoiceKeepsCash(): void {
		$source = $this->sourceInvoice();
		$source->setPaymentMethod(Invoice::PAYMENT_METHOD_CASH);
		$this->current = $source;

		$created = $this->service->createRecurringTemplateFromInvoice(3, 'alice', []);
		$template = $this->stored[(int)$created['id']];

		$this->assertSame(Invoice::PAYMENT_METHOD_CASH, $template->getPaymentMethod());
	}

	public function testPartialTemplateUpdateKeepsCashWhenPaymentMethodIsOmitted(): void {
		$template = $this->template();
		$template->setPaymentMethod(Invoice::PAYMENT_METHOD_CASH);
		$this->current = $template;
		$this->stored[7] = $template;
		$item = new InvoiceItem();
		$item->setInvoiceId(7);
		$item->setTaxRateBp(1900);
		$item->setLineTotalCents(120000);
		$this->items[7] = [$item];

		$updated = $this->service->updateRecurringTemplate(7, ['recipientName' => 'Neuer Kunde']);

		$this->assertSame(Invoice::PAYMENT_METHOD_CASH, $updated['paymentMethod']);
	}

	public function testTemplateCreationInsideOuterTransactionQueuesAudit(): void {
		$this->current = $this->sourceInvoice();
		$this->audit->expects($this->once())->method('record')
			->with(AuditEntry::CREATE, $this->isInstanceOf(Invoice::class));
		$this->audit->expects($this->never())->method('flush');

		$this->service->createRecurringTemplateFromInvoice(3, 'alice', [], null, false);
	}

	public function testTemplateFromInvoiceRequiresACommittedSource(): void {
		$source = $this->sourceInvoice();
		$source->setStatus(Invoice::STATUS_DRAFT);
		$this->current = $source;

		try {
			$this->service->createRecurringTemplateFromInvoice(3, 'alice', []);
			$this->fail('Eine Serienvorlage wurde aus einem Rechnungsentwurf erzeugt.');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::RECURRING_STATE_INVALID, $e->getErrorCode());
		}

		$this->assertSame([], $this->stored);
		$this->assertSame(Invoice::STATUS_DRAFT, $source->getStatus());
	}

	public function testTemplateFromInvoiceRechecksTheSourceOnTheLockedRow(): void {
		$seen = $this->sourceInvoice();
		$locked = $this->sourceInvoice();
		$locked->setStatus(Invoice::STATUS_DRAFT);
		$this->current = $seen;
		$this->locked = $locked;

		try {
			$this->service->createRecurringTemplateFromInvoice(3, 'alice', []);
			$this->fail('Eine zwischenzeitlich entwurfsweise gewordene Quelle wurde kopiert.');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::RECURRING_STATE_INVALID, $e->getErrorCode());
		}

		$this->assertSame([], $this->stored);
	}

	public function testTemplateFromInvoiceWithoutItemsIsRejected(): void {
		$source = $this->sourceInvoice();
		$this->items[3] = [];
		$this->current = $source;

		try {
			$this->service->createRecurringTemplateFromInvoice(3, 'alice', []);
			$this->fail('Eine Vorlage ohne Positionen wurde angelegt.');
		} catch (ValidationException) {
			$this->assertSame([], $this->stored);
		}
	}

	public function testTemplateUpdateRejectsAnExistingEmptyItemList(): void {
		$template = $this->template();
		$this->current = $template;
		$this->stored[7] = $template;
		$this->items[7] = [];

		$this->expectException(ValidationException::class);
		$this->service->updateRecurringTemplate(7, ['recipientName' => 'Neuer Kunde']);
	}

	public function testTemplateUpdateBySessionClearsKeyOwnership(): void {
		$template = $this->template();
		$template->setApiKeyId(3);
		$this->current = $template;
		$this->stored[7] = $template;
		$item = new InvoiceItem();
		$item->setInvoiceId(7);
		$item->setTaxRateBp(1900);
		$item->setLineTotalCents(120000);
		$this->items[7] = [$item];

		$this->service->updateRecurringTemplate(7, ['recipientName' => 'Neuer Kunde']);

		$this->assertNull($this->current->getApiKeyId());
	}

	public function testTemplateUpdateByCreatingKeyKeepsKeyOwnership(): void {
		$template = $this->template();
		$template->setApiKeyId(3);
		$this->current = $template;
		$this->stored[7] = $template;
		$item = new InvoiceItem();
		$item->setInvoiceId(7);
		$item->setTaxRateBp(1900);
		$item->setLineTotalCents(120000);
		$this->items[7] = [$item];

		$this->service->updateRecurringTemplate(7, ['recipientName' => 'Neuer Kunde'], 3);

		$this->assertSame(3, $this->current->getApiKeyId());
	}

	public function testTemplateCanBeCreatedFromRequestData(): void {
		$result = $this->service->createRecurringTemplate('alice', [
			'recipientName' => 'Mieter',
			'recipientCountry' => 'DE',
			'items' => [[
				'name' => 'Miete',
				'quantity' => '1',
				'unitPriceInput' => '1.200,00',
				'taxRateBp' => 1900,
			]],
		]);

		$this->assertSame(Invoice::TYPE_RECURRING_TEMPLATE, $result['invoiceType']);
		$this->assertSame(120000, $result['subtotalCents']);
		$this->assertCount(1, $result['items']);
	}
}
