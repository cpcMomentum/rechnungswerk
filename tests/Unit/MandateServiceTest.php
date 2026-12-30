<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\Customer;
use OCA\Rechnungswerk\Db\CustomerMapper;
use OCA\Rechnungswerk\Db\Mandate;
use OCA\Rechnungswerk\Db\MandateMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\MandateService;
use OCA\Rechnungswerk\Service\SettingsService;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\DB\Exception as DbException;
use OCP\Security\ICrypto;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class MandateServiceTest extends TestCase {

	use CompanyClockStub;
	use TranslatorStub;

	private const IBAN = 'DE89370400440532013000';
	private const NOW = 1781600000;

	private MandateMapper&MockObject $mapper;
	private CustomerMapper&MockObject $customers;
	private AuditService&MockObject $audit;
	/** @var list<string> */
	private array $logged = [];

	protected function setUp(): void {
		parent::setUp();
		$this->mapper = $this->createMock(MandateMapper::class);
		$this->customers = $this->createMock(CustomerMapper::class);
		$this->audit = $this->createMock(AuditService::class);
		$this->logged = [];
	}

	private function service(): MandateService {
		$crypto = $this->createMock(ICrypto::class);
		$crypto->method('encrypt')->willReturnCallback(static fn (string $p) => 'enc(' . strrev($p) . ')');
		$crypto->method('decrypt')->willReturnCallback(static fn (string $c) => strrev(substr($c, 4, -1)));
		$crypto->method('calculateHMAC')->willReturnCallback(static fn (string $m) => hash('sha512', 'k' . $m, true));

		$time = $this->createMock(ITimeFactory::class);
		$time->method('getTime')->willReturn(self::NOW);

		$logger = $this->createMock(LoggerInterface::class);
		foreach (['emergency', 'alert', 'critical', 'error', 'warning', 'notice', 'info', 'debug'] as $level) {
			$logger->method($level)->willReturnCallback(function (string|\Stringable $message, array $context = []): void {
				$this->logged[] = $message . ' ' . json_encode($context);
			});
		}

		return new MandateService(
			$this->mapper,
			$this->customers,
			$crypto,
			$this->companyClock('2026-12-16T10:00:00Z', 'Europe/Berlin', '', [8 => 'Pacific/Kiritimati']),
			$this->settingsService(),
			$this->audit,
			$time,
			$logger,
			$this->l10nStub(),
		);
	}

	private function settingsService(): SettingsService {
		$company = new Settings();
		$company->setId(5);
		$service = $this->createMock(SettingsService::class);
		$further = new Settings();
		$further->setId(8);
		$service->method('getCompany')->willReturnCallback(static fn (?int $id): Settings => $id === 8 ? $further : $company);
		return $service;
	}

	/** @return array<string, mixed> */
	private function data(array $override = []): array {
		return array_merge([
			'reference' => 'M-2026-0001',
			'signedAt' => '2026-12-01',
			'scheme' => 'CORE',
			'accountHolder' => 'Erika Mustermann',
			'iban' => 'DE89 3704 0044 0532 0130 00',
		], $override);
	}

	private function captureInsert(?Mandate &$stored): void {
		$this->mapper->method('insert')->willReturnCallback(function (Mandate $m) use (&$stored) {
			$m->setId(11);
			$stored = $m;
			return $m;
		});
	}

	public function testCreateStoresTheIbanEncryptedAndAnswersMasked(): void {
		$stored = null;
		$this->captureInsert($stored);

		$result = $this->service()->create('alice', $this->data(), 3);

		$this->assertTrue($result['created']);
		$this->assertSame('enc(' . strrev(self::IBAN) . ')', $stored->getIbanEnc());
		$this->assertSame(bin2hex(hash('sha512', 'k' . self::IBAN, true)), $stored->getIbanHmac());
		$this->assertSame('DE89 •••• 3000', $stored->getIbanMasked());
		$this->assertSame(Mandate::STATUS_ACTIVE, $stored->getStatus());
		$this->assertSame(1, $stored->getRecurring());
		$this->assertSame('alice', $stored->getCreatedBy());
		$this->assertSame(3, $stored->getApiKeyId());
		$this->assertSame(5, $stored->getCompanyId());
		$this->assertSame(self::NOW, $stored->getCreatedAt());
		$this->assertSame(11, $result['mandate']['id']);
		$this->assertSame('DE89 •••• 3000', $result['mandate']['ibanMasked']);
		$this->assertSame(Mandate::STATUS_ACTIVE, $result['mandate']['status']);
		$this->assertSame(Mandate::SEQ_RCUR, $result['mandate']['sequenceType']);
		$this->assertStringNotContainsString(self::IBAN, json_encode($result));
		$this->assertStringNotContainsString('0532013000', json_encode($result));
	}

	public function testTheSignatureDateIsJudgedInTheZoneOfTheCompany(): void {
		$stored = null;
		$this->captureInsert($stored);

		$this->service()->create('alice', $this->data(['signedAt' => '2026-12-17', 'companyId' => 8]), null);
		$this->assertSame(8, $stored->getCompanyId());

		$this->expectException(ValidationException::class);
		$this->service()->create('alice', $this->data(['signedAt' => '2026-12-17']), null);
	}

	public function testCreateNormalizesSchemeAndBic(): void {
		$stored = null;
		$this->captureInsert($stored);

		$this->service()->create('alice', $this->data(['scheme' => 'b2b', 'bic' => 'cobadeffxxx', 'recurring' => false]), null);

		$this->assertSame(Mandate::SCHEME_B2B, $stored->getScheme());
		$this->assertSame('COBADEFFXXX', $stored->getBic());
		$this->assertSame(0, $stored->getRecurring());
		$this->assertNull($stored->getApiKeyId());
	}

	public function testCreateAcceptsAnExistingCustomerAndDebtorAddress(): void {
		$this->customers->expects($this->once())->method('findOne')->with(7)->willReturn(new Customer());
		$stored = null;
		$this->captureInsert($stored);

		$this->service()->create('alice', $this->data(['customerId' => 7, 'debtorAddress' => ['street' => 'Hauptstr. 1', 'postalCode' => '12345', 'city' => 'Berlin', 'country' => 'de']]), null);

		$this->assertSame(7, $stored->getCustomerId());
		$this->assertSame('Hauptstr. 1', $stored->getDebtorStreet());
		$this->assertSame('DE', $stored->getDebtorCountry());
	}

	public function testUnknownCustomerIsAValidationError(): void {
		$this->customers->method('findOne')->willThrowException(new DoesNotExistException('none'));
		$this->mapper->expects($this->never())->method('insert');

		$this->expectException(ValidationException::class);
		$this->service()->create('alice', $this->data(['customerId' => 99]), null);
	}

	public function testRepeatingTheSameMandateReturnsTheExistingOne(): void {
		$stored = null;
		$this->captureInsert($stored);
		$this->service()->create('alice', $this->data(), 3);

		$mapper = $this->createMock(MandateMapper::class);
		$mapper->method('findByReference')->with('M-2026-0001')->willReturn($stored);
		$mapper->expects($this->never())->method('insert');
		$this->mapper = $mapper;

		$result = $this->service()->create('alice', $this->data(['iban' => self::IBAN]), 3);

		$this->assertFalse($result['created']);
		$this->assertSame(11, $result['mandate']['id']);
	}

	/** @return array<string, array{array<string, mixed>}> */
	public static function conflictingChanges(): array {
		return [
			'other iban' => [['iban' => 'AT611904300234573201']],
			'other holder' => [['accountHolder' => 'Max Mustermann']],
			'other scheme' => [['scheme' => 'B2B']],
			'other date' => [['signedAt' => '2026-11-30']],
			'one-off instead of recurring' => [['recurring' => false]],
			'bic added' => [['bic' => 'COBADEFF']],
		];
	}

	/** @param array<string, mixed> $change */
	#[DataProvider('conflictingChanges')]
	public function testSameReferenceWithOtherDataIsAConflict(array $change): void {
		$stored = null;
		$this->captureInsert($stored);
		$this->service()->create('alice', $this->data(), null);

		$mapper = $this->createMock(MandateMapper::class);
		$mapper->method('findByReference')->willReturn($stored);
		$mapper->expects($this->never())->method('insert');
		$this->mapper = $mapper;

		try {
			$this->service()->create('alice', $this->data($change), null);
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::MANDATE_REFERENCE_CONFLICT, $e->getErrorCode());
			$this->assertStringNotContainsString('AT611904300234573201', $e->getMessage());
		}
	}

	public function testConcurrentInsertLosingAtTheUniqueIndexReturnsTheWinner(): void {
		$winner = null;
		$this->captureInsert($winner);
		$this->service()->create('alice', $this->data(), null);

		$violation = $this->createMock(DbException::class);
		$violation->method('getReason')->willReturn(DbException::REASON_UNIQUE_CONSTRAINT_VIOLATION);
		$mapper = $this->createMock(MandateMapper::class);
		$mapper->method('findByReference')->willReturnOnConsecutiveCalls(null, $winner);
		$mapper->method('insert')->willThrowException($violation);
		$this->mapper = $mapper;

		$result = $this->service()->create('alice', $this->data(), null);

		$this->assertFalse($result['created']);
		$this->assertSame(11, $result['mandate']['id']);
	}

	public function testAnotherDatabaseErrorIsNotSwallowed(): void {
		$other = $this->createMock(DbException::class);
		$other->method('getReason')->willReturn(DbException::REASON_CONNECTION_LOST);
		$this->mapper->method('insert')->willThrowException($other);

		$this->expectException(DbException::class);
		$this->service()->create('alice', $this->data(), null);
	}

	/** @return array<string, array{array<string, mixed>}> */
	public static function invalidInput(): array {
		return [
			'missing reference' => [['reference' => '']],
			'reference too long' => [['reference' => str_repeat('A', 36)]],
			'reference with space' => [['reference' => 'M 1']],
			'reference with umlaut' => [['reference' => 'MÄ1']],
			'reference starting with slash' => [['reference' => '/M1']],
			'reference with double slash' => [['reference' => 'M//1']],
			'reference not a string' => [['reference' => 12]],
			'unknown scheme' => [['scheme' => 'COR1']],
			'missing scheme' => [['scheme' => null]],
			'date in wrong format' => [['signedAt' => '01.12.2026']],
			'impossible date' => [['signedAt' => '2026-02-30']],
			'date in the future' => [['signedAt' => '2026-12-17']],
			'missing holder' => [['accountHolder' => '  ']],
			'holder too long' => [['accountHolder' => str_repeat('a', 71)]],
			'iban checksum' => [['iban' => 'DE88370400440532013000']],
			'iban outside sepa' => [['iban' => 'BR1800360305000010009795493C1']],
			'iban missing' => [['iban' => null]],
			'bic format' => [['bic' => 'COBADEFFX']],
			'recurring not a boolean' => [['recurring' => 'yes']],
			'customer id not an integer' => [['customerId' => 'abc']],
			'address not an object' => [['debtorAddress' => 'Berlin']],
			'address country not two letters' => [['debtorAddress' => ['country' => 'DEU']]],
		];
	}

	/** @param array<string, mixed> $change */
	#[DataProvider('invalidInput')]
	public function testInvalidInputIsRejectedBeforeAnythingIsStored(array $change): void {
		$this->mapper->expects($this->never())->method('insert');

		try {
			$this->service()->create('alice', $this->data($change), null);
			$this->fail('Erwartete ValidationException');
		} catch (ValidationException $e) {
			$this->assertSame(ErrorCode::VALIDATION_FAILED, $e->getErrorCode());
			$this->assertStringNotContainsString('0532013000', $e->getMessage());
		}
	}

	public function testSignatureOnTheCompanysTodayIsAccepted(): void {
		$stored = null;
		$this->captureInsert($stored);

		$this->service()->create('alice', $this->data(['signedAt' => '2026-12-16']), null);

		$this->assertSame('2026-12-16', $stored->getSignedAt()?->format('Y-m-d'));
	}

	public function testCreateAndRevokeAreAuditedWithoutTheIban(): void {
		$stored = null;
		$this->captureInsert($stored);
		$actions = [];
		$this->audit->method('recordMandate')->willReturnCallback(function (string $action, Mandate $m) use (&$actions): void {
			$actions[] = $action . '#' . $m->getId();
		});
		$this->mapper->method('find')->willReturnCallback(function () use (&$stored) {
			return $stored;
		});
		$this->mapper->method('update')->willReturnArgument(0);

		$service = $this->service();
		$service->create('alice', $this->data(), 3);
		$service->revoke(11, 3);

		$this->assertSame([MandateService::AUDIT_CREATE . '#11', MandateService::AUDIT_REVOKE . '#11'], $actions);
		$this->assertStringNotContainsString('0532013000', implode("\n", $this->logged));
	}

	private function storedMandate(?int $apiKeyId): Mandate {
		$m = new Mandate();
		$m->setId(5);
		$m->setReference('M-5');
		$m->setStatus(Mandate::STATUS_ACTIVE);
		$m->setRecurring(1);
		$m->setFinalRequested(0);
		$m->setSignedAt(new \DateTime('2026-01-01'));
		$m->setAccountHolder('Erika Mustermann');
		$m->setIbanMasked('DE89 •••• 3000');
		$m->setDebtorCity('Berlin');
		$m->setApiKeyId($apiKeyId);
		return $m;
	}

	public function testRevokeMarksTheMandateAndIsIdempotent(): void {
		$this->mapper->method('find')->with(5)->willReturn($this->storedMandate(null));
		$this->mapper->expects($this->once())->method('update')->willReturnArgument(0);
		$this->audit->expects($this->once())->method('recordMandate');

		$service = $this->service();
		$first = $service->revoke(5, null);
		$second = $service->revoke(5, null);

		$this->assertSame(['id' => 5, 'status' => Mandate::STATUS_REVOKED, 'revokedAt' => self::NOW], $first);
		$this->assertSame($first, $second);
	}

	public function testRevokeAnswerCarriesNoMandateData(): void {
		$this->mapper->method('find')->willReturn($this->storedMandate(3));
		$this->mapper->method('update')->willReturnArgument(0);

		$answer = $this->service()->revoke(5, 3);

		$this->assertSame(['id', 'status', 'revokedAt'], array_keys($answer));
		$this->assertStringNotContainsString('Mustermann', json_encode($answer));
		$this->assertStringNotContainsString('3000', json_encode($answer));
		$this->assertStringNotContainsString('Berlin', json_encode($answer));
	}

	public function testKeyRevokesOnlyMandatesItCreatedItself(): void {
		$this->mapper->method('find')->willReturn($this->storedMandate(3));
		$this->mapper->expects($this->never())->method('update');
		$this->audit->expects($this->never())->method('recordMandate');

		try {
			$this->service()->revoke(5, 4);
			$this->fail('Erwartete NotFoundException');
		} catch (NotFoundException $e) {
			$this->assertSame(ErrorCode::MANDATE_NOT_FOUND, $e->getErrorCode());
		}
	}

	public function testKeyCannotRevokeAMandateCreatedInTheSession(): void {
		$this->mapper->method('find')->willReturn($this->storedMandate(null));
		$this->mapper->expects($this->never())->method('update');

		$this->expectException(NotFoundException::class);
		$this->service()->revoke(5, 4);
	}

	public function testForeignAlreadyRevokedMandateIsAlsoNotFoundForAKey(): void {
		$m = $this->storedMandate(3);
		$m->setStatus(Mandate::STATUS_REVOKED);
		$this->mapper->method('find')->willReturn($m);

		$this->expectException(NotFoundException::class);
		$this->service()->revoke(5, 4);
	}

	public function testTheCreatingKeyMayRevoke(): void {
		$this->mapper->method('find')->willReturn($this->storedMandate(3));
		$this->mapper->expects($this->once())->method('update')->willReturnArgument(0);

		$this->assertSame(Mandate::STATUS_REVOKED, $this->service()->revoke(5, 3)['status']);
	}

	public function testSessionRevokesAnyMandateOfTheCompany(): void {
		$this->mapper->method('find')->willReturn($this->storedMandate(3));
		$this->mapper->expects($this->once())->method('update')->willReturnArgument(0);

		$this->assertSame(Mandate::STATUS_REVOKED, $this->service()->revoke(5, null)['status']);
	}

	public function testRevokingTheMandatesOfACustomerKeepsTheRecords(): void {
		$a = $this->storedMandate(null);
		$b = $this->storedMandate(3);
		$b->setId(6);
		$this->mapper->expects($this->once())->method('findActiveByCustomer')->with(7)->willReturn([$a, $b]);
		$updated = [];
		$this->mapper->method('update')->willReturnCallback(function (Mandate $m) use (&$updated) {
			$updated[] = $m->getId() . ':' . $m->getStatus() . ':' . $m->getRevokedAt();
			return $m;
		});
		$this->mapper->expects($this->never())->method('delete');
		$this->audit->expects($this->exactly(2))->method('recordMandate')->with(MandateService::AUDIT_REVOKE, $this->anything());

		$this->assertSame(2, $this->service()->revokeForCustomer(7));
		$this->assertSame(['5:revoked:' . self::NOW, '6:revoked:' . self::NOW], $updated);
		$this->assertSame('M-5', $a->getReference());
		$this->assertSame('DE89 •••• 3000', $a->getIbanMasked());
	}

	public function testResubmittingARevokedMandateIsAConflictEvenWithTheSameData(): void {
		$stored = null;
		$this->captureInsert($stored);
		$this->service()->create('alice', $this->data(), 3);
		$stored->setStatus(Mandate::STATUS_REVOKED);

		$mapper = $this->createMock(MandateMapper::class);
		$mapper->method('findByReference')->willReturn($stored);
		$mapper->expects($this->never())->method('insert');
		$this->mapper = $mapper;

		try {
			$this->service()->create('alice', $this->data(), 3);
			$this->fail('Erwartete IllegalStateException');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::MANDATE_REFERENCE_CONFLICT, $e->getErrorCode());
			$this->assertStringContainsString('neue Referenz', $e->getMessage());
		}
	}

	public function testUnknownMandateIsNotFound(): void {
		$this->mapper->method('find')->willReturn(null);

		try {
			$this->service()->get(404);
			$this->fail('Erwartete NotFoundException');
		} catch (NotFoundException $e) {
			$this->assertSame(ErrorCode::MANDATE_NOT_FOUND, $e->getErrorCode());
		}
	}

	public function testListPassesTheFiltersAndPresentsMasked(): void {
		$m = new Mandate();
		$m->setId(5);
		$m->setReference('M-1');
		$m->setStatus(Mandate::STATUS_ACTIVE);
		$m->setRecurring(1);
		$m->setFinalRequested(0);
		$m->setSignedAt(new \DateTime('2026-01-01'));
		$m->setIbanEnc('enc(secret)');
		$m->setIbanMasked('DE89 •••• 3000');
		$this->mapper->expects($this->once())->method('findFiltered')->with(5, 'M-1', 7, MandateService::LIST_LIMIT_DEFAULT, 0)->willReturn([$m]);

		$list = $this->service()->list(['reference' => 'M-1', 'customerId' => '7']);

		$this->assertCount(1, $list);
		$this->assertSame('DE89 •••• 3000', $list[0]['ibanMasked']);
		$this->assertStringNotContainsString('secret', json_encode($list));
	}

	public function testListRejectsANonNumericCustomerFilter(): void {
		$this->expectException(ValidationException::class);
		$this->service()->list(['customerId' => 'x']);
	}

	public function testListCanAskForMandatesWithoutCustomerThatAreStillActive(): void {
		$this->mapper->expects($this->once())->method('findFiltered')
			->with(5, null, null, 500, 0, true, Mandate::STATUS_ACTIVE, 'muster')
			->willReturn([]);

		$this->service()->list(['withoutCustomer' => '1', 'status' => 'active', 'q' => '  muster ', 'limit' => '500']);
	}

	/** @return array<string, array{array<string, mixed>}> */
	public static function contradictoryFilters(): array {
		return [
			'customer and without customer' => [['customerId' => '7', 'withoutCustomer' => '1']],
			'unknown status' => [['status' => 'expired']],
			'search not text' => [['q' => ['x']]],
			'search too long' => [['q' => str_repeat('a', 71)]],
			'without customer not a flag' => [['withoutCustomer' => 'maybe']],
		];
	}

	/** @param array<string, mixed> $query */
	#[DataProvider('contradictoryFilters')]
	public function testListRejectsUnusableFilters(array $query): void {
		$this->mapper->expects($this->never())->method('findFiltered');

		$this->expectException(ValidationException::class);
		$this->service()->list($query);
	}

	public function testListRejectsANonStringReferenceFilter(): void {
		$this->mapper->expects($this->never())->method('findFiltered');

		$this->expectException(ValidationException::class);
		$this->service()->list(['reference' => ['M-1']]);
	}

	public function testListPagesWithDefaultLimitAndOffset(): void {
		$this->mapper->expects($this->once())->method('findFiltered')->with(5, null, null, 100, 0)->willReturn([]);

		$this->assertSame([], $this->service()->list([]));
	}

	public function testListCapsTheLimitAndPassesTheOffset(): void {
		$this->mapper->expects($this->once())->method('findFiltered')->with(5, null, null, MandateService::LIST_LIMIT_MAX, 40)->willReturn([]);

		$this->service()->list(['limit' => '1000', 'offset' => '40']);
		$this->assertSame(500, MandateService::LIST_LIMIT_MAX);
	}

	public function testListAcceptsAnExactLimit(): void {
		$this->mapper->expects($this->once())->method('findFiltered')->with(5, null, null, 1, 0)->willReturn([]);

		$this->service()->list(['limit' => 1]);
	}

	/** @return array<string, array{array<string, mixed>}> */
	public static function invalidPaging(): array {
		return [
			'limit zero' => [['limit' => '0']],
			'limit negative' => [['limit' => '-1']],
			'limit text' => [['limit' => 'viele']],
			'limit fraction' => [['limit' => '1.5']],
			'offset negative' => [['offset' => '-1']],
			'offset array' => [['offset' => ['1']]],
		];
	}

	/** @param array<string, mixed> $query */
	#[DataProvider('invalidPaging')]
	public function testListRejectsInvalidPaging(array $query): void {
		$this->mapper->expects($this->never())->method('findFiltered');

		$this->expectException(ValidationException::class);
		$this->service()->list($query);
	}

	public function testAMandateExpiresOnTheDayOfItsOwnCompany(): void {
		$m = new Mandate();
		$m->setId(5);
		$m->setStatus(Mandate::STATUS_ACTIVE);
		$m->setRecurring(1);
		$m->setFinalRequested(0);
		$m->setSignedAt(new \DateTime('2023-12-16'));
		$this->mapper->method('find')->willReturn($m);
		$this->assertSame(Mandate::STATUS_ACTIVE, $this->service()->get(5)['status']);

		$m->setCompanyId(8);
		$this->assertSame(Mandate::STATUS_EXPIRED, $this->service()->get(5)['status']);
	}

	public function testExpiredMandatePresentsAsExpired(): void {
		$m = new Mandate();
		$m->setId(5);
		$m->setStatus(Mandate::STATUS_ACTIVE);
		$m->setRecurring(1);
		$m->setFinalRequested(0);
		$m->setSignedAt(new \DateTime('2023-12-01'));
		$this->mapper->method('find')->willReturn($m);

		$this->assertSame(Mandate::STATUS_EXPIRED, $this->service()->get(5)['status']);
	}

	public function testListCanFilterUsedUpMandates(): void {
		$this->mapper->expects($this->once())->method('findFiltered')
			->with(5, null, null, 100, 0, false, Mandate::STATUS_COMPLETED, null)
			->willReturn([]);

		$this->service()->list(['status' => 'completed']);
	}

	public function testResubmittingAUsedUpMandateIsAConflict(): void {
		$stored = null;
		$this->captureInsert($stored);
		$this->service()->create('alice', $this->data(), 3);
		$stored->setStatus(Mandate::STATUS_COMPLETED);

		$mapper = $this->createMock(MandateMapper::class);
		$mapper->method('findByReference')->willReturn($stored);
		$mapper->expects($this->never())->method('insert');
		$this->mapper = $mapper;

		$this->expectException(IllegalStateException::class);
		$this->service()->create('alice', $this->data(), 3);
	}

	public function testAReferenceOfAnotherCompanyIsNoReplay(): void {
		$stored = null;
		$this->captureInsert($stored);
		$this->service()->create('alice', $this->data(), null);
		$stored->setCompanyId(9);
		$this->mapper->method('findByReference')->willReturn($stored);

		$this->expectException(IllegalStateException::class);
		$this->service()->create('alice', $this->data(), null);
	}
}
