<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Db\SettingsMapper;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\SettingsService;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\IDBConnection;
use OCP\Security\ICrypto;
use PHPUnit\Framework\TestCase;

/**
 * Pure validation / default-creation behaviour is unit-tested here. The
 * row lock in reserveNextNumber() is verified against a real database (NC Docker),
 * not mocked.
 */
class SettingsServiceTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private SettingsMapper $mapper;
	private SettingsService $service;

	protected function setUp(): void {
		parent::setUp();
		$this->mapper = $this->createMock(SettingsMapper::class);
		$db = $this->createMock(IDBConnection::class);
		$crypto = $this->createMock(ICrypto::class);
		$crypto->method('encrypt')->willReturnCallback(static fn (string $v): string => 'enc:' . $v);
		$crypto->method('decrypt')->willReturnCallback(static fn (string $v): string => str_replace('enc:', '', $v));
		$this->service = new SettingsService($this->mapper, $db, $crypto, $this->l10nStub(), $this->companyClock());
	}

	public function testGetCompanyInsertsDefaultsOnFirstAccess(): void {
		$this->mapper->method('findByOwner')->willThrowException(new DoesNotExistException('none'));
		$this->mapper->method('insert')->willReturnArgument(0);

		$settings = $this->service->getCompany(null);

		$this->assertSame(SettingsService::COMPANY_KEY, $settings->getOwnerUserId());
		$this->assertSame(Settings::DEFAULT_NUMBER_FORMAT, $settings->getNumberFormat());
		$this->assertSame(0, $settings->getNumberCounter());
		$this->assertSame(0, $settings->getSmallBusiness());
		$this->assertSame(1900, $settings->getDefaultTaxRateBp());
	}

	public function testSaveRejectsNumberFormatWithoutCounter(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['numberFormat' => 'RE-{YYYY}']);
	}

	public function testSaveRejectsInvalidEmail(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['datevUploadMail' => 'not-an-email']);
	}

	public function testSaveRejectsInvalidAccentColor(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['accentColor' => 'blau']);
	}

	public function testSaveStoresTheLayoutFields(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save([
			'management' => 'Geschäftsführer: Erika Muster',
			'registeredOffice' => 'Berlin',
			'registerCourt' => 'Amtsgericht Charlottenburg',
			'website' => 'www.muster.de',
			'footerText' => 'Vorstand: A. Beispiel',
			'logoPosition' => 'center',
			'infoHidden' => ['customerNumber', 'orderNumber'],
		]);

		$json = $saved->jsonSerialize();
		$this->assertSame('Geschäftsführer: Erika Muster', $json['management']);
		$this->assertSame('Berlin', $json['registeredOffice']);
		$this->assertSame('Amtsgericht Charlottenburg', $json['registerCourt']);
		$this->assertSame('www.muster.de', $json['website']);
		$this->assertSame('Vorstand: A. Beispiel', $json['footerText']);
		$this->assertSame('center', $json['logoPosition']);
		$this->assertSame(['customerNumber', 'orderNumber'], $json['infoHidden']);
	}

	public function testLayoutDefaultsWithoutStoredValues(): void {
		$json = $this->existing()->jsonSerialize();
		$this->assertSame('right', $json['logoPosition']);
		$this->assertSame([], $json['infoHidden']);
	}

	public function testSaveRejectsUnknownLogoPosition(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['logoPosition' => 'top']);
	}

	public function testSaveRejectsUnknownInfoField(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['infoHidden' => ['customerNumber', 'recipientVatId']]);
	}

	public function testSaveRejectsNestedInfoFieldValues(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['infoHidden' => [['customerNumber']]]);
	}

	public function testSaveRejectsControlCharactersAndNonTextInLegalFields(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		foreach ([['management' => "Erika\x00Muster"], ['footerText' => ['x']], ['website' => 12]] as $data) {
			try {
				$this->service->save($data);
				$this->fail('Ungültiger Wert angenommen: ' . json_encode(array_keys($data)));
			} catch (ValidationException) {
				$this->addToAssertionCount(1);
			}
		}
	}

	public function testSaveKeepsLineBreaksInTheFooterText(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);
		$this->assertSame("Zeile 1\r\nZeile 2", $this->service->save(['footerText' => "Zeile 1\r\nZeile 2"])->getFooterText());
	}

	public function testSaveRejectsTooLongFooterText(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['footerText' => str_repeat('x', 301)]);
	}

	public function testSavedSmtpPasswordIsEncryptedAndMasked(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save(['smtpHost' => 'smtp.example.com', 'smtpPassword' => 'secret']);

		$this->assertSame('enc:secret', $saved->getSmtpPassword());
		$json = $saved->jsonSerialize();
		$this->assertArrayNotHasKey('smtpPassword', $json);
		$this->assertTrue($json['smtpPasswordSet']);
	}

	public function testGetSmtpConfigDecryptsPassword(): void {
		$s = $this->existing();
		$s->setSmtpHost('smtp.example.com');
		$s->setSmtpPort(465);
		$s->setSmtpSecurity('ssl');
		$s->setSmtpUser('it@example.com');
		$s->setSmtpPassword('enc:secret');
		$this->mapper->method('findByOwner')->willReturn($s);

		$cfg = $this->service->getSmtpConfig(null);
		$this->assertNotNull($cfg);
		$this->assertSame('smtp.example.com', $cfg->host());
		$this->assertSame(465, $cfg->port());
		$this->assertSame('ssl', $cfg->security());
		$this->assertSame('secret', $cfg->password());
	}

	public function testGetSmtpConfigIsNullWithoutHost(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->assertNull($this->service->getSmtpConfig(null));
	}

	public function testSaveRejectsOutOfRangeSmtpPort(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['smtpPort' => 99999]);
	}

	public function testSaveRejectsYearlyModeWithoutYearComponent(): void {
		// Cross-field rule: yearly reset + a year-less format would repeat the
		// number every Jan 1 (unique-index violation). The counter placeholder is
		// present, so this must be caught by the mode<->format check, not the
		// existing placeholder check.
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['numberFormat' => '{####}']);
	}

	public function testSaveAllowsYearlessFormatWhenContinuous(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save(['numberFormat' => '{######}', 'numberResetMode' => 'continuous']);

		$this->assertSame('continuous', $saved->getNumberResetMode());
		$this->assertSame('{######}', $saved->getNumberFormat());
	}

	public function testSaveRejectsUnknownResetMode(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['numberResetMode' => 'monthly']);
	}

	public function testSwitchingContinuousToYearlyAnchorsYearWithoutResettingCounter(): void {
		// Mid-year continuous -> yearly must NOT restart the series now; it anchors
		// the counter year to the current year (so the rest of the year keeps
		// running) and only the next Jan 1 resets.
		$s = $this->existing();
		$s->setNumberResetMode('continuous');
		$s->setNumberCounter(1234);
		$s->setNumberCounterYear(2019);
		$this->mapper->method('findByOwner')->willReturn($s);
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save([
			'numberResetMode' => 'yearly',
			'numberFormat' => 'RE-{YYYY}-{####}',
		]);

		$currentYear = (int)(new \DateTime())->format('Y');
		$this->assertSame('yearly', $saved->getNumberResetMode());
		$this->assertSame(1234, $saved->getNumberCounter(), 'counter must not be reset on switch');
		$this->assertSame($currentYear, $saved->getNumberCounterYear(), 'counter year is anchored to the current year');
	}

	// --- Quote number circle (#111) --------------------------------------

	public function testSaveRejectsQuoteNumberFormatWithoutCounter(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['quoteNumberFormat' => 'AN-{YYYY}']);
	}

	public function testSaveRejectsYearlyQuoteModeWithoutYearComponent(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		// Yearly (the effective default) + a year-less quote format must be caught.
		$this->service->save(['quoteNumberFormat' => 'AN-{####}']);
	}

	public function testSaveRejectsUnknownQuoteResetMode(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['quoteNumberResetMode' => 'monthly']);
	}

	public function testSaveAcceptsCustomQuoteFormatIndependentlyOfInvoiceCircle(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save([
			'quoteNumberFormat' => 'OFFER-{YY}-{#####}',
			'quoteNumberResetMode' => 'continuous',
		]);

		$this->assertSame('OFFER-{YY}-{#####}', $saved->getQuoteNumberFormat());
		$this->assertSame('continuous', $saved->getQuoteNumberResetMode());
		// The invoice circle must stay untouched by a quote-only change.
		$this->assertSame(Settings::DEFAULT_NUMBER_FORMAT, $saved->getNumberFormat());
	}

	public function testSwitchingQuoteCircleContinuousToYearlyAnchorsYear(): void {
		$s = $this->existing();
		$s->setQuoteNumberResetMode('continuous');
		$s->setQuoteNumberCounter(77);
		$s->setQuoteNumberCounterYear(2019);
		$this->mapper->method('findByOwner')->willReturn($s);
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save([
			'quoteNumberResetMode' => 'yearly',
			'quoteNumberFormat' => 'AN-{YYYY}-{####}',
		]);

		$currentYear = (int)(new \DateTime())->format('Y');
		$this->assertSame('yearly', $saved->getQuoteNumberResetMode());
		$this->assertSame(77, $saved->getQuoteNumberCounter(), 'quote counter must not be reset on switch');
		$this->assertSame($currentYear, $saved->getQuoteNumberCounterYear(), 'quote counter year anchored to current year');
	}

	// --- Manually set next invoice number (#270) -------------------------

	public function testSaveSetsNextInvoiceNumberForward(): void {
		// The UI sends the raw counter (next number − 1). A jump forward is the
		// migration case: continue an existing sequence at, say, 143.
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save(['numberCounter' => 142]);

		$currentYear = (int)(new \DateTime())->format('Y');
		$this->assertSame(142, $saved->getNumberCounter(), 'stored counter is next − 1');
		$this->assertSame($currentYear, $saved->getNumberCounterYear(), 'year is anchored on set');
	}

	public function testSaveRejectsNextInvoiceNumberBelowIssued(): void {
		// Continuous circle with 50 already issued: setting the counter to 40
		// would let the app re-issue numbers 41..50 and break §14 uniqueness.
		$s = $this->existing();
		$s->setNumberResetMode('continuous');
		$s->setNumberCounter(50);
		$this->mapper->method('findByOwner')->willReturn($s);

		$this->expectException(ValidationException::class);
		$this->service->save(['numberCounter' => 40]);
	}

	public function testSaveAllowsNextInvoiceNumberEqualToActive(): void {
		// counter == active is a no-op (next number stays the same) and must pass.
		$s = $this->existing();
		$s->setNumberResetMode('continuous');
		$s->setNumberCounter(50);
		$this->mapper->method('findByOwner')->willReturn($s);
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save(['numberCounter' => 50]);

		$this->assertSame(50, $saved->getNumberCounter());
	}

	public function testYearlyPastYearAllowsLowNextNumber(): void {
		// Yearly circle whose stored counter belongs to a past year: this year's
		// active counter is 0, so starting low (e.g. next = 6) is legitimate even
		// though a high number was issued last year.
		$s = $this->existing();
		$s->setNumberResetMode('yearly');
		$s->setNumberFormat('RE-{YYYY}-{####}');
		$s->setNumberCounter(1234);
		$s->setNumberCounterYear(2019);
		$this->mapper->method('findByOwner')->willReturn($s);
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save(['numberCounter' => 5]);

		$currentYear = (int)(new \DateTime())->format('Y');
		$this->assertSame(5, $saved->getNumberCounter());
		$this->assertSame($currentYear, $saved->getNumberCounterYear());
	}

	public function testYearlyCurrentYearRejectsBelowIssued(): void {
		// Same year: the stored counter IS the active high-water mark, so going
		// below it is rejected.
		$s = $this->existing();
		$s->setNumberResetMode('yearly');
		$s->setNumberFormat('RE-{YYYY}-{####}');
		$s->setNumberCounter(1234);
		$s->setNumberCounterYear((int)(new \DateTime())->format('Y'));
		$this->mapper->method('findByOwner')->willReturn($s);

		$this->expectException(ValidationException::class);
		$this->service->save(['numberCounter' => 100]);
	}

	public function testSaveStoresAKnownTimezoneAndEmptyMeansAutomatic(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);

		$this->assertSame('Europe/Vienna', $this->service->save(['timezone' => 'Europe/Vienna'])->getTimezone());
		$this->assertNull($this->service->save(['timezone' => ''])->getTimezone());
	}

	public function testSaveRejectsAnUnknownTimezone(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['timezone' => 'Mars/Olympus']);
	}

	public function testNextNumberAnchorsToTheCompanyYearAfterBerlinMidnight(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);
		$service = new SettingsService(
			$this->mapper,
			$this->createMock(IDBConnection::class),
			$this->createMock(ICrypto::class),
			$this->l10nStub(),
			$this->companyClock('2026-12-31 23:30:00'),
		);

		$this->assertSame(2027, $service->save(['numberCounter' => 5])->getNumberCounterYear());
	}

	public function testSaveStoresExemptDomesticReasonDefaultTrimmed(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save(['exemptDomesticReasonDefault' => '  Steuerfrei nach § 4 Nr. 12 Buchst. a UStG  ']);

		$this->assertSame('Steuerfrei nach § 4 Nr. 12 Buchst. a UStG', $saved->getExemptDomesticReasonDefault());
	}

	public function testSaveClearsExemptDomesticReasonDefaultWhenEmpty(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save(['exemptDomesticReasonDefault' => '   ']);

		$this->assertNull($saved->getExemptDomesticReasonDefault());
	}

	public function testSaveRejectsExemptDomesticReasonDefaultTooLong(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['exemptDomesticReasonDefault' => str_repeat('x', 256)]);
	}

	public function testSaveStoresTaxRatesNormalized(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save(['taxRates' => [
			['rateBp' => 780, 'label' => '  Durchschnittssatz nach § 24 Abs. 1 UStG  '],
			['rateBp' => 1900, 'label' => '   '],
		]]);

		$this->assertSame([
			['rateBp' => 780, 'label' => 'Durchschnittssatz nach § 24 Abs. 1 UStG'],
			['rateBp' => 1900, 'label' => null],
		], $saved->taxRatesList());
	}

	public function testSaveRejectsDuplicateTaxRates(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['taxRates' => [
			['rateBp' => 780, 'label' => null],
			['rateBp' => 780, 'label' => 'zweite'],
		]]);
	}

	public function testSaveRejectsTaxRateWithMoreThanOneDecimal(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['taxRates' => [['rateBp' => 785, 'label' => null]]]);
	}

	public function testSaveRejectsNegativeTaxRate(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['taxRates' => [['rateBp' => -100, 'label' => null]]]);
	}

	public function testSaveRejectsTaxRateAboveLimit(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['taxRates' => [['rateBp' => 10000, 'label' => null]]]);
	}

	public function testSaveRejectsEmptyTaxRatesList(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['taxRates' => []]);
	}

	public function testSaveAllowsListWithoutDefaultRateForSmallBusiness(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save([
			'smallBusiness' => 1,
			'taxRates' => [['rateBp' => 780, 'label' => null]],
		]);

		$this->assertSame(1, $saved->getSmallBusiness());
	}

	public function testSaveRejectsDefaultTaxRateNotInList(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['taxRates' => [['rateBp' => 780, 'label' => null]]]);
	}

	public function testDefaultTaxRatesWithoutConfiguration(): void {
		$this->assertSame([
			['rateBp' => 1900, 'label' => null],
			['rateBp' => 700, 'label' => null],
			['rateBp' => 0, 'label' => null],
		], $this->existing()->taxRatesList());
	}

	public function testSaveRejectsLabelWithInvalidCharacters(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['taxRates' => [['rateBp' => 780, 'label' => "schlecht\xB1Zeichen"]]]);
	}

	public function testTaxRatesListSkipsOutOfRangeRates(): void {
		$settings = $this->existing();
		$settings->setTaxRates(json_encode([
			['rateBp' => 99999, 'label' => null],
			['rateBp' => 785, 'label' => null],
			['rateBp' => 780, 'label' => 'x'],
		]));

		$this->assertSame([['rateBp' => 780, 'label' => 'x']], $settings->taxRatesList());
	}

	public function testSepaDefaultsWithoutStoredValues(): void {
		$json = $this->existing()->jsonSerialize();

		$this->assertNull($json['sepaCreditorId']);
		$this->assertSame(14, $json['sepaPrenoticeDays']);
		$this->assertSame(2, $json['sepaLeadDays']);
	}

	public function testSaveStoresTheSepaFieldsNormalized(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save(['sepaCreditorId' => ' de98 zzz 09999999999 ', 'sepaPrenoticeDays' => '5', 'sepaLeadDays' => 3]);

		$this->assertSame('DE98ZZZ09999999999', $saved->getSepaCreditorId());
		$this->assertSame(5, $saved->getSepaPrenoticeDays());
		$this->assertSame(3, $saved->getSepaLeadDays());
	}

	public function testSaveClearsTheCreditorIdWithAnEmptyValue(): void {
		$current = $this->existing();
		$current->setSepaCreditorId('DE98ZZZ09999999999');
		$this->mapper->method('findByOwner')->willReturn($current);
		$this->mapper->method('update')->willReturnArgument(0);

		$this->assertNull($this->service->save(['sepaCreditorId' => ''])->getSepaCreditorId());
	}

	/** @return array<string, array{array<string, mixed>}> */
	public static function invalidSepaSettings(): array {
		return [
			'creditor id with wrong check digits' => [['sepaCreditorId' => 'DE97ZZZ09999999999']],
			'creditor id too short' => [['sepaCreditorId' => 'DE98ZZZ0999']],
			'creditor id not text' => [['sepaCreditorId' => ['DE98ZZZ09999999999']]],
			'prenotice zero' => [['sepaPrenoticeDays' => 0]],
			'prenotice above 60' => [['sepaPrenoticeDays' => 61]],
			'prenotice fraction' => [['sepaPrenoticeDays' => '1.5']],
			'prenotice empty' => [['sepaPrenoticeDays' => '']],
			'lead days zero' => [['sepaLeadDays' => 0]],
			'lead days above 10' => [['sepaLeadDays' => 11]],
			'lead days text' => [['sepaLeadDays' => 'zwei']],
		];
	}

	/** @param array<string, mixed> $data */
	#[\PHPUnit\Framework\Attributes\DataProvider('invalidSepaSettings')]
	public function testSaveRejectsInvalidSepaSettings(array $data): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->expects($this->never())->method('update');

		$this->expectException(ValidationException::class);
		$this->service->save($data);
	}

	public function testSaveStoresTheAccountHolder(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);

		$saved = $this->service->save(['accountHolder' => 'Erika Muster']);

		$this->assertSame('Erika Muster', $saved->getAccountHolder());
		$this->assertSame('Erika Muster', $saved->jsonSerialize()['accountHolder']);
	}

	public function testSaveRejectsTooLongAccountHolder(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->expectException(ValidationException::class);
		$this->service->save(['accountHolder' => str_repeat('x', 71)]);
	}

	public function testSaveRejectsControlCharactersInTheAccountHolder(): void {
		$this->mapper->method('findByOwner')->willReturn($this->existing());
		$this->mapper->method('update')->willReturnArgument(0);
		foreach (["Erika\nDE00", "Erika\rMuster", "Erika\tMuster", "Erika\x01", ['Erika']] as $holder) {
			try {
				$this->service->save(['accountHolder' => $holder]);
				$this->fail('accepted: ' . json_encode($holder));
			} catch (ValidationException $e) {
				$this->assertStringContainsString('accountHolder', $e->getMessage());
			}
		}
	}

	public function testEffectiveAccountHolderFallsBackToTheCompanyName(): void {
		$settings = $this->existing();
		$settings->setCompanyName('Muster GmbH');

		$this->assertSame('Muster GmbH', $settings->effectiveAccountHolder());

		$settings->setAccountHolder("   \n  ");
		$this->assertSame('Muster GmbH', $settings->effectiveAccountHolder());

		$settings->setAccountHolder('Erika Muster');
		$this->assertSame('Erika Muster', $settings->effectiveAccountHolder());
	}

	private function existing(): Settings {
		$settings = new Settings();
		$settings->setOwnerUserId('alice');
		$settings->setNumberFormat(Settings::DEFAULT_NUMBER_FORMAT);
		$settings->setNumberCounter(0);
		$settings->setNumberResetMode(Settings::DEFAULT_RESET_MODE);
		$settings->setSmallBusiness(0);
		$settings->setDefaultTaxRateBp(1900);
		return $settings;
	}

	public function testGetCompanyReadsTheNamedCompany(): void {
		$company = new Settings();
		$company->setId(8);
		$this->mapper->expects($this->once())->method('findById')->with(8)->willReturn($company);
		$this->mapper->expects($this->never())->method('findByOwner');
		$this->assertSame($company, $this->service->getCompany(8));
	}

	public function testAnUnknownCompanyIsNeverReplacedByTheFirstOne(): void {
		$this->mapper->method('findById')->willThrowException(new DoesNotExistException('none'));
		$this->mapper->expects($this->never())->method('insert');
		$this->expectException(DoesNotExistException::class);
		$this->service->getCompany(99);
	}

	public function testMailAccountsBelongToTheNamedCompany(): void {
		$company = new Settings();
		$company->setSmtpHost('smtp.second.example');
		$company->setImapHost('imap.second.example');
		$this->mapper->method('findById')->with(8)->willReturn($company);
		$this->assertSame('smtp.second.example', $this->service->getSmtpConfig(8)?->host());
		$this->assertSame('imap.second.example', $this->service->getImapConfig(8)?->host());
	}

	/** @return array<string, array{string, ?int, string}> */
	public static function reservations(): array {
		return [
			'invoice of another company' => ['reserveNextNumber', 8, 'number_counter'],
			'quote of another company' => ['reserveNextQuoteNumber', 8, 'quote_number_counter'],
			'invoice of the first company' => ['reserveNextNumber', null, 'number_counter'],
			'quote of the first company' => ['reserveNextQuoteNumber', null, 'quote_number_counter'],
		];
	}

	#[\PHPUnit\Framework\Attributes\DataProvider('reservations')]
	public function testNumbersAreCountedInTheRowOfTheirCompany(string $method, ?int $companyId, string $counter): void {
		$queries = [];
		$db = $this->createMock(IDBConnection::class);
		$db->method('getQueryBuilder')->willReturnCallback(function () use (&$queries, $counter) {
			$log = new \ArrayObject();
			$queries[] = $log;
			$expr = $this->createMock(\OCP\DB\QueryBuilder\IExpressionBuilder::class);
			$expr->method('eq')->willReturnCallback(static fn (string $c, string $v): string => "$c=$v");
			$result = $this->createMock(\OCP\DB\IResult::class);
			$result->method('fetch')->willReturn([$counter => 4, $counter . '_year' => 2026]);
			$qb = $this->createMock(\OCP\DB\QueryBuilder\IQueryBuilder::class);
			$qb->method('expr')->willReturn($expr);
			$qb->method('createNamedParameter')->willReturnCallback(static fn (mixed $v): string => $v instanceof \DateTimeInterface ? 'now' : (string)$v);
			foreach (['select', 'from', 'forUpdate', 'update'] as $fluent) {
				$qb->method($fluent)->willReturnSelf();
			}
			$qb->method('set')->willReturnCallback(static function (string $c, string $v) use ($log, $qb) {
				$log[$c] = $v;
				return $qb;
			});
			$qb->method('where')->willReturnCallback(static function (string $w) use ($log, $qb) {
				$log['where'] = $w;
				return $qb;
			});
			$qb->method('executeQuery')->willReturn($result);
			return $qb;
		});
		$company = static function (int $id): Settings {
			$settings = new Settings();
			$settings->setId($id);
			return $settings;
		};
		$this->mapper->method('findByOwner')->willReturn($company(3));
		$this->mapper->method('findById')->willReturnCallback($company);
		$service = new SettingsService($this->mapper, $db, $this->createMock(ICrypto::class), $this->l10nStub(), $this->companyClock());

		$number = $service->$method(new \DateTimeImmutable('2026-12-24'), $companyId);

		$row = 'id=' . ($companyId ?? 3);
		$this->assertStringEndsWith('2026-0005', $number);
		$this->assertSame([$row, $row], array_map(static fn (\ArrayObject $q): string => $q['where'], $queries));
		$this->assertSame('5', $queries[1][$counter]);
	}
}
