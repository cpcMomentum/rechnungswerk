<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Db\RecurringMapper;
use OCA\Rechnungswerk\Service\RecurrenceCalculator;
use OCA\Rechnungswerk\Service\RecurringLapse;
use OCA\Rechnungswerk\Service\RecurringSchedule;
use OCP\IAppConfig;
use OCP\IDBConnection;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class RecurringLapseTest extends TestCase {

	use CompanyClockStub;

	private RecurringMapper&MockObject $mapper;
	private bool $marked = false;
	/** @var array<int, Recurring> */
	private array $series = [];
	private RecurringLapse $lapse;

	protected function setUp(): void {
		parent::setUp();
		$config = $this->createMock(IAppConfig::class);
		$config->method('getValueBool')->willReturnCallback(fn (): bool => $this->marked);
		$config->method('setValueBool')->willReturnCallback(function (string $app, string $key, bool $value): bool {
			$this->marked = $value;
			return true;
		});
		$config->method('deleteKey')->willReturnCallback(function (): void {
			$this->marked = false;
		});
		$this->mapper = $this->createMock(RecurringMapper::class);
		$this->mapper->method('findOverdue')->willReturnCallback(fn (): array => array_values($this->series));
		$this->mapper->method('findForUpdate')->willReturnCallback(fn (int $id): ?Recurring => $this->series[$id] ?? null);
		$this->lapse = new RecurringLapse(
			$config, $this->mapper, new RecurringSchedule(new RecurrenceCalculator()),
			$this->companyClock('2026-06-10T10:00:00Z', null, '', [8 => 'Pacific/Kiritimati']), $this->createMock(IDBConnection::class),
		);
	}

	private function addSeries(int $id, string $status = Recurring::STATUS_ACTIVE): Recurring {
		$series = new Recurring();
		$series->setId($id);
		$series->setIntervalMonths(1);
		$series->setAnchorDay(1);
		$series->setStartDate(new DateTime('2026-01-01'));
		$series->setEndType(Recurring::END_NONE);
		$series->setNextIndex(2);
		$series->setNextRunDate(new DateTime('2026-03-01'));
		$series->setStatus($status);
		return $this->series[$id] = $series;
	}

	public function testMissedOccurrencesAreSkippedOnceTheFlagIsBack(): void {
		$active = $this->addSeries(1);
		$paused = $this->addSeries(2, Recurring::STATUS_PAUSED);
		$this->lapse->remember();

		$this->lapse->settle();

		$this->assertSame('2026-07-01', $active->getNextRunDate()?->format('Y-m-d'));
		$this->assertSame(6, $active->getNextIndex());
		$this->assertSame('2026-07-01', $paused->getNextRunDate()?->format('Y-m-d'));
		$this->assertSame(Recurring::STATUS_PAUSED, $paused->getStatus());
		$this->assertFalse($this->marked);
	}

	public function testASeriesWhoseEndPassedMeanwhileIsEnded(): void {
		$series = $this->addSeries(1);
		$series->setEndType(Recurring::END_DATE);
		$series->setEndDate(new DateTime('2026-05-15'));
		$this->lapse->remember();

		$this->lapse->settle();

		$this->assertSame(Recurring::STATUS_ENDED, $series->getStatus());
		$this->assertNull($series->getNextRunDate());
	}

	public function testWithoutALapseMissedOccurrencesStayDue(): void {
		$series = $this->addSeries(1);
		$this->mapper->expects($this->never())->method('update');

		$this->lapse->settle();

		$this->assertSame('2026-03-01', $series->getNextRunDate()?->format('Y-m-d'));
	}

	public function testAFailureKeepsTheMarkerForTheNextRun(): void {
		$this->addSeries(1);
		$this->mapper->method('update')->willThrowException(new \RuntimeException('db'));
		$this->lapse->remember();

		try {
			$this->lapse->settle();
			$this->fail('Der Fehler muss sichtbar bleiben.');
		} catch (\RuntimeException) {
			$this->assertTrue($this->marked);
		}
	}

	public function testWhatIsOverdueFollowsTheDayOfTheOwnCompany(): void {
		foreach ([1 => null, 2 => 8] as $id => $company) {
			$series = $this->addSeries($id);
			$series->setCompanyId($company);
			$series->setStartDate(new DateTime('2026-01-10'));
			$series->setAnchorDay(10);
			$series->setNextIndex(5);
			$series->setNextRunDate(new DateTime('2026-06-10'));
		}
		$this->lapse->remember();

		$this->lapse->settle();

		$this->assertSame('2026-06-10', $this->series[1]->getNextRunDate()?->format('Y-m-d'));
		$this->assertSame('2026-07-10', $this->series[2]->getNextRunDate()?->format('Y-m-d'));
	}
}
