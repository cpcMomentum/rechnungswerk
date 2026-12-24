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
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Db\RecurringMapper;
use OCA\Rechnungswerk\Db\RecurringRun;
use OCA\Rechnungswerk\Db\RecurringRunMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Notification\NotificationService;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\RecurrenceCalculator;
use OCA\Rechnungswerk\Service\RecurringDraft;
use OCA\Rechnungswerk\Service\RecurringDraftFactory;
use OCA\Rechnungswerk\Service\RecurringFinisher;
use OCA\Rechnungswerk\Service\RecurringLapse;
use OCA\Rechnungswerk\Service\RecurringRunner;
use OCA\Rechnungswerk\Service\RecurringSchedule;
use OCA\Rechnungswerk\Service\SettingsService;
use OCA\Rechnungswerk\Service\RecurringSummary;
use OCP\DB\Exception as DbException;
use OCP\IDBConnection;
use OCP\IRequest;
use OCP\IUser;
use OCP\IUserManager;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class RecurringRunnerTest extends TestCase {

	use CompanyClockStub;

	private RecurringMapper&MockObject $mapper;
	private RecurringRunMapper&MockObject $runMapper;
	private RecurringDraftFactory&MockObject $drafts;
	private RecurringFinisher&MockObject $finisher;
	private AuditService&MockObject $audit;
	private RecurringLapse&MockObject $lapse;
	private NotificationService&MockObject $notifications;
	private IDBConnection&MockObject $db;
	private AuthContext $auth;
	/** @var array<int, Recurring> */
	private array $series = [];
	/** @var list<RecurringRun> */
	private array $runs = [];
	private int $draftId = 500;
	private bool $directDebitReset = false;
	/** @var list<int> */
	private array $validKeys = [7];
	private bool $flag = true;
	/** @var array<string, bool> */
	private array $access = ['alice' => true, 'bob' => true];
	/** @var list<string> */
	private array $actors = [];
	/** @var array<int, \Throwable> */
	private array $failing = [];

	private bool $tenants = true;
	private bool $archived = false;

	protected function setUp(): void {
		parent::setUp();
		$this->mapper = $this->createMock(RecurringMapper::class);
		$this->mapper->method('findDue')->willReturnCallback(function (DateTime $today, array $exclude, int $limit): array {
			$due = array_filter($this->series, static fn (Recurring $s): bool => $s->getStatus() === Recurring::STATUS_ACTIVE
				&& $s->getNextRunDate() !== null && $s->getNextRunDate() <= $today && !in_array($s->getId(), $exclude, true));
			return array_map(static fn (Recurring $s): Recurring => clone $s, array_slice(array_values($due), 0, $limit));
		});
		$this->mapper->method('findForUpdate')->willReturnCallback(
			fn (int $id): ?Recurring => isset($this->series[$id]) ? clone $this->series[$id] : null,
		);
		$this->mapper->method('update')->willReturnCallback(fn (Recurring $s): Recurring => $this->series[(int)$s->getId()] = $s);
		$this->runMapper = $this->createMock(RecurringRunMapper::class);
		$this->runMapper->method('hasRun')->willReturnCallback(function (int $id, int $index): bool {
			foreach ($this->runs as $run) {
				if ($run->getRecurringId() === $id && $run->getOccurrenceIndex() === $index) {
					return true;
				}
			}
			return false;
		});
		$this->runMapper->method('insert')->willReturnCallback(function (RecurringRun $run): RecurringRun {
			$run->setId(count($this->runs) + 1);
			return $this->runs[] = $run;
		});
		$this->runMapper->method('update')->willReturnArgument(0);
		$this->auth = new AuthContext($this->createMock(IRequest::class), $this->createMock(ApiKeyService::class), null);
		$this->drafts = $this->createMock(RecurringDraftFactory::class);
		$this->drafts->method('create')->willReturnCallback(function (Recurring $series): RecurringDraft {
			$this->actors[] = (string)$this->auth->getUserId();
			if (isset($this->failing[(int)$series->getId()])) {
				array_pop($this->runs);
				throw $this->failing[(int)$series->getId()];
			}
			$invoice = new Invoice();
			$invoice->setId($this->draftId++);
			return new RecurringDraft($invoice, $this->directDebitReset);
		});
		$this->finisher = $this->createMock(RecurringFinisher::class);
		$this->audit = $this->createMock(AuditService::class);
		$this->lapse = $this->createMock(RecurringLapse::class);
		$this->notifications = $this->createMock(NotificationService::class);
		$this->db = $this->createMock(IDBConnection::class);
	}

	private function runner(string $now = '2026-03-15T10:00:00Z'): RecurringRunner {
		$entitlements = $this->createMock(EntitlementService::class);
		$entitlements->method('hasFeature')->willReturnCallback(fn (string $flag): bool => $flag === 'rw_recurring' ? $this->flag : $this->tenants);
		$settings = $this->createMock(SettingsService::class);
		$settings->method('getCompany')->willReturnCallback(function (?int $id): Settings {
			$company = new Settings();
			$company->setOwnerUserId(SettingsService::COMPANY_KEY . ($id === 8 ? '0123456789abcdef' : ''));
			$company->setArchived($id === 8 && $this->archived ? 1 : 0);
			return $company;
		});
		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('hasAccess')->willReturnCallback(fn (string $uid): bool => $this->access[$uid] ?? false);
		$users = $this->createMock(IUserManager::class);
		$users->method('get')->willReturnCallback(function (string $uid): ?IUser {
			if ($uid === 'geloescht') {
				return null;
			}
			$user = $this->createMock(IUser::class);
			$user->method('isEnabled')->willReturn($uid !== 'gesperrt');
			return $user;
		});
		$apiKeys = $this->createMock(ApiKeyMapper::class);
		$apiKeys->method('isRevoked')->willReturnCallback(fn (int $id): bool => !in_array($id, $this->validKeys, true));
		return new RecurringRunner(
			$this->mapper, $this->runMapper, new RecurringSchedule(new RecurrenceCalculator()), $this->drafts, $this->finisher,
			$this->audit, $this->auth, $permissions, $users, $entitlements, $this->lapse, $this->notifications,
			$this->companyClock($now, null, '', [8 => 'Pacific/Kiritimati']), $settings, $apiKeys, $this->db, $this->createMock(LoggerInterface::class),
		);
	}

	private function addSeries(int $id, string $next = '2026-03-01', string $owner = 'alice'): Recurring {
		$series = new Recurring();
		$series->setId($id);
		$series->setOwnerUserId($owner);
		$series->setName('Miete ' . $id);
		$series->setTemplateId($id + 1000);
		$series->setIntervalMonths(1);
		$series->setAnchorDay(1);
		$series->setStartDate(new DateTime('2026-01-01', new \DateTimeZone('UTC')));
		$series->setEndType(Recurring::END_NONE);
		$date = new DateTime($next, new \DateTimeZone('UTC'));
		$series->setNextIndex((int)$date->format('n') - 1);
		$series->setNextRunDate($date);
		$series->setStatus(Recurring::STATUS_ACTIVE);
		$series->setMode(Recurring::MODE_DRAFT);
		return $this->series[$id] = $series;
	}

	/** @return list<string> */
	private function runDates(): array {
		return array_map(static fn (RecurringRun $r): string => (string)$r->getRunDate()?->format('Y-m-d'), $this->runs);
	}

	public function testADueOccurrenceBecomesOneDraftAndTheSeriesMovesOn(): void {
		$this->addSeries(1);
		$this->audit->expects($this->once())->method('flush');
		$this->db->expects($this->once())->method('commit');

		$this->runner('2026-03-01T10:00:00Z')->run();

		$this->assertSame(['2026-03-01'], $this->runDates());
		$this->assertSame(500, $this->runs[0]->getInvoiceId());
		$this->assertSame(2, $this->runs[0]->getOccurrenceIndex());
		$this->assertSame(0, $this->runs[0]->getCatchUp());
		$this->assertSame(RecurringRun::STATUS_CREATED, $this->runs[0]->getStatus());
		$this->assertSame('2026-04-01', $this->series[1]->getNextRunDate()?->format('Y-m-d'));
		$this->assertSame(3, $this->series[1]->getNextIndex());
	}

	public function testASecondRunCreatesNothing(): void {
		$this->addSeries(1);

		$this->runner()->run();
		$this->runner()->run();

		$this->assertCount(1, $this->runs);
	}

	public function testMissedOccurrencesAreEachCaughtUp(): void {
		$this->addSeries(1, '2026-01-01');

		$this->runner()->run();

		$this->assertSame(['2026-01-01', '2026-02-01', '2026-03-01'], $this->runDates());
		$this->assertSame([1, 1, 1], array_map(static fn (RecurringRun $r): ?int => $r->getCatchUp(), $this->runs));
	}

	public function testTheSeriesEndsAfterItsLastOccurrence(): void {
		$series = $this->addSeries(1);
		$series->setEndType(Recurring::END_COUNT);
		$series->setEndCount(3);

		$this->runner()->run();

		$this->assertCount(1, $this->runs);
		$this->assertSame(Recurring::STATUS_ENDED, $this->series[1]->getStatus());
		$this->assertNull($this->series[1]->getNextRunDate());
	}

	public function testAnOccurrenceThatAlreadyRanIsSkippedInsteadOfBlockingTheSeries(): void {
		$this->addSeries(1);
		$run = new RecurringRun();
		$run->setRecurringId(1);
		$run->setOccurrenceIndex(2);
		$run->setRunDate(new DateTime('2026-03-01'));
		$this->runs[] = $run;
		$this->drafts->expects($this->never())->method('create');

		$this->runner()->run();

		$this->assertCount(1, $this->runs);
		$this->assertSame('2026-04-01', $this->series[1]->getNextRunDate()?->format('Y-m-d'));
	}

	private function uniqueViolation(): DbException {
		$exception = $this->createMock(DbException::class);
		$exception->method('getReason')->willReturn(DbException::REASON_UNIQUE_CONSTRAINT_VIOLATION);
		return $exception;
	}

	public function testLosingARaceRollsBackWithoutAnError(): void {
		$this->addSeries(1);
		$this->runMapper = $this->createMock(RecurringRunMapper::class);
		$this->runMapper->method('hasRun')->willReturnOnConsecutiveCalls(false, true);
		$this->runMapper->method('insert')->willThrowException($this->uniqueViolation());
		$this->db->expects($this->once())->method('rollBack');
		$this->audit->expects($this->once())->method('discard');
		$this->notifications->expects($this->never())->method('notifyRecurringFailed');

		$this->runner()->run();

		$this->assertNull($this->series[1]->getLastErrorCode());
	}

	public function testAnyOtherUniqueViolationIsReported(): void {
		$this->addSeries(1);
		$this->failing[1] = $this->uniqueViolation();
		$this->notifications->expects($this->once())->method('notifyRecurringFailed');

		$this->runner()->run();

		$this->assertSame(ErrorCode::RECURRING_RUN_FAILED, $this->series[1]->getLastErrorCode());
	}

	/** findDue() still sees $stale while the locked row already looks different. */
	private function lockedState(Recurring $stale, Recurring $locked): void {
		$this->mapper = $this->createMock(RecurringMapper::class);
		$this->mapper->method('findDue')->willReturnCallback(
			static fn (DateTime $today, array $exclude): array => in_array(1, $exclude, true) ? [] : [$stale],
		);
		$this->mapper->method('findForUpdate')->willReturn($locked);
		$this->mapper->expects($this->never())->method('update');
	}

	/** @return array<string, array{callable(Recurring): void}> */
	public static function changesBeforeTheLock(): array {
		return [
			'paused' => [static fn (Recurring $s) => $s->setStatus(Recurring::STATUS_PAUSED)],
			'already moved on' => [static fn (Recurring $s) => $s->setNextRunDate(new DateTime('2026-04-01', new \DateTimeZone('UTC')))],
			'ended' => [static fn (Recurring $s) => $s->setNextRunDate(null)],
		];
	}

	/** @param callable(Recurring): void $change */
	#[\PHPUnit\Framework\Attributes\DataProvider('changesBeforeTheLock')]
	public function testTheStateUnderTheLockDecides(callable $change): void {
		$stale = $this->addSeries(1);
		$locked = clone $stale;
		$change($locked);
		$this->lockedState($stale, $locked);
		$this->drafts->expects($this->never())->method('create');
		$this->db->expects($this->once())->method('rollBack');
		$this->db->expects($this->never())->method('commit');

		$this->runner()->run();

		$this->assertSame([], $this->runs);
	}

	public function testAnAutomaticPauseNeverOverwritesAnEndedSeries(): void {
		$stale = $this->addSeries(1, '2026-03-01', 'carol');
		$locked = clone $stale;
		$locked->setStatus(Recurring::STATUS_ENDED);
		$this->lockedState($stale, $locked);
		$this->notifications->expects($this->never())->method('notifyAdminsAboutPausedSeries');

		$this->runner()->run();

		$this->assertSame(Recurring::STATUS_ENDED, $locked->getStatus());
	}

	public function testAutomaticEndAndPauseAreAudited(): void {
		$this->auth = new AuthContext($this->createMock(IRequest::class), $this->createMock(ApiKeyService::class), 'browser-user');
		$this->addSeries(1)->setEndDate(new DateTime('2026-03-10'));
		$this->addSeries(2, '2026-03-01', 'carol');
		$entries = [];
		$this->audit->method('recordRecurring')->willReturnCallback(function (string $action, Recurring $series) use (&$entries): void {
			$entries[$action] = [$series->getId(), $this->auth->getUserId()];
		});

		$this->runner()->run();

		$this->assertSame([AuditEntry::RECURRING_END => [1, 'alice'], AuditEntry::RECURRING_PAUSE => [2, null]], $entries);
	}

	public function testAFailingSeriesDoesNotStopTheOthersAndIsRetriedLater(): void {
		$this->addSeries(1);
		$this->addSeries(2);
		$this->failing[1] = new \RuntimeException('kaputt');
		$this->notifications->expects($this->once())->method('notifyRecurringFailed')->with('alice', 1, 'Miete 1', '2026-03-01', '');

		$this->runner()->run();
		$this->assertSame([2], array_map(static fn (RecurringRun $r): ?int => $r->getRecurringId(), $this->runs));
		$this->assertSame(ErrorCode::RECURRING_RUN_FAILED, $this->series[1]->getLastErrorCode());
		$this->assertNotNull($this->series[1]->getLastErrorAt());
		$this->assertSame('2026-03-01', $this->series[1]->getNextRunDate()?->format('Y-m-d'));

		$this->runner()->run();
		$this->failing = [];
		$this->runner()->run();

		$this->assertCount(2, $this->runs);
		$this->assertNull($this->series[1]->getLastErrorCode());
		$this->assertNull($this->series[1]->getLastErrorAt());
	}

	/** @return array<string, array{string}> */
	public static function ownersWithoutAccess(): array {
		return ['deleted' => ['geloescht'], 'disabled' => ['gesperrt'], 'no app access' => ['carol']];
	}

	#[\PHPUnit\Framework\Attributes\DataProvider('ownersWithoutAccess')]
	public function testAnOwnerWithoutAccessPausesTheSeries(string $owner): void {
		$this->access += ['geloescht' => true, 'gesperrt' => true];
		$this->addSeries(1, '2026-03-01', $owner);
		$this->notifications->expects($this->once())->method('notifyAdminsAboutPausedSeries')->with(1, 'Miete 1');

		$this->runner()->run();

		$this->assertSame([], $this->runs);
		$this->assertSame(Recurring::STATUS_PAUSED, $this->series[1]->getStatus());
		$this->assertSame('owner_no_access', $this->series[1]->getPauseReason());
	}

	public function testDraftsAreCreatedAsTheOwnerAndTheActorIsReset(): void {
		$this->addSeries(1);
		$this->addSeries(2, '2026-03-01', 'bob');
		$this->failing[2] = new \RuntimeException('kaputt');
		$this->audit->expects($this->once())->method('record')
			->with(AuditEntry::RECURRING_CREATE, $this->isInstanceOf(Invoice::class))
			->willReturnCallback(fn () => $this->assertSame('alice', $this->auth->getUserId()));

		$this->runner()->run();

		$this->assertSame(['alice', 'bob'], $this->actors);
		$this->assertNull($this->auth->getUserId());
	}

	public function testWithoutTheFlagNothingRunsAndTheLapseIsRemembered(): void {
		$this->flag = false;
		$this->addSeries(1);
		$this->lapse->expects($this->once())->method('remember');
		$this->lapse->expects($this->never())->method('settle');
		$this->notifications->expects($this->never())->method($this->anything());

		$this->runner()->run();

		$this->assertSame([], $this->runs);
		$this->assertSame('2026-03-01', $this->series[1]->getNextRunDate()?->format('Y-m-d'));
	}

	public function testALapseIsSettledBeforeDueSeriesAreRead(): void {
		$this->addSeries(1);
		$this->lapse->expects($this->once())->method('settle')->willReturnCallback(function (): void {
			$this->series[1]->setNextRunDate(new DateTime('2026-04-01'));
		});

		$this->runner()->run();

		$this->assertSame([], $this->runs);
	}

	public function testOneSummaryPerOwner(): void {
		$this->addSeries(1, '2026-02-01');
		$this->addSeries(2, '2026-03-01', 'bob');
		$sent = [];
		$this->notifications->expects($this->exactly(2))->method('notifyRecurringSummary')
			->willReturnCallback(function (string $uid, RecurringSummary $summary) use (&$sent): void {
				$sent[$uid] = $summary->invoiceIds;
			});

		$this->runner()->run();

		$this->assertSame(['alice' => [500, 502], 'bob' => [501]], $sent);
	}

	private function automatic(int $id, string $next, string $mode = Recurring::MODE_COMMIT): Recurring {
		$series = $this->addSeries($id, $next);
		$series->setMode($mode);
		return $series;
	}

	public function testAnOnTimeOccurrenceOfAnAutomaticSeriesIsFinishedAsTheOwnerAfterTheTransaction(): void {
		$this->automatic(1, '2026-03-15');
		$open = false;
		$this->db->method('beginTransaction')->willReturnCallback(function () use (&$open): void {
			$open = true;
		});
		$this->db->method('commit')->willReturnCallback(function () use (&$open): void {
			$open = false;
		});
		$this->finisher->expects($this->once())->method('finish')->willReturnCallback(
			function (Recurring $series, RecurringRun $run) use (&$open): array {
				$this->assertFalse($open);
				$this->assertSame('alice', $this->auth->getUserId());
				$this->assertSame([1, 500, RecurringRun::STATUS_COMMITTING], [$series->getId(), $run->getInvoiceId(), $run->getStatus()]);
				return ['status' => RecurringRun::STATUS_SENT, 'handoverFailed' => true];
			},
		);
		$this->notifications->expects($this->once())->method('notifyRecurringSummary')->willReturnCallback(
			fn (string $uid, RecurringSummary $s) => $this->assertSame([[500], 0, 1, 1, 1], [$s->invoiceIds, $s->drafts, $s->committed, $s->sent, $s->handoverFailed]),
		);

		$this->runner()->run();
	}

	public function testACaughtUpOccurrenceStaysADraftInAnAutomaticSeries(): void {
		$this->automatic(1, '2026-03-01');
		$this->finisher->expects($this->never())->method('finish');
		$this->notifications->expects($this->once())->method('notifyRecurringSummary')->willReturnCallback(
			fn (string $uid, RecurringSummary $s) => $this->assertSame([1, 1], [$s->drafts, $s->caughtUp]),
		);

		$this->runner()->run();

		$this->assertSame(RecurringRun::STATUS_CREATED, $this->runs[0]->getStatus());
	}

	public function testWithoutAUsableMandateTheInvoiceStaysADraftAndTheOwnerIsTold(): void {
		$this->directDebitReset = true;
		$this->automatic(1, '2026-03-15', Recurring::MODE_COMMIT_SEND);
		$this->finisher->expects($this->never())->method('finish');
		$this->notifications->expects($this->once())->method('notifyRecurringDirectDebitReset')->with('alice', 500, 'Miete 1', '2026-03-15');
		$this->notifications->expects($this->once())->method('notifyRecurringSummary')->willReturnCallback(
			fn (string $uid, RecurringSummary $s) => $this->assertSame([1, 0], [$s->drafts, $s->caughtUp]),
		);

		$this->runner()->run();

		$this->assertSame(RecurringRun::STATUS_CREATED, $this->runs[0]->getStatus());
	}

	public function testAFailedCommitIsNotPartOfTheSummary(): void {
		$this->automatic(1, '2026-03-15');
		$this->finisher->method('finish')->willReturn(['status' => RecurringRun::STATUS_COMMIT_FAILED, 'handoverFailed' => false]);
		$this->notifications->expects($this->never())->method('notifyRecurringSummary');

		$this->runner()->run();
	}

	public function testABrokenFinishDoesNotRepeatTheOccurrenceNorStopTheOthers(): void {
		$this->automatic(1, '2026-03-15');
		$this->automatic(2, '2026-03-15');
		$this->finisher->method('finish')->willReturnCallback(static fn (Recurring $s): array => $s->getId() === 1
			? throw new \RuntimeException('weg') : ['status' => RecurringRun::STATUS_COMMITTED, 'handoverFailed' => false]);
		$this->notifications->expects($this->never())->method('notifyRecurringFailed');

		$this->runner()->run();
		$this->runner()->run();

		$this->assertCount(2, $this->runs);
		$this->assertNull($this->series[1]->getLastErrorCode());
	}

	public function testInterruptedRunsAreClosedBeforeNewOnesStart(): void {
		$this->automatic(1, '2026-03-15');
		$order = [];
		$this->finisher->expects($this->once())->method('closeInterrupted')->willReturnCallback(function () use (&$order): void {
			$order[] = 'close';
		});
		$this->finisher->method('finish')->willReturnCallback(function () use (&$order): array {
			$order[] = 'finish';
			return ['status' => RecurringRun::STATUS_COMMITTED, 'handoverFailed' => false];
		});

		$this->runner()->run();

		$this->assertSame(['close', 'finish'], $order);
	}

	public function testFilesOfARolledBackDraftAreRemoved(): void {
		$this->addSeries(1);
		$this->audit->method('record')->willThrowException(new \RuntimeException('Protokoll'));
		$steps = [];
		$this->drafts->expects($this->once())->method('discard')->willReturnCallback(function (Invoice $i) use (&$steps): void {
			$steps[] = 'files of ' . $i->getId();
		});
		$this->db->expects($this->once())->method('rollBack')->willReturnCallback(static function () use (&$steps): void {
			$steps[] = 'rollback';
		});

		$this->runner()->run();

		$this->assertSame(['files of 500', 'rollback'], $steps);
	}

	/** @return array<string, array{?int, bool}> */
	public static function keys(): array {
		return [
			'set up by a person' => [null, true],
			'valid key' => [7, true],
			'revoked key' => [8, false],
		];
	}

	#[DataProvider('keys')]
	public function testARevokedKeyNoLongerCommitsAnything(?int $keyId, bool $automatic): void {
		$this->automatic(1, '2026-03-15', Recurring::MODE_COMMIT_SEND);
		$this->series[1]->setApiKeyId($keyId);
		$this->finisher->expects($automatic ? $this->once() : $this->never())->method('finish')->willReturn(['status' => RecurringRun::STATUS_SENT, 'handoverFailed' => false]);
		$this->notifications->expects($automatic ? $this->never() : $this->once())->method('notifyRecurringKeyRevoked')->with('alice', 500, 'Miete 1', '2026-03-15');
		$actions = [];
		$this->audit->method('record')->willReturnCallback(static function (string $action) use (&$actions): void {
			$actions[] = $action;
		});

		$this->runner()->run();

		$this->assertSame($automatic ? RecurringRun::STATUS_COMMITTING : RecurringRun::STATUS_CREATED, $this->runs[0]->getStatus());
		$this->assertSame($automatic ? [AuditEntry::RECURRING_CREATE, AuditEntry::RECURRING_AUTOMATIC] : [AuditEntry::RECURRING_CREATE], $actions);
	}

	public function testOneRunIsLimitedAndSharesTheLimitBetweenSeries(): void {
		$first = $this->addSeries(1, '2026-01-01');
		$first->setStartDate(new DateTime('2018-01-01'));
		$first->setNextIndex(0);
		$first->setNextRunDate(new DateTime('2018-01-01'));
		$this->addSeries(2);

		$this->runner()->run();

		$this->assertCount(RecurringRunner::MAX_PER_RUN, $this->runs);
		$this->assertContains(2, array_map(static fn (RecurringRun $r): ?int => $r->getRecurringId(), $this->runs));
	}

	/** @return array<string, array{bool, bool}> */
	public static function lockedCompanies(): array {
		return ['without WerkPlus' => [false, false], 'archived' => [true, true]];
	}

	#[DataProvider('lockedCompanies')]
	public function testASeriesOfALockedCompanyRunsNeitherNowNorLater(bool $tenants, bool $archived): void {
		$this->tenants = $tenants;
		$this->archived = $archived;
		$this->addSeries(1);
		$this->addSeries(2)->setCompanyId(8);

		$this->runner()->run();
		$this->assertSame([1], array_map(static fn (RecurringRun $r): int => (int)$r->getRecurringId(), $this->runs));
		$this->assertSame('2026-04-01', $this->series[2]->getNextRunDate()->format('Y-m-d'));

		$this->tenants = true;
		$this->archived = false;
		$this->runner()->run();
		$this->assertCount(1, $this->runs, 'Nothing is caught up.');
	}

	public function testASeriesThatEndsWhileItsCompanyIsLockedIsAudited(): void {
		$this->tenants = false;
		$series = $this->addSeries(2);
		$series->setCompanyId(8);
		$series->setEndType(Recurring::END_DATE);
		$series->setEndDate(new DateTime('2026-03-10', new \DateTimeZone('UTC')));
		$this->audit->expects($this->once())->method('recordRecurring')->with(AuditEntry::RECURRING_END);

		$this->runner()->run();

		$this->assertSame(Recurring::STATUS_ENDED, $this->series[2]->getStatus());
	}

	public function testAnOccurrenceIsDueOnTheDayOfItsOwnCompany(): void {
		$this->addSeries(1, '2026-03-02');
		$this->addSeries(2, '2026-03-02')->setCompanyId(8);

		$this->runner('2026-03-01T12:00:00Z')->run();

		$this->assertSame([2], array_map(static fn (RecurringRun $r): int => (int)$r->getRecurringId(), $this->runs));
	}
}
