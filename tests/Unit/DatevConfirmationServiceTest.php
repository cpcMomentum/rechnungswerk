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
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\DatevConfirmationService;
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
}
