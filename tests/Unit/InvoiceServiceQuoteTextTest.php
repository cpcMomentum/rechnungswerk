<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItemMapper;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Db\TextSnippet;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\ArchiveService;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\CountryService;
use OCA\Rechnungswerk\Service\DocumentStore;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\MailService;
use OCA\Rechnungswerk\Service\NumberFormatMessage;
use OCA\Rechnungswerk\Service\SettingsService;
use OCA\Rechnungswerk\Service\TextSnippetService;
use OCA\Rechnungswerk\Service\ZugferdService;
use OCP\IDBConnection;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class InvoiceServiceQuoteTextTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private InvoiceMapper $invoiceMapper;
	private TextSnippetService $textSnippets;
	private InvoiceService $service;

	/** @var array<string, string|null> */
	private array $snippetDefaults = [];

	protected function setUp(): void {
		parent::setUp();

		$this->invoiceMapper = $this->createMock(InvoiceMapper::class);
		$db = $this->createMock(IDBConnection::class);

		$settingsService = $this->createMock(SettingsService::class);
		$settings = new Settings();
		$settings->setOwnerUserId('__company__');
		$settings->setCompanyName('Muster GmbH');
		$settings->setVatId('DE123456789');
		$settings->setFileNameFormat('{nummer}');
		$settingsService->method('getCompany')->willReturn($settings);

		$this->invoiceMapper->method('insert')->willReturnCallback(static function (Invoice $invoice): Invoice {
			if ($invoice->getId() === null) {
				$invoice->setId(99);
			}
			return $invoice;
		});
		$this->invoiceMapper->method('update')->willReturnArgument(0);

		$itemMapper = $this->createMock(InvoiceItemMapper::class);
		$itemMapper->method('findByInvoice')->willReturn([]);

		$this->textSnippets = $this->createMock(TextSnippetService::class);
		$this->textSnippets->method('defaultContent')->willReturnCallback(
			fn (string $docType, string $slot): ?string => $this->snippetDefaults[$docType . ':' . $slot] ?? null,
		);

		$this->service = new InvoiceService(
			$this->invoiceMapper,
			$itemMapper,
			$settingsService,
			$this->createMock(ZugferdService::class),
			$this->createMock(ArchiveService::class),
			$this->createMock(DocumentStore::class),
			$this->createMock(MailService::class),
			$this->createMock(CountryService::class),
			$db,
			$this->createMock(LoggerInterface::class),
			new NumberFormatMessage($this->l10nStub()),
			$this->l10nStub(),
			$this->createMock(AuditService::class),
			$this->companyClock(),
			$this->createMock(AttachmentService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\DirectDebitService::class),
			$this->textSnippets,
			$this->createMock(\OCA\Rechnungswerk\Service\EntitlementService::class),
		);
	}

	public function testConvertUsesInvoiceDefaultsWhenQuoteTextsAreEmpty(): void {
		$this->snippetDefaults = [
			'invoice:opening' => 'Rechnungs-Einleitung',
			'invoice:closing' => 'Rechnungs-Schluss',
			'quote:opening' => 'Angebot-Einleitung',
			'quote:closing' => 'Angebot-Schluss',
		];

		$result = $this->convert($this->quote('', "  \n "));

		$this->assertSame('Rechnungs-Einleitung', $result['greeting']);
		$this->assertSame('Rechnungs-Schluss', $result['extraText']);
	}

	public function testConvertReplacesQuoteDefaultsEvenWithDifferentLineEndingsAndOuterWhitespace(): void {
		$this->snippetDefaults = [
			'invoice:opening' => 'Rechnungs-Einleitung',
			'invoice:closing' => 'Rechnungs-Schluss',
			'quote:opening' => "Angebot\r\nEinleitung",
			'quote:closing' => 'Angebot-Schluss',
		];

		$result = $this->convert($this->quote(" Angebot\nEinleitung\n", 'Eigener Schluss'));

		$this->assertSame('Rechnungs-Einleitung', $result['greeting']);
		$this->assertSame('Eigener Schluss', $result['extraText']);
	}

	public function testConvertKeepsCustomQuoteTexts(): void {
		$this->snippetDefaults = [
			'invoice:opening' => 'Rechnungs-Einleitung',
			'invoice:closing' => 'Rechnungs-Schluss',
		];

		$result = $this->convert($this->quote('Eigene Einleitung', 'Eigener Schluss'));

		$this->assertSame('Eigene Einleitung', $result['greeting']);
		$this->assertSame('Eigener Schluss', $result['extraText']);
	}

	public function testConvertKeepsQuoteTextsWhenNoInvoiceDefaultsExist(): void {
		$this->snippetDefaults = [
			'quote:opening' => "Angebot\r\nEinleitung",
			'quote:closing' => 'Angebot-Schluss',
		];

		$result = $this->convert($this->quote("Angebot\nEinleitung", '   '));

		$this->assertSame("Angebot\nEinleitung", $result['greeting']);
		$this->assertSame('   ', $result['extraText']);
	}

	private function convert(Invoice $quote): array {
		$this->invoiceMapper->method('findOne')->willReturn($quote);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($quote);
		return $this->service->convertToInvoice(7, 'alice');
	}

	private function quote(?string $greeting, ?string $extraText): Invoice {
		$quote = new Invoice();
		$quote->setId(7);
		$quote->setInvoiceType(Invoice::TYPE_QUOTE);
		$quote->setStatus(Invoice::STATUS_COMMITTED);
		$quote->setNumber('AN-2026-0007');
		$quote->setRecipientName('Kunde AG');
		$quote->setRecipientCountry('DE');
		$quote->setGreeting($greeting);
		$quote->setExtraText($extraText);
		$quote->setCreatedAt(new DateTime('2026-12-01'));
		$quote->setUpdatedAt(new DateTime('2026-12-01'));
		return $quote;
	}
}
