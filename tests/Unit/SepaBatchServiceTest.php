<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use DOMDocument;
use DOMXPath;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Mandate;
use OCA\Rechnungswerk\Db\MandateMapper;
use OCA\Rechnungswerk\Db\SepaBatch;
use OCA\Rechnungswerk\Db\SepaBatchMapper;
use OCA\Rechnungswerk\Db\SepaItem;
use OCA\Rechnungswerk\Db\SepaItemMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\Pain008Builder;
use OCA\Rechnungswerk\Service\SepaBatchService;
use OCA\Rechnungswerk\Service\SepaFileStore;
use OCA\Rechnungswerk\Service\SettingsService;
use OCA\Rechnungswerk\Service\TargetCalendar;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\IDBConnection;
use OCP\Security\ICrypto;
use OCP\Security\ISecureRandom;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use OCP\IUserManager;
use Psr\Log\LoggerInterface;

class SepaBatchServiceTest extends TestCase {

	use CompanyClockStub;
	use TranslatorStub;

	private const NS = 'urn:iso:std:iso:20022:tech:xsd:pain.008.001.08';

	private InvoiceMapper&MockObject $invoices;
	private MandateMapper&MockObject $mandateMapper;
	private SepaBatchMapper&MockObject $batches;
	private SepaItemMapper&MockObject $items;
	private SepaFileStore&MockObject $store;
	private AuditService&MockObject $audit;
	private InvoiceService&MockObject $invoiceService;
	private bool $sepa = true;
	private Settings $settings;
	/** @var list<?int> */
	private array $companiesRead = [];
	/** @var array<int, Invoice> */
	private array $invoiceRows = [];
	/** @var array<int, Invoice[]> */
	private array $invoicesByOrder = [];
	/** @var array<int, Mandate> */
	private array $mandateRows = [];
	/** @var list<SepaItem> */
	private array $insertedItems = [];
	private ?SepaBatch $insertedBatch = null;
	private ?string $frozen = null;
	/** @var int[] */
	private array $openMandates = [];
	private bool $failBatchUpdate = false;
	/** @var list<int> */
	private array $lockedInvoices = [];
	/** @var list<int> */
	private array $lockedMandates = [];
	/** @var list<string> */
	private array $deleted = [];
	/** @var list<string> lock order across invoices and mandates */
	private array $locks = [];
	private bool $failRollback = false;
	private int $rollbacks = 0;
	/** @var list<string> */
	private array $mandateReads = [];

	protected function setUp(): void {
		parent::setUp();
		$this->invoices = $this->createMock(InvoiceMapper::class);
		$this->mandateMapper = $this->createMock(MandateMapper::class);
		$this->batches = $this->createMock(SepaBatchMapper::class);
		$this->items = $this->createMock(SepaItemMapper::class);
		$this->store = $this->createMock(SepaFileStore::class);
		$this->audit = $this->createMock(AuditService::class);
		$this->invoiceService = $this->createMock(InvoiceService::class);
		$this->settings = new Settings();
		$this->settings->setId(8);
		$this->settings->setCompanyName('Muster GmbH');
		$this->settings->setIban('DE89370400440532013000');
		$this->settings->setBic('COBADEFFXXX');
		$this->settings->setSepaCreditorId('DE98ZZZ09999999999');
		$this->settings->setSepaLeadDays(2);

		$this->invoices->method('findOneForUpdate')->willReturnCallback(function (int $id): Invoice {
			$this->lockedInvoices[] = $id;
			$this->locks[] = 'invoice:' . $id;
			return $this->invoiceRows[$id] ?? throw new DoesNotExistException('gone');
		});
		$this->invoices->method('findDirectDebitDue')->willReturnCallback(fn () => array_values($this->invoiceRows));
		$this->invoices->method('findOne')->willReturnCallback(fn (int $id): Invoice => $this->invoiceRows[$id] ?? throw new DoesNotExistException('gone'));
		$this->invoices->method('findByOrderIds')->willReturnCallback(fn (array $ids): array => array_intersect_key($this->invoicesByOrder, array_flip($ids)));
		$this->invoices->method('update')->willReturnArgument(0);
		$this->mandateMapper->method('find')->willReturnCallback(function (int $id): ?Mandate {
			$this->mandateReads[] = 'find:' . $id;
			return $this->mandateRows[$id] ?? null;
		});
		$this->mandateMapper->method('findForUpdate')->willReturnCallback(function (int $id): ?Mandate {
			$this->lockedMandates[] = $id;
			$this->locks[] = 'mandate:' . $id;
			return $this->mandateRows[$id] ?? null;
		});
		$this->mandateMapper->method('update')->willReturnArgument(0);
		$this->items->method('findMandatesInOpenBatches')->willReturnCallback(function (array $ids): array {
			$open = $this->openMandates;
			if ($this->insertedBatch?->getStatus() === SepaBatch::STATUS_CREATED) {
				foreach ($this->insertedItems as $item) {
					$open[] = $item->getMandateId();
				}
			}
			return array_values(array_intersect($ids, $open));
		});
		$this->items->method('insert')->willReturnCallback(function (SepaItem $item): SepaItem {
			$item->setId(count($this->insertedItems) + 1);
			$this->insertedItems[] = $item;
			return $item;
		});
		$this->items->method('findByBatch')->willReturnCallback(fn () => $this->insertedItems);
		$this->items->method('findSubmittedForInvoice')->willReturnCallback(function (int $invoiceId): ?SepaItem {
			if ($this->insertedBatch?->getStatus() !== SepaBatch::STATUS_SUBMITTED) {
				return null;
			}
			foreach (array_reverse($this->insertedItems) as $item) {
				if ($item->getInvoiceId() === $invoiceId && $item->getStatus() === SepaItem::STATUS_INCLUDED) {
					return $item;
				}
			}
			return null;
		});
		$this->items->method('update')->willReturnArgument(0);
		$this->batches->method('insert')->willReturnCallback(function (SepaBatch $batch): SepaBatch {
			$batch->setId(40);
			$this->insertedBatch = $batch;
			return $batch;
		});
		$this->batches->method('update')->willReturnCallback(function (SepaBatch $batch): SepaBatch {
			if ($this->failBatchUpdate) {
				throw new \RuntimeException('database gone');
			}
			return $batch;
		});
		$this->batches->method('findRecent')->willReturnCallback(fn () => $this->insertedBatch !== null ? [$this->insertedBatch] : []);
		$this->batches->method('find')->willReturnCallback(fn (int $id) => $id === 40 ? $this->insertedBatch : null);
		$this->batches->method('findForUpdate')->willReturnCallback(fn (int $id) => $id === 40 ? $this->insertedBatch : null);
		$this->store->method('freeze')->willReturnCallback(function (string $msgId, string $xml): string {
			$this->frozen = $xml;
			return hash('sha256', $xml);
		});
		$this->store->method('read')->willReturnCallback(fn () => $this->frozen);
		$this->store->method('delete')->willReturnCallback(function (string $msgId): void {
			$this->deleted[] = $msgId;
			$this->frozen = null;
		});
	}

