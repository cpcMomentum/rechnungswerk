<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItem;
use OCA\Rechnungswerk\Db\InvoiceItemMapper;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Settings;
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
 * Steuerfall-Beschriftungen: Entwürfe folgen bei der Neuberechnung der
 * konfigurierten Beschriftung, Storno und Kopie behalten die Beschriftung aus
 * der Original-Aufschlüsselung, festgeschriebene Rechnungen bleiben unverändert.
 */
class InvoiceServiceTaxLabelsTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private const LABEL = 'Durchschnittssatz nach § 24 Abs. 1 UStG';

	private InvoiceMapper $invoiceMapper;
	private InvoiceItemMapper $itemMapper;
	private Settings $settings;
	private InvoiceService $service;
	private ?Invoice $stored = null;

	protected function setUp(): void {
		parent::setUp();

		$this->invoiceMapper = $this->createMock(InvoiceMapper::class);
		$this->itemMapper = $this->createMock(InvoiceItemMapper::class);
		$db = $this->createMock(IDBConnection::class);

		$this->settings = new Settings();
		$this->settings->setOwnerUserId('__company__');
		$this->settings->setCompanyName('Muster GmbH');
		$this->settings->setVatId('DE123456789');
		$this->settings->setFileNameFormat('{nummer}');
		$this->setLabels(self::LABEL);

		$settingsService = $this->createMock(SettingsService::class);
		$settingsService->method('getCompany')->willReturn($this->settings);
		$settingsService->method('reserveNextNumber')->willReturn('RE-2026-0001');

		$this->invoiceMapper->method('insert')->willReturnCallback(function (Invoice $i): Invoice {
			$this->stored = $i;
			if ($i->getId() === null) {
				$i->setId(99);
			}
			return $i;
		});
		$this->invoiceMapper->method('update')->willReturnArgument(0);
		$this->invoiceMapper->method('findOne')->willReturnCallback(fn (): ?Invoice => $this->stored);
		$this->invoiceMapper->method('findOneForUpdate')->willReturnCallback(fn (): ?Invoice => $this->stored);

		$this->itemMapper->method('findByInvoice')->willReturnCallback(fn (): array => $this->items);
		$this->itemMapper->method('insert')->willReturnArgument(0);

		$this->service = new InvoiceService(
			$this->invoiceMapper,
			$this->itemMapper,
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
			$this->createMock(\OCA\Rechnungswerk\Service\TextSnippetService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\EntitlementService::class),
		);
	}

	/** @var list<InvoiceItem> */
	private array $items = [];

	public function testDraftRecalcFreezesLabelFromSettings(): void {
		$this->items = [$this->item(780, 10000)];
		$result = $this->service->create('alice', $this->draft());

		$this->assertSame(self::LABEL, $result['taxBreakdown'][0]['label'] ?? null);
	}

	public function testCommittedInvoiceUnchangedAfterSettingsChange(): void {
		$this->items = [$this->item(780, 10000)];
		$this->service->create('alice', $this->draft());
		$this->service->commit(99);

		$this->setLabels('Neue Beschriftung');

		$result = $this->service->get(99);
		$this->assertSame(self::LABEL, $result['taxBreakdown'][0]['label'] ?? null);
	}

	public function testStornoKeepsOriginalLabelAfterSettingsChange(): void {
		$this->items = [$this->item(780, 10000)];
		$this->service->create('alice', $this->draft());
		$this->service->commit(99);

		$this->setLabels('Neue Beschriftung');

		$result = $this->service->cancel(99, 'alice');
		$this->assertSame(self::LABEL, $result['taxBreakdown'][0]['label'] ?? null);
	}

	public function testDuplicateKeepsOriginalLabelAfterSettingsChange(): void {
		$this->items = [$this->item(780, 10000)];
		$this->service->create('alice', $this->draft());
		$this->service->commit(99);

		$this->setLabels('Neue Beschriftung');

		$result = $this->service->duplicate(99, 'alice');
		$this->assertSame(self::LABEL, $result['taxBreakdown'][0]['label'] ?? null);
	}

	private function setLabels(string $label): void {
		$this->settings->setTaxRates(json_encode([
			['rateBp' => 780, 'label' => $label],
			['rateBp' => 1900, 'label' => null],
		]));
	}

	/** @return array<string, mixed> */
	private function draft(): array {
		return [
			'recipientName' => 'Beispiel GmbH',
			'items' => [
				['name' => 'Holz', 'quantity' => '1', 'unitPriceInput' => '100,00', 'taxRateBp' => 780],
			],
		];
	}

	private function item(int $taxRateBp, int $lineTotalCents): InvoiceItem {
		$item = new InvoiceItem();
		$item->setInvoiceId(99);
		$item->setName('Holz');
		$item->setQuantity('1');
		$item->setUnitCode('HUR');
		$item->setUnitPriceE4($lineTotalCents * 100);
		$item->setTaxRateBp($taxRateBp);
		$item->setLineTotalCents($lineTotalCents);
		$item->setSortOrder(0);
		return $item;
	}
}