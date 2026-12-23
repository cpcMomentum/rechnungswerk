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
use OCA\Rechnungswerk\Exception\AttachmentReadException;
use OCA\Rechnungswerk\Service\ArchiveService;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\CountryService;
use OCA\Rechnungswerk\Service\DocumentStore;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\MailAttachment;
use OCA\Rechnungswerk\Service\MailService;
use OCA\Rechnungswerk\Service\NumberFormatMessage;
use OCA\Rechnungswerk\Service\SettingsService;
use OCA\Rechnungswerk\Service\ZugferdService;
use OCP\IDBConnection;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/**
 * Der Kundenversand hängt die hinterlegten Anhänge mit, und zwar in
 * beiden Richtungen (Rechnung und Angebot). Ist ein Anhang nicht lesbar,
 * geht keine Mail raus (fail closed). Beim Löschen eines Entwurfs wird die
 * Anhang-Ablage mit aufgeräumt.
 */
class InvoiceServiceAttachmentSendTest extends TestCase {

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
	private AttachmentService $attachmentService;
	private AuditService $auditService;
	private InvoiceService $service;
	private IDBConnection $db;
	private LoggerInterface $logger;
	private Settings $companySettings;

	/** @var list<string> */
	private array $recorded = [];

	protected function setUp(): void {
		parent::setUp();
		$this->invoiceMapper = $this->createMock(InvoiceMapper::class);
		$this->itemMapper = $this->createMock(InvoiceItemMapper::class);
		$this->settingsService = $this->createMock(SettingsService::class);
		$this->zugferdService = $this->createMock(ZugferdService::class);
		$this->archiveService = $this->createMock(ArchiveService::class);
		$this->documentStore = $this->createMock(DocumentStore::class);
		$this->mailService = $this->createMock(MailService::class);
		$this->attachmentService = $this->createMock(AttachmentService::class);
		$this->db = $this->createMock(IDBConnection::class);
		$this->logger = $this->createMock(LoggerInterface::class);
		$this->auditService = $this->createMock(AuditService::class);
		$this->auditService->method('recordNow')->willReturnCallback(
			fn (string $action): mixed => $this->recorded[] = $action
		);

		$this->companySettings = new Settings();
		$this->companySettings->setOwnerUserId('__company__');
		$this->companySettings->setCompanyName('Muster GmbH');
		$this->settingsService->method('getCompany')->willReturn($this->companySettings);
		$this->settingsService->method('getSmtpConfig')->willReturn(null);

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
			$this->attachmentService,
			$this->createMock(\OCA\Rechnungswerk\Service\DirectDebitService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\TextSnippetService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\EntitlementService::class),
		);
	}

	private function committedInvoice(): Invoice {
		$invoice = new Invoice();
		$invoice->setId(7);
		$invoice->setNumber('RE-2026-0007');
		$invoice->setInvoiceType(Invoice::TYPE_INVOICE);
		$invoice->setStatus(Invoice::STATUS_COMMITTED);
		$invoice->setRecipientName('Kunde AG');
		$invoice->setRecipientEmail('kunde@example.com');
		$invoice->setCommittedAt(new DateTime('2026-08-08'));
		$invoice->setDocumentFileName('RE-2026-0007.pdf');
		$invoice->setDocumentSha256(hash('sha256', self::FROZEN));
		$invoice->setDocumentFrozenAt(new DateTime('2026-08-08'));
		$this->invoiceMapper->method('findOne')->willReturn($invoice);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		return $invoice;
	}

	private function committedQuote(): Invoice {
		$quote = new Invoice();
		$quote->setId(9);
		$quote->setNumber('AN-2026-0001');
		$quote->setInvoiceType(Invoice::TYPE_QUOTE);
		$quote->setStatus(Invoice::STATUS_COMMITTED);
		$quote->setRecipientName('Kunde AG');
		$quote->setRecipientEmail('kunde@example.com');
		$this->invoiceMapper->method('findOne')->willReturn($quote);
		$item = new InvoiceItem();
		$item->setName('Beratung');
		$this->itemMapper->method('findByInvoice')->willReturn([$item]);
		$this->zugferdService->method('generateQuotePdf')->willReturn('%PDF-1.7 Angebot');
		return $quote;
	}

	public function testSendToCustomerPassesAttachmentsToTheMailAndReturnsTheirNames(): void {
		$invoice = $this->committedInvoice();
		$attachments = [
			new MailAttachment('Nachweis.pdf', 'application/pdf', 'PDFINHALT'),
			new MailAttachment('foto.png', 'image/png', 'PNGINHALT'),
		];
		$this->attachmentService->expects($this->once())
			->method('forMail')
			->with($invoice, 'RE-2026-0007.pdf')
			->willReturn($attachments);
		$this->mailService->expects($this->once())
			->method('sendInvoicePdf')
			->with(
				'kunde@example.com',
				'Betreff',
				'Text',
				self::FROZEN,
				'RE-2026-0007.pdf',
				$this->companySettings,
				null,
				$attachments,
			)
			->willReturn(null);

		$names = $this->service->sendToCustomer(7, 'kunde@example.com', 'Betreff', 'Text');

		$this->assertSame(['Nachweis.pdf', 'foto.png'], $names);
		$this->assertContains(AuditEntry::SEND, $this->recorded);
	}

	public function testSendToCustomerSendsNothingWhenAnAttachmentIsUnreadable(): void {
		$this->committedInvoice();
		$this->attachmentService->method('forMail')->willThrowException(
			new AttachmentReadException('Ein Anhang konnte nicht gelesen werden. Es wurde nichts versendet.')
		);
		$this->mailService->expects($this->never())->method('sendInvoicePdf');

		try {
			$this->service->sendToCustomer(7, 'kunde@example.com', 'Betreff', 'Text');
			$this->fail('Fail-closed hat nicht gegriffen');
		} catch (AttachmentReadException $e) {
			$this->assertSame('Ein Anhang konnte nicht gelesen werden. Es wurde nichts versendet.', $e->getMessage());
		}
		$this->assertNotContains(AuditEntry::SEND, $this->recorded);
	}

	public function testSendQuoteToCustomerPassesAttachmentsToTheMail(): void {
		$quote = $this->committedQuote();
		$attachments = [new MailAttachment('Angebot-AN-2026-0001.pdf', 'application/pdf', 'X')];
		$this->attachmentService->expects($this->once())
			->method('forMail')
			->with($quote, 'Angebot-AN-2026-0001.pdf')
			->willReturn($attachments);
		$this->mailService->expects($this->once())
			->method('sendInvoicePdf')
			->with(
				'kunde@example.com',
				'Betreff',
				'Text',
				'%PDF-1.7 Angebot',
				'Angebot-AN-2026-0001.pdf',
				$this->companySettings,
				null,
				$attachments,
			);

		$names = $this->service->sendQuoteToCustomer(9, 'kunde@example.com', 'Betreff', 'Text');

		$this->assertSame(['Angebot-AN-2026-0001.pdf'], $names);
	}

	public function testDeleteRemovesTheAttachmentFolderAfterTheCommit(): void {
		$invoice = new Invoice();
		$invoice->setId(7);
		$invoice->setInvoiceType(Invoice::TYPE_INVOICE);
		$invoice->setStatus(Invoice::STATUS_DRAFT);
		$this->invoiceMapper->method('findOne')->willReturn($invoice);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($invoice);
		$this->db->expects($this->never())->method('rollBack');
		$this->attachmentService->expects($this->once())->method('removeAll')->with($invoice);

		$this->service->delete(7);
	}

	public function testDeleteSurvivesAFailingAttachmentCleanup(): void {
		$invoice = new Invoice();
		$invoice->setId(7);
		$invoice->setInvoiceType(Invoice::TYPE_INVOICE);
		$invoice->setStatus(Invoice::STATUS_DRAFT);
		$this->invoiceMapper->method('findOne')->willReturn($invoice);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($invoice);
		$this->attachmentService->method('removeAll')->willThrowException(new \RuntimeException('storage down'));
		$this->logger->expects($this->once())->method('warning');

		$this->service->delete(7);
		$this->addToAssertionCount(1);
	}
}