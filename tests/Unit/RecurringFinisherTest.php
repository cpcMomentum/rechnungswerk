<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Db\RecurringMapper;
use OCA\Rechnungswerk\Db\RecurringRun;
use OCA\Rechnungswerk\Db\RecurringRunMapper;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Notification\NotificationService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\RecurringFinisher;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class RecurringFinisherTest extends TestCase {

	private InvoiceService&MockObject $invoices;
	private RecurringRunMapper&MockObject $runs;
	private NotificationService&MockObject $notifications;
	private RecurringFinisher $finisher;
	private string $runStatus = RecurringRun::STATUS_COMMITTING;
	private ?string $errorCode = null;
	private ?string $invoiceStatus = Invoice::STATUS_DRAFT;
	private Recurring $series;
	/** @var list<array<int, mixed>> */
	private array $mails = [];
	/** @var list<array<int, mixed>> */
	private array $messages = [];
	/** @var list<RecurringRun> */
	private array $stale = [];

	protected function setUp(): void {
		parent::setUp();
		$this->invoices = $this->createMock(InvoiceService::class);
		$this->invoices->method('statusOf')->willReturnCallback(fn (): ?string => $this->invoiceStatus);
		$this->invoices->method('get')->willReturn([
			'number' => 'RE-2026-0042', 'recipientEmail' => 'kunde@example.test',
			'performancePeriodStart' => '2026-03-01', 'performancePeriodEnd' => '2026-03-31',
			'greeting' => 'Hallo', 'extraText' => null,
		]);
		$this->runs = $this->createMock(RecurringRunMapper::class);
		$this->runs->method('advance')->willReturnCallback(function (int $id, string $from, string $to, ?string $errorCode = null): bool {
			if ($this->runStatus !== $from) {
				return false;
			}
			$this->runStatus = $to;
			$this->errorCode = $errorCode;
			return true;
		});
		$this->runs->method('findStale')->willReturnCallback(fn (): array => $this->stale);
		$this->notifications = $this->createMock(NotificationService::class);
		$this->notifications->method('notifyRecurringInvoiceFailed')->willReturnCallback(function (mixed ...$args): void {
			$this->messages[] = $args;
		});
		$this->series = new Recurring();
		$this->series->setId(4);
		$this->series->setOwnerUserId('alice');
		$this->series->setName('Miete');
		$this->series->setMode(Recurring::MODE_COMMIT_SEND);
		$this->series->setMailSubject('Miete {leistungsmonat} {rechnungsnummer}');
		$mapper = $this->createMock(RecurringMapper::class);
		$mapper->method('find')->willReturnCallback(fn (): Recurring => $this->series);
		$this->finisher = new RecurringFinisher($this->invoices, $mapper, $this->runs, $this->notifications, $this->createMock(LoggerInterface::class));
	}

	private function occurrence(): RecurringRun {
		$run = new RecurringRun();
		$run->setId(77);
		$run->setRecurringId(4);
		$run->setInvoiceId(500);
		$run->setRunDate(new DateTime('2026-03-01'));
		$run->setStatus($this->runStatus);
		return $run;
	}

	/** @param array<string, mixed> $result */
	private function commitWorks(array $result = ['datevMailSent' => true, 'archived' => true]): void {
		$this->invoices->method('commit')->willReturnCallback(function () use ($result): array {
			$this->assertSame(RecurringRun::STATUS_COMMITTING, $this->runStatus);
			$this->invoiceStatus = Invoice::STATUS_COMMITTED;
			return $result;
		});
	}

	private function sendWorks(): void {
		$this->invoices->method('sendToCustomer')->willReturnCallback(function (mixed ...$args): array {
			$this->assertSame(RecurringRun::STATUS_SENDING, $this->runStatus, 'claimed before the mail goes out');
			$this->mails[] = $args;
			return [];
		});
	}

	public function testCommitModeCommitsAndSendsNothing(): void {
		$this->series->setMode(Recurring::MODE_COMMIT);
		$this->commitWorks();
		$this->invoices->expects($this->never())->method('sendToCustomer');

		$result = $this->finisher->finish($this->series, $this->occurrence());

		$this->assertSame(['status' => RecurringRun::STATUS_COMMITTED, 'handoverFailed' => false], $result);
		$this->assertSame(RecurringRun::STATUS_COMMITTED, $this->runStatus);
		$this->assertSame([], $this->messages);
	}

	public function testSendModeCommitsAndSendsTheSeriesTextToTheInvoiceRecipient(): void {
		$this->commitWorks();
		$this->sendWorks();

		$result = $this->finisher->finish($this->series, $this->occurrence());

		$this->assertSame(RecurringRun::STATUS_SENT, $result['status']);
		$this->assertSame(RecurringRun::STATUS_SENT, $this->runStatus);
		$this->assertSame([[500, 'kunde@example.test', 'Miete März RE-2026-0042', 'Hallo']], $this->mails);
	}

	/** @return array<string, array{array<string, mixed>}> */
	public static function failedHandovers(): array {
		return [
			'DATEV' => [['datevMailSent' => null, 'archived' => true]],
			'archive' => [['datevMailSent' => false, 'archived' => null]],
		];
	}

	/** @param array<string, mixed> $commitResult */
	#[DataProvider('failedHandovers')]
	public function testAFailedHandoverIsReportedButDoesNotStopTheMail(array $commitResult): void {
		$this->commitWorks($commitResult);
		$this->sendWorks();

		$result = $this->finisher->finish($this->series, $this->occurrence());

		$this->assertSame(['status' => RecurringRun::STATUS_SENT, 'handoverFailed' => true], $result);
	}

	public function testAFailedCommitKeepsTheDraftAndTellsTheOwnerWhy(): void {
		$this->invoices->method('commit')->willThrowException(new ValidationException('Ein Empfänger ist zum Festschreiben erforderlich.'));
		$this->invoices->expects($this->never())->method('sendToCustomer');

		$result = $this->finisher->finish($this->series, $this->occurrence());

		$this->assertSame(RecurringRun::STATUS_COMMIT_FAILED, $result['status']);
		$this->assertSame(RecurringRun::STATUS_COMMIT_FAILED, $this->runStatus);
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $this->errorCode);
		$this->assertSame([['alice', 500, 'Miete', '2026-03-01', RecurringRun::STATUS_COMMIT_FAILED, ErrorCode::VALIDATION_FAILED, 'Ein Empfänger ist zum Festschreiben erforderlich.']], $this->messages);
	}

	public function testATechnicalErrorIsReportedWithoutItsWording(): void {
		$this->commitWorks();
		$this->invoices->method('sendToCustomer')->willThrowException(new \RuntimeException('535 user=geheim'));

		$result = $this->finisher->finish($this->series, $this->occurrence());

		$this->assertSame(RecurringRun::STATUS_SEND_FAILED, $result['status']);
		$this->assertSame(ErrorCode::MAIL_SEND_FAILED, $this->errorCode);
		$this->assertSame([['alice', 500, 'Miete', '2026-03-01', RecurringRun::STATUS_SEND_FAILED, ErrorCode::MAIL_SEND_FAILED, '']], $this->messages);
	}

	public function testAnErrorAfterTheCommitDoesNotPretendTheInvoiceIsADraft(): void {
		$this->series->setMode(Recurring::MODE_COMMIT);
		$this->invoices->method('commit')->willReturnCallback(function (): array {
			$this->invoiceStatus = Invoice::STATUS_COMMITTED;
			throw new \RuntimeException('Ablage');
		});

		$result = $this->finisher->finish($this->series, $this->occurrence());

		$this->assertSame(['status' => RecurringRun::STATUS_COMMITTED, 'handoverFailed' => true], $result);
	}

	public function testAnInvoiceSomebodyElseCommittedIsNotSentAgain(): void {
		$this->invoiceStatus = Invoice::STATUS_COMMITTED;
		$this->invoices->method('commit')->willThrowException(new IllegalStateException('schon festgeschrieben'));
		$this->invoices->expects($this->never())->method('sendToCustomer');

		$result = $this->finisher->finish($this->series, $this->occurrence());

		$this->assertSame(['status' => RecurringRun::STATUS_COMMITTED, 'handoverFailed' => false], $result);
		$this->assertSame(RecurringRun::STATUS_COMMITTED, $this->runStatus);
		$this->assertSame([], $this->messages);
	}

	public function testNothingIsSentWhenTheClaimIsLost(): void {
		$this->invoices->method('commit')->willReturnCallback(function (): array {
			$this->invoiceStatus = Invoice::STATUS_COMMITTED;
			$this->runStatus = RecurringRun::STATUS_SEND_FAILED;
			return ['datevMailSent' => true, 'archived' => true];
		});
		$this->invoices->expects($this->never())->method('sendToCustomer');

		$this->finisher->finish($this->series, $this->occurrence());

		$this->assertSame(RecurringRun::STATUS_SEND_FAILED, $this->runStatus);
	}

	/** @return array<string, array{string, ?string, string, string, ?string}> */
	public static function interruptedRuns(): array {
		return [
			'before the commit' => [RecurringRun::STATUS_COMMITTING, Invoice::STATUS_DRAFT, Recurring::MODE_COMMIT, RecurringRun::STATUS_COMMIT_FAILED, ErrorCode::RECURRING_INTERRUPTED],
			'after the commit, nothing to send' => [RecurringRun::STATUS_COMMITTING, Invoice::STATUS_COMMITTED, Recurring::MODE_COMMIT, RecurringRun::STATUS_COMMITTED, ErrorCode::RECURRING_INTERRUPTED],
			'after the commit, mail missing' => [RecurringRun::STATUS_COMMITTING, Invoice::STATUS_COMMITTED, Recurring::MODE_COMMIT_SEND, RecurringRun::STATUS_SEND_FAILED, ErrorCode::RECURRING_INTERRUPTED],
			'while sending' => [RecurringRun::STATUS_SENDING, Invoice::STATUS_COMMITTED, Recurring::MODE_COMMIT_SEND, RecurringRun::STATUS_SEND_FAILED, ErrorCode::RECURRING_SEND_UNCLEAR],
		];
	}

	#[DataProvider('interruptedRuns')]
	public function testAnInterruptedRunIsClosedAndReportedButNeverRepeated(string $status, ?string $invoiceStatus, string $mode, string $expected, ?string $errorCode): void {
		$this->runStatus = $status;
		$this->invoiceStatus = $invoiceStatus;
		$this->series->setMode($mode);
		$this->stale = [$this->occurrence()];
		$this->invoices->expects($this->never())->method('commit');
		$this->invoices->expects($this->never())->method('sendToCustomer');

		$this->finisher->closeInterrupted();

		$this->assertSame($expected, $this->runStatus);
		$this->assertSame($errorCode, $this->errorCode);
		$this->assertSame($errorCode === null ? [] : [['alice', 500, 'Miete', '2026-03-01', $expected, $errorCode, '']], $this->messages);
	}

	public function testADeletedDraftOfAnInterruptedRunNeedsNoMessage(): void {
		$this->invoiceStatus = null;
		$this->stale = [$this->occurrence()];

		$this->finisher->closeInterrupted();

		$this->assertSame(RecurringRun::STATUS_COMMIT_FAILED, $this->runStatus);
		$this->assertSame([], $this->messages);
	}
}
