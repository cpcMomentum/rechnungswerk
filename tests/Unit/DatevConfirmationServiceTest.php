<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use DateTimeImmutable;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\DatevConfirmationService;
use OCA\Rechnungswerk\Service\MailAccount;
use OCA\Rechnungswerk\Service\SettingsService;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/**
 * Pure matching/parsing of DATEV upload-mail confirmations, using values taken
 * from real confirmation mails (RE-2026-0010 / RE-2026-0011).
 */
class DatevConfirmationServiceTest extends TestCase {

	public function testNormalizeIdStripsAngleBrackets(): void {
		$this->assertSame('N75jtxg04@localhost', DatevConfirmationService::normalizeId('<N75jtxg04@localhost>'));
		$this->assertSame('', DatevConfirmationService::normalizeId(null));
	}

	public function testResolvePrimaryByInReplyTo(): void {
		$invoice = new Invoice();
		$invoice->setNumber('RE-2026-0010');
		$invoice->setDatevMessageId('<N75jtxg04@localhost>');
		// Index key is the normalized (bracket-free) id.
		$byMsgId = ['N75jtxg04@localhost' => $invoice];

		// DATEV's In-Reply-To carries the same id (webklex already strips brackets,
		// but resolve() normalizes defensively).
		$match = DatevConfirmationService::resolve(
			'N75jtxg04@localhost',
			'AW: ZUGFeRD-Rechnung RE-2026-0010',
			'Alle Belege erfolgreich hochgeladen (1)',
			$byMsgId,
			['RE-2026-0010' => $invoice],
		);
		$this->assertSame($invoice, $match);
	}

	public function testResolveFallbackByNumberInSubject(): void {
		$invoice = new Invoice();
		$invoice->setNumber('RE-2026-0011');
		// No stored message-id (pre-feature invoice) → must match via subject.
		$match = DatevConfirmationService::resolve(
			'',
			'AW: ZUGFeRD-Rechnung RE-2026-0011',
			'Erfolgreich hochgeladen (1):\n- RE-2026-0011.pdf',
			[],
			['RE-2026-0011' => $invoice],
		);
		$this->assertSame($invoice, $match);
	}

	public function testResolveNoMatchReturnsNull(): void {
		$invoice = new Invoice();
		$invoice->setNumber('RE-2026-0099');
		$match = DatevConfirmationService::resolve('<x@y>', 'Unrelated subject', 'no number here', [], ['RE-2026-0099' => $invoice]);
		$this->assertNull($match);
	}

	public function testIsSuccessDetectsUploadMarker(): void {
		$this->assertTrue(DatevConfirmationService::isSuccess("Alle Belege erfolgreich hochgeladen (1)\n- RE-2026-0010.pdf"));
		$this->assertFalse(DatevConfirmationService::isSuccess('Der Beleg konnte nicht verarbeitet werden.'));
	}

	public function testConfirmationIsRecordedInTheAuditLog(): void {
		$invoice = new Invoice();
		$invoice->setId(7);
		$audit = $this->createMock(AuditService::class);
		$audit->expects($this->once())->method('recordNow')->with(AuditEntry::DATEV_CONFIRM, $invoice);

		$this->assertTrue($this->service($audit)->apply($invoice, 'Alle Belege erfolgreich hochgeladen (1)'));
		$this->assertSame(Invoice::DATEV_CONFIRMED, $invoice->getDatevStatus());
	}

	public function testAnInterruptedSendIsConfirmedByTheMatchingReply(): void {
		$invoice = new Invoice();
		$invoice->setId(7);
		$invoice->setNumber('RE-2026-0012');
		$invoice->setDatevStatus(Invoice::DATEV_SENDING);
		$match = DatevConfirmationService::resolve(
			'<unknown@localhost>',
			'AW: ZUGFeRD-Rechnung RE-2026-0012',
			'Alle Belege erfolgreich hochgeladen (1)',
			[],
			['RE-2026-0012' => $invoice],
		);
		$this->assertSame($invoice, $match);

		$audit = $this->createMock(AuditService::class);
		$this->assertTrue($this->service($audit)->apply($match, 'Alle Belege erfolgreich hochgeladen (1)'));
		$this->assertSame(Invoice::DATEV_CONFIRMED, $invoice->getDatevStatus());
	}

