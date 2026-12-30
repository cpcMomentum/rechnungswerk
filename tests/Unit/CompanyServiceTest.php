<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\RecurringMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Db\SettingsMapper;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\CompanyChoice;
use OCA\Rechnungswerk\Service\CompanyService;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\SettingsService;
use OCP\IDBConnection;
use OCP\Security\ICrypto;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class CompanyServiceTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	/** @var array<int, Settings> */
	private array $rows = [];
	private bool $flag = true;
	private int $activeSeries = 0;
	private CompanyService $service;
	private EntitlementService $entitlements;

	protected function setUp(): void {
		parent::setUp();
		$this->rows = [];
		$first = $this->row(3, SettingsService::COMPANY_KEY, 'Muster Bau GmbH');
		$first->setSmtpHost('smtp.bau.example');
		$first->setSmtpPassword('enc');
		$first->setDatevUploadMail('bau@datev.example');
		$first->setIban('DE89370400440532013000');
		$mapper = $this->createMock(SettingsMapper::class);
		$mapper->method('findCompanies')->willReturnCallback(fn (): array => array_values($this->rows));
		$mapper->method('findById')->willReturnCallback(fn (int $id): Settings => $this->rows[$id]);
		$mapper->method('findByOwner')->willReturn($first);
		$mapper->method('insert')->willReturnCallback(function (Settings $s): Settings {
			$s->setId(count($this->rows) + 10);
			return $this->rows[(int)$s->getId()] = $s;
		});
		$mapper->method('update')->willReturnArgument(0);
		$entitlements = $this->entitlements = $this->createMock(EntitlementService::class);
		$entitlements->method('hasFeature')->willReturnCallback(fn (string $flag): bool => $flag === 'tenants' && $this->flag);
		$series = $this->createMock(RecurringMapper::class);
		$series->method('countRunning')->willReturnCallback(fn (): int => $this->activeSeries);
		$settings = new SettingsService($mapper, $this->createMock(IDBConnection::class), $this->createMock(ICrypto::class), $this->l10nStub(), $this->companyClock());
		$this->service = new CompanyService($settings, $mapper, $series, $entitlements, $this->l10nStub());
	}

	private function row(int $id, string $owner, string $name): Settings {
		$company = new Settings();
		$company->setId($id);
		$company->setOwnerUserId($owner);
		$company->setCompanyName($name);
		return $this->rows[$id] = $company;
	}

	public function testANewCompanyStartsWithItsNameAndNothingOfTheFirst(): void {
		$created = $this->service->create('  Muster Immobilien GmbH ');

		$this->assertSame(['id' => 11, 'name' => 'Muster Immobilien GmbH', 'archived' => false, 'first' => false], $created);
		$company = $this->rows[11];
		$this->assertNotSame(SettingsService::COMPANY_KEY, $company->getOwnerUserId());
		foreach (['SmtpHost', 'SmtpPassword', 'ImapHost', 'DatevUploadMail', 'Iban', 'LogoFileId'] as $field) {
			$this->assertNull($company->{'get' . $field}(), $field);
		}
		$this->assertSame(0, $company->getNumberCounter());
		$this->assertSame(Settings::DEFAULT_NUMBER_FORMAT, $company->getNumberFormat());
	}

	public function testEveryCompanyGetsItsOwnKey(): void {
		$this->service->create('A');
		$this->service->create('B');

		$this->assertCount(3, array_unique(array_map(static fn (Settings $s): string => $s->getOwnerUserId(), $this->rows)));
	}

	public function testAFurtherCompanyNeedsWerkPlus(): void {
		$this->flag = false;
		try {
			$this->service->create('A');
			$this->fail('A second company is part of WerkPlus.');
		} catch (FeatureLockedException $e) {
			$this->assertSame('tenants', $e->getFeature());
			$this->assertSame('COMPANY_FEATURE_LOCKED', $e->getErrorCode());
			$this->assertCount(1, $this->rows);
		}
	}

	/** @return array<string, array{mixed}> */
	public static function badNames(): array {
		return ['empty' => [' '], 'too long' => [str_repeat('x', 256)], 'taken' => ['muster bau gmbh'], 'no text' => [['x']]];
	}

	#[DataProvider('badNames')]
	public function testAnUnusableNameIsRefused(mixed $name): void {
		$this->expectException(ValidationException::class);
		$this->service->create($name);
	}

	public function testACompanyCanBeArchivedAndBroughtBack(): void {
		$this->row(4, SettingsService::COMPANY_KEY . 'x', 'Zweite');

		$this->assertTrue($this->service->setArchived(4, true)['archived']);
		$this->assertTrue($this->service->list()[1]['archived']);
		$this->assertFalse($this->service->setArchived(4, false)['archived']);
	}

	public function testTheFirstCompanyAndOneWithRunningSeriesStay(): void {
		$this->row(4, SettingsService::COMPANY_KEY . 'x', 'Zweite');
		$this->activeSeries = 2;
		foreach ([3, 4] as $id) {
			try {
				$this->service->setArchived($id, true);
				$this->fail('Company ' . $id . ' must not be archived.');
			} catch (IllegalStateException) {
				$this->assertSame(0, $this->rows[$id]->getArchived());
			}
		}
	}

	public function testNewDocumentsNeedAnOpenCompanyAndWerkPlusBeyondTheFirst(): void {
		$second = $this->row(4, SettingsService::COMPANY_KEY . 'x', 'Zweite');
		CompanyChoice::assertNewDocuments($second, $this->entitlements, $this->l10nStub());

		$this->flag = false;
		CompanyChoice::assertNewDocuments($this->rows[3], $this->entitlements, $this->l10nStub());
		try {
			CompanyChoice::assertNewDocuments($second, $this->entitlements, $this->l10nStub());
			$this->fail('Without WerkPlus only the first company writes new documents.');
		} catch (FeatureLockedException) {
			$this->flag = true;
		}

		$second->setArchived(1);
		$this->expectException(ValidationException::class);
		CompanyChoice::assertNewDocuments($second, $this->entitlements, $this->l10nStub());
	}
}
