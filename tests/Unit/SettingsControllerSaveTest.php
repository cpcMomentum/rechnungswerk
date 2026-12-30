<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Controller\SettingsController;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Service\CompanyClock;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\SettingsService;
use OCP\Files\Folder;
use OCP\Files\IRootFolder;
use OCP\IRequest;
use PHPUnit\Framework\TestCase;

/**
 * Regressionstest zu #301: save() muss – wie show() – den berechneten
 * Anzeigepfad des Ablageordners (archiveFolderPath) zurueckgeben. Zuvor lieferte
 * save() die rohe Entity ohne dieses Feld, wodurch der gewaehlte Ordner nach dem
 * Speichern in der UI verschwand (nur Anzeige; der Ordner blieb gesetzt).
 */
class SettingsControllerSaveTest extends TestCase {

	use CompanyClockStub;

	private function buildController(Settings $saved, bool $sepa = true, ?SettingsService $settingsService = null): SettingsController {
		if ($settingsService === null) {
			$settingsService = $this->createMock(SettingsService::class);
			$settingsService->method('save')->willReturn($saved);
			$settingsService->method('getCompany')->willReturn($saved);
		}
		$entitlement = $this->createMock(EntitlementService::class);
		$entitlement->method('hasFeature')->willReturnCallback(static fn (string $flag) => $flag === 'sepa_export' ? $sepa : true);
		$l10n = $this->createMock(\OCP\IL10N::class);
		$l10n->method('t')->willReturnArgument(0);

		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('isAdmin')->willReturn(true);
		$permissions->method('hasAccess')->willReturn(true);

		// Der Ordner mit der gespeicherten ID ist im View des Admins gemountet
		// und liegt unter „Rechnungen".
		$node = $this->createMock(Folder::class);
		$node->method('getPath')->willReturn('/admin/files/Rechnungen');

		// Der Rueckgabetyp von IRootFolder::getUserFolder ist versionsabhaengig
		// (OCP 33 untypisiert, dev-master IUserFolder, das Folder erweitert). Der
		// generierte Mock erzwingt diesen Typ auf PHP-Ebene, daher den konkreten
		// Typ per Reflection ableiten statt Folder fest zu verdrahten — so laeuft
		// der Test gegen beide OCP-Versionen (Canary gegen dev-master inklusive).
		$rt = (new \ReflectionMethod(IRootFolder::class, 'getUserFolder'))->getReturnType();
		$userFolderClass = ($rt instanceof \ReflectionNamedType && !$rt->isBuiltin())
			? $rt->getName()
			: Folder::class;
		$userFolder = $this->createMock($userFolderClass);
		$userFolder->method('getById')->willReturn([$node]);
		$userFolder->method('getRelativePath')->willReturn('Rechnungen');

		$rootFolder = $this->createMock(IRootFolder::class);
		$rootFolder->method('getUserFolder')->willReturn($userFolder);

		return new SettingsController(
			$this->createMock(IRequest::class),
			'admin',
			$settingsService,
			$permissions,
			$rootFolder,
			$this->companyClock('2026-03-31 22:30:00', 'Europe/Berlin'),
			$entitlement,
			$l10n,
		);
	}

	public function testSaveReturnsArchiveFolderPath(): void {
		$saved = new Settings();
		$saved->setArchiveFolderId(123);

		$controller = $this->buildController($saved);
		$data = $controller->save(['iban' => 'DE00'])->getData();

		$this->assertIsArray($data);
		$this->assertArrayHasKey('archiveFolderPath', $data,
			'save() muss archiveFolderPath enthalten, sonst verschwindet die Anzeige (#301)');
		$this->assertSame('Rechnungen', $data['archiveFolderPath']);
		$this->assertSame(123, $data['archiveFolderId']);
	}

	public function testSettingsAreReadAndSavedForTheNamedCompany(): void {
		$second = new Settings();
		$second->setId(8);
		$service = $this->createMock(SettingsService::class);
		$service->method('getCompany')->willReturnCallback(static fn (?int $id): Settings => $id === 8 ? $second : throw new \OCP\AppFramework\Db\DoesNotExistException(''));
		$service->expects($this->once())->method('save')->with(['iban' => 'DE00'], 8)->willReturn($second);
		$service->expects($this->once())->method('saveArchiveFolderId')->with(null, 8);
		$controller = $this->buildController($second, true, $service);

		$this->assertSame(8, $controller->show('8')->getData()['id']);
		$controller->save(['iban' => 'DE00'], '8');
		$controller->deleteArchiveFolder('8');
		$this->assertSame(400, $controller->show('9')->getStatus());
		$this->assertSame(400, $controller->deleteLogo('9')->getStatus());
	}

	public function testSettingsCarryTheZonesThisServerAccepts(): void {
		$data = $this->buildController(new Settings())->save(['iban' => 'DE00'])->getData();

		$this->assertSame(CompanyClock::zoneNames(), $data['timezones']);
	}

	public function testSettingsCarryTodayInTheCompanyZone(): void {
		// 22:30 UTC am 31. März ist in Berlin schon der 1. April.
		$data = $this->buildController(new Settings())->save(['iban' => 'DE00'])->getData();

		$this->assertSame('2026-04-01', $data['today']);
	}

	private function sepaSettings(): Settings {
		$settings = new Settings();
		$settings->setSepaCreditorId('DE98ZZZ09999999999');
		return $settings;
	}

	public function testSepaSettingsAreShownWithTheLicense(): void {
		$data = $this->buildController($this->sepaSettings())->show()->getData();

		$this->assertSame('DE98ZZZ09999999999', $data['sepaCreditorId']);
		$this->assertSame(14, $data['sepaPrenoticeDays']);
		$this->assertSame(2, $data['sepaLeadDays']);
	}

	public function testWithoutTheLicenseNoSepaSettingReachesTheClient(): void {
		$controller = $this->buildController($this->sepaSettings(), sepa: false);

		foreach ([$controller->show()->getData(), $controller->save(['iban' => 'DE00'])->getData()] as $data) {
			$this->assertArrayNotHasKey('sepaCreditorId', $data);
			$this->assertArrayNotHasKey('sepaPrenoticeDays', $data);
			$this->assertArrayNotHasKey('sepaLeadDays', $data);
		}
	}

	public function testWithoutTheLicenseSepaSettingsCannotBeSaved(): void {
		$service = $this->createMock(SettingsService::class);
		$service->expects($this->never())->method('save');

		$response = $this->buildController(new Settings(), sepa: false, settingsService: $service)->save(['iban' => 'DE00', 'sepaLeadDays' => 3]);

		$this->assertSame(403, $response->getStatus());
		$this->assertSame('KEY_GATE_CLOSED', $response->getData()['code']);
		$this->assertSame('sepa_export', $response->getData()['feature']);
		$this->assertTrue($response->getData()['werkplusLimit']);
	}
}
