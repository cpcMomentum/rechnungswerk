<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\ApiKeyMapper;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItem;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Db\RecurringMapper;
use OCA\Rechnungswerk\Db\RecurringRun;
use OCA\Rechnungswerk\Db\RecurringRunMapper;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\CompanyClock;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\MailService;
use OCA\Rechnungswerk\Service\RecurrenceCalculator;
use OCA\Rechnungswerk\Service\RecurringLapse;
use OCA\Rechnungswerk\Service\RecurringSchedule;
use OCA\Rechnungswerk\Service\RecurringService;
use OCP\IDBConnection;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class RecurringServiceTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private RecurringMapper&MockObject $mapper;
	private RecurringRunMapper&MockObject $runs;
	private InvoiceService&MockObject $invoices;
	private AuditService&MockObject $audit;
	private EntitlementService&MockObject $entitlements;
	private bool $recurringEnabled = true;
	private RecurringService $service;
	private ?Recurring $current = null;
	private ?Recurring $inserted = null;
	private int $runCount = 0;
	private RecurringLapse&MockObject $lapse;
	/** @var array<string, mixed> */
	private array $template = [];

	protected function setUp(): void {
		parent::setUp();
		$this->mapper = $this->createMock(RecurringMapper::class);
		$this->runs = $this->createMock(RecurringRunMapper::class);
		$this->invoices = $this->createMock(InvoiceService::class);
		$this->audit = $this->createMock(AuditService::class);
		$this->entitlements = $this->createMock(EntitlementService::class);
		$this->entitlements->method('hasFeature')->willReturnCallback(
			fn (string $flag): bool => $flag === 'rw_recurring' ? $this->recurringEnabled : true,
		);
		$this->recurringEnabled = true;
		$this->current = null;
		$this->inserted = null;
		$this->runCount = 0;

		$this->mapper->method('find')->willReturnCallback(fn (): ?Recurring => $this->current);
		$this->mapper->method('findForUpdate')->willReturnCallback(fn (): ?Recurring => $this->current);
		$this->mapper->method('findByIdempotencyKey')->willReturnCallback(fn (): ?Recurring => $this->current);
		$this->mapper->method('insert')->willReturnCallback(function (Recurring $series): Recurring {
			$series->setId(20);
			$this->inserted = $series;
			$this->current = $series;
			return $series;
		});
		$this->mapper->method('update')->willReturnArgument(0);
		$this->runs->method('countByRecurringId')->willReturnCallback(fn (): int => $this->runCount);
		$this->invoices->method('getRecurringTemplate')->willReturnCallback(fn (int $id): array => [
			'id' => $id,
			'invoiceType' => Invoice::TYPE_RECURRING_TEMPLATE,
		] + $this->template + ['items' => [new InvoiceItem()]]);
		$this->lapse = $this->createMock(RecurringLapse::class);

		$mail = $this->createMock(MailService::class);
		$mail->method('isValidAddress')->willReturnCallback(static fn (string $a): bool => str_contains($a, '@'));

		$apiKeys = $this->createMock(ApiKeyMapper::class);
		$apiKeys->method('isRevoked')->willReturnCallback(static fn (int $id): bool => $id === 8);

		$this->service = new RecurringService(
			$this->mapper,
			$this->runs,
			new RecurrenceCalculator(),
			$this->invoices,
			$this->audit,
			$this->createMock(IDBConnection::class),
			$this->companyClock('2026-03-15T10:00:00Z', null, '', [8 => 'Pacific/Kiritimati']),
			$this->l10nStub(),
			$this->entitlements,
			$this->lapse,
			new RecurringSchedule(new RecurrenceCalculator()),
			$mail,
			$apiKeys,
		);
	}

	/** @return array<string, mixed> */
	private function data(array $override = []): array {
		return array_merge([
			'name' => 'Miete',
			'intervalMonths' => 1,
			'anchorDay' => 31,
			'startDate' => '2026-01-31',
			'endType' => Recurring::END_NONE,
			'billingMode' => Recurring::BILLING_ADVANCE,
			'mode' => Recurring::MODE_DRAFT,
			'items' => [['name' => 'Miete', 'quantity' => '1', 'unitPriceInput' => '1.200,00']],
		], $override);
	}

	/** @param array<string, mixed> $override @return array<string, mixed> */
	private function scheduleData(array $override = []): array {
		return array_merge([
			'intervalMonths' => 1,
			'anchorDay' => 31,
			'startDate' => '2026-01-31',
			'billingMode' => Recurring::BILLING_ADVANCE,
			'endType' => Recurring::END_NONE,
			'endCount' => null,
			'endDate' => null,
		], $override);
	}

	private function series(array $override = []): Recurring {
		$series = new Recurring();
		$series->setId(9);
		$series->setOwnerUserId('alice');
		$series->setName('Miete');
		$series->setTemplateId(11);
		$series->setCustomerId(null);
		$series->setIntervalMonths(1);
		$series->setAnchorDay(31);
		$series->setStartDate(new DateTime('2026-01-31'));
		$series->setBillingMode(Recurring::BILLING_ADVANCE);
		$series->setPeriodType(Recurring::PERIOD_CALENDAR);
		$series->setEndType(Recurring::END_NONE);
		$series->setEndCount(null);
		$series->setEndDate(null);
		$series->setNextIndex(0);
		$series->setNextRunDate(new DateTime('2026-01-31'));
		$series->setMode(Recurring::MODE_DRAFT);
		$series->setStatus(Recurring::STATUS_ACTIVE);
		$series->setApiKeyId(null);
		$series->setCreatedAt(new DateTime('2026-01-01 10:00:00'));
		$series->setUpdatedAt(new DateTime('2026-01-01 10:00:00'));
		foreach ($override as $field => $value) {
			$series->{'set' . ucfirst($field)}($value);
		}
		return $series;
	}

	public function testCreateWithoutTheRecurringFlagIsLockedWithItsOwnErrorCode(): void {
		$this->recurringEnabled = false;
		$this->invoices->expects($this->never())->method('createRecurringTemplate');

		try {
			$this->service->create('alice', $this->data());
			$this->fail('Ohne rw_recurring darf keine Serie angelegt werden.');
		} catch (FeatureLockedException $e) {
			$this->assertSame(ErrorCode::RECURRING_FEATURE_LOCKED, $e->getErrorCode());
			$this->assertSame('rw_recurring', $e->getFeature());
		}
	}

	public function testCreateBuildsOnlyATemplateAndAnActiveSeries(): void {
		$this->invoices->expects($this->once())->method('createRecurringTemplate')
			->with('alice', $this->anything(), 3, false)
			->willReturn(['id' => 11, 'invoiceType' => Invoice::TYPE_RECURRING_TEMPLATE]);

		$result = $this->service->create('alice', $this->data(), 3, 'schluessel-1');

		$this->assertTrue($result['created']);
		$this->assertSame(20, $result['series']['id']);
		$this->assertSame(11, $this->inserted?->getTemplateId());
		$this->assertSame(Recurring::STATUS_ACTIVE, $this->inserted?->getStatus());
		$this->assertSame('2026-03-31', $this->inserted?->getNextRunDate()?->format('Y-m-d'));
		$this->assertMatchesRegularExpression('/^[0-9a-f]{64}$/', (string)$this->inserted?->getIdempotencyKey());
		$this->assertStringNotContainsString('schluessel-1', (string)$this->inserted?->getIdempotencyKey());
	}

	public function testASeriesBelongsToTheCompanyOfItsTemplate(): void {
		$this->invoices->method('createRecurringTemplate')->willReturn(['id' => 11]);
		$this->invoices->expects($this->once())->method('companyIdOf')->with(11)->willReturn(8);
		$this->audit->expects($this->once())->method('recordRecurring')
			->with(AuditEntry::CREATE, $this->callback(static fn (Recurring $series): bool => $series->getCompanyId() === 8));

		$this->service->create('alice', $this->data());
	}

	public function testCreateFlushesAuditAfterCommit(): void {
		$this->invoices->method('createRecurringTemplate')->willReturn(['id' => 11]);
		$this->audit->expects($this->once())->method('flush');

		$this->service->create('alice', $this->data());
	}

	public function testCreateRecordsTheSeriesAuditEntry(): void {
		$this->invoices->method('createRecurringTemplate')->willReturn(['id' => 11]);
		$this->audit->expects($this->once())->method('recordRecurring')
			->with(AuditEntry::CREATE, $this->isInstanceOf(Recurring::class));

		$this->service->create('alice', $this->data());
	}

	public function testCreateResponseContainsTheNextRunDateAndThreePreviewDates(): void {
		$this->invoices->expects($this->once())->method('createRecurringTemplate')
			->willReturn(['id' => 11, 'invoiceType' => Invoice::TYPE_RECURRING_TEMPLATE]);

		$result = $this->service->create('alice', $this->data());

		$this->assertSame('2026-03-31', $result['series']['nextRunDate']);
		$this->assertSame([
			'2026-03-31', '2026-04-30', '2026-05-31',
		], $result['series']['preview']['dates']);
	}

	public function testTheFirstRunFollowsTheDayOfTheOwnCompany(): void {
		$company = null;
		$this->invoices->method('createRecurringTemplate')->willReturn(['id' => 11]);
		$this->invoices->method('companyIdOf')->willReturnCallback(static function () use (&$company): ?int {
			return $company;
		});
		$data = $this->data(['anchorDay' => 15, 'startDate' => '2026-02-15']);

		$this->assertSame('2026-03-15', $this->service->create('alice', $data)['series']['nextRunDate']);
		$company = 8;
		$this->assertSame('2026-04-15', $this->service->create('alice', $data)['series']['nextRunDate']);
	}

	public function testResumeSkipsToTheDayOfTheOwnCompany(): void {
		foreach ([[null, '2026-03-15'], [8, '2026-04-15']] as [$company, $next]) {
			$this->current = $this->series([
				'status' => Recurring::STATUS_PAUSED, 'startDate' => new DateTime('2026-01-15'), 'anchorDay' => 15,
				'nextIndex' => 1, 'nextRunDate' => new DateTime('2026-02-15'), 'companyId' => $company,
			]);
			$this->assertSame($next, $this->service->resume(9, 'alice')['nextRunDate']);
		}
	}

	public function testCreateSkipsPastOccurrencesByDefault(): void {
		$this->invoices->method('createRecurringTemplate')->willReturn(['id' => 11]);

		$result = $this->service->create('alice', $this->data());

		$this->assertSame(2, $result['series']['nextIndex']);
		$this->assertSame('2026-03-31', $result['series']['nextRunDate']);
	}

	public function testCreateCanCatchUpWhenExplicitlyRequested(): void {
		$this->invoices->method('createRecurringTemplate')->willReturn(['id' => 11]);

		$result = $this->service->create('alice', $this->data(['catchUp' => true]));

		$this->assertSame(0, $result['series']['nextIndex']);
		$this->assertSame('2026-01-31', $result['series']['nextRunDate']);
	}

	public function testUpdateResumeAndEndWithoutTheRecurringFlagAreLocked(): void {
		$this->recurringEnabled = false;
		$this->current = $this->series(['status' => Recurring::STATUS_PAUSED]);

		foreach (['update', 'resume', 'end'] as $operation) {
			try {
				match ($operation) {
					'update' => $this->service->update(9, ['name' => 'Neu']),
					'resume' => $this->service->resume(9, 'alice'),
					'end' => $this->service->end(9),
				};
				$this->fail('Ohne rw_recurring ist ' . $operation . ' gesperrt.');
			} catch (FeatureLockedException $e) {
				$this->assertSame(ErrorCode::RECURRING_FEATURE_LOCKED, $e->getErrorCode());
				$this->assertSame('rw_recurring', $e->getFeature());
			}
		}
	}

	public function testReadPauseAndDeleteRemainAllowedWithoutTheRecurringFlag(): void {
		$this->recurringEnabled = false;
		$this->current = $this->series();
		$this->mapper->method('findFiltered')->willReturn([]);

		$this->assertSame([], $this->service->list());
		$this->assertSame(9, $this->service->get(9)['id']);
		$this->assertSame(Recurring::STATUS_PAUSED, $this->service->pause(9)['status']);
		$this->service->destroy(9);
	}

	public function testSwitchingToCommitNeedsNoAddressAndKeepsTheNextOccurrence(): void {
		$this->current = $this->series(['nextIndex' => 4, 'nextRunDate' => new DateTime('2026-05-31')]);

		$result = $this->service->update(9, ['mode' => Recurring::MODE_COMMIT]);

		$this->assertSame(Recurring::MODE_COMMIT, $result['mode']);
		$this->assertSame('2026-05-31', $result['nextRunDate']);
	}

	public function testSendingAutomaticallyNeedsARecipientAddress(): void {
		$this->current = $this->series();
		$this->template = ['recipientEmail' => 'kunde@example.test'];
		$this->assertSame(Recurring::MODE_COMMIT_SEND, $this->service->update(9, ['mode' => Recurring::MODE_COMMIT_SEND])['mode']);

		// The mode is kept, but this change took the address away.
		$this->template = ['recipientEmail' => ' '];
		$this->mapper->expects($this->never())->method('update');
		$this->expectException(ValidationException::class);
		$this->service->update(9, ['customerId' => 6]);
	}

	public function testANewSeriesThatSendsAlsoNeedsAnAddress(): void {
		$this->invoices->method('createRecurringTemplate')->willReturn(['id' => 11, 'recipientEmail' => null]);
		$this->mapper->expects($this->never())->method('insert');

		$this->expectException(ValidationException::class);
		$this->service->create('alice', $this->data(['mode' => Recurring::MODE_COMMIT_SEND]));
	}

	public function testReadingASeriesNamesItsUnknownPlaceholders(): void {
		$this->current = $this->series();
		$this->template = ['greeting' => 'Zu {betrag}'];

		$this->assertSame(['betrag'], $this->service->get(9)['unknownPlaceholders']);
	}

	public function testTheInvoiceNumberIsOnlyKnownInTheMail(): void {
		$this->current = $this->series();
		$this->template = ['greeting' => 'Zu {rechnungsnummer}'];
		$this->assertSame(['rechnungsnummer'], $this->service->update(9, [])['unknownPlaceholders']);

		$this->template = [];
		$this->assertSame(['betrag'], $this->service->update(9, ['mailSubject' => '{rechnungsnummer}', 'mailBody' => '{betrag} {betrag}'])['unknownPlaceholders']);
	}

	public function testWarningsAboutTheDirectDebitReachTheClient(): void {
		$warning = ['warnings' => ['PAYMENT_TERM_BELOW_PRENOTICE']];
		$this->invoices->method('createRecurringTemplate')->willReturn(['id' => 11] + $warning);
		$this->invoices->method('updateRecurringTemplate')->willReturn($warning);

		$this->assertSame($warning['warnings'], $this->service->create('alice', $this->data(['paymentMethod' => 'sepa_dd']))['series']['warnings']);
		$this->assertSame($warning['warnings'], $this->service->update(9, ['paymentTermDays' => 1])['warnings']);
		$this->assertSame([], $this->service->update(9, ['name' => 'Neu'])['warnings']);
	}

	public function testOnlyADirectDebitSourceLinksAMandate(): void {
		$this->invoices->method('get')->willReturnCallback(static fn (int $id): array => ['paymentMethod' => $id === 3 ? 'sepa_dd' : 'transfer']);

		$this->assertTrue($this->service->sourceUsesDirectDebit('3'));
		$this->assertFalse($this->service->sourceUsesDirectDebit(4));
		$this->assertFalse($this->service->sourceUsesDirectDebit(null));
	}

	public function testAttachmentsAreAddressedByTheTemplateAndTakeTheSeriesFromItsKey(): void {
		$this->current = $this->series(['apiKeyId' => 3]);
		$this->assertSame(11, $this->service->templateId(9));
		$this->assertSame(3, $this->current->getApiKeyId());

		$this->assertSame(11, $this->service->claimTemplateForSession(9));
		$this->assertNull($this->current->getApiKeyId());
	}

	public function testAttachmentsOfAnEndedSeriesAreFixed(): void {
		$this->current = $this->series(['status' => Recurring::STATUS_ENDED]);

		$this->expectException(IllegalStateException::class);
		$this->service->claimTemplateForSession(9);
	}

	public function testAttachmentsNeedTheFlag(): void {
		$this->current = $this->series();
		$this->recurringEnabled = false;

		$this->expectException(FeatureLockedException::class);
		$this->service->claimTemplateForSession(9);
	}

	public function testDeletingASeriesRemovesItsAttachments(): void {
		$this->current = $this->series();
		$this->invoices->expects($this->once())->method('discardAttachments')->with(11);

		$this->service->destroy(9);
	}

	public function testCreateFromInvoiceUsesTheTemplateCopierInsideTheSeriesTransaction(): void {
		$this->invoices->expects($this->once())->method('createRecurringTemplateFromInvoice')
			->with(12, 'alice', $this->data(['fromInvoiceId' => 12]), 3, false)
			->willReturn(['id' => 11]);

		$result = $this->service->create('alice', $this->data(['fromInvoiceId' => 12]), 3);

		$this->assertTrue($result['created']);
		$this->assertSame(11, $this->inserted?->getTemplateId());
	}

	public function testCreateFromInvoiceCanClearTheCustomerLink(): void {
		$this->invoices->expects($this->once())->method('createRecurringTemplateFromInvoice')
			->willReturn(['id' => 11, 'customerId' => 12]);

		$this->service->create('alice', $this->data(['fromInvoiceId' => 12, 'customerId' => null]), 3);

		$this->assertNull($this->inserted?->getCustomerId());
	}

	public function testIdempotencyReplayReturnsTheExistingSeriesWithoutCreatingATemplate(): void {
		$this->current = $this->series();
		$this->invoices->expects($this->never())->method('createRecurringTemplate');
		$this->mapper->expects($this->never())->method('insert');

		$result = $this->service->create('alice', $this->data(), null, 'gleich');

		$this->assertFalse($result['created']);
		$this->assertSame(9, $result['series']['id']);
	}

	/** @return array<string, array{array<string, mixed>}> */
	public static function invalidSeriesData(): array {
		return [
			'missing name' => [['name' => ' ']],
			'interval' => [['intervalMonths' => 2]],
			'anchor' => [['anchorDay' => 0]],
			'start date' => [['startDate' => '2026-02-30']],
			'end before start' => [['endType' => Recurring::END_DATE, 'endDate' => '2026-01-30']],
			'missing count' => [['endType' => Recurring::END_COUNT]],
			'no items' => [['items' => []]],
			'unknown mode' => [['mode' => 'sofort']],
			'old start date' => [['startDate' => '1900-01-01']],
			'far future start date' => [['startDate' => '9999-12-31']],
			'large end count' => [['endType' => Recurring::END_COUNT, 'endCount' => '99999999999999999999']],
			'too many occurrences' => [['endType' => Recurring::END_COUNT, 'endCount' => 1001]],
			'mail subject newline' => [['mailSubject' => "Betreff\nZusatz"]],
			'mail body too long' => [['mailBody' => str_repeat('x', 10001)]],
			'mail body control character' => [['mailBody' => "Text\0Zusatz"]],
			'name control character' => [['name' => "Miete\nZusatz"]],
			'period type' => [['periodType' => 'woche']],
			'invalid catchUp' => [['catchUp' => 'ja']],
			'anchor mismatch' => [['startDate' => '2026-01-15', 'anchorDay' => 1]],
		];
	}

	/** @param array<string, mixed> $change */
	#[DataProvider('invalidSeriesData')]
	public function testInvalidSeriesDataIsRejectedBeforePersistence(array $change): void {
		$this->mapper->expects($this->never())->method('insert');
		$this->invoices->expects($this->never())->method('createRecurringTemplate');

		$this->expectException(ValidationException::class);
		$this->service->create('alice', $this->data($change));
	}

	public function testScheduleChangeAfterRunsIsAConflict(): void {
		$this->current = $this->series();
		$this->runCount = 1;

		try {
			$this->service->update(9, ['startDate' => '2026-02-28']);
			$this->fail('Ein laufender Zeitplan wurde nachträglich verändert.');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::RECURRING_STATE_INVALID, $e->getErrorCode());
		}
	}

	public function testTheEndOfARunningSeriesCanBeChangedWithoutRepeatingAnOccurrence(): void {
		$this->current = $this->series([
			'anchorDay' => 15, 'startDate' => new DateTime('2026-01-15'),
			'nextIndex' => 3, 'nextRunDate' => new DateTime('2026-04-15'),
		]);
		$this->runCount = 3;

		$result = $this->service->update(9, ['endType' => Recurring::END_DATE, 'endDate' => '2026-06-30']);

		$this->assertSame(3, $result['nextIndex']);
		$this->assertSame('2026-04-15', $result['nextRunDate']);
		$this->assertSame('2026-06-30', $result['endDate']);
	}

	public function testAnEndBeforeTheNextOccurrenceEndsARunningSeries(): void {
		$this->current = $this->series(['nextIndex' => 3, 'nextRunDate' => new DateTime('2026-04-30')]);
		$this->runCount = 3;

		$result = $this->service->update(9, ['endType' => Recurring::END_DATE, 'endDate' => '2026-04-01']);

		$this->assertSame(Recurring::STATUS_ENDED, $result['status']);
		$this->assertNull($result['nextRunDate']);
	}

	public function testThePerformancePeriodOfARunningSeriesCanBeCorrected(): void {
		$this->current = $this->series(['nextIndex' => 3, 'nextRunDate' => new DateTime('2026-04-30')]);
		$this->runCount = 3;

		$result = $this->service->update(9, [
			'billingMode' => Recurring::BILLING_ARREARS, 'periodType' => Recurring::PERIOD_FROM_RUN,
		]);

		$this->assertSame(Recurring::BILLING_ARREARS, $result['billingMode']);
		$this->assertSame(Recurring::PERIOD_FROM_RUN, $result['periodType']);
		$this->assertSame(3, $result['nextIndex']);
	}

	public function testPeriodTypeDefaultsToCalendarMonthsAndIsShownInThePreview(): void {
		$this->invoices->method('createRecurringTemplate')->willReturn(['id' => 11]);

		$result = $this->service->create('alice', $this->data());

		$this->assertSame(Recurring::PERIOD_CALENDAR, $result['series']['periodType']);
		$this->assertSame(
			['date' => '2026-03-31', 'start' => '2026-03-01', 'end' => '2026-03-31'],
			$result['series']['preview']['periods'][0],
		);
	}

	public function testUnknownPlaceholdersAreReportedOnSave(): void {
		$item = new InvoiceItem();
		$item->setName('Miete {leistungsmonat}');
		$item->setDescription('{monat} {foo}');
		$this->template = ['greeting' => 'Hallo {monat}', 'extraText' => '{jahr}', 'items' => [$item]];
		$this->invoices->method('createRecurringTemplate')->willReturn(['id' => 11]);

		$result = $this->service->create('alice', $this->data());

		$this->assertSame(['monat', 'foo'], $result['series']['unknownPlaceholders']);
	}

	public function testALapseIsSettledBeforeEveryGatedChange(): void {
		$this->invoices->method('createRecurringTemplate')->willReturn(['id' => 11]);
		$this->lapse->expects($this->exactly(3))->method('settle');

		$this->service->create('alice', $this->data());
		$this->current = $this->series();
		$this->service->update(9, ['name' => 'Neu']);
		$this->current = $this->series(['status' => Recurring::STATUS_PAUSED]);
		$this->service->resume(9, 'alice', true);
	}

	public function testASeriesOfALockedCompanyStaysPaused(): void {
		$this->current = $this->series(['status' => Recurring::STATUS_PAUSED]);
		$this->current->setCompanyId(8);
		$this->invoices->expects($this->once())->method('assertNewDocumentsAllowed')->with(8)
			->willThrowException(new FeatureLockedException('locked', 'tenants', ErrorCode::COMPANY_FEATURE_LOCKED));

		try {
			$this->service->resume(9, 'alice', true);
			$this->fail('The next run would drop its occurrences.');
		} catch (FeatureLockedException) {
			$this->assertSame(Recurring::STATUS_PAUSED, $this->current->getStatus());
		}
	}

	public function testScheduleChangeWithoutRunsStartsAtTheNextFutureOccurrence(): void {
		$this->current = $this->series();
		$this->invoices->method('updateRecurringTemplate')->willReturn(['id' => 11]);

		$result = $this->service->update(9, ['intervalMonths' => 3]);

		$this->assertSame(1, $result['nextIndex']);
		$this->assertSame('2026-04-30', $result['nextRunDate']);
	}

	public function testUnchangedScheduleWithCatchUpKeepsTheNextOccurrence(): void {
		$this->current = $this->series([
			'nextIndex' => 2,
			'nextRunDate' => new DateTime('2026-03-31'),
		]);

		$result = $this->service->update(9, $this->scheduleData(['catchUp' => true]));

		$this->assertSame(2, $result['nextIndex']);
		$this->assertSame('2026-03-31', $result['nextRunDate']);
	}

	public function testIdenticalScheduleWithRunsIsNotAConflict(): void {
		$this->current = $this->series([
			'nextIndex' => 2,
			'nextRunDate' => new DateTime('2026-03-31'),
		]);
		$this->runCount = 1;

		$result = $this->service->update(9, $this->scheduleData());

		$this->assertSame(2, $result['nextIndex']);
		$this->assertSame('2026-03-31', $result['nextRunDate']);
	}

	public function testUpdateResponseContainsTheCurrentPreview(): void {
		$this->current = $this->series();

		$result = $this->service->update(9, ['name' => 'Neue Miete']);

		$this->assertSame([
			'2026-01-31', '2026-02-28', '2026-03-31',
		], $result['preview']['dates']);
	}

	public function testListLoadsTemplatesInOneBatch(): void {
		$first = $this->series();
		$second = $this->series(['id' => 10, 'templateId' => 12]);
		$this->mapper->method('findFiltered')->willReturn([$first, $second]);
		$this->invoices->expects($this->once())->method('getRecurringTemplateSummaries')
			->with([11, 12])
			->willReturn([
				11 => ['id' => 11, 'recipientName' => 'Erster', 'totalCents' => 100, 'items' => []],
				12 => ['id' => 12, 'recipientName' => 'Zweiter', 'totalCents' => 200, 'items' => []],
			]);
		$this->invoices->expects($this->never())->method('getRecurringTemplate');

		$result = $this->service->list();

		$this->assertSame('Erster', $result[0]['template']['recipientName']);
		$this->assertSame('Zweiter', $result[1]['template']['recipientName']);
	}

	public function testListSkipsSeriesWhoseTemplateIsMissing(): void {
		$first = $this->series();
		$second = $this->series(['id' => 10, 'templateId' => 12]);
		$this->mapper->method('findFiltered')->willReturn([$first, $second]);
		$this->invoices->method('getRecurringTemplateSummaries')->willReturn([
			11 => ['id' => 11, 'recipientName' => 'Erster', 'totalCents' => 100, 'items' => []],
		]);
		$this->invoices->method('getRecurringTemplate')->willThrowException(
			new NotFoundException('Serienvorlage nicht gefunden.'),
		);

		$result = $this->service->list();

		$this->assertCount(1, $result);
		$this->assertSame(9, $result[0]['id']);
		$this->assertSame('Erster', $result[0]['template']['recipientName']);
	}

	public function testActiveSeriesCannotBeUpdatedWithoutItems(): void {
		$this->current = $this->series();
		$this->invoices->method('updateRecurringTemplate')->willReturn(['id' => 11, 'items' => []]);

		$this->expectException(ValidationException::class);
		$this->service->update(9, ['items' => []]);
	}

	public function testMachineUpdateKeepsKeyOwnership(): void {
		$this->current = $this->series(['apiKeyId' => 3]);
		$this->invoices->expects($this->once())->method('updateRecurringTemplate')
			->with(11, ['recipientName' => 'Neuer Kunde'], 3, false)
			->willReturn(['id' => 11]);

		$this->service->update(9, ['recipientName' => 'Neuer Kunde'], 3);

		$this->assertSame(3, $this->current->getApiKeyId());
	}

	public function testSessionUpdateDetachesKeyOwnershipFromSeriesAndTemplate(): void {
		$this->current = $this->series(['apiKeyId' => 3]);
		$this->invoices->expects($this->once())->method('updateRecurringTemplate')
			->with(11, ['recipientName' => 'Neuer Kunde'], null, false)
			->willReturn(['id' => 11]);

		$this->service->update(9, ['recipientName' => 'Neuer Kunde']);

		$this->assertNull($this->current->getApiKeyId());
		$this->expectException(NotFoundException::class);
		$this->service->pause(9, 3);
	}

	public function testScheduleOnlySessionUpdateLeavesTemplateKeyOwnershipUntouched(): void {
		$this->current = $this->series(['apiKeyId' => 3]);
		$this->invoices->expects($this->never())->method('updateRecurringTemplate');

		$this->service->update(9, ['intervalMonths' => 3]);

		$this->assertNull($this->current->getApiKeyId());
	}

	public function testEndedSeriesRejectsChangesWithTheRecurringStateCode(): void {
		$this->current = $this->series(['status' => Recurring::STATUS_ENDED]);

		try {
			$this->service->update(9, ['name' => 'Neu']);
			$this->fail('Beendete Serie wurde geändert.');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::RECURRING_STATE_INVALID, $e->getErrorCode());
		}
	}

	public function testResumingASeriesWhoseOwnerLeftHandsItOver(): void {
		$this->current = $this->series(['status' => Recurring::STATUS_PAUSED, 'pauseReason' => Recurring::PAUSE_OWNER_NO_ACCESS, 'apiKeyId' => 4]);
		$actions = [];
		$this->audit->method('recordRecurring')->willReturnCallback(static function (string $action) use (&$actions): void {
			$actions[] = $action;
		});
		$this->service->resume(9, 'bob');
		$this->assertSame('bob', $this->current->getOwnerUserId());
		$this->assertNull($this->current->getApiKeyId());
		$this->assertSame([AuditEntry::RECURRING_RESUME, AuditEntry::RECURRING_TAKEOVER], $actions);

		$this->current = $this->series(['status' => Recurring::STATUS_PAUSED, 'pauseReason' => Recurring::PAUSE_MANUAL]);
		$this->service->resume(9, 'bob');
		$this->assertSame('alice', $this->current->getOwnerUserId());
	}

	public function testResumeSkipsMissedOccurrencesAndRespectsTheEndCount(): void {
		$this->current = $this->series([
			'status' => Recurring::STATUS_PAUSED,
			'nextIndex' => 1,
			'nextRunDate' => new DateTime('2026-02-28'),
			'endType' => Recurring::END_COUNT,
			'endCount' => 3,
		]);

		$result = $this->service->resume(9, 'alice');

		$this->assertSame(Recurring::STATUS_ACTIVE, $result['status']);
		$this->assertSame(2, $result['nextIndex']);
		$this->assertSame('2026-03-31', $result['nextRunDate']);
	}

	public function testResumeEndsASeriesWhoseRemainingCountIsExhausted(): void {
		$this->current = $this->series([
			'status' => Recurring::STATUS_PAUSED,
			'nextIndex' => 3,
			'nextRunDate' => new DateTime('2026-04-30'),
			'endType' => Recurring::END_COUNT,
			'endCount' => 3,
		]);

		$result = $this->service->resume(9, 'alice');

		$this->assertSame(Recurring::STATUS_ENDED, $result['status']);
		$this->assertNull($result['nextRunDate']);
	}

	public function testPreviewReturnsAtMostThreeDatesAndStopsAtTheEnd(): void {
		$this->current = $this->series([
			'endType' => Recurring::END_COUNT,
			'endCount' => 2,
		]);

		$result = $this->service->preview(9);

		$this->assertSame(['2026-01-31', '2026-02-28'], $result['dates']);
		$this->assertCount(2, $result['periods']);
	}

	public function testDeleteWithRunsIsAConflict(): void {
		$this->current = $this->series();
		$this->runCount = 1;

		try {
			$this->service->destroy(9);
			$this->fail('Serie mit Läufen wurde gelöscht.');
		} catch (IllegalStateException $e) {
			$this->assertSame(ErrorCode::RECURRING_STATE_INVALID, $e->getErrorCode());
		}
	}

	public function testForeignKeyCannotDeleteASeries(): void {
		$this->current = $this->series(['apiKeyId' => 3]);

		$this->expectException(NotFoundException::class);
		$this->service->destroy(9, 4);
	}

	public function testCreatingKeyCanDeleteItsSeriesWithoutRuns(): void {
		$this->current = $this->series(['apiKeyId' => 3]);
		$this->invoices->expects($this->once())->method('deleteRecurringTemplate')
			->with(11, null, false);
		$this->mapper->expects($this->once())->method('delete')->with($this->current);

		$this->service->destroy(9, 3);

		$this->addToAssertionCount(1);
	}

	public function testSeriesMutationsRecordTheirOwnAuditTrail(): void {
		$this->current = $this->series();
		$actions = [];
		$this->audit->method('recordRecurring')->willReturnCallback(
			function (string $action) use (&$actions): void {
				$actions[] = $action;
			},
		);

		$this->service->update(9, ['name' => 'Neue Miete']);
		$this->service->pause(9);
		$this->service->resume(9, 'alice');
		$this->service->end(9);
		$this->service->destroy(9);

		$this->assertSame([
			AuditEntry::UPDATE,
			'recurring_pause',
			'recurring_resume',
			'recurring_end',
			AuditEntry::DELETE,
		], $actions);
	}

	public function testForeignKeyCannotUpdateASeries(): void {
		$this->current = $this->series(['apiKeyId' => 3]);

		$this->expectException(NotFoundException::class);
		$this->service->update(9, ['name' => 'Neu'], 4);
	}

	public function testForeignKeyCannotPauseASeries(): void {
		$this->current = $this->series(['apiKeyId' => 3]);

		$this->expectException(NotFoundException::class);
		$this->service->pause(9, 4);
	}

	public function testForeignKeyCannotResumeASeries(): void {
		$this->current = $this->series(['apiKeyId' => 3, 'status' => Recurring::STATUS_PAUSED]);

		$this->expectException(NotFoundException::class);
		$this->service->resume(9, 'alice', false, 4);
	}

	public function testForeignKeyCannotEndASeries(): void {
		$this->current = $this->series(['apiKeyId' => 3]);

		$this->expectException(NotFoundException::class);
		$this->service->end(9, 4);
	}

	public function testUnknownSeriesIsNotFound(): void {
		$this->current = null;

		$this->expectException(NotFoundException::class);
		$this->service->get(99);
	}

	public function testRunsAttachTheirInvoicesAndNullForDeletedOnes(): void {
		$this->current = $this->series();
		$first = new RecurringRun();
		$first->setId(1);
		$first->setRecurringId(9);
		$first->setRunDate(new DateTime('2026-01-31'));
		$first->setOccurrenceIndex(0);
		$first->setCatchUp(0);
		$first->setInvoiceId(101);
		$first->setStatus(RecurringRun::STATUS_CREATED);
		$first->setStatusAt(new DateTime('2026-01-31 08:00:00'));
		$second = new RecurringRun();
		$second->setId(2);
		$second->setRecurringId(9);
		$second->setRunDate(new DateTime('2026-02-28'));
		$second->setOccurrenceIndex(1);
		$second->setCatchUp(0);
		$second->setInvoiceId(null);
		$second->setStatus(RecurringRun::STATUS_CREATED);
		$second->setStatusAt(new DateTime('2026-02-28 08:00:00'));

		$this->runs->expects($this->once())->method('findForSeries')->with(9, 100, 0)->willReturn([$first, $second]);
		$invoice = new Invoice();
		$invoice->setId(101);
		$invoice->setNumber('RE-2026-0001');
		$invoice->setStatus(Invoice::STATUS_DRAFT);
		$invoice->setTotalCents(120000);
		$this->invoices->expects($this->once())->method('recurringRunInvoices')->with(9, [101])->willReturn([101 => $invoice]);

		$result = $this->service->runs(9);

		$this->assertSame([
			'id' => 101,
			'number' => 'RE-2026-0001',
			'status' => Invoice::STATUS_DRAFT,
			'totalCents' => 120000,
		], $result[0]['invoice']);
		$this->assertNull($result[1]['invoice']);
	}

	public function testRunsPassTheLimitAndOffsetToTheRunQuery(): void {
		$this->current = $this->series();
		$this->runs->expects($this->once())->method('findForSeries')->with(9, 50, 20)->willReturn([]);
		$this->invoices->expects($this->never())->method('recurringRunInvoices');

		$this->service->runs(9, ['limit' => '50', 'offset' => '20']);
	}

	/** @return array<string, array{array<string, mixed>}> */
	public static function invalidPages(): array {
		return ['limit 0' => [['limit' => '0']], 'limit too high' => [['limit' => '501']], 'limit text' => [['limit' => 'x']], 'negative offset' => [['offset' => '-1']]];
	}

	/** @param array<string, mixed> $query */
	#[\PHPUnit\Framework\Attributes\DataProvider('invalidPages')]
	public function testRunsRejectAnInvalidPage(array $query): void {
		$this->current = $this->series();
		$this->runs->expects($this->never())->method('findForSeries');
		$this->expectException(ValidationException::class);

		$this->service->runs(9, $query);
	}

	public function testOpenFailuresAreShownPerSeriesAndPerRun(): void {
		$this->current = $this->series();
		$this->runs->method('openFailures')->with([9])->willReturn([
			['id' => 1, 'recurringId' => 9, 'status' => 'commit_failed'],
			['id' => 2, 'recurringId' => 9, 'status' => 'send_failed'],
		]);
		$this->mapper->method('findFiltered')->willReturn([$this->current]);
		$this->invoices->method('getRecurringTemplateSummaries')->willReturn([(int)$this->current->getTemplateId() => []]);
		$this->runs->method('findForSeries')->willReturn(array_map(static function (int $id): RecurringRun {
			$run = new RecurringRun();
			$run->setId($id);
			return $run;
		}, [3, 2, 1]));

		$this->assertSame(['send_failed'], array_column($this->service->list(), 'openFailure'));
		$this->assertSame([null, 'send_failed', 'commit_failed'], array_column($this->service->runs(9), 'openFailure'));
	}

	public function testABlankMailTextMeansTheDefault(): void {
		$this->invoices->method('createRecurringTemplate')->willReturn(['id' => 11]);

		$series = $this->service->create('alice', $this->data(['mailSubject' => ' ', 'mailBody' => " \n "]))['series'];

		$this->assertSame([null, null], [$series['mailSubject'], $series['mailBody']]);
	}

	public function testASeriesPausedByAPersonIsTakenAwayFromItsKey(): void {
		$this->current = $this->series(['apiKeyId' => 3]);
		$this->service->pause(9);
		$this->assertNull($this->current->getApiKeyId());

		$this->current = $this->series(['apiKeyId' => 3]);
		$this->service->pause(9, 3);
		$this->assertSame(3, $this->current->getApiKeyId());

		$this->current = $this->series(['apiKeyId' => 8]);
		$this->service->pause(9);
		$this->assertSame(8, $this->current->getApiKeyId(), 'resuming must not hide that the key was revoked');
	}
}