	private function service(string $now = '2026-12-16T10:00:00Z'): SepaBatchService {
		$settingsService = $this->createMock(SettingsService::class);
		$settingsService->method('getCompany')->willReturnCallback(function (?int $id): Settings {
			$this->companiesRead[] = $id;
			return $id === 99 ? throw new DoesNotExistException('none') : $this->settings;
		});
		$crypto = $this->createMock(ICrypto::class);
		$crypto->method('decrypt')->willReturnCallback(static fn (string $c) => substr($c, 4));
		$entitlement = $this->createMock(EntitlementService::class);
		$entitlement->method('hasFeature')->willReturnCallback(fn (string $f) => $f !== 'sepa_export' || $this->sepa);
		$random = $this->createMock(ISecureRandom::class);
		$random->method('generate')->willReturn('ABCDEF');
		$time = $this->createMock(ITimeFactory::class);
		$time->method('getTime')->willReturn(1797415200);
		return new SepaBatchService(
			$this->invoices, $this->mandateMapper, $this->batches, $this->items, $settingsService, $crypto,
			$this->companyClock($now, 'Europe/Berlin'), new TargetCalendar(), new Pain008Builder(), $this->store,
			$entitlement, $this->audit, $this->db(), $random, $time, $this->l10nStub(), $this->createMock(LoggerInterface::class), $this->users(), $this->invoiceService,
		);
	}

	private function users(): IUserManager {
		$users = $this->createMock(IUserManager::class);
		$users->method('getDisplayName')->willReturnCallback(static fn (string $uid) => ['alice' => 'Alice Adler', 'bob' => 'Bob Berg'][$uid] ?? null);
		return $users;
	}

	private function db(): IDBConnection {
		$db = $this->createMock(IDBConnection::class);
		$db->method('rollBack')->willReturnCallback(function (): void {
			$this->rollbacks++;
			if ($this->failRollback) {
				throw new \RuntimeException('rollback failed');
			}
		});
		return $db;
	}

	private function mandate(int $id, string $scheme = 'CORE', int $recurring = 1, int $final = 0, string $status = 'active',
		?int $customerId = 7, string $iban = 'DE02120300000000202051', string $signedAt = '2026-11-01', ?string $city = null, ?string $country = null): Mandate {
		$m = new Mandate();
		$m->setId($id);
		$m->setReference('M-' . $id);
		$m->setScheme($scheme);
		$m->setRecurring($recurring);
		$m->setFinalRequested($final);
		$m->setStatus($status);
		$m->setSignedAt(new DateTime($signedAt));
		$m->setAccountHolder('Holder ' . $id);
		$m->setIbanEnc('enc:' . $iban);
		$m->setIbanMasked('masked');
		$m->setCustomerId($customerId);
		$m->setDebtorCity($city);
		$m->setDebtorCountry($country);
		return $this->mandateRows[$id] = $m;
	}

	private function invoice(int $id, int $mandateId, string $due = '2026-12-20', int $cents = 11900, ?string $debit = null, ?int $customerId = 7): Invoice {
		$i = new Invoice();
		$i->setId($id);
		$i->setInvoiceType(Invoice::TYPE_INVOICE);
		$i->setStatus(Invoice::STATUS_COMMITTED);
		$i->setNumber('RE-2026-' . sprintf('%04d', $id));
		$i->setIssueDate(new DateTime('2026-12-01'));
		$i->setDueDate(new DateTime($due));
		$i->setTotalCents($cents);
		$i->setPaymentMethod('sepa_dd');
		$i->setMandateId($mandateId);
		$i->setCustomerId($customerId);
		$i->setRecipientName('Kunde ' . $id);
		$i->setDebitStatus($debit);
		return $this->invoiceRows[$id] = $i;
	}

	private function xpath(string $xml): DOMXPath {
		$dom = new DOMDocument();
		$dom->loadXML($xml);
		$x = new DOMXPath($dom);
		$x->registerNamespace('p', self::NS);
		return $x;
	}

	// --- due ---------------------------------------------------------------

	/** @return array<string, array{string, string}> today Wed 2026-12-16, lead 2 TARGET days: earliest Fri 2026-12-18 */
	public static function collectionDates(): array {
		return [
			'overdue moves to the earliest day' => ['2026-12-10', '2026-12-18'],
			'due before the lead time' => ['2026-12-17', '2026-12-18'],
			'due on a business day stays' => ['2026-12-24', '2026-12-24'],
			'due on christmas moves on' => ['2026-12-25', '2026-12-28'],
		];
	}

	#[DataProvider('collectionDates')]
	public function testCollectionDateIsTheDueDateButNotBeforeTodayPlusLeadTime(string $due, string $expected): void {
		$this->mandate(5);
		$this->invoice(1, 5, $due);

		$result = $this->service()->due(null);

		$this->assertSame($expected, $result['items'][0]['collectionDate']);
		$this->assertSame('2026-12-18', $result['earliestCollection']);
		$this->assertSame('2026-12-30', $result['until'], 'default: no submission earlier than 14 days before due');
	}

	public function testDueListsSchemeSequenceAndNoBankData(): void {
		$this->mandate(5, 'B2B', final: 1);
		$this->invoice(1, 5, '2026-12-22');

		$item = $this->service()->due(null)['items'][0];

		$this->assertSame(['invoiceId' => 1, 'number' => 'RE-2026-0001', 'recipientName' => 'Kunde 1', 'totalCents' => 11900,
			'dueDate' => '2026-12-22', 'collectionDate' => '2026-12-22', 'scheme' => 'B2B', 'sequenceType' => 'FNAL',
			'mandateId' => 5, 'mandateReference' => 'M-5', 'problem' => null], $item);
		$this->assertStringNotContainsString('0202051', json_encode($item));
	}