	public function testUnclearReplyIsRecordedInTheAuditLog(): void {
		$invoice = new Invoice();
		$invoice->setId(7);
		$audit = $this->createMock(AuditService::class);
		$audit->expects($this->once())->method('recordNow')->with(AuditEntry::DATEV_UNKNOWN, $invoice);

		$this->assertFalse($this->service($audit)->apply($invoice, 'Beleg konnte nicht verarbeitet werden'));
		$this->assertSame(Invoice::DATEV_UNKNOWN, $invoice->getDatevStatus());
	}

	public function testAReplyOlderThanTheCurrentSendIsIgnored(): void {
		$invoice = $this->resent('2026-12-08 15:00:00');
		$match = DatevConfirmationService::resolve(
			'',
			'AW: ZUGFeRD-Rechnung RE-2026-0020',
			'Beleg konnte nicht verarbeitet werden',
			[],
			['RE-2026-0020' => $invoice],
			new DateTimeImmutable('2026-12-08 14:30:00'),
		);
		$this->assertNull($match);
	}

	public function testTheReplyToTheNewSendStillMatchesWithoutMessageId(): void {
		$invoice = $this->resent('2026-12-08 15:00:00');
		$match = DatevConfirmationService::resolve(
			'',
			'AW: ZUGFeRD-Rechnung RE-2026-0020',
			'Alle Belege erfolgreich hochgeladen (1)',
			[],
			['RE-2026-0020' => $invoice],
			new DateTimeImmutable('2026-12-08 15:05:00'),
		);
		$this->assertSame($invoice, $match);
	}

	public function testAReplyWithoutDateStillMatchesByNumber(): void {
		$invoice = $this->resent('2026-12-08 15:00:00');
		$match = DatevConfirmationService::resolve(
			'',
			'AW: ZUGFeRD-Rechnung RE-2026-0020',
			'Alle Belege erfolgreich hochgeladen (1)',
			[],
			['RE-2026-0020' => $invoice],
			null,
		);
		$this->assertSame($invoice, $match);
	}

	public function testAStaleReplyWithAForeignInReplyToIsIgnored(): void {
		$invoice = $this->resent('2026-12-08 15:00:00');
		$invoice->setDatevMessageId('<new@localhost>');
		$match = DatevConfirmationService::resolve(
			'<old@localhost>',
			'AW: ZUGFeRD-Rechnung RE-2026-0020',
			'Beleg konnte nicht verarbeitet werden',
			['new@localhost' => $invoice],
			['RE-2026-0020' => $invoice],
			new DateTimeImmutable('2026-12-08 14:30:00'),
		);
		$this->assertNull($match);
	}

	public function testAnIgnoredOldReplyDoesNotHideAnotherInvoice(): void {
		$resent = $this->resent('2026-12-08 15:00:00');
		$other = new Invoice();
		$other->setNumber('RE-2026-0021');
		$match = DatevConfirmationService::resolve(
			'',
			'AW: Rechnungen RE-2026-0020 und RE-2026-0021',
			'Alle Belege erfolgreich hochgeladen (2)',
			[],
			['RE-2026-0020' => $resent, 'RE-2026-0021' => $other],
			new DateTimeImmutable('2026-12-08 14:30:00'),
		);
		$this->assertSame($other, $match);
	}

	public function testAStoredMessageIdInvoiceStillMatchesANewerReplyByNumber(): void {
		$invoice = $this->resent('2026-12-08 15:00:00');
		$invoice->setDatevMessageId('<new@localhost>');
		$match = DatevConfirmationService::resolve(
			'',
			'AW: ZUGFeRD-Rechnung RE-2026-0020',
			'Alle Belege erfolgreich hochgeladen (1)',
			['new@localhost' => $invoice],
			['RE-2026-0020' => $invoice],
			new DateTimeImmutable('2026-12-08 15:05:00'),
		);
		$this->assertSame($invoice, $match);
	}

