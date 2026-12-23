<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Notification\NotificationService;
use OCA\Rechnungswerk\Notification\Notifier;
use OCA\Rechnungswerk\Service\RecurringSummary;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\IGroup;
use OCP\IGroupManager;
use OCP\IUser;
use OCP\Notification\IManager as INotificationManager;
use OCP\Notification\INotification;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class NotificationServiceTest extends TestCase {

	private INotificationManager&MockObject $notificationManager;

	protected function setUp(): void {
		parent::setUp();
		$this->notificationManager = $this->createMock(INotificationManager::class);
	}

	private function serviceWithAdmins(LoggerInterface $logger, string ...$admins): NotificationService {
		$users = array_map(function (string $uid): IUser {
			$user = $this->createMock(IUser::class);
			$user->method('getUID')->willReturn($uid);
			return $user;
		}, $admins);
		$group = $this->createMock(IGroup::class);
		$group->method('getUsers')->willReturn($users);
		$groupManager = $this->createMock(IGroupManager::class);
		$groupManager->method('get')->with('admin')->willReturn($group);
		$time = $this->createMock(ITimeFactory::class);
		$time->method('getTime')->willReturn(1796000000);
		return new NotificationService($this->notificationManager, $groupManager, $time, $logger);
	}

	public function testTrialReminderGoesToEachAdminOnly(): void {
		$recipients = [];
		$notification = $this->createMock(INotification::class);
		foreach (['setApp', 'setDateTime'] as $setter) {
			$notification->method($setter)->willReturnSelf();
		}
		$notification->method('setUser')->willReturnCallback(function (string $uid) use (&$recipients, $notification) {
			$recipients[] = $uid;
			return $notification;
		});
		$notification->expects($this->exactly(2))->method('setObject')->with(Notifier::OBJECT_TRIAL, '7d')->willReturnSelf();
		$notification->expects($this->exactly(2))->method('setSubject')
			->with(Notifier::SUBJECT_TRIAL, ['stage' => '7d', 'trialEnd' => 1796134323])->willReturnSelf();
		$this->notificationManager->method('createNotification')->willReturn($notification);
		$this->notificationManager->expects($this->exactly(2))->method('notify');

		$this->serviceWithAdmins($this->createMock(LoggerInterface::class), 'admin', 'zweitadmin')
			->notifyAdminsAboutTrial('7d', 1796134323);

		$this->assertSame(['admin', 'zweitadmin'], $recipients);
	}

	public function testWerkPlusEndGoesToEachAdmin(): void {
		$recipients = [];
		$notification = $this->createMock(INotification::class);
		foreach (['setApp', 'setDateTime'] as $setter) {
			$notification->method($setter)->willReturnSelf();
		}
		$notification->method('setUser')->willReturnCallback(function (string $uid) use (&$recipients, $notification) {
			$recipients[] = $uid;
			return $notification;
		});
		$notification->expects($this->exactly(2))->method('setObject')->with(Notifier::OBJECT_WERKPLUS_END, '1796134323')->willReturnSelf();
		$notification->expects($this->exactly(2))->method('setSubject')
			->with(Notifier::SUBJECT_WERKPLUS_END, ['until' => 1796134323])->willReturnSelf();
		$this->notificationManager->method('createNotification')->willReturn($notification);
		$this->notificationManager->expects($this->exactly(2))->method('notify');

		$this->serviceWithAdmins($this->createMock(LoggerInterface::class), 'admin', 'zweitadmin')
			->notifyAdminsAboutWerkPlusEnd(1796134323);

		$this->assertSame(['admin', 'zweitadmin'], $recipients);
	}

	/** @return array<string, array{callable(NotificationService): void, list<string>, string, array<string, int|string>}> */
	public static function recurringMessages(): array {
		return [
			'the summary goes to the owner' => [
				static function (NotificationService $s): void {
					$summary = new RecurringSummary();
					$summary->addDraft(7, true);
					$summary->addFinished(8, 'sent', true);
					$s->notifyRecurringSummary('alice', $summary);
				},
				['alice'], Notifier::SUBJECT_RECURRING_SUMMARY,
				['invoiceId' => 7, 'drafts' => 1, 'caughtUp' => 1, 'committed' => 1, 'sent' => 1, 'handoverFailed' => 1],
			],
			'a missing direct debit goes to the owner' => [
				static fn (NotificationService $s) => $s->notifyRecurringDirectDebitReset('alice', 7, 'Miete', '2026-03-01'),
				['alice'], Notifier::SUBJECT_RECURRING_DIRECT_DEBIT_RESET, ['invoiceId' => 7, 'name' => 'Miete', 'runDate' => '2026-03-01'],
			],
			'a revoked key goes to the owner' => [
				static fn (NotificationService $s) => $s->notifyRecurringKeyRevoked('alice', 7, 'Miete', '2026-03-01'),
				['alice'], Notifier::SUBJECT_RECURRING_KEY_REVOKED, ['invoiceId' => 7, 'name' => 'Miete', 'runDate' => '2026-03-01'],
			],
			'a failed mail goes to the owner' => [
				static fn (NotificationService $s) => $s->notifyRecurringInvoiceFailed('alice', 7, 'Miete', '2026-03-01', 'send_failed', 'MAIL_SEND_FAILED', 'Grund'),
				['alice'], Notifier::SUBJECT_RECURRING_INVOICE_FAILED,
				['invoiceId' => 7, 'name' => 'Miete', 'runDate' => '2026-03-01', 'status' => 'send_failed', 'errorCode' => 'MAIL_SEND_FAILED', 'reason' => 'Grund'],
			],
			'a failure goes to the owner' => [
				static fn (NotificationService $s) => $s->notifyRecurringFailed('alice', 4, 'Miete', '2026-03-01', 'Grund'),
				['alice'], Notifier::SUBJECT_RECURRING_FAILED, ['recurringId' => 4, 'name' => 'Miete', 'runDate' => '2026-03-01', 'reason' => 'Grund'],
			],
			'a paused series goes to the admins' => [
				static fn (NotificationService $s) => $s->notifyAdminsAboutPausedSeries(4, 'Miete'),
				['admin', 'zweitadmin'], Notifier::SUBJECT_RECURRING_PAUSED, ['recurringId' => 4, 'name' => 'Miete'],
			],
		];
	}

	/**
	 * @param callable(NotificationService): void $send
	 * @param list<string> $expected
	 * @param array<string, int|string> $params
	 */
	#[\PHPUnit\Framework\Attributes\DataProvider('recurringMessages')]
	public function testRecurringMessagesReachTheRightPeople(callable $send, array $expected, string $subject, array $params): void {
		$recipients = [];
		$notification = $this->createMock(INotification::class);
		foreach (['setApp', 'setDateTime', 'setObject'] as $setter) {
			$notification->method($setter)->willReturnSelf();
		}
		$notification->method('setUser')->willReturnCallback(function (string $uid) use (&$recipients, $notification) {
			$recipients[] = $uid;
			return $notification;
		});
		$notification->expects($this->exactly(count($expected)))->method('setSubject')->with($subject, $params)->willReturnSelf();
		$this->notificationManager->method('createNotification')->willReturn($notification);

		$send($this->serviceWithAdmins($this->createMock(LoggerInterface::class), 'admin', 'zweitadmin'));

		$this->assertSame($expected, $recipients);
	}

	public function testWithoutAdminGroupNothingIsSent(): void {
		$groupManager = $this->createMock(IGroupManager::class);
		$groupManager->method('get')->willReturn(null);
		$this->notificationManager->expects($this->never())->method('notify');

		(new NotificationService($this->notificationManager, $groupManager, $this->createMock(ITimeFactory::class), $this->createMock(LoggerInterface::class)))
			->notifyAdminsAboutTrial('7d', 1796134323);
	}

	public function testTrialReminderFailureIsLoggedNotThrown(): void {
		$notification = $this->createMock(INotification::class);
		foreach (['setApp', 'setUser', 'setDateTime', 'setObject', 'setSubject'] as $setter) {
			$notification->method($setter)->willReturnSelf();
		}
		$this->notificationManager->method('createNotification')->willReturn($notification);
		$this->notificationManager->method('notify')->willThrowException(new \RuntimeException('kaputt'));
		$logger = $this->createMock(LoggerInterface::class);
		$logger->expects($this->once())->method('warning');

		$this->serviceWithAdmins($logger, 'admin')->notifyAdminsAboutTrial('end', 1796134323);
	}
}