	/** @return array<string, array{callable(self): void, string}> */
	public static function problems(): array {
		return [
			'mandate revoked' => [static fn (self $t) => $t->mandate(5, status: 'revoked'), 'MANDATE_REVOKED'],
			'mandate expired' => [static fn (self $t) => $t->mandate(5, signedAt: '2023-01-01'), 'MANDATE_EXPIRED'],
			'mandate gone' => [static fn (self $t) => null, 'MANDATE_MISSING'],
			'mandate of another customer' => [static fn (self $t) => $t->mandate(5, customerId: 8), 'MANDATE_FOREIGN'],
			'single-use mandate already queued' => [static function (self $t): void {
				$t->mandate(5, recurring: 0);
				$t->openMandates = [5];
			}, 'MANDATE_IN_OPEN_BATCH'],
			'non-EEA debtor without address' => [static fn (self $t) => $t->mandate(5, iban: 'CH9300762011623852957'), 'ADDRESS_REQUIRED'],
			'IBAN outside SEPA' => [static fn (self $t) => $t->mandate(5, iban: 'BR1800360305000010009795493C1'), 'IBAN_NOT_SEPA'],
		];
	}

	/** @param callable(self): void $arrange */
	#[DataProvider('problems')]
	public function testDueFlagsProblems(callable $arrange, string $code): void {
		$arrange($this);
		$this->invoice(1, 5);

		$item = $this->service()->due(null)['items'][0];

		$this->assertSame($code, $item['problem']['code']);
		$this->assertNotSame('', $item['problem']['message']);
	}

	public function testANonEeaDebtorWithTownAndCountryIsFine(): void {
		$this->mandate(5, iban: 'CH9300762011623852957', city: 'Zürich', country: 'CH');
		$this->invoice(1, 5);

		$this->assertNull($this->service()->due(null)['items'][0]['problem']);
	}

	public function testDueReportsWhatBlocksEveryFile(): void {
		$this->settings->setSepaCreditorId(null);
		$this->settings->setIban(null);

		$blocking = $this->service()->due(null)['blocking'];

		$this->assertCount(2, $blocking);
	}

	public function testDueRejectsAnUnreadableDate(): void {
		$this->expectException(ValidationException::class);
		$this->service()->due('16.12.2026');
	}

	public function testDueNeedsTheLicense(): void {
		$this->sepa = false;

		$this->expectException(FeatureLockedException::class);
		$this->service()->due(null);
	}

	// --- create ------------------------------------------------------------

	public function testCreateBuildsOneFileForTheSchemeAndSchedulesTheInvoices(): void {
		$this->mandate(5);
		$this->mandate(6, final: 1);
		$this->mandate(7, 'B2B');
		$this->invoice(1, 5, '2026-12-20', 10000);
		$this->invoice(2, 5, '2026-12-28', 2000);
		$this->invoice(3, 6, '2026-12-10', 500);
		$this->invoice(4, 7, '2026-12-20', 999);
		$this->audit->expects($this->exactly(3))->method('record')->with(AuditEntry::DEBIT_SCHEDULED, $this->isInstanceOf(Invoice::class));

		$result = $this->service()->create([1, 2, 3, 4], 'CORE', 'alice');

		$batch = $result['batch'];
		$this->assertSame('created', $batch['status']);
		$this->assertSame('CORE', $batch['scheme']);
		$this->assertSame(3, $batch['txCount']);
		$this->assertSame(12500, $batch['totalCents']);
		$this->assertSame(8, $this->insertedBatch?->getCompanyId());
		$this->assertSame('2026-12-18', $batch['collectionDateMin']);
		$this->assertSame('2026-12-28', $batch['collectionDateMax']);
		$this->assertSame('alice', $batch['createdBy']);
		$this->assertMatchesRegularExpression('/^RW\d{14}[A-Z0-9]{6}$/', $batch['msgId']);
		$this->assertSame([['invoiceId' => 4, 'number' => 'RE-2026-0004', 'code' => 'SCHEME_MISMATCH']], array_map(
			static fn (array $s) => ['invoiceId' => $s['invoiceId'], 'number' => $s['number'], 'code' => $s['code']], $result['skipped']));
		foreach ([1, 2, 3] as $id) {
			$this->assertSame('scheduled', $this->invoiceRows[$id]->getDebitStatus());
		}
		$this->assertNull($this->invoiceRows[4]->getDebitStatus());
		$this->assertSame(['RCUR', 'RCUR', 'FNAL'], array_map(static fn (SepaItem $i) => $i->getSequenceType(), $this->insertedItems));
		$this->assertSame(hash('sha256', (string)$this->frozen), $this->insertedBatch?->getFileSha256());

		$x = $this->xpath((string)$this->frozen);
		$this->assertSame('3', $x->evaluate('string(//p:GrpHdr/p:NbOfTxs)'));
		$this->assertSame('125.00', $x->evaluate('string(//p:GrpHdr/p:CtrlSum)'));
		$this->assertSame('CORE', $x->evaluate('string(//p:PmtInf[1]/p:PmtTpInf/p:LclInstrm/p:Cd)'));
		$this->assertSame('DE02120300000000202051', $x->evaluate('string(//p:DrctDbtTxInf[1]/p:DbtrAcct/p:Id/p:IBAN)'), 'the file carries the full IBAN');
		$this->assertSame('RE-2026-0001', $x->evaluate('string(//p:DrctDbtTxInf[p:InstdAmt="100.00"]/p:PmtId/p:EndToEndId)'));
		$this->assertSame('Rechnung RE-2026-0001 vom 01.12.2026', $x->evaluate('string(//p:DrctDbtTxInf[p:InstdAmt="100.00"]/p:RmtInf/p:Ustrd)'));
	}