	public function testAnUndatedReplyDoesNotMatchAStoredMessageIdInvoiceByNumber(): void {
		$invoice = $this->resent('2026-12-08 15:00:00');
		$invoice->setDatevMessageId('<new@localhost>');
		$match = DatevConfirmationService::resolve(
			'',
			'AW: ZUGFeRD-Rechnung RE-2026-0020',
			'Alle Belege erfolgreich hochgeladen (1)',
			['new@localhost' => $invoice],
			['RE-2026-0020' => $invoice],
			null,
		);
		$this->assertNull($match);
	}

	public function testAReplySlightlyBeforeTheSendIsToleratedAsClockSkew(): void {
		$invoice = $this->resent('2026-12-08 15:00:00');
		$atBoundary = DatevConfirmationService::resolve('', 'RE-2026-0020', '', [], ['RE-2026-0020' => $invoice], new DateTimeImmutable('2026-12-08 14:58:00'));
		$beyond = DatevConfirmationService::resolve('', 'RE-2026-0020', '', [], ['RE-2026-0020' => $invoice], new DateTimeImmutable('2026-12-08 14:57:59'));
		$this->assertSame($invoice, $atBoundary);
		$this->assertNull($beyond);
	}

	private function resent(string $sentAt): Invoice {
		$invoice = new Invoice();
		$invoice->setId(20);
		$invoice->setNumber('RE-2026-0020');
		$invoice->setDatevStatus(Invoice::DATEV_PENDING);
		$invoice->setDatevStatusAt(new DateTime($sentAt));
		return $invoice;
	}

	private function service(AuditService $audit): DatevConfirmationService {
		return new DatevConfirmationService(
			$this->createMock(SettingsService::class),
			$this->createMock(InvoiceMapper::class),
			$audit,
			$this->createMock(LoggerInterface::class),
		);
	}

	/** @var list<array{string, string}> mailbox user and pending number, in the order of the visits */
	private array $visits = [];

	/** @param array<int, ?MailAccount> $mailboxes by company id @param array<int, string> $failing */
	private function polling(array $mailboxes, array $pending, array $failing = [], array $shared = [], array $uploading = []): DatevConfirmationService {
		$settings = $this->createMock(SettingsService::class);
		$settings->method('companies')->willReturn(array_map(static function (int $id) use ($uploading): Settings {
			$company = new Settings();
			$company->setId($id);
			$company->setDatevUploadMail(in_array($id, $uploading, true) ? 'upload@datev.example' : null);
			return $company;
		}, array_keys($mailboxes)));
		$settings->method('getImapConfig')->willReturnCallback(static fn (?int $id): ?MailAccount => $mailboxes[$id]);
		$mapper = $this->createMock(InvoiceMapper::class);
		$mapper->method('findPendingDatev')->willReturnCallback(static fn (int $id): array => $pending[$id] ?? []);
		$mapper->method('findNumbersOfOthers')->willReturnCallback(static fn (array $numbers, int $id, array $others): array => array_values(array_intersect($numbers, array_diff($others, [$id]) === [] ? [] : $shared)));
		return new class($settings, $mapper, $this->createMock(AuditService::class), $this->createMock(LoggerInterface::class), $this->visits, $failing) extends DatevConfirmationService {
			public function __construct(SettingsService $s, InvoiceMapper $m, AuditService $a, LoggerInterface $l, private array &$visits, private array $failing) {
				parent::__construct($s, $m, $a, $l);
			}

			protected function readMailbox(MailAccount $cfg, bool $cleanup, array $byMsgId, array $byNumber, bool $shared = false): array {
				$this->visits[] = [$cfg->user(), implode(',', array_keys($byNumber)) . ($shared ? ' whole' : '')];
				if (in_array($cfg->user(), $this->failing, true)) {
					throw new \RuntimeException('mailbox gone');
				}
				return ['messages' => 1, 'matched' => 1];
			}
		};
	}

	private function mailbox(string $user): MailAccount {
		return new MailAccount('imap.example', 993, 'ssl', $user, 'x');
	}

	private function pending(string $number): Invoice {
		$invoice = new Invoice();
		$invoice->setNumber($number);
		return $invoice;
	}

	public function testEveryCompanyReadsItsOwnMailbox(): void {
		$result = $this->polling(
			[1 => $this->mailbox('bau'), 2 => null, 3 => $this->mailbox('immo')],
			[1 => [$this->pending('RE-1')], 2 => [$this->pending('RE-2')], 3 => [$this->pending('RE-3')]],
		)->poll();

		$this->assertSame([['bau', 'RE-1'], ['immo', 'RE-3']], $this->visits);
		$this->assertSame(['pending' => 2, 'messages' => 2, 'matched' => 2], $result);
	}

