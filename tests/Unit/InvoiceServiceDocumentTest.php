<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItem;
use OCA\Rechnungswerk\Db\InvoiceItemMapper;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\AttachmentService;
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

/**
 * #181, Schritt 2: die Ausgabewege liefern den eingefrorenen Beleg.
 *
 * Bewusst OHNE Mailserver. Am Versand selbst hat sich nichts geändert; neu ist
 * allein, woher Inhalt und Dateiname kommen. Genau das wird hier festgehalten —
 * ein echter SMTP-Test würde prüfen, ob Nextcloud Mails verschickt, und das war
 * nie die Frage.
 */
class InvoiceServiceDocumentTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private const FROZEN = '%PDF-1.7 eingefrorener Beleg';
	private const RENDERED = '%PDF-1.7 frisch gerendert';

	private InvoiceMapper $invoiceMapper;
	private InvoiceItemMapper $itemMapper;
	private SettingsService $settingsService;
	private ZugferdService $zugferdService;
	private ArchiveService $archiveService;
	private DocumentStore $documentStore;
	private MailService $mailService;
	private IDBConnection $db;
	private LoggerInterface $logger;
	private InvoiceService $service;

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

		$settings = new Settings();
		$settings->setOwnerUserId('__company__');
		$settings->setCompanyName('Muster GmbH');
		$settings->setVatId('DE123456789');
		$settings->setFileNameFormat('{nummer}');
		$this->settingsService->method('getCompany')->willReturn($settings);
		$this->zugferdService->method('generatePdf')->willReturn(self::RENDERED);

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
			$this->createMock(AuditService::class),
			$this->companyClock(),
			$this->createMock(AttachmentService::class),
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
		$invoice->setCommittedAt(new DateTime('2026-08-08'));
		$invoice->setDocumentFileName('RE-2026-0007.pdf');
		$invoice->setDocumentSha256(hash('sha256', self::FROZEN));
		$invoice->setDocumentFrozenAt(new DateTime('2026-08-08'));
		return $invoice;
	}

	/** Der Kunde bekommt exakt den eingefrorenen Beleg, nicht eine Neuerzeugung. */
	public function testCustomerMailCarriesTheFrozenDocument(): void {
		$invoice = $this->committedInvoice();
		$this->invoiceMapper->method('findOne')->willReturn($invoice);
		$this->documentStore->method('read')->willReturn(self::FROZEN);

		$this->mailService->expects($this->once())
			->method('sendInvoicePdf')
			->with(
				'kunde@example.com',
				'Ihre Rechnung',
				'Anbei.',
				self::FROZEN,
				'RE-2026-0007.pdf',
				$this->anything(),
				$this->anything(),
			);

		$this->service->sendToCustomer(7, 'kunde@example.com', 'Ihre Rechnung', 'Anbei.');
	}

	/**
	 * Ohne eingefrorenen Beleg (Rechnungen von vor dieser Änderung) wird
	 * erzeugt, statt den Versand scheitern zu lassen.
	 */
	public function testCustomerMailFallsBackToRenderingWhenNothingIsFrozen(): void {
		$invoice = $this->committedInvoice();
		$invoice->setDocumentFileName(null);
		$invoice->setDocumentSha256(null);
		$invoice->setDocumentFrozenAt(null);
		$this->invoiceMapper->method('findOne')->willReturn($invoice);
		$this->documentStore->method('read')->willReturn(null);

		$this->mailService->expects($this->once())
			->method('sendInvoicePdf')
			->with(
				$this->anything(),
				$this->anything(),
				$this->anything(),
				self::RENDERED,
				'RE-2026-0007.pdf',
				$this->anything(),
				$this->anything(),
			);

		$this->service->sendToCustomer(7, 'kunde@example.com', 'Betreff', 'Text');
	}

	/**
	 * DATEV-Übergabe und Ablage nehmen beim Festschreiben denselben Beleg.
	 * Beide sind privat und nur über commit() erreichbar — deshalb der Umweg
	 * über die Mapper-Attrappen statt künstlicher Sichtbarkeit im
	 * Produktivcode oder eines Zugriffs per Reflection.
	 */
	public function testDatevAndArchiveCarryTheSameFrozenDocument(): void {
		$draft = $this->committedInvoice();
		$draft->setStatus(Invoice::STATUS_DRAFT);
		$draft->setNumber(null);
		$draft->setDocumentFileName(null);
		$draft->setDocumentSha256(null);
		$draft->setDocumentFrozenAt(null);

		$item = new InvoiceItem();
		$item->setName('Beratung');
		$item->setQuantity('1');
		$item->setUnitPriceE4(1000000);
		$item->setTaxRateBp(1900);
		$item->setLineTotalCents(10000);

		$settings = new Settings();
		$settings->setOwnerUserId('__company__');
		$settings->setCompanyName('Muster GmbH');
		$settings->setFileNameFormat('{nummer}');
		$settings->setDatevAutoSend(1);
		$settings->setDatevUploadMail('datev@example.com');
		$settings->setSmallBusiness(0);
		// Ablage einschalten: seit der Vorpruefung wird ArchiveService bei
		// abgeschalteter Ablage gar nicht mehr aufgerufen, der Test pruefte
		// sonst nichts.
		$settings->setArchiveEnabled(1);
		$settings->setArchiveFolderId(42);

		$settingsService = $this->createMock(SettingsService::class);
		$settingsService->method('getCompany')->willReturn($settings);
		$settingsService->method('reserveNextNumber')->willReturn('RE-2026-0007');

		$this->invoiceMapper->method('findOne')->willReturn($draft);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($draft);
		$this->invoiceMapper->method('update')->willReturnArgument(0);
		$this->itemMapper->method('findByInvoice')->willReturn([$item]);
		// Der Beleg ist beim Versand bereits eingefroren.
		$this->documentStore->method('has')->willReturn(true);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->zugferdService->method('isDocumentOf')->willReturn(true);

		$service = new InvoiceService(
			$this->invoiceMapper,
			$this->itemMapper,
			$settingsService,
			$this->zugferdService,
			$this->archiveService,
			$this->documentStore,
			$this->mailService,
			$this->createMock(CountryService::class),
			$this->db,
			$this->createMock(LoggerInterface::class),
			new NumberFormatMessage($this->l10nStub()),
			$this->l10nStub(),
			$this->createMock(AuditService::class),
			$this->companyClock(),
			$this->createMock(AttachmentService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\DirectDebitService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\TextSnippetService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\EntitlementService::class),
		);

		// Dieselbe Datei geht auch in die Ablage — hier mitgeprueft, statt eine
		// private Methode per Reflection anzufassen.
		$this->archiveService->expects($this->once())
			->method('maybeArchive')
			->with(
				$this->anything(),
				$this->anything(),
				$this->anything(),
				$this->anything(),
				$this->anything(),
				['filename' => 'RE-2026-0007.pdf', 'content' => self::FROZEN],
			);

		$this->mailService->expects($this->once())
			->method('sendInvoicePdf')
			->with(
				'datev@example.com',
				$this->anything(),
				$this->anything(),
				self::FROZEN,
				'RE-2026-0007.pdf',
				$this->anything(),
				$this->anything(),
			);

		$service->commit(7);
	}

	/** Ein regulär beim Festschreiben eingefrorener Beleg ist nicht nachgezogen. */
	public function testFreezingAtCommitTimeIsNotMarkedAsBackfilled(): void {
		$invoice = $this->committedInvoice();
		$invoice->setDocumentSha256(null);
		$invoice->setDocumentFileName(null);
		$invoice->setDocumentFrozenAt(null);
		$this->documentStore->method('read')->willReturn(null);
		$this->documentStore->method('freeze')->willReturn(hash('sha256', self::RENDERED));
		$this->invoiceMapper->expects($this->once())->method('update');

		$this->assertTrue($this->service->freezeDocument($invoice));
		$this->assertSame(0, $invoice->getDocumentBackfilled());
		$this->assertSame(hash('sha256', self::RENDERED), $invoice->getDocumentSha256());
		$this->assertNotNull($invoice->getDocumentFrozenAt());
	}

	/** Der Nachzieh-Lauf (#181, Schritt 3) kennzeichnet den Beleg als nachträglich erzeugt. */
	public function testBackfillMarksTheDocumentAsRegeneratedLater(): void {
		$invoice = $this->committedInvoice();
		$invoice->setDocumentSha256(null);
		$invoice->setDocumentFileName(null);
		$invoice->setDocumentFrozenAt(null);
		$this->documentStore->method('read')->willReturn(null);
		$this->documentStore->method('freeze')->willReturn(hash('sha256', self::RENDERED));

		$this->assertTrue($this->service->freezeDocument($invoice, true));
		$this->assertSame(1, $invoice->getDocumentBackfilled());
		$this->assertSame('RE-2026-0007.pdf', $invoice->getDocumentFileName());
	}

	/**
	 * Liegt die Datei, fehlen aber die Angaben am Datensatz — die Ablage gelang,
	 * das Update danach nicht —, werden sie aus dem abgelegten Inhalt nachgezogen
	 * und NICHT neu gerendert: die Ablage ist nur einmal beschreibbar, ein
	 * zweiter Schreibversuch wäre ein Fehler. Ohne diesen Zweig bliebe
	 * document_frozen_at leer und der Hintergrundauftrag griffe dieselbe Rechnung
	 * bei jedem Lauf erneut auf.
	 */
	public function testAnOrphanedFileGetsItsRecordRepairedInsteadOfBeingRewritten(): void {
		$invoice = $this->committedInvoice();
		$invoice->setDocumentSha256(null);
		$invoice->setDocumentFileName(null);
		$invoice->setDocumentFrozenAt(null);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->zugferdService->method('isDocumentOf')->willReturn(true);
		$this->documentStore->expects($this->never())->method('freeze');
		$this->zugferdService->expects($this->never())->method('generatePdf');

		$this->assertTrue($this->service->freezeDocument($invoice, true));
		$this->assertSame(hash('sha256', self::FROZEN), $invoice->getDocumentSha256());
		$this->assertSame(1, $invoice->getDocumentBackfilled());
	}

	// After a database restore without the app data, ids are reused and the stored file belongs to another invoice.
	public function testAForeignFileIsSetAsideAndTheInvoiceGetsItsOwnDocument(): void {
		$invoice = $this->unstampedInvoice();
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->zugferdService->method('isDocumentOf')->willReturn(false);
		$this->documentStore->expects($this->once())->method('setAside')->with($invoice)->willReturn('documents/fremd/2026-7-abc.pdf');
		$this->documentStore->expects($this->once())->method('freeze')->with($invoice, self::RENDERED)->willReturn(hash('sha256', self::RENDERED));
		$this->logger->expects($this->once())->method('warning');

		$this->assertTrue($this->service->freezeDocument($invoice, true));
		$this->assertSame(hash('sha256', self::RENDERED), $invoice->getDocumentSha256());
		$this->assertNotNull($invoice->getDocumentFrozenAt());
	}

	public function testAStampedDocumentIsNeverSetAside(): void {
		$invoice = $this->committedInvoice();
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->zugferdService->expects($this->never())->method('isDocumentOf');
		$this->documentStore->expects($this->never())->method('setAside');

		$this->assertTrue($this->service->freezeDocument($invoice));
	}

	/** Der Kunde bekommt dann einen frisch erzeugten Beleg, nicht den fremden. */
	public function testCustomerMailRendersFreshWhenTheStoredFileBelongsToAnotherInvoice(): void {
		$invoice = $this->unstampedInvoice();
		$this->invoiceMapper->method('findOne')->willReturn($invoice);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->zugferdService->method('isDocumentOf')->willReturn(false);

		$this->mailService->expects($this->once())
			->method('sendInvoicePdf')
			->with(
				$this->anything(),
				$this->anything(),
				$this->anything(),
				self::RENDERED,
				'RE-2026-0007.pdf',
				$this->anything(),
				$this->anything(),
			);

		$this->service->sendToCustomer(7, 'kunde@example.com', 'Betreff', 'Text');
	}

	/** Mit Prüfsumme am Datensatz wird die Datei nicht erneut geprüft. */
	public function testAStampedDocumentIsServedWithoutReadingItsNumber(): void {
		$invoice = $this->committedInvoice();
		$this->invoiceMapper->method('findOne')->willReturn($invoice);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->zugferdService->expects($this->never())->method('isDocumentOf');

		$this->mailService->expects($this->once())
			->method('sendInvoicePdf')
			->with($this->anything(), $this->anything(), $this->anything(), self::FROZEN, $this->anything(), $this->anything(), $this->anything());

		$this->service->sendToCustomer(7, 'kunde@example.com', 'Betreff', 'Text');
	}

	private function unstampedInvoice(): Invoice {
		$invoice = $this->committedInvoice();
		$invoice->setDocumentSha256(null);
		$invoice->setDocumentFileName(null);
		$invoice->setDocumentFrozenAt(null);
		return $invoice;
	}

	/** Ist schon alles eingefroren, wird nichts angefasst. */
	public function testAnAlreadyFrozenDocumentIsLeftAlone(): void {
		$invoice = $this->committedInvoice();
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->documentStore->expects($this->never())->method('freeze');
		$this->invoiceMapper->expects($this->never())->method('update');

		$this->assertTrue($this->service->freezeDocument($invoice, true));
		$this->assertNull($invoice->getDocumentBackfilled());
	}

	/**
	 * Ein Fehlschlag wird gemeldet, nicht geworfen: beim Festschreiben darf er die
	 * rechtlich fertige Rechnung nicht kippen, und im Nachzieh-Lauf nicht das
	 * restliche Häppchen mitnehmen.
	 */
	public function testAFailureIsReportedInsteadOfThrown(): void {
		$invoice = $this->committedInvoice();
		$invoice->setDocumentFrozenAt(null);
		$this->documentStore->method('read')->willReturn(null);

		$zugferd = $this->createMock(ZugferdService::class);
		$zugferd->method('generatePdf')->willThrowException(new \RuntimeException('Logo unlesbar'));
		$service = new InvoiceService(
			$this->invoiceMapper,
			$this->itemMapper,
			$this->settingsService,
			$zugferd,
			$this->archiveService,
			$this->documentStore,
			$this->mailService,
			$this->createMock(CountryService::class),
			$this->db,
			$this->createMock(LoggerInterface::class),
			new NumberFormatMessage($this->l10nStub()),
			$this->l10nStub(),
			$this->createMock(AuditService::class),
			$this->companyClock(),
			$this->createMock(AttachmentService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\DirectDebitService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\TextSnippetService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\EntitlementService::class),
		);

		$this->assertFalse($service->freezeDocument($invoice, true));
		$this->assertNull($invoice->getDocumentFrozenAt());
		$this->assertNull($invoice->getDocumentBackfilled());
	}

	/**
	 * Ohne Firmennamen entstand eine festgeschriebene Rechnung mit Nummer, aber
	 * ohne Beleg: die Nummer war verbraucht, der Beleg nach § 14 UStG
	 * unveraenderlich, und die PDF fehlte (#313). Die Pruefung liegt vor der
	 * Transaktion — es darf gar keine Nummer gezogen werden.
	 */
	public function testCommitWithoutSellerNameIsRefusedAndBurnsNoNumber(): void {
		$service = $this->serviceWithoutSellerName($draft = $this->draftInvoice(), $settingsService);

		$settingsService->expects($this->never())->method('reserveNextNumber');
		$this->invoiceMapper->expects($this->never())->method('update');

		$this->expectException(ValidationException::class);
		$this->expectExceptionMessageMatches('/Firmennamen/');

		$service->commit((int)$draft->getId());
	}

	/** Dasselbe beim Storno: auch dort entstuende sonst ein Beleg ohne PDF. */
	public function testCancelWithoutSellerNameIsRefusedAndBurnsNoNumber(): void {
		$committed = $this->committedInvoice();
		$service = $this->serviceWithoutSellerName($committed, $settingsService);

		$settingsService->expects($this->never())->method('reserveNextNumber');

		$this->expectException(ValidationException::class);
		$this->expectExceptionMessageMatches('/Firmennamen/');

		$service->cancel((int)$committed->getId(), 'alice');
	}

	/** Sonst entstuende ein Storno zum Storno mit verbrauchter Nummer. */
	public function testCancelOfACancellationIsRefusedAndBurnsNoNumber(): void {
		$storno = $this->committedInvoice();
		$storno->setInvoiceType(Invoice::TYPE_CANCELLATION);
		$this->invoiceMapper->method('findOne')->willReturn($storno);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($storno);

		$this->settingsService->expects($this->never())->method('reserveNextNumber');
		$this->invoiceMapper->expects($this->never())->method('insert');

		$this->expectException(IllegalStateException::class);
		$this->expectExceptionMessageMatches('/Stornobeleg/');

		$this->service->cancel((int)$storno->getId(), 'alice');
	}

	public function testCancelOfAnAlreadyCancelledStornoNamesTheStornoAsReason(): void {
		$storno = $this->committedInvoice();
		$storno->setInvoiceType(Invoice::TYPE_CANCELLATION);
		$storno->setStatus(Invoice::STATUS_CANCELLED);
		$this->invoiceMapper->method('findOne')->willReturn($storno);

		$this->expectException(IllegalStateException::class);
		$this->expectExceptionMessageMatches('/Stornobeleg/');

		$this->service->cancel((int)$storno->getId(), 'alice');
	}

	public function testCancelOfADraftIsRefused(): void {
		$draft = $this->draftInvoice();
		$this->invoiceMapper->method('findOne')->willReturn($draft);

		$this->invoiceMapper->expects($this->never())->method('insert');

		$this->expectException(IllegalStateException::class);
		$this->expectExceptionMessageMatches('/Nur festgeschriebene Rechnungen/');

		$this->service->cancel((int)$draft->getId(), 'alice');
	}

	/** Dieselbe Pruefung greift auch auf dem gesperrten Datensatz in der Transaktion. */
	public function testCancelRechecksTheTypeOnTheLockedRow(): void {
		$seen = $this->committedInvoice();
		$locked = $this->committedInvoice();
		$locked->setInvoiceType(Invoice::TYPE_CANCELLATION);
		$this->invoiceMapper->method('findOne')->willReturn($seen);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($locked);

		$this->settingsService->expects($this->never())->method('reserveNextNumber');
		$this->invoiceMapper->expects($this->never())->method('insert');

		$this->expectException(IllegalStateException::class);
		$this->expectExceptionMessageMatches('/Stornobeleg/');

		$this->service->cancel((int)$seen->getId(), 'alice');
	}

	/** Auch das Storno muss eine zwischenzeitlich zur Vorlage gewordene ID als nicht gefunden melden. */
	public function testCancelRechecksRecurringTemplateOnTheLockedRow(): void {
		$seen = $this->committedInvoice();
		$locked = $this->committedInvoice();
		$locked->setInvoiceType(Invoice::TYPE_RECURRING_TEMPLATE);
		$this->invoiceMapper->method('findOne')->willReturn($seen);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($locked);

		$this->settingsService->expects($this->never())->method('reserveNextNumber');
		$this->invoiceMapper->expects($this->never())->method('insert');

		$this->expectException(NotFoundException::class);

		$this->service->cancel((int)$seen->getId(), 'alice');
	}

	/** Ein zwischenzeitlich geaenderter Datensatz darf nicht als Rechnung festgeschrieben werden. */
	public function testCommitRechecksTheTypeOnTheLockedRow(): void {
		$seen = $this->draftInvoice();
		$locked = $this->draftInvoice();
		$locked->setInvoiceType(Invoice::TYPE_RECURRING_TEMPLATE);
		$this->invoiceMapper->method('findOne')->willReturn($seen);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($locked);
		$this->itemMapper->method('findByInvoice')->willReturn([$this->anItem()]);
		$this->settingsService->expects($this->never())->method('reserveNextNumber');

		$this->expectException(NotFoundException::class);

		$this->service->commit((int)$seen->getId());
	}

	/** Mit Firmennamen laeuft derselbe Weg durch — die Sperre trifft nur den Leerfall. */
	public function testCommitWithSellerNameReservesTheNumber(): void {
		$draft = $this->draftInvoice();
		$this->invoiceMapper->method('findOne')->willReturn($draft);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($draft);
		$this->invoiceMapper->method('update')->willReturnArgument(0);
		$this->itemMapper->method('findByInvoice')->willReturn([$this->anItem()]);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->settingsService->expects($this->once())
			->method('reserveNextNumber')
			->willReturn('RE-2026-0001');

		$this->service->commit((int)$draft->getId());

		$this->assertSame('RE-2026-0001', $draft->getNumber());
		$this->assertSame(Invoice::STATUS_COMMITTED, $draft->getStatus());
	}

	public function testIntraCommunityCommitWithoutPerformanceDateIsRefused(): void {
		$draft = $this->draftInvoice();
		$draft->setSpecialTaxCase(Invoice::SPECIAL_TAX_INTRA_COMMUNITY);
		$draft->setRecipientVatId('ATU12345678');
		$draft->setPerformancePeriodStart(new DateTime('2026-06-01'));
		$this->invoiceMapper->method('findOne')->willReturn($draft);
		$this->itemMapper->method('findByInvoice')->willReturn([$this->anItem()]);
		$this->settingsService->expects($this->never())->method('reserveNextNumber');

		$this->expectException(ValidationException::class);
		$this->expectExceptionMessageMatches('/innergemeinschaftliche Lieferung/');

		$this->service->commit((int)$draft->getId());
	}

	public function testIntraCommunityCommitWithoutBuyerVatIdIsRefused(): void {
		$draft = $this->draftInvoice();
		$draft->setSpecialTaxCase(Invoice::SPECIAL_TAX_INTRA_COMMUNITY);
		$draft->setPerformanceDate(new DateTime('2026-06-10'));
		$this->invoiceMapper->method('findOne')->willReturn($draft);
		$this->itemMapper->method('findByInvoice')->willReturn([$this->anItem()]);
		$this->settingsService->expects($this->never())->method('reserveNextNumber');

		$this->expectException(ValidationException::class);
		$this->expectExceptionMessageMatches('/USt-IdNr\. des Kunden/');

		$this->service->commit((int)$draft->getId());
	}

	public function testIntraCommunityCommitWithoutOwnVatIdIsRefused(): void {
		$draft = $this->draftInvoice();
		$draft->setSpecialTaxCase(Invoice::SPECIAL_TAX_INTRA_COMMUNITY);
		$draft->setRecipientVatId('ATU12345678');
		$draft->setPerformanceDate(new DateTime('2026-06-10'));
		$service = $this->serviceWithoutSellerName($draft, $settingsService);
		$settingsService->getCompany(null)->setCompanyName('Muster GmbH');
		$settingsService->expects($this->never())->method('reserveNextNumber');

		$this->expectException(ValidationException::class);
		$this->expectExceptionMessageMatches('/eigene USt-IdNr\./');

		$service->commit((int)$draft->getId());
	}

	public function testIntraCommunityCommitWithPerformanceDateGoesThrough(): void {
		$draft = $this->draftInvoice();
		$draft->setSpecialTaxCase(Invoice::SPECIAL_TAX_INTRA_COMMUNITY);
		$draft->setRecipientVatId('ATU12345678');
		$draft->setPerformanceDate(new DateTime('2026-06-10'));
		$this->invoiceMapper->method('findOne')->willReturn($draft);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($draft);
		$this->invoiceMapper->method('update')->willReturnArgument(0);
		$this->itemMapper->method('findByInvoice')->willReturn([$this->anItem()]);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->settingsService->method('reserveNextNumber')->willReturn('RE-2026-0001');

		$this->service->commit((int)$draft->getId());

		$this->assertSame(Invoice::STATUS_COMMITTED, $draft->getStatus());
	}

	public function testStornoCarriesThePerformanceDatesOfTheOriginal(): void {
		$original = $this->committedInvoice();
		$original->setSpecialTaxCase(Invoice::SPECIAL_TAX_INTRA_COMMUNITY);
		$original->setPerformanceDate(new DateTime('2026-06-10'));
		$original->setPerformancePeriodStart(new DateTime('2026-06-01'));
		$original->setPerformancePeriodEnd(new DateTime('2026-06-30'));
		$this->invoiceMapper->method('findOne')->willReturn($original);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($original);
		$this->invoiceMapper->method('update')->willReturnArgument(0);
		$storno = null;
		$this->invoiceMapper->method('insert')->willReturnCallback(function (Invoice $inv) use (&$storno): Invoice {
			$inv->setId(8);
			$storno = $inv;
			return $inv;
		});
		$this->itemMapper->method('findByInvoice')->willReturn([$this->anItem()]);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->settingsService->method('reserveNextNumber')->willReturn('RE-2026-0008');

		$this->service->cancel((int)$original->getId(), 'alice');

		$this->assertInstanceOf(Invoice::class, $storno);
		$this->assertSame('2026-06-10', $storno->getPerformanceDate()?->format('Y-m-d'));
		$this->assertSame('2026-06-01', $storno->getPerformancePeriodStart()?->format('Y-m-d'));
		$this->assertSame('2026-06-30', $storno->getPerformancePeriodEnd()?->format('Y-m-d'));
	}

	public function testStornoCarriesTheSupplierNumber(): void {
		$original = $this->committedInvoice();
		$original->setSupplierNumber('L-4711');
		$this->invoiceMapper->method('findOne')->willReturn($original);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($original);
		$this->invoiceMapper->method('update')->willReturnArgument(0);
		$storno = null;
		$this->invoiceMapper->method('insert')->willReturnCallback(function (Invoice $inv) use (&$storno): Invoice {
			$inv->setId(8);
			$storno = $inv;
			return $inv;
		});
		$this->itemMapper->method('findByInvoice')->willReturn([$this->anItem()]);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->settingsService->method('reserveNextNumber')->willReturn('RE-2026-0008');

		$this->service->cancel((int)$original->getId(), 'alice');

		$this->assertInstanceOf(Invoice::class, $storno);
		$this->assertSame('L-4711', $storno->getSupplierNumber());
	}

	public function testStornoCarriesTheCustomerNumber(): void {
		$original = $this->committedInvoice();
		$original->setRecipientCustomerNumber('K-1001');
		$this->invoiceMapper->method('findOne')->willReturn($original);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($original);
		$this->invoiceMapper->method('update')->willReturnArgument(0);
		$storno = null;
		$this->invoiceMapper->method('insert')->willReturnCallback(function (Invoice $inv) use (&$storno): Invoice {
			$inv->setId(8);
			$storno = $inv;
			return $inv;
		});
		$this->itemMapper->method('findByInvoice')->willReturn([$this->anItem()]);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->settingsService->method('reserveNextNumber')->willReturn('RE-2026-0008');

		$this->service->cancel((int)$original->getId(), 'alice');

		$this->assertInstanceOf(Invoice::class, $storno);
		$this->assertSame('K-1001', $storno->getRecipientCustomerNumber());
	}

	public function testStornoNegatesTheRoundingAdjustment(): void {
		$original = $this->committedInvoice();
		$original->setRoundingAdjustmentCents(1);
		$this->invoiceMapper->method('findOne')->willReturn($original);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($original);
		$this->invoiceMapper->method('update')->willReturnArgument(0);
		$storno = null;
		$this->invoiceMapper->method('insert')->willReturnCallback(function (Invoice $inv) use (&$storno): Invoice {
			$inv->setId(8);
			$storno = $inv;
			return $inv;
		});
		$this->itemMapper->method('findByInvoice')->willReturn([$this->anItem()]);
		$this->documentStore->method('read')->willReturn(self::FROZEN);
		$this->settingsService->method('reserveNextNumber')->willReturn('RE-2026-0008');

		$this->service->cancel((int)$original->getId(), 'alice');

		$this->assertInstanceOf(Invoice::class, $storno);
		$this->assertSame(-1, $storno->getRoundingAdjustmentCents());
	}

	private function draftInvoice(): Invoice {
		$invoice = new Invoice();
		$invoice->setId(9);
		$invoice->setInvoiceType(Invoice::TYPE_INVOICE);
		$invoice->setStatus(Invoice::STATUS_DRAFT);
		$invoice->setRecipientName('Kunde AG');
		return $invoice;
	}

	private function anItem(): InvoiceItem {
		$item = new InvoiceItem();
		$item->setDescription('Leistung');
		$item->setQuantity('1');
		$item->setUnitPriceE4(950000);
		$item->setTaxRateBp(1900);
		$item->setLineTotalCents(9500);
		return $item;
	}

	/**
	 * Wie $this->service, nur mit leerem Firmennamen in den Einstellungen.
	 *
	 * @param SettingsService|null $settingsService wird gesetzt, damit der Test
	 *   Erwartungen an die Nummernvergabe formulieren kann
	 */
	private function serviceWithoutSellerName(Invoice $invoice, &$settingsService = null): InvoiceService {
		$settings = new Settings();
		$settings->setOwnerUserId('__company__');
		$settings->setCompanyName(null);
		$settings->setFileNameFormat('{nummer}');

		$settingsService = $this->createMock(SettingsService::class);
		$settingsService->method('getCompany')->willReturn($settings);

		$this->invoiceMapper->method('findOne')->willReturn($invoice);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($invoice);
		$this->itemMapper->method('findByInvoice')->willReturn([$this->anItem()]);

		return new InvoiceService(
			$this->invoiceMapper,
			$this->itemMapper,
			$settingsService,
			$this->zugferdService,
			$this->archiveService,
			$this->documentStore,
			$this->mailService,
			$this->createMock(CountryService::class),
			$this->db,
			$this->createMock(LoggerInterface::class),
			new NumberFormatMessage($this->l10nStub()),
			$this->l10nStub(),
			$this->createMock(AuditService::class),
			$this->companyClock(),
			$this->createMock(AttachmentService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\DirectDebitService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\TextSnippetService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\EntitlementService::class),
		);
	}

}
