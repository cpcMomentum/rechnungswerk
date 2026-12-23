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
 * Sonderfall-Pruefung und Befreiungsgrund (#380): der Steuerfall wird gegen
 * die bekannten Faelle geprueft, der Befreiungsgrund des Inlands-Steuerfalls
 * ist Pflicht (BR-E-10) und wird bei Storno und Kopie mituebernommen.
 */
class InvoiceServiceSpecialTaxTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private const REASON = 'Steuerfrei nach § 4 Nr. 12 Buchst. a UStG';

	private InvoiceMapper $invoiceMapper;
	private IDBConnection $db;
	private InvoiceService $service;

	protected function setUp(): void {
		parent::setUp();

		$this->invoiceMapper = $this->createMock(InvoiceMapper::class);
		$this->db = $this->createMock(IDBConnection::class);

		$settingsService = $this->createMock(SettingsService::class);
		$settings = new Settings();
		$settings->setOwnerUserId('__company__');
		$settings->setCompanyName('Muster GmbH');
		$settings->setVatId('DE123456789');
		$settings->setFileNameFormat('{nummer}');
		$settingsService->method('getCompany')->willReturn($settings);
		$settingsService->method('reserveNextNumber')->willReturn('RE-2026-0001');

		$this->invoiceMapper->method('insert')->willReturnCallback(static function (Invoice $i): Invoice {
			if ($i->getId() === null) {
				$i->setId(99);
			}
			return $i;
		});
		$this->invoiceMapper->method('update')->willReturnArgument(0);

		$itemMapper = $this->createMock(InvoiceItemMapper::class);
		$itemMapper->method('findByInvoice')->willReturn([]);

		$this->service = new InvoiceService(
			$this->invoiceMapper,
			$itemMapper,
			$settingsService,
			$this->createMock(ZugferdService::class),
			$this->createMock(ArchiveService::class),
			$this->createMock(DocumentStore::class),
			$this->createMock(MailService::class),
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

	public function testUnknownSpecialTaxCaseIsRejected(): void {
		$this->db->expects($this->never())->method('beginTransaction');
		$this->invoiceMapper->expects($this->never())->method('insert');

		$this->expectException(ValidationException::class);
		$this->service->create('alice', [
			'recipientName' => 'Beispiel GmbH',
			'specialTaxCase' => 'bogus',
			'items' => [],
		]);
	}

	public function testExemptDomesticWithoutReasonIsRejected(): void {
		$this->db->expects($this->never())->method('beginTransaction');

		$this->expectException(ValidationException::class);
		$this->expectExceptionMessage('Befreiungsgrund');
		$this->service->create('alice', [
			'recipientName' => 'Beispiel GmbH',
			'specialTaxCase' => Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC,
			'items' => [],
		]);
	}

	public function testExemptDomesticWithReasonIsStoredTrimmed(): void {
		$result = $this->service->create('alice', [
			'recipientName' => 'Beispiel GmbH',
			'specialTaxCase' => Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC,
			'taxExemptionReason' => '  ' . self::REASON . '  ',
			'items' => [],
		]);
		$this->assertSame(Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC, $result['specialTaxCase']);
		$this->assertSame(self::REASON, $result['taxExemptionReason']);
	}

	public function testReasonIsNotStoredForOtherCases(): void {
		$result = $this->service->create('alice', [
			'recipientName' => 'Beispiel GmbH',
			'specialTaxCase' => Invoice::SPECIAL_TAX_EXPORT,
			'taxExemptionReason' => 'Darf hier nicht stehen bleiben',
			'items' => [],
		]);
		$this->assertSame(Invoice::SPECIAL_TAX_EXPORT, $result['specialTaxCase']);
		$this->assertNull($result['taxExemptionReason']);
	}

	public function testTooLongReasonIsRejected(): void {
		$this->expectException(ValidationException::class);
		$this->service->create('alice', [
			'recipientName' => 'Beispiel GmbH',
			'specialTaxCase' => Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC,
			'taxExemptionReason' => str_repeat('x', 256),
			'items' => [],
		]);
	}

	public function testReasonWithControlCharactersIsRejected(): void {
		$this->db->expects($this->never())->method('beginTransaction');

		$this->expectException(ValidationException::class);
		$this->expectExceptionMessage('ungültige Zeichen');
		$this->service->create('alice', [
			'recipientName' => 'Beispiel GmbH',
			'specialTaxCase' => Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC,
			'taxExemptionReason' => "Steuerfrei\x01nach § 4",
			'items' => [],
		]);
	}

	public function testReasonWithInvalidUtf8IsRejected(): void {
		$this->db->expects($this->never())->method('beginTransaction');

		$this->expectException(ValidationException::class);
		$this->expectExceptionMessage('ungültige Zeichen');
		$this->service->create('alice', [
			'recipientName' => 'Beispiel GmbH',
			'specialTaxCase' => Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC,
			'taxExemptionReason' => "Steuerfrei\xB1nach § 4",
			'items' => [],
		]);
	}

	public function testStornoCarriesTheExemptionReason(): void {
		$doc = $this->committedInvoice();
		$doc->setSpecialTaxCase(Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC);
		$doc->setTaxExemptionReason(self::REASON);

		$result = $this->service->cancel(7, 'alice');
		$this->assertSame(Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC, $result['specialTaxCase']);
		$this->assertSame(self::REASON, $result['taxExemptionReason']);
	}

	public function testDuplicateCarriesTheExemptionReason(): void {
		$doc = $this->committedInvoice();
		$doc->setSpecialTaxCase(Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC);
		$doc->setTaxExemptionReason(self::REASON);

		$result = $this->service->duplicate(7, 'alice');
		$this->assertSame(self::REASON, $result['taxExemptionReason']);
	}

	public function testUpdateClearsTheReasonWhenTheCaseLeavesExemptDomestic(): void {
		$doc = $this->draftInvoice();
		$doc->setSpecialTaxCase(Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC);
		$doc->setTaxExemptionReason(self::REASON);
		$this->invoiceMapper->method('findOne')->willReturn($doc);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($doc);

		$result = $this->service->updateInvoice(7, ['specialTaxCase' => '']);

		$this->assertNull($result['taxExemptionReason']);
	}

	public function testQuoteRevisionCarriesTheExemptionReason(): void {
		$doc = $this->committedQuote();
		$doc->setSpecialTaxCase(Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC);
		$doc->setTaxExemptionReason(self::REASON);
		$this->invoiceMapper->method('findOne')->willReturn($doc);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($doc);

		$result = $this->service->reviseQuote(7, 'alice');
		$this->assertSame(self::REASON, $result['taxExemptionReason']);
	}

	public function testConvertedQuoteCarriesTheExemptionReason(): void {
		$doc = $this->committedQuote();
		$doc->setSpecialTaxCase(Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC);
		$doc->setTaxExemptionReason(self::REASON);
		$this->invoiceMapper->method('findOne')->willReturn($doc);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($doc);

		$result = $this->service->convertToInvoice(7, 'alice');
		$this->assertSame(self::REASON, $result['taxExemptionReason']);
	}

	private function draftInvoice(): Invoice {
		$doc = new Invoice();
		$doc->setId(7);
		$doc->setInvoiceType(Invoice::TYPE_INVOICE);
		$doc->setStatus(Invoice::STATUS_DRAFT);
		$doc->setRecipientName('Kunde AG');
		$doc->setRecipientCountry('DE');
		$doc->setCreatedAt(new DateTime('2026-11-01'));
		$doc->setUpdatedAt(new DateTime('2026-11-01'));
		return $doc;
	}

	private function committedQuote(): Invoice {
		$doc = new Invoice();
		$doc->setId(7);
		$doc->setInvoiceType(Invoice::TYPE_QUOTE);
		$doc->setStatus(Invoice::STATUS_COMMITTED);
		$doc->setNumber('AN-2026-0007');
		$doc->setRecipientName('Kunde AG');
		$doc->setRecipientCountry('DE');
		$doc->setCreatedAt(new DateTime('2026-11-01'));
		$doc->setUpdatedAt(new DateTime('2026-11-01'));
		return $doc;
	}

	private function committedInvoice(): Invoice {
		$doc = new Invoice();
		$doc->setId(7);
		$doc->setInvoiceType(Invoice::TYPE_INVOICE);
		$doc->setStatus(Invoice::STATUS_COMMITTED);
		$doc->setNumber('RE-2026-0007');
		$doc->setRecipientName('Kunde AG');
		$doc->setRecipientCountry('DE');
		$doc->setCreatedAt(new DateTime('2026-11-01'));
		$doc->setUpdatedAt(new DateTime('2026-11-01'));
		$this->invoiceMapper->method('findOne')->willReturn($doc);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($doc);
		return $doc;
	}
}