	public function testABrokenMailboxDoesNotStopTheOtherCompany(): void {
		try {
			$this->polling(
				[1 => $this->mailbox('bau'), 2 => $this->mailbox('immo')],
				[1 => [$this->pending('RE-1')], 2 => [$this->pending('RE-2')]],
				['bau'],
			)->poll();
			$this->fail('The failure must stay visible.');
		} catch (\RuntimeException) {
			$this->assertSame(['bau', 'immo'], array_column($this->visits, 0));
		}
	}

	public function testTheSameMailboxIsRecognisedUnderAnotherSpelling(): void {
		$pending = [1 => [$this->pending('RE-1')], 2 => [$this->pending('RE-1')]];
		$alias = new MailAccount('mail.example', 993, 'ssl', 'Belege@muster.example', 'x');

		$this->polling([1 => $this->mailbox('belege'), 2 => $alias], $pending, [], ['RE-1'])->poll();

		$this->assertSame([' whole', ' whole'], array_column($this->visits, 1));
	}

	public function testMailboxesOfTwoDomainsAreNotShared(): void {
		$pending = [1 => [$this->pending('RE-1')], 2 => [$this->pending('RE-1')]];

		$this->polling([1 => $this->mailbox('belege@bau.example'), 2 => $this->mailbox('belege@immo.example')], $pending, [], ['RE-1'])->poll();

		$this->assertSame(['RE-1', 'RE-1'], array_column($this->visits, 1));
	}

	/** @return array<string, array{string, bool}> */
	public static function mentions(): array {
		return [
			'own number' => ['AW: ZUGFeRD-Rechnung RE-2026-0001', true],
			'as file name' => ["Erfolgreich hochgeladen (1):\n- RE-2026-0001.pdf", true],
			'end of a sentence' => ['Beleg RE-2026-0001.', true],
			'broken characters' => ["AW: Rechnung RE-2026-0001 f\xFCr Muster", true],
			'prefix of the other company' => ['AW: ZUGFeRD-Rechnung B-RE-2026-0001', false],
			'longer number' => ['AW: ZUGFeRD-Rechnung RE-2026-00012', false],
			'suffix' => ['AW: ZUGFeRD-Rechnung RE-2026-0001-B', false],
		];
	}

	#[\PHPUnit\Framework\Attributes\DataProvider('mentions')]
	public function testInASharedMailboxOnlyTheWholeNumberCounts(string $subject, bool $matches): void {
		$invoice = $this->pending('RE-2026-0001');

		$match = DatevConfirmationService::resolve('', $subject, '', [], ['RE-2026-0001' => $invoice], null, true);

		$this->assertSame($matches ? $invoice : null, $match);
	}

	public function testInASharedMailboxANumberUsedTwiceIsNoProof(): void {
		$pending = [1 => [$this->pending('RE-1'), $this->pending('RE-9')], 2 => [$this->pending('RE-1')]];

		$this->polling([1 => $this->mailbox('all'), 2 => $this->mailbox('all')], $pending, [], ['RE-1'])->poll();
		$this->assertSame([['all', 'RE-9 whole'], ['all', ' whole']], $this->visits);

		$this->visits = [];
		$this->polling([1 => $this->mailbox('bau'), 2 => $this->mailbox('immo')], $pending, [], ['RE-1'])->poll();
		$this->assertSame([['bau', 'RE-1,RE-9'], ['immo', 'RE-1']], $this->visits);
	}

	public function testReceiptsOfACompanyWithoutAMailboxMayArriveInAnyOther(): void {
		$mailboxes = [1 => $this->mailbox('bau'), 2 => null];
		$pending = [1 => [$this->pending('RE-1'), $this->pending('RE-9')]];

		$this->polling($mailboxes, $pending, [], ['RE-1'], [1, 2])->poll();
		$this->polling($mailboxes, $pending, [], ['RE-1'], [1])->poll();

		$this->assertSame([['bau', 'RE-9 whole'], ['bau', 'RE-1,RE-9']], $this->visits);
	}
}
