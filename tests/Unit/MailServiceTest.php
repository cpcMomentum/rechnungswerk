<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\MailAccount;
use OCA\Rechnungswerk\Service\MailAttachment;
use OCA\Rechnungswerk\Service\MailService;
use OCP\Mail\IAttachment;
use OCP\Mail\IMailer;
use OCP\Mail\IMessage;
use PHPMailer\PHPMailer\PHPMailer;
use PHPUnit\Framework\TestCase;

class MailServiceTest extends TestCase {

	use TranslatorStub;

	private function settings(?string $fromEmail, ?string $fromName = null): Settings {
		$s = new Settings();
		$s->setSmtpFromEmail($fromEmail);
		$s->setSmtpFromName($fromName);
		return $s;
	}

	public function testSendUsesConfiguredSenderProfileAndAttachesPdf(): void {
		$message = $this->createMock(IMessage::class);
		$attachment = $this->createMock(IAttachment::class);
		$mailer = $this->createMock(IMailer::class);

		$mailer->method('validateMailAddress')->willReturn(true);
		$mailer->method('createMessage')->willReturn($message);
		$mailer->expects($this->once())->method('createAttachment')
			->with('PDFBYTES', 'RE-1.pdf', 'application/pdf')
			->willReturn($attachment);
		$mailer->expects($this->once())->method('send')->with($message)->willReturn([]);

		$message->expects($this->once())->method('setTo')->with(['kunde@example.com']);
		$message->expects($this->once())->method('setFrom')->with(['rechnung@firma.de' => 'Firma GmbH']);
		$message->expects($this->once())->method('setReplyTo')->with(['rechnung@firma.de' => 'Firma GmbH']);
		$message->expects($this->once())->method('setSubject')->with('Rechnung RE-1');
		$message->expects($this->once())->method('setPlainBody')->with('Text');
		$message->expects($this->once())->method('attach')->with($attachment);

		$service = new MailService($mailer, $this->l10nStub());
		$service->sendInvoicePdf('kunde@example.com', 'Rechnung RE-1', 'Text', 'PDFBYTES', 'RE-1.pdf', $this->settings('rechnung@firma.de', 'Firma GmbH'));
	}

	public function testSendWithoutSenderProfileFallsBackToSystemSender(): void {
		$message = $this->createMock(IMessage::class);
		$mailer = $this->createMock(IMailer::class);
		$mailer->method('validateMailAddress')->willReturnCallback(static fn (string $a): bool => $a === 'kunde@example.com');
		$mailer->method('createMessage')->willReturn($message);
		$mailer->method('createAttachment')->willReturn($this->createMock(IAttachment::class));
		$mailer->method('send')->willReturn([]);

		// No configured from address -> the mailer's system sender is used.
		$message->expects($this->never())->method('setFrom');

		$service = new MailService($mailer, $this->l10nStub());
		$service->sendInvoicePdf('kunde@example.com', 'Betreff', 'Text', 'PDF', 'a.pdf', $this->settings(null));
	}

	public function testInvalidRecipientThrowsValidation(): void {
		$mailer = $this->createMock(IMailer::class);
		$mailer->method('validateMailAddress')->willReturn(false);

		$service = new MailService($mailer, $this->l10nStub());
		$this->expectException(ValidationException::class);
		$service->sendInvoicePdf('not-an-email', 'B', 'T', 'PDF', 'a.pdf', $this->settings(null));
	}

	public function testFailedRecipientsThrowRuntime(): void {
		$message = $this->createMock(IMessage::class);
		$mailer = $this->createMock(IMailer::class);
		$mailer->method('validateMailAddress')->willReturn(true);
		$mailer->method('createMessage')->willReturn($message);
		$mailer->method('createAttachment')->willReturn($this->createMock(IAttachment::class));
		$mailer->method('send')->willReturn(['kunde@example.com' => 'rejected']);

		$service = new MailService($mailer, $this->l10nStub());
		$this->expectException(\RuntimeException::class);
		$service->sendInvoicePdf('kunde@example.com', 'B', 'T', 'PDF', 'a.pdf', $this->settings('rechnung@firma.de'));
	}

	/**
	 * Config mapping of the PHPMailer transport (the bug-prone part) — verified
	 * without a real SMTP server via reflection on the private builder.
	 *
	 * @param array{host: string, port: int, security: string, user: string, password: string} $cfg
	 * @dataProvider smtpConfigProvider
	 */
	public function testBuildPhpMailerMapsConfig(array $cfg, string $expectedSecure, bool $expectedAuth): void {
		$konto = new MailAccount($cfg['host'], $cfg['port'], $cfg['security'], $cfg['user'], $cfg['password']);
		$service = new MailService($this->createMock(IMailer::class), $this->l10nStub());
		// Kein setAccessible(): seit PHP 8.1 wirkungslos, seit 8.5 deprecated.
		$method = new \ReflectionMethod(MailService::class, 'buildPhpMailer');
		/** @var PHPMailer $mail */
		$mail = $method->invoke($service, $konto);

		$this->assertSame($cfg['host'], $mail->Host);
		$this->assertSame($cfg['port'], $mail->Port);
		$this->assertSame($expectedSecure, $mail->SMTPSecure);
		$this->assertSame($expectedAuth, $mail->SMTPAuth);
		if ($expectedAuth) {
			$this->assertSame($cfg['user'], $mail->Username);
			$this->assertSame($cfg['password'], $mail->Password);
		}
	}

