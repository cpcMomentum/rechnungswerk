<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Controller;

use OCA\Rechnungswerk\Controller\AdminController;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Service\MailAccount;
use OCA\Rechnungswerk\Service\MailService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\SettingsService;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\IGroupManager;
use OCP\IL10N;
use OCP\IRequest;
use OCP\IUserManager;
use PHPUnit\Framework\TestCase;

class AdminSmtpTestCompanyTest extends TestCase {

	public function testTheStoredPasswordComesFromTheNamedCompanyOnly(): void {
		$settings = $this->createMock(SettingsService::class);
		$settings->method('getCompany')->willReturnCallback(static function (?int $id): Settings {
			if ($id !== 8) {
				throw new DoesNotExistException('');
			}
			$company = new Settings();
			$company->setId(8);
			return $company;
		});
		$settings->expects($this->once())->method('getSmtpConfig')->with(8)->willReturn(new MailAccount('mail.example', 587, 'starttls', 'immo', 'secret-of-8'));
		$mail = $this->createMock(MailService::class);
		$mail->expects($this->once())->method('testSmtpConnection')->with($this->callback(static fn (MailAccount $a): bool => $a->password() === 'secret-of-8'));
		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('isAdmin')->willReturn(true);
		$controller = new AdminController(
			$this->createMock(IRequest::class), 'admin', $permissions, $settings, $mail,
			$this->createMock(IUserManager::class), $this->createMock(IGroupManager::class), $this->createMock(IL10N::class),
		);

		$this->assertSame(200, $controller->testSmtp('mail.example', 587, 'starttls', 'immo', '', '8')->getStatus());
		$this->assertSame(400, $controller->testSmtp('mail.example', 587, 'starttls', 'immo', '', '9')->getStatus());
		$this->assertSame(400, $controller->testSmtp('mail.example', 587, 'starttls', 'immo', 'typed', '9')->getStatus());
	}
}