	public function testTheBatchFileMatchesTheDkSchema(): void {
		$xsd = getenv('RW_PAIN008_XSD');
		if (!is_string($xsd) || $xsd === '' || !is_file($xsd)) {
			$this->markTestSkipped('RW_PAIN008_XSD is not set.');
		}
		$this->mandate(5);
		$this->mandate(6, recurring: 0, iban: 'CH9300762011623852957', city: 'Zürich', country: 'CH');
		$this->invoice(1, 5);
		$this->invoice(2, 6, '2026-12-28');
		$this->service()->create([1, 2], 'CORE', 'alice');

		$dom = new DOMDocument();
		$dom->loadXML((string)$this->frozen);
		libxml_use_internal_errors(true);
		// The app blocks external entities after rendering an e-invoice; the schema file needs the default loader.
		$loader = libxml_get_external_entity_loader();
		libxml_set_external_entity_loader(null);
		try {
			$valid = $dom->schemaValidate($xsd);
		} finally {
			libxml_set_external_entity_loader($loader);
		}
		$errors = array_map(static fn (\LibXMLError $e) => trim($e->message), libxml_get_errors());
		libxml_clear_errors();
		$this->assertTrue($valid, implode("\n", $errors));
	}

	public function testCreateRechecksEveryInvoiceAndMandate(): void {
		$this->mandate(5);
		$this->mandate(6, status: 'revoked');
		$this->mandate(8, recurring: 0);
		$this->mandate(9, final: 1);
		$this->openMandates = [8];
		$this->invoice(1, 5);
		$this->invoice(2, 5, debit: 'scheduled');
		$this->invoice(3, 6);
		$this->invoice(4, 8);
		$this->invoice(5, 9);
		$this->invoice(6, 9);
		$this->invoice(7, 5, '2027-01-05');
		$paid = $this->invoice(8, 5);
		$paid->setPaidAt(new DateTime('2026-12-15'));

		$result = $this->service()->create([1, 2, 3, 4, 5, 6, 7, 8, 99], 'CORE', 'alice');

		$codes = [];
		foreach ($result['skipped'] as $s) {
			$codes[$s['invoiceId']] = $s['code'];
		}
		$this->assertSame([
			2 => 'ALREADY_SCHEDULED',
			3 => 'MANDATE_REVOKED',
			4 => 'MANDATE_IN_OPEN_BATCH',
			6 => 'MANDATE_IN_OPEN_BATCH',
			7 => 'TOO_EARLY',
			8 => 'NOT_COLLECTABLE',
			99 => 'NOT_FOUND',
		], $codes);
		$this->assertSame(2, $result['batch']['txCount']);
	}