	public static function smtpConfigProvider(): array {
		return [
			'ssl + auth' => [
				['host' => 'smtp.example.com', 'port' => 465, 'security' => 'ssl', 'user' => 'u@example.com', 'password' => 'p'],
				PHPMailer::ENCRYPTION_SMTPS, true,
			],
			'starttls + auth' => [
				['host' => 'smtp.example.com', 'port' => 587, 'security' => 'starttls', 'user' => 'u@example.com', 'password' => 'p'],
				PHPMailer::ENCRYPTION_STARTTLS, true,
			],
			'none + no auth' => [
				['host' => 'mailhog', 'port' => 1025, 'security' => 'none', 'user' => '', 'password' => ''],
				'', false,
			],
		];
	}

	// --- zusätzliche Anhänge -------------------------------------------

	public function testSendViaNextcloudAttachesPdfAndAdditionalAttachments(): void {
		$message = $this->createMock(IMessage::class);
		$pdfAttachment = $this->createMock(IAttachment::class);
		$nachweis = $this->createMock(IAttachment::class);
		$foto = $this->createMock(IAttachment::class);
		$mailer = $this->createMock(IMailer::class);
		$attachmentCalls = [];

		$mailer->method('validateMailAddress')->willReturn(true);
		$mailer->method('createMessage')->willReturn($message);
		$mailer->method('createAttachment')->willReturnCallback(
			static function (string $content, string $name, string $mime) use (&$attachmentCalls, $pdfAttachment, $nachweis, $foto): IAttachment {
				$attachmentCalls[] = [$content, $name, $mime];
				return match ($name) {
					'RE-1.pdf' => $pdfAttachment,
					'Nachweis.pdf' => $nachweis,
					'foto.png' => $foto,
					default => throw new \RuntimeException('Unerwarteter Anhang: ' . $name),
				};
			}
		);
		$message->expects($this->exactly(3))->method('attach');
		$mailer->method('send')->willReturn([]);

		$service = new MailService($mailer, $this->l10nStub());
		$service->sendInvoicePdf(
			'kunde@example.com', 'Rechnung RE-1', 'Text', 'PDFBYTES', 'RE-1.pdf',
			$this->settings('rechnung@firma.de'),
			null,
			[
				new MailAttachment('Nachweis.pdf', 'application/pdf', 'PDFANHANG'),
				new MailAttachment('foto.png', 'image/png', 'PNGANHANG'),
			],
		);

		// PDF zuerst, dann die Zusatzanhänge mit eigenem Namen und MIME-Typ.
		$this->assertSame([
			['PDFBYTES', 'RE-1.pdf', 'application/pdf'],
			['PDFANHANG', 'Nachweis.pdf', 'application/pdf'],
			['PNGANHANG', 'foto.png', 'image/png'],
		], $attachmentCalls);
	}

	public function testComposePhpMailerIncludesPdfAndAdditionalAttachments(): void {
		$konto = new MailAccount('smtp.example.com', 587, 'starttls', 'u@example.com', 'p');
		$service = new MailService($this->createMock(IMailer::class), $this->l10nStub());

		$method = new \ReflectionMethod(MailService::class, 'composePhpMailer');
		/** @var PHPMailer $mail */
		$mail = $method->invoke(
			$service,
			'kunde@example.com', 'Betreff', 'Text', 'PDFBYTES', 'RE-1.pdf',
			'rechnung@firma.de', 'Firma GmbH',
			[
				new MailAttachment('Nachweis.pdf', 'application/pdf', 'PDFANHANG'),
				new MailAttachment('foto.png', 'image/png', 'PNGANHANG'),
			],
			$konto,
		);

		$attachments = $mail->getAttachments();
		$this->assertCount(3, $attachments);
		// Struktur je Eintrag: 0 => Inhalt, 1 => Dateiname, 3 => Kodierung, 4 => MIME.
		$this->assertSame(['RE-1.pdf', 'Nachweis.pdf', 'foto.png'], array_column($attachments, 1));
		$this->assertSame(['application/pdf', 'application/pdf', 'image/png'], array_column($attachments, 4));
		$this->assertSame(
			[PHPMailer::ENCODING_BASE64, PHPMailer::ENCODING_BASE64, PHPMailer::ENCODING_BASE64],
			array_column($attachments, 3),
		);
		$this->assertSame('PDFANHANG', $attachments[1][0]);
	}

	public function testSendInvoicePdfRejectsElementsThatAreNotMailAttachments(): void {
		$mailer = $this->createMock(IMailer::class);
		$mailer->method('validateMailAddress')->willReturn(true);
		$mailer->expects($this->never())->method('createMessage');

		$service = new MailService($mailer, $this->l10nStub());
		$this->expectException(\InvalidArgumentException::class);
		$service->sendInvoicePdf(
			'kunde@example.com', 'Betreff', 'Text', 'PDF', 'a.pdf',
			$this->settings(null), null,
			[new \stdClass()],
		);
	}
}
