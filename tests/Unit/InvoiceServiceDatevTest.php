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
use OCA\Rechnungswerk\Service\ArchiveService;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\CountryService;
use OCA\Rechnungswerk\Service\DocumentStore;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\MailService;
use OCA\Rechnungswerk\Service\NumberFormatMessage;
use OCA\Rechnungswerk\Service\SettingsService;
use OCA\Rechnungswerk\Service\ZugferdService;
use OCP\IDBConnection;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/** DATEV-Versand-Status bei Festschreiben und manueller Nachversand per Knopf. */
class InvoiceServiceDatevTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private const FROZEN = '%PDF-1.7 eingefrorener Beleg';

	private InvoiceMapper $invoiceMapper;
	private InvoiceItemMapper $itemMapper;
	private SettingsService $settingsService;
	private ZugferdService $zugferdService;
	private ArchiveService $archiveService;
	private DocumentStore $documentStore;
	private MailService $mailService;
	private AuditService $auditService;
	private InvoiceService $service;
	private IDBConnection $db;
	private LoggerInterface $logger;
	private Settings $companySettings;
	private bool $settingsThrowAfterFirst = false;
	private bool $failSecondUpdate = false;
	private int $getCompanyCalls = 0;
	private int $updateCalls = 0;

	/** @var list<string> */
	private array $recorded = [];

	private Invoice $current;

	protected function setUp(): void {
		parent::setUp();
		$this->invoiceMapper = $this->createMock(InvoiceMapper::class);
		$this->itemMapper = $this->createMock(InvoiceItemMapper::class);
		$this->settingsService = $this->createMock(SettingsService::class);
		$this->zugferdService = $this->createMock(ZugferdService::class);
		$this->archiveService = $this->createMock(ArchiveService::class);
		$this->documentStore = $this->createMock(DocumentStore::class);
		$this->mailService = $this->createMock(MailService::class);
		$this->db = $this->createMock(IDBConnection::class);
		$this->logger = $this->createMock(LoggerInterface::class);
		$this->auditService = $this->createMock(AuditService::class);
		$this->auditService->method('recordNow')->willReturnCallback(
			fn (string $action): mixed => $this->recorded[] = $action
		);

		$this->companySettings = $this->settings();
		$this->settingsService->method('getCompany')->willReturnCallback(function (): Settings {
			if ($this->settingsThrowAfterFirst && ++$this->getCompanyCalls > 1) {
				throw new \Exception('DB down');
			}
			return $this->companySettings;
		});
		$this->settingsService->method('reserveNextNumber')->willReturn('RE-2026-0007');
		$this->invoiceMapper->method('update')->willReturnCallback(function (Invoice $i): Invoice {
			if ($this->failSecondUpdate && ++$this->updateCalls > 1) {
				throw new \Exception('DB down');
			}
			return $i;
		});

		$this->service = new InvoiceService(
			$this->invoiceMapper,
			$this->itemMapper,
			$this->settingsService,
			$this->zugferdService,
			$this->archiveService,
			$this->documentStore,
			$this->mailService,
			$this->createMock(CountryService::class),
			$this->db,
			$this->logger,
			new NumberFormatMessage($this->l10nStub()),
			$this->l10nStub(),
			$this->auditService,
			$this->companyClock(),
		);
	}

	private function settings(int $autoSend = 1, ?string $uploadMail = 'datev@example.com'): Settings {
		$settings = new Settings();
		$settings->setOwnerUserId('__company__');
		$settings->setCompanyName('Muster GmbH');
		$settings->setFileNameFormat('{nummer}');
		$settings->setDatevAutoSend($autoSend);
		$settings->setDatevUploadMail($uploadMail);
		$settings->setSmallBusiness(0);
		return $settings;
	}

	private function invoice(?string $datevStatus = null, string $status = Invoice::STATUS_COMMITTED, string $type = Invoice::TYPE_INVOICE): Invoice {
		$invoice = new Invoice();
		$invoice->setId(7);
		$invoice->setNumber('RE-2026-0007');
		$invoice->setInvoiceType($type);
		$invoice->setStatus($status);
		$invoice->setRecipientName('Kunde AG');
		$invoice->setCommittedAt(new DateTime('2026-08-08'));
		$invoice->setDocumentFileName('RE-2026-0007.pdf');
		$invoice->setDocumentSha256(hash('sha256', self::FROZEN));
		$invoice->setDocumentFrozenAt(new DateTime('2026-08-08'));
		if ($datevStatus !== null) {
			$invoice->setDatevStatus($datevStatus);
		}
		return $invoice;
	}

	private function draftForCommit(): Invoice {
		$draft = $this->invoice();
		$draft->setStatus(Invoice::STATUS_DRAFT);
		$draft->setNumber(null);
		$draft->setDocumentFileName(null);
		$draft->setDocumentSha256(null);
		$draft->setDocumentFrozenAt(null);
		$this->current = $draft;

		$item = new InvoiceItem();
		$item->setName('Beratung');
		$item->setQuantity('1');
		$item->setUnitPriceE4(1000000);
		$item->setTaxRateBp(1900);
		$item->setLineTotalCents(10000);

		$this->invoiceMapper->method('findOne')->willReturn($draft);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($draft);
		$this->itemMapper->method('findByInvoice')->willReturn([$item]);
		$this->documentStore->method('has')->willReturn(true);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->zugferdService->method('isDocumentOf')->willReturn(true);
		return $draft;
	}

	// --- Auto-Versand beim Festschreiben -----------------------------------

	public function testAFailedAutoSendMarksTheInvoiceAsSendFailed(): void {
		$draft = $this->draftForCommit();
		$this->mailService->method('sendInvoicePdf')->willThrowException(new \Exception('SMTP down'));

		$result = $this->service->commit(7);

		$this->assertNull($result['datevMailSent']);
		$this->assertSame(Invoice::DATEV_SEND_FAILED, $draft->getDatevStatus());
		$this->assertNotNull($draft->getDatevStatusAt());
		$this->assertContains(AuditEntry::DATEV_SEND_FAILED, $this->recorded);
	}

	public function testASuccessfulAutoSendMarksTheInvoiceAsPending(): void {
		$draft = $this->draftForCommit();
		$this->mailService->method('sendInvoicePdf')->willReturn('msg-1');

		$result = $this->service->commit(7);

		$this->assertTrue($result['datevMailSent']);
		$this->assertSame(Invoice::DATEV_PENDING, $draft->getDatevStatus());
		$this->assertSame('msg-1', $draft->getDatevMessageId());
		$this->assertContains(AuditEntry::DATEV_SEND, $this->recorded);
	}

	public function testWithAutoSendOffNothingIsSentAndNoStatusAppears(): void {
		$this->companySettings->setDatevAutoSend(0);
		$draft = $this->draftForCommit();
		$this->mailService->expects($this->never())->method('sendInvoicePdf');

		$result = $this->service->commit(7);

		$this->assertFalse($result['datevMailSent']);
		$this->assertNull($draft->getDatevStatus());
	}

	public function testAThrowingSettingsReadDoesNotBreakTheCommit(): void {
		$draft = $this->draftForCommit();
		$this->mailService->expects($this->never())->method('sendInvoicePdf');
		$this->settingsThrowAfterFirst = true;

		$result = $this->service->commit(7);

		$this->assertNull($result['datevMailSent']);
		$this->assertSame(Invoice::STATUS_COMMITTED, $draft->getStatus());
	}

	// --- Manueller Nachversand ----------------------------------------------

	public function testResendSendsAnInvoiceWithoutDatevStatus(): void {
		$this->resendFixture($this->invoice());
		$this->mailService->method('sendInvoicePdf')->willReturn('msg-9');

		$sent = $this->service->resendToDatev(7);

		$this->assertTrue($sent);
		$this->assertSame(Invoice::DATEV_PENDING, $this->current->getDatevStatus());
		$this->assertSame('msg-9', $this->current->getDatevMessageId());
		$this->assertContains(AuditEntry::DATEV_SEND, $this->recorded);
	}

	public function testResendSendsAfterAFailedAutoSend(): void {
		$this->resendFixture($this->invoice(Invoice::DATEV_SEND_FAILED));
		$this->mailService->method('sendInvoicePdf')->willReturn('msg-9');

		$this->assertTrue($this->service->resendToDatev(7));
		$this->assertSame(Invoice::DATEV_PENDING, $this->current->getDatevStatus());
	}

	public function testResendSendsWhenTheAnswerNeedsChecking(): void {
		$this->resendFixture($this->invoice(Invoice::DATEV_UNKNOWN));
		$this->mailService->method('sendInvoicePdf')->willReturn('msg-9');

		$this->assertTrue($this->service->resendToDatev(7));
		$this->assertSame(Invoice::DATEV_PENDING, $this->current->getDatevStatus());
	}

	public function testResendSendsACancellation(): void {
		$this->resendFixture($this->invoice(Invoice::DATEV_SEND_FAILED, type: Invoice::TYPE_CANCELLATION));
		$this->mailService->method('sendInvoicePdf')->willReturn('msg-9');

		$this->assertTrue($this->service->resendToDatev(7));
		$this->assertSame(Invoice::DATEV_PENDING, $this->current->getDatevStatus());
	}

	public function testResendRejectsAPendingInvoice(): void {
		$this->resendFixture($this->invoice(Invoice::DATEV_PENDING));
		$this->mailService->expects($this->never())->method('sendInvoicePdf');

		try {
			$this->service->resendToDatev(7);
			$this->fail('Illegally accepted a pending invoice.');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::INVOICE_STATE_INVALID, $e->getErrorCode());
		}
	}

	public function testResendRejectsAConfirmedInvoice(): void {
		$this->resendFixture($this->invoice(Invoice::DATEV_CONFIRMED));
		$this->mailService->expects($this->never())->method('sendInvoicePdf');

		try {
			$this->service->resendToDatev(7);
			$this->fail('Illegally accepted a confirmed invoice.');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::INVOICE_STATE_INVALID, $e->getErrorCode());
		}
	}

	public function testResendRejectsADraft(): void {
		$this->resendFixture($this->invoice(null, status: Invoice::STATUS_DRAFT));

		try {
			$this->service->resendToDatev(7);
			$this->fail('Illegally accepted a draft.');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::INVOICE_NOT_COMMITTED, $e->getErrorCode());
		}
	}

	public function testResendRejectsAQuoteLikeAMissingInvoice(): void {
		$this->resendFixture($this->invoice(null, type: Invoice::TYPE_QUOTE));

		$this->expectException(NotFoundException::class);
		$this->service->resendToDatev(7);
	}

	public function testResendRejectsWithoutAnUploadAddress(): void {
		$this->companySettings->setDatevUploadMail(null);
		$this->resendFixture($this->invoice(Invoice::DATEV_SEND_FAILED));

		$this->expectException(ValidationException::class);
		$this->service->resendToDatev(7);
	}

	public function testResendMailFailureSetsSendFailedAndReportsIt(): void {
		$this->resendFixture($this->invoice(Invoice::DATEV_SEND_FAILED));
		$this->mailService->method('sendInvoicePdf')->willThrowException(new \Exception('SMTP down'));

		$sent = $this->service->resendToDatev(7);

		$this->assertFalse($sent);
		$this->assertSame(Invoice::DATEV_SEND_FAILED, $this->current->getDatevStatus());
		$this->assertContains(AuditEntry::DATEV_SEND_FAILED, $this->recorded);
	}

	public function testResendIsRejectedWhenTheLockedRowIsAlreadyPending(): void {
		$this->resendFixture($this->invoice(Invoice::DATEV_SEND_FAILED), $this->invoice(Invoice::DATEV_PENDING));
		$this->mailService->expects($this->never())->method('sendInvoicePdf');

		try {
			$this->service->resendToDatev(7);
			$this->fail('Illegally accepted a resend against a locked pending row.');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::INVOICE_STATE_INVALID, $e->getErrorCode());
		}
	}

	public function testAFailedStatusWriteAfterTheMailStillBlocksResending(): void {
		$this->resendFixture($this->invoice(Invoice::DATEV_SEND_FAILED));
		$this->mailService->method('sendInvoicePdf')->willReturn('msg-9');
		$this->failSecondUpdate = true;

		$this->assertTrue($this->service->resendToDatev(7));
		$this->assertSame(Invoice::DATEV_PENDING, $this->current->getDatevStatus());

		try {
			$this->service->resendToDatev(7);
			$this->fail('Illegally accepted a resend after the mail went out.');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::INVOICE_STATE_INVALID, $e->getErrorCode());
		}
	}

	private function resendFixture(Invoice $invoice, ?Invoice $lockedRow = null): void {
		$this->current = $invoice;
		$this->invoiceMapper->method('findOne')->willReturn($invoice);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($lockedRow ?? $invoice);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
	}
}