	public function testCreateWithNothingCollectableChangesNothing(): void {
		$this->mandate(5, status: 'revoked');
		$this->invoice(1, 5);
		$this->batches->expects($this->never())->method('insert');
		$this->store->expects($this->never())->method('freeze');

		try {
			$this->service()->create([1], 'CORE', 'alice');
			$this->fail('Erwartete ValidationException');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::VALIDATION_FAILED, $e->getErrorCode());
		}
		$this->assertNull($this->invoiceRows[1]->getDebitStatus());
	}

	/** @return array<string, array{mixed, string}> */
	public static function badCreateInput(): array {
		return [
			'unknown scheme' => [[[1], 'COR1'], 'scheme'],
			'no ids' => [[[], 'CORE'], 'ids'],
			'ids not numbers' => [[['x'], 'CORE'], 'ids'],
		];
	}

	/** @param array{array<mixed>, string} $input */
	#[DataProvider('badCreateInput')]
	public function testCreateRejectsBadInput(array $input): void {
		$this->expectException(ValidationException::class);
		$this->service()->create($input[0], $input[1], 'alice');
	}

	public function testCreateNeedsCreditorData(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->settings->setSepaCreditorId('');

		$this->expectException(ValidationException::class);
		$this->service()->create([1], 'CORE', 'alice');
	}

	public function testCreateNeedsTheLicense(): void {
		$this->sepa = false;

		$this->expectException(FeatureLockedException::class);
		$this->service()->create([1], 'CORE', 'alice');
	}

	// --- file, get, list ----------------------------------------------------

	public function testTheFileIsFrozenAndServedUnchanged(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$service = $this->service();
		$service->create([1], 'CORE', 'alice');

		$first = $service->file(40);
		$second = $this->service('2026-12-17T10:00:00Z')->file(40);

		$this->assertSame($first['content'], $second['content']);
		$this->assertSame($this->frozen, $first['content']);
		$this->assertMatchesRegularExpression('/^Lastschriften-CORE-RW\d{14}[A-Z0-9]{6}\.xml$/', $first['filename']);
	}

	public function testUnknownBatchIsNotFound(): void {
		$this->expectException(NotFoundException::class);
		$this->service()->get(41);
	}

	public function testGetShowsItemsWithTheCurrentMandateState(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->service()->create([1], 'CORE', 'alice');
		$this->mandateRows[5]->setStatus('revoked');

		$batch = $this->service()->get(40);

		$this->assertCount(1, $batch['items']);
		$this->assertFalse($batch['items'][0]['mandateUsable']);
		$this->assertSame('RE-2026-0001', $batch['items'][0]['invoiceNumber']);
	}

	// --- submit, discard ----------------------------------------------------

	public function testSubmitCountsTheCollectionAtTheMandateAndEndsSingleUseMandates(): void {
		$this->mandate(5);
		$this->mandate(6, final: 1);
		$this->mandate(8, recurring: 0);
		$this->invoice(1, 5, '2026-12-21');
		$this->invoice(2, 6, '2026-12-22');
		$this->invoice(3, 8, '2026-12-23');
		$this->service()->create([1, 2, 3], 'CORE', 'alice');

		$result = $this->service()->submit(40, 'bob');

		$this->assertSame('submitted', $result['batch']['status']);
		$this->assertSame('bob', $result['batch']['submittedBy']);
		$this->assertSame([], $result['warnings']);
		foreach ([1, 2, 3] as $id) {
			$this->assertSame('submitted', $this->invoiceRows[$id]->getDebitStatus());
		}
		$this->assertSame('2026-12-21', $this->mandateRows[5]->getFirstCollectedAt()?->format('Y-m-d'));
		$this->assertSame('2026-12-21', $this->mandateRows[5]->getLastCollectedAt()?->format('Y-m-d'));
		$this->assertSame('active', $this->mandateRows[5]->getStatus());
		$this->assertSame('completed', $this->mandateRows[6]->getStatus(), 'FNAL ends the mandate');
		$this->assertSame('completed', $this->mandateRows[8]->getStatus(), 'a one-off mandate is used up');
		$this->assertNull($this->mandateRows[6]->getRevokedAt(), 'used up is not revoked');
	}

	public function testSubmitKeepsAnEarlierFirstCollectionAndALaterLastOne(): void {
		$m = $this->mandate(5);
		$m->setFirstCollectedAt(new DateTime('2026-01-15'));
		$m->setLastCollectedAt(new DateTime('2027-02-01'));
		$this->invoice(1, 5);
		$this->service()->create([1], 'CORE', 'alice');

		$this->service()->submit(40, 'bob');

		$this->assertSame('2026-01-15', $m->getFirstCollectedAt()?->format('Y-m-d'));
		$this->assertSame('2027-02-01', $m->getLastCollectedAt()?->format('Y-m-d'));
	}

	public function testSubmitWarnsAboutMandatesRevokedSinceTheFileWasMade(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->service()->create([1], 'CORE', 'alice');
		$this->mandateRows[5]->setStatus('revoked');

		$result = $this->service()->submit(40, 'bob');

		$this->assertSame(['M-5'], $result['warnings']['revokedMandates']);
	}

	public function testSubmittedFilesCannotBeSubmittedOrDiscardedAgain(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->service()->create([1], 'CORE', 'alice');
		$this->service()->submit(40, 'bob');

		foreach (['submit', 'discard'] as $action) {
			try {
				$this->service()->$action(40, 'bob');
				$this->fail('Erwartete IllegalStateException für ' . $action);
			} catch (IllegalStateException $e) {
				$this->assertSame(ErrorCode::SEPA_BATCH_STATE_INVALID, $e->getErrorCode());
			}
		}
	}

	public function testDiscardReleasesTheInvoices(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->invoice(2, 5, debit: 'returned');
		$this->service()->create([1, 2], 'CORE', 'alice');
		$this->audit->expects($this->exactly(2))->method('record')->with(AuditEntry::DEBIT_DISCARDED, $this->isInstanceOf(Invoice::class));

		$result = $this->service()->discard(40, 'bob');

		$this->assertSame('discarded', $result['batch']['status']);
		$this->assertSame('bob', $result['batch']['discardedBy']);
		$this->assertNull($this->invoiceRows[1]->getDebitStatus());
		$this->assertNull($this->invoiceRows[2]->getDebitStatus());
		$this->assertNull($this->mandateRows[5]->getLastCollectedAt());
	}

	public function testDiscardedFilesStayDiscarded(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->service()->create([1], 'CORE', 'alice');
		$this->service()->discard(40, 'bob');

		$this->expectException(IllegalStateException::class);
		$this->service()->submit(40, 'bob');
	}

	// --- second review round -------------------------------------------------

	public function testASecondFileSeesTheSingleUseMandateOfTheFirst(): void {
		$this->mandate(8, recurring: 0);
		$this->invoice(1, 8);
		$this->invoice(2, 8, '2026-12-22');
		$this->service()->create([1], 'CORE', 'alice');

		try {
			$this->service()->create([2], 'CORE', 'alice');
			$this->fail('Erwartete ValidationException');
		} catch (ValidationException) {
		}
		$this->assertSame([8, 8], $this->lockedMandates, 'the mandate is locked before its open items are read');
	}

	public function testInvoicesAreLockedInAscendingOrder(): void {
		$this->mandate(5);
		foreach ([9, 2, 5] as $id) {
			$this->invoice($id, 5);
		}

		$this->service()->create(['9', 2, 5, 2], 'CORE', 'alice');

		$this->assertSame([2, 5, 9], $this->lockedInvoices);
	}

	public function testTheFourteenDayRuleLooksAtTheCollectionDate(): void {
		$this->mandate(5);
		// Today is Saturday 12 December; 14 days on is Saturday 26 December, so collection moves to Monday 28.
		$this->invoice(1, 5, '2026-12-26');
		$this->invoice(2, 5, '2026-12-23');

		$due = $this->service('2026-12-12T10:00:00Z')->due(null);
		$problems = array_column(array_map(static fn (array $i) => [$i['invoiceId'], $i['problem']['code'] ?? null], $due['items']), 1, 0);
		$this->assertSame([1 => 'TOO_EARLY', 2 => null], $problems);

		$result = $this->service('2026-12-12T10:00:00Z')->create([1, 2], 'CORE', 'alice');
		$this->assertSame([['invoiceId' => 1, 'code' => 'TOO_EARLY']], array_map(static fn (array $s) => ['invoiceId' => $s['invoiceId'], 'code' => $s['code']], $result['skipped']));
	}

	public function testALaterCutOffShowsInvoicesThatAreStillTooEarly(): void {
		$this->mandate(5);
		$this->invoice(1, 5, '2027-01-08');

		$this->assertSame('TOO_EARLY', $this->service()->due('2027-01-10')['items'][0]['problem']['code']);
	}

	public function testExpiryIsJudgedOnTheCollectionDate(): void {
		// Signed 20 December 2023: still valid today (16 December 2026), expired after 20 December 2026.
		$this->mandate(5, signedAt: '2023-12-20');
		$this->invoice(1, 5, '2026-12-22');
		$this->invoice(2, 5, '2026-12-18');

		$due = $this->service()->due(null);
		$problems = array_column(array_map(static fn (array $i) => [$i['invoiceId'], $i['problem']['code'] ?? null], $due['items']), 1, 0);
		$this->assertSame([1 => 'MANDATE_EXPIRED', 2 => null], $problems);
	}

	public function testAFailureAfterFreezingRemovesTheFile(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->failBatchUpdate = true;

		try {
			$this->service()->create([1], 'CORE', 'alice');
			$this->fail('Erwartete RuntimeException');
		} catch (\RuntimeException $e) {
			$this->assertSame('database gone', $e->getMessage());
		}
		$this->assertCount(1, $this->deleted, 'no orphaned file with full IBANs');
		$this->assertMatchesRegularExpression('/^RW\d{14}[A-Z0-9]{6}$/', $this->deleted[0]);
	}

	public function testADiscardedFileIsNotServedAndItsBytesAreRemoved(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->service()->create([1], 'CORE', 'alice');
		$msgId = (string)$this->insertedBatch?->getMsgId();

		$this->service()->discard(40, 'bob');

		$this->assertSame([$msgId], $this->deleted);
		try {
			$this->service()->file(40);
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::SEPA_BATCH_STATE_INVALID, $e->getErrorCode());
		}
		$this->assertSame($msgId, $this->service()->get(40)['msgId'], 'the record stays as proof');
	}

	public function testATamperedFileIsRefused(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->service()->create([1], 'CORE', 'alice');
		$store = $this->createMock(SepaFileStore::class);
		$store->method('read')->willThrowException((new IllegalStateException('kaputt'))->withErrorCode(ErrorCode::SEPA_FILE_INTEGRITY));
		$this->store = $store;

		$this->expectException(IllegalStateException::class);
		$this->service()->file(40);
	}

	public function testTheDownloadIsAudited(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->service()->create([1], 'CORE', 'alice');
		$this->audit->expects($this->once())->method('recordSepaBatch')->with('sepa_batch_download', 40);

		$this->service()->file(40);
	}

	public function testMandateEventsWaitForTheCommit(): void {
		$this->mandate(6, final: 1);
		$this->invoice(1, 6);
		$this->service()->create([1], 'CORE', 'alice');
		$order = [];
		$this->audit->expects($this->never())->method('recordMandate');
		$this->audit->method('queueMandate')->willReturnCallback(function (string $action) use (&$order): void {
			$order[] = 'queue:' . $action;
		});
		$this->audit->method('flush')->willReturnCallback(function () use (&$order): void {
			$order[] = 'flush';
		});

		$this->service()->submit(40, 'bob');

		$this->assertSame(['queue:complete_after_final_collection', 'flush'], $order);
	}

	/** @return array<string, array{string}> */
	public static function finishingActions(): array {
		return ['list' => ['list'], 'show' => ['get'], 'download' => ['file'], 'submit' => ['submit'], 'discard' => ['discard']];
	}

	#[DataProvider('finishingActions')]
	public function testFinishingAFileWorksWithoutTheLicense(string $action): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->service()->create([1], 'CORE', 'alice');
		$this->sepa = false;

		$result = match ($action) {
			'list' => $this->service()->list(),
			'submit', 'discard' => $this->service()->$action(40, 'bob'),
			default => $this->service()->$action(40),
		};

		$this->assertNotEmpty($result);
	}

	public function testANewFileStillNeedsTheLicense(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->sepa = false;

		foreach (['due' => fn () => $this->service()->due(null), 'create' => fn () => $this->service()->create([1], 'CORE', 'alice')] as $name => $call) {
			try {
				$call();
				$this->fail($name . ' must need the license');
			} catch (FeatureLockedException) {
				$this->addToAssertionCount(1);
			}
		}
	}

	// --- fix verification round ----------------------------------------------

	public function testOverlappingFilesLockInvoicesFirstThenMandatesInOneOrder(): void {
		$this->mandate(6);
		$this->mandate(5);
		$this->invoice(1, 6);
		$this->invoice(2, 5);
		$this->invoice(3, 6, '2026-12-22');

		$this->service()->create([3, 2, 1], 'CORE', 'alice');
		$this->assertSame(['invoice:1', 'invoice:2', 'invoice:3', 'mandate:5', 'mandate:6'], $this->locks);

		$this->locks = [];
		$this->insertedBatch?->setStatus(SepaBatch::STATUS_DISCARDED);
		$this->invoiceRows[2]->setDebitStatus(null);
		$this->service()->create([2], 'CORE', 'alice');
		$this->assertSame(['invoice:2', 'mandate:5'], $this->locks, 'a subset keeps the same order, so no lock cycle');
	}

	public function testSubmitLocksInvoicesThenMandatesAndReadsMandatesLocked(): void {
		$this->mandate(6);
		$this->mandate(5);
		$this->invoice(1, 6);
		$this->invoice(2, 5);
		$this->service()->create([1, 2], 'CORE', 'alice');
		$this->locks = [];
		$this->mandateReads = [];

		$this->service()->submit(40, 'bob');

		$this->assertSame(['invoice:1', 'invoice:2', 'mandate:5', 'mandate:6'], $this->locks);
		$this->assertSame([], $this->mandateReads, 'no unlocked read of the mandate state');
	}

	public function testAFailingRollbackStillRemovesTheFileAndKeepsTheOriginalError(): void {
		$this->mandate(5);
		$this->invoice(1, 5);
		$this->failBatchUpdate = true;
		$this->failRollback = true;

		try {
			$this->service()->create([1], 'CORE', 'alice');
			$this->fail('Erwartete RuntimeException');
		} catch (\RuntimeException $e) {
			$this->assertSame('database gone', $e->getMessage());
		}
		$this->assertCount(1, $this->deleted);
	}

	// --- 2c: returned direct debits --------------------------------------------

	private function submitted(int $invoiceId = 1, ?string $paidAt = null): Invoice {
		$this->mandate(5);
		$invoice = $this->invoice($invoiceId, 5);
		$this->service()->create([$invoiceId], 'CORE', 'alice');
		$this->service()->submit(40, 'bob');
		if ($paidAt !== null) {
			$invoice->setPaidAt(new DateTime($paidAt));
		}
		return $invoice;
	}

	public function testAReturnMakesTheInvoiceDueAgainAndKeepsTheMandate(): void {
		$invoice = $this->submitted();
		$lastCollected = $this->mandateRows[5]->getLastCollectedAt()?->format('Y-m-d');
		$this->audit->expects($this->once())->method('record')->with(AuditEntry::DEBIT_RETURNED, $invoice);

		$result = $this->service()->recordReturn(1, '  AC04 Konto erloschen ', 'carol');

		$this->assertSame('returned', $invoice->getDebitStatus());
		$this->assertSame(['invoiceId' => 1, 'number' => 'RE-2026-0001', 'debitStatus' => 'returned', 'paymentCleared' => false, 'cancelled' => false], $result);
		$item = $this->insertedItems[0];
		$this->assertSame(SepaItem::STATUS_RETURNED, $item->getStatus());
		$this->assertSame('AC04 Konto erloschen', $item->getReturnReason());
		$this->assertSame('carol', $item->getReturnedBy());
		$this->assertSame(1797415200, $item->getReturnedAt());
		$this->assertSame('active', $this->mandateRows[5]->getStatus(), 'the debtor revokes, not the app');
		$this->assertSame($lastCollected, $this->mandateRows[5]->getLastCollectedAt()?->format('Y-m-d'), 'a returned collection still counts as presented');
	}

	public function testAReturnUndoesARecordedPayment(): void {
		$invoice = $this->submitted(paidAt: '2026-12-30');
		$invoice->setReceivedCents(100);
		$actions = [];
		$this->audit->method('record')->willReturnCallback(function (string $action) use (&$actions): void {
			$actions[] = $action;
		});

		$result = $this->service()->recordReturn(1, null, 'carol');

		$this->assertTrue($result['paymentCleared']);
		$this->assertNull($invoice->getPaidAt());
		$this->assertNull($invoice->getReceivedCents());
		$this->assertSame([AuditEntry::UNPAY, AuditEntry::DEBIT_RETURNED], $actions);
		$this->assertNull($this->insertedItems[0]->getReturnReason());
	}

	public function testAReturnOfADeductedAdvanceNeedsTheFinalInvoiceCancelledFirst(): void {
		$advance = $this->submitted(paidAt: '2026-12-30');
		$advance->setBillingKind(Invoice::BILLING_PARTIAL);
		$advance->setOrderId(9);
		$final = new Invoice();
		$final->setInvoiceType(Invoice::TYPE_INVOICE);
		$final->setBillingKind(Invoice::BILLING_FINAL);
		$final->setStatus(Invoice::STATUS_COMMITTED);
		$final->setNumber('RE-2026-0077');
		$this->invoicesByOrder = [9 => [$advance, $final]];
		$this->invoiceRows[9] = new Invoice();
		$this->locks = [];

		try {
			$this->service()->recordReturn(1, null, 'carol');
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::ORDER_STATE_INVALID, $e->getErrorCode());
			$this->assertStringContainsString('RE-2026-0077', $e->getMessage());
		}
		$this->assertNotNull($advance->getPaidAt());
		$this->assertSame(['invoice:9', 'invoice:1'], $this->locks);

		$final->setStatus(Invoice::STATUS_CANCELLED);
		$this->invoiceService->expects($this->once())->method('refreshFinalDraft')->with($this->callback(static fn (Invoice $i): bool => $i === $advance && $i->getPaidAt() === null));
		$this->assertTrue($this->service()->recordReturn(1, null, 'carol')['paymentCleared']);
	}

	public function testACancelledAdvanceWasNotDeductedAndTakesItsReturn(): void {
		$advance = $this->submitted();
		$advance->setBillingKind(Invoice::BILLING_PARTIAL);
		$advance->setOrderId(9);
		$advance->setStatus(Invoice::STATUS_CANCELLED);
		$final = new Invoice();
		$final->setInvoiceType(Invoice::TYPE_INVOICE);
		$final->setBillingKind(Invoice::BILLING_FINAL);
		$final->setStatus(Invoice::STATUS_COMMITTED);
		$this->invoicesByOrder = [9 => [$advance, $final]];
		$this->invoiceRows[9] = new Invoice();
		$this->invoiceService->expects($this->never())->method('refreshFinalDraft');

		$this->assertTrue($this->service()->recordReturn(1, null, 'carol')['cancelled']);
	}

	/** @return array<string, array{?string}> */
	public static function notReturnable(): array {
		return ['never in a file' => [null], 'still scheduled' => ['scheduled'], 'already returned' => ['returned']];
	}

	#[DataProvider('notReturnable')]
	public function testOnlyASubmittedCollectionCanBeReturned(?string $debitStatus): void {
		$this->mandate(5);
		$this->invoice(1, 5, debit: $debitStatus);

		try {
			$this->service()->recordReturn(1, null, 'carol');
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::DIRECT_DEBIT_NOT_SUBMITTED, $e->getErrorCode());
		}
	}

	public function testRecordingTheSameReturnTwiceFails(): void {
		$this->submitted();
		$this->service()->recordReturn(1, null, 'carol');

		try {
			$this->service()->recordReturn(1, null, 'carol');
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::DIRECT_DEBIT_NOT_SUBMITTED, $e->getErrorCode());
		}
	}

	public function testAReturnOfAnUnknownInvoiceIsNotFound(): void {
		$this->expectException(NotFoundException::class);
		$this->service()->recordReturn(99, null, 'carol');
	}

	/** @return array<string, array{mixed}> */
	public static function badReasons(): array {
		return ['too long' => [str_repeat('x', 141)], 'not text' => [['AC04']], 'invalid UTF-8' => ["AC04\xC3"]];
	}

	#[DataProvider('badReasons')]
	public function testTheReasonIsShortText(mixed $reason): void {
		$this->submitted();

		$this->expectException(ValidationException::class);
		$this->service()->recordReturn(1, $reason, 'carol');
	}

	public function testAReturnNeedsNoLicense(): void {
		$invoice = $this->submitted();
		$this->sepa = false;

		$this->service()->recordReturn(1, null, 'carol');

		$this->assertSame('returned', $invoice->getDebitStatus());
	}

	public function testAReturnedInvoiceCanBeCollectedAgain(): void {
		$invoice = $this->submitted();
		$this->service()->recordReturn(1, null, 'carol');
		$this->insertedItems = [];
		$this->insertedBatch = null;

		$this->service()->create([1], 'CORE', 'alice');

		$this->assertSame('scheduled', $invoice->getDebitStatus());
	}

	public function testTheBatchShowsReturnedItems(): void {
		$this->submitted();
		$this->service()->recordReturn(1, 'AC04', 'carol');

		$item = $this->service()->get(40)['items'][0];

		$this->assertSame('returned', $item['status']);
		$this->assertSame('AC04', $item['returnReason']);
	}

	// --- 2c review round ------------------------------------------------------

	public function testAReturnOnACancelledInvoiceKeepsItsPayment(): void {
		$invoice = $this->submitted(paidAt: '2026-12-30');
		$invoice->setStatus(Invoice::STATUS_CANCELLED);
		$actions = [];
		$this->audit->method('record')->willReturnCallback(function (string $action) use (&$actions): void {
			$actions[] = $action;
		});

		$result = $this->service()->recordReturn(1, null, 'carol');

		$this->assertFalse($result['paymentCleared']);
		$this->assertTrue($result['cancelled']);
		$this->assertSame('2026-12-30', $invoice->getPaidAt()?->format('Y-m-d'));
		$this->assertSame([AuditEntry::DEBIT_RETURNED], $actions);
		$this->assertSame('returned', $invoice->getDebitStatus());
	}

	public function testUndoingAPaymentTouchesTheInvoice(): void {
		$invoice = $this->submitted(paidAt: '2026-12-30');
		$invoice->setUpdatedAt(new DateTime('2026-01-01'));

		$this->service()->recordReturn(1, null, 'carol');

		$this->assertGreaterThan('2026-01-01', $invoice->getUpdatedAt()?->format('Y-m-d'));
	}

	/** @return array<string, array{string}> */
	public static function controlCharacters(): array {
		return [
			'NUL' => ["AC04\0"],
			'bell' => ["AC04\u{0007}"],
			'bidi override' => ["AC04 \u{202E}rewol"],
			'zero width space' => ["AC\u{200B}04"],
		];
	}

	#[DataProvider('controlCharacters')]
	public function testTheReasonRefusesControlAndFormatCharacters(string $reason): void {
		$this->submitted();

		try {
			$this->service()->recordReturn(1, $reason, 'carol');
			$this->fail('Erwartete ValidationException');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::VALIDATION_FAILED, $e->getErrorCode());
		}
	}

	public function testAReasonOfOnlySpacesIsNoReason(): void {
		$this->submitted();

		$this->service()->recordReturn(1, "   \t ", 'carol');

		$this->assertNull($this->insertedItems[0]->getReturnReason());
	}

	/** @return array<string, array{string}> */
	public static function noInvoices(): array {
		return [
			'cancellation document' => [Invoice::TYPE_CANCELLATION],
			'quote' => [Invoice::TYPE_QUOTE],
			'recurring template' => [Invoice::TYPE_RECURRING_TEMPLATE],
		];
	}

	#[DataProvider('noInvoices')]
	public function testOnlyInvoicesTakeAReturn(string $type): void {
		$this->mandate(5);
		$this->invoice(1, 5, debit: 'submitted')->setInvoiceType($type);

		try {
			$this->service()->recordReturn(1, null, 'carol');
			$this->fail('Erwartete NotFoundException');
		} catch (NotFoundException $e) {
			$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $e->getErrorCode());
		}
	}

	public function testASubmittedStatusWithoutItsItemIsRefused(): void {
		$this->mandate(5);
		$this->invoice(1, 5, debit: 'submitted');

		try {
			$this->service()->recordReturn(1, null, 'carol');
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::DIRECT_DEBIT_NOT_SUBMITTED, $e->getErrorCode());
		}
	}

	public function testAFailingWriteRollsTheReturnBack(): void {
		$this->submitted();
		$this->invoices = $this->createMock(InvoiceMapper::class);
		$this->invoices->method('findOneForUpdate')->willReturnCallback(fn (int $id) => $this->invoiceRows[$id]);
		$this->invoices->method('update')->willThrowException(new \RuntimeException('database gone'));
		$this->audit->expects($this->once())->method('discard');
		$this->audit->expects($this->never())->method('flush');

		try {
			$this->service()->recordReturn(1, null, 'carol');
			$this->fail('Erwartete RuntimeException');
		} catch (\RuntimeException $e) {
			$this->assertSame('database gone', $e->getMessage());
		}
		$this->assertSame(1, $this->rollbacks);
	}

	public function testAReturnedOneOffCollectionCannotBeCollectedAgain(): void {
		$this->mandate(8, recurring: 0);
		$this->invoice(1, 8);
		$this->service()->create([1], 'CORE', 'alice');
		$this->service()->submit(40, 'bob');
		$this->service()->recordReturn(1, null, 'carol');

		$problem = $this->service()->due(null)['items'][0]['problem'];

		$this->assertSame('MANDATE_COMPLETED', $problem['code']);
		$this->assertStringContainsString('Überweisung', $problem['message']);
		$this->assertStringContainsString('Storno', $problem['message']);
	}

	public function testBatchesNameTheirUsers(): void {
		$this->submitted();

		$batch = $this->service()->list()[0];
		$this->assertSame('Alice Adler', $batch['createdByName']);
		$this->assertSame('Bob Berg', $batch['submittedByName']);
		$this->assertNull($batch['discardedByName']);
		$this->assertSame('Bob Berg', $this->service()->get(40)['submittedByName']);
	}

	public function testItemsCarryTheSequenceForTheReturnDialog(): void {
		$this->submitted();

		$this->assertSame('RCUR', $this->service()->get(40)['items'][0]['sequenceType']);
	}

	public function testAFileTakesNoInvoiceOfAnotherCompany(): void {
		$this->mandate(1)->setCompanyId(8);
		$this->mandate(2)->setCompanyId(3);
		$this->invoice(10, 1)->setCompanyId(8);
		$this->invoice(11, 2)->setCompanyId(3);

		$result = $this->service()->create([10, 11], 'CORE', 'alice', 8);

		$this->assertSame([[11, 'OTHER_COMPANY']], array_map(static fn (array $s): array => [$s['invoiceId'], $s['code']], $result['skipped']));
		$this->assertSame([10], array_map(static fn (SepaItem $i): int => $i->getInvoiceId(), $this->insertedItems));
		$this->assertSame([8], array_values(array_unique($this->companiesRead)));
	}

	public function testAMandateOnlyCountsForTheCompanyItWasGivenTo(): void {
		$this->mandate(1)->setCompanyId(3);
		$this->invoice(10, 1)->setCompanyId(8);

		$this->assertSame('MANDATE_OTHER_COMPANY', $this->service()->due(null, 8)['items'][0]['problem']['code']);
	}

	public function testDueInvoicesAndFilesAreReadPerCompany(): void {
		$this->invoices->expects($this->once())->method('findDirectDebitDue')->with($this->anything(), 8);
		$this->batches->expects($this->once())->method('findRecent')->with($this->anything(), 8);

		$this->service()->due(null, 8);
		$this->service()->list(8);
	}

	public function testAnUnknownCompanyIsRefused(): void {
		$this->expectException(ValidationException::class);
		$this->service()->due(null, 99);
	}
}
