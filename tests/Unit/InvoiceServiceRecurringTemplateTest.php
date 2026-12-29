<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\Customer;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItem;
use OCA\Rechnungswerk\Db\InvoiceItemMapper;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Recurring;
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
use OCA\Rechnungswerk\Service\RecurringDraft;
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
	private AttachmentService&MockObject $attachments;
	private InvoiceService $service;
	private bool $mandateUsable = true;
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
		$directDebit->method('carryOver')->willReturnCallback(function (Invoice $from, Invoice $to): ?string {
			if (!$this->mandateUsable) {
				$to->setPaymentMethod(Invoice::PAYMENT_METHOD_TRANSFER);
				return DirectDebitService::WARNING_DIRECT_DEBIT_RESET;
			}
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

		$this->attachments = $this->createMock(AttachmentService::class);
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
			$this->attachments,
			$directDebit,
			$this->createMock(\OCA\Rechnungswerk\Service\TextSnippetService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\EntitlementService::class),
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

	private function series(): Recurring {
		$series = new Recurring();
		$series->setId(9);
		$series->setOwnerUserId('bob');
		$series->setTemplateId(7);
		return $series;
	}

	private function draft(Invoice $template, ?Customer $customer = null): Invoice {
		$this->current = $template;
		return $this->service->createFromRecurringTemplate(
			$this->series(), $customer, static fn (string $text): string => str_replace('{leistungsmonat}', 'März', $text),
			new DateTime('2026-03-01'), new DateTime('2026-03-31'),
		)->invoice;
	}

	private function filledTemplate(): Invoice {
		$template = $this->template();
		$template->setApiKeyId(5);
		$template->setRecipientName('Alt GmbH');
		$template->setRecipientAddress('Alte Straße 1');
		$template->setRecipientPostalCode('10115');
		$template->setRecipientCity('Berlin');
		$template->setRecipientCountry('DE');
		$template->setRecipientEmail('alt@example.test');
		$template->setRecipientVatId('DE111');
		$template->setGreeting('Leistungen im {leistungsmonat}');
		$template->setExtraText('Danke für {leistungsmonat}');
		$template->setPerformanceDate(new DateTime('2025-01-01'));
		$item = new InvoiceItem();
		$item->setInvoiceId(7);
		$item->setName('Miete {leistungsmonat}');
		$item->setDescription('Zeitraum {leistungsmonat}');
		$item->setQuantity('1.000');
		$item->setUnitPriceE4(1200000);
		$item->setTaxRateBp(1900);
		$item->setLineTotalCents(12000);
		$item->setSortOrder(0);
		$this->items[7] = [$item];
		return $template;
	}

	public function testAGeneratedDraftIsAnOrdinaryInvoiceOfTheSeriesOwner(): void {
		$draft = $this->draft($this->filledTemplate());

		$this->assertSame(Invoice::TYPE_INVOICE, $draft->getInvoiceType());
		$this->assertSame(Invoice::STATUS_DRAFT, $draft->getStatus());
		$this->assertSame('bob', $draft->getOwnerUserId());
		$this->assertSame(9, $draft->getRecurringId());
		$this->assertNull($draft->getApiKeyId());
		$this->assertNull($draft->getNumber());
		$this->assertSame(14280, $draft->getTotalCents());
	}

	public function testAGeneratedDraftCarriesItsOwnPeriodAndRenderedTexts(): void {
		$template = $this->filledTemplate();
		$draft = $this->draft($template);

		$this->assertNull($draft->getPerformanceDate());
		$this->assertSame('2026-03-01', $draft->getPerformancePeriodStart()?->format('Y-m-d'));
		$this->assertSame('2026-03-31', $draft->getPerformancePeriodEnd()?->format('Y-m-d'));
		$this->assertSame('Leistungen im März', $draft->getGreeting());
		$this->assertSame('Danke für März', $draft->getExtraText());
		$line = $this->items[$draft->getId()][0];
		$this->assertSame('Miete März', $line->getName());
		$this->assertSame('Zeitraum März', $line->getDescription());
		$this->assertSame('Miete {leistungsmonat}', $this->items[7][0]->getName());
		$this->assertSame('Leistungen im {leistungsmonat}', $template->getGreeting());
	}

	public function testAGeneratedDraftGetsTheFilesOfTheTemplate(): void {
		$template = $this->filledTemplate();
		$copies = [];
		$this->attachments->method('copyAll')->willReturnCallback(function (Invoice $from, Invoice $to) use (&$copies): void {
			$copies[] = [$from->getId(), $to->getId()];
		});

		$draft = $this->draft($template);

		$this->assertSame([[7, $draft->getId()]], $copies);
	}

	public function testWithoutItsFilesADraftIsNotKept(): void {
		$template = $this->filledTemplate();
		$this->attachments->method('copyAll')->willThrowException(new \RuntimeException('Platte voll'));
		$this->attachments->expects($this->once())->method('removeAll')->with($this->callback(static fn (Invoice $i): bool => $i->getId() === 100));

		$this->expectException(\RuntimeException::class);
		$this->draft($template);
	}

	public function testAGeneratedDraftTakesTheCurrentCustomerData(): void {
		$customer = new Customer();
		$customer->setName('Neu GmbH');
		$customer->setCustomerNumber('K-7');
		$customer->setAddress('Neue Straße 2');
		$customer->setPostalCode('20095');
		$customer->setCity('Hamburg');
		$customer->setCountry('AT');

		$draft = $this->draft($this->filledTemplate(), $customer);

		$this->assertSame('Neu GmbH', $draft->getRecipientName());
		$this->assertSame('K-7', $draft->getRecipientCustomerNumber());
		$this->assertSame('Neue Straße 2', $draft->getRecipientAddress());
		$this->assertSame('20095', $draft->getRecipientPostalCode());
		$this->assertSame('Hamburg', $draft->getRecipientCity());
		$this->assertSame('AT', $draft->getRecipientCountry());
		$this->assertSame('alt@example.test', $draft->getRecipientEmail());
		$this->assertSame('DE111', $draft->getRecipientVatId());
	}

	public function testACustomerWithoutAnAddressKeepsTheTemplateAddress(): void {
		$customer = new Customer();
		$customer->setName('Neu GmbH');
		$customer->setCountry('DE');

		$draft = $this->draft($this->filledTemplate(), $customer);

		$this->assertSame('Neu GmbH', $draft->getRecipientName());
		$this->assertSame('Alte Straße 1', $draft->getRecipientAddress());
		$this->assertSame('Berlin', $draft->getRecipientCity());
	}

	public function testSwitchingTheCustomerDropsTheRecipientDataOfThePreviousOne(): void {
		$template = $this->filledTemplate();
		$template->setCustomerId(5);
		$this->current = $template;

		$this->service->updateRecurringTemplate(7, ['customerId' => 6, 'recipientName' => 'Neu']);

		$this->assertSame('Neu', $template->getRecipientName());
		$this->assertNull($template->getRecipientEmail());
		$this->assertNull($template->getRecipientVatId());
		$this->assertNull($template->getRecipientAddress());
	}

	public function testKeepingTheCustomerKeepsTheRecipientData(): void {
		$template = $this->filledTemplate();
		$template->setCustomerId(5);
		$this->current = $template;

		$this->service->updateRecurringTemplate(7, ['customerId' => 5, 'greeting' => 'Hallo']);

		$this->assertSame('alt@example.test', $template->getRecipientEmail());
	}

	public function testATemplateFromAnInvoiceOfAnotherCustomerTakesNoneOfItsRecipientData(): void {
		$source = $this->sourceInvoice();
		$source->setCustomerId(5);
		$source->setRecipientEmail('alt@example.test');
		$this->current = $source;

		$this->service->createRecurringTemplateFromInvoice(3, 'alice', ['customerId' => 6]);
		$other = end($this->stored);
		$this->service->createRecurringTemplateFromInvoice(3, 'alice', ['customerId' => 5]);
		$same = end($this->stored);

		$this->assertNull($other->getRecipientEmail());
		$this->assertNull($other->getRecipientName());
		$this->assertSame('alt@example.test', $same->getRecipientEmail());
	}

	public function testANameThatGrowsWhenRenderedStillFitsItsColumn(): void {
		$template = $this->filledTemplate();
		$this->items[7][0]->setName(str_repeat('ä', 239) . '{leistungsmonat}');
		$this->current = $template;

		$draft = $this->service->createFromRecurringTemplate(
			$this->series(), null, static fn (string $text): string => str_replace('{leistungsmonat}', str_repeat('ü', 20), $text),
			new DateTime('2026-03-01'), new DateTime('2026-03-31'),
		)->invoice;

		$this->assertSame(255, mb_strlen((string)$this->items[$draft->getId()][0]->getName()));
	}

	public function testOnlyATemplateCanBecomeASeriesDraft(): void {
		$this->expectException(NotFoundException::class);
		$this->draft($this->sourceInvoice());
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

	private function directDebit(Invoice $invoice): Invoice {
		$invoice->setPaymentMethod(Invoice::PAYMENT_METHOD_DIRECT_DEBIT);
		$invoice->setMandateId(7);
		$invoice->setSepaMandateRef('MANDATE-7');
		return $invoice;
	}

	public function testATemplateFromADirectDebitInvoiceKeepsItsMandate(): void {
		$this->current = $this->directDebit($this->sourceInvoice());

		$created = $this->service->createRecurringTemplateFromInvoice(3, 'alice', []);
		$template = $this->stored[(int)$created['id']];

		$this->assertSame([Invoice::PAYMENT_METHOD_DIRECT_DEBIT, 7], [$template->getPaymentMethod(), $template->getMandateId()]);
		$this->assertSame([], $created['warnings']);
	}

	public function testATemplateFromAnInvoiceWithAnUnusableMandateSaysThatItFellBack(): void {
		$this->mandateUsable = false;
		$this->current = $this->directDebit($this->sourceInvoice());

		$this->assertSame(['DIRECT_DEBIT_RESET_TO_TRANSFER'], $this->service->createRecurringTemplateFromInvoice(3, 'alice', [])['warnings']);
		$this->assertSame([], $this->service->createRecurringTemplateFromInvoice(3, 'alice', ['paymentMethod' => 'transfer'])['warnings']);
	}

	public function testAGeneratedDraftCollectsWithTheMandateOrSaysThatItCannot(): void {
		$this->current = $this->directDebit($this->filledTemplate());
		$create = fn (): RecurringDraft => $this->service->createFromRecurringTemplate(
			$this->series(), null, static fn (string $text): string => $text, new DateTime('2026-03-01'), new DateTime('2026-03-31'),
		);

		$usable = $create();
		$this->mandateUsable = false;
		$reset = $create();

		$this->assertSame([Invoice::PAYMENT_METHOD_DIRECT_DEBIT, 7, false], [$usable->invoice->getPaymentMethod(), $usable->invoice->getMandateId(), $usable->directDebitReset]);
		$this->assertSame([Invoice::PAYMENT_METHOD_TRANSFER, true], [$reset->invoice->getPaymentMethod(), $reset->directDebitReset]);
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
