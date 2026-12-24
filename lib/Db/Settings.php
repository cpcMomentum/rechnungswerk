<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Db;

use JsonSerializable;
use OCA\Rechnungswerk\Service\SettingsService;
use OCP\AppFramework\Db\Entity;
use OCP\DB\Types;

/**
 * Per-owner company / mandant settings. Exactly one row per owner.
 *
 * @method string getOwnerUserId()
 * @method void setOwnerUserId(string $ownerUserId)
 * @method ?string getCompanyName()
 * @method void setCompanyName(?string $companyName)
 * @method ?string getCompanyAddress()
 * @method void setCompanyAddress(?string $companyAddress)
 * @method ?string getVatId()
 * @method void setVatId(?string $vatId)
 * @method ?string getTaxNumber()
 * @method void setTaxNumber(?string $taxNumber)
 * @method ?string getRegisterNumber()
 * @method void setRegisterNumber(?string $registerNumber)
 * @method ?string getTimezone()
 * @method void setTimezone(?string $timezone)
 * @method ?string getIban()
 * @method void setIban(?string $iban)
 * @method ?string getBic()
 * @method void setBic(?string $bic)
 * @method ?string getBankName()
 * @method void setBankName(?string $bankName)
 * @method ?string getAccountHolder()
 * @method void setAccountHolder(?string $accountHolder)
 * @method ?string getContactPerson()
 * @method void setContactPerson(?string $contactPerson)
 * @method ?string getContactPhone()
 * @method void setContactPhone(?string $contactPhone)
 * @method ?string getContactEmail()
 * @method void setContactEmail(?string $contactEmail)
 * @method ?string getManagement()
 * @method void setManagement(?string $management)
 * @method ?string getRegisteredOffice()
 * @method void setRegisteredOffice(?string $registeredOffice)
 * @method ?string getRegisterCourt()
 * @method void setRegisterCourt(?string $registerCourt)
 * @method ?string getWebsite()
 * @method void setWebsite(?string $website)
 * @method ?string getFooterText()
 * @method void setFooterText(?string $footerText)
 * @method ?string getLogoPosition()
 * @method void setLogoPosition(?string $logoPosition)
 * @method ?string getInfoHidden()
 * @method void setInfoHidden(?string $infoHidden)
 * @method ?int getLogoFileId()
 * @method void setLogoFileId(?int $logoFileId)
 * @method ?string getAccentColor()
 * @method void setAccentColor(?string $accentColor)
 * @method string getNumberFormat()
 * @method void setNumberFormat(string $numberFormat)
 * @method int getNumberCounter()
 * @method void setNumberCounter(int $numberCounter)
 * @method ?int getNumberCounterYear()
 * @method void setNumberCounterYear(?int $numberCounterYear)
 * @method string getNumberResetMode()
 * @method void setNumberResetMode(string $numberResetMode)
 * @method ?string getQuoteNumberFormat()
 * @method void setQuoteNumberFormat(?string $quoteNumberFormat)
 * @method ?int getQuoteNumberCounter()
 * @method void setQuoteNumberCounter(?int $quoteNumberCounter)
 * @method ?int getQuoteNumberCounterYear()
 * @method void setQuoteNumberCounterYear(?int $quoteNumberCounterYear)
 * @method ?string getQuoteNumberResetMode()
 * @method void setQuoteNumberResetMode(?string $quoteNumberResetMode)
 * @method ?string getFileNameFormat()
 * @method void setFileNameFormat(?string $fileNameFormat)
 * @method int getArchiveEnabled()
 * @method void setArchiveEnabled(int $archiveEnabled)
 * @method ?int getArchiveFolderId()
 * @method void setArchiveFolderId(?int $archiveFolderId)
 * @method ?string getArchiveSubfolder()
 * @method void setArchiveSubfolder(?string $archiveSubfolder)
 * @method int getGirocodeEnabled()
 * @method void setGirocodeEnabled(int $girocodeEnabled)
 * @method int getArchived()
 * @method void setArchived(int $archived)
 * @method int getSmallBusiness()
 * @method void setSmallBusiness(int $smallBusiness)
 * @method ?string getSmallBusinessNote()
 * @method void setSmallBusinessNote(?string $smallBusinessNote)
 * @method ?string getExemptDomesticReasonDefault()
 * @method void setExemptDomesticReasonDefault(?string $exemptDomesticReasonDefault)
 * @method int getDefaultTaxRateBp()
 * @method void setDefaultTaxRateBp(int $defaultTaxRateBp)
 * @method ?int getDefaultPaymentTermDays()
 * @method void setDefaultPaymentTermDays(?int $defaultPaymentTermDays)
 * @method ?string getDatevUploadMail()
 * @method void setDatevUploadMail(?string $datevUploadMail)
 * @method int getDatevAutoSend()
 * @method void setDatevAutoSend(int $datevAutoSend)
 * @method ?string getSmtpFromName()
 * @method void setSmtpFromName(?string $smtpFromName)
 * @method ?string getSmtpFromEmail()
 * @method void setSmtpFromEmail(?string $smtpFromEmail)
 * @method ?string getSmtpHost()
 * @method void setSmtpHost(?string $smtpHost)
 * @method ?int getSmtpPort()
 * @method void setSmtpPort(?int $smtpPort)
 * @method ?string getSmtpSecurity()
 * @method void setSmtpSecurity(?string $smtpSecurity)
 * @method ?string getSmtpUser()
 * @method void setSmtpUser(?string $smtpUser)
 * @method ?string getSmtpPassword()
 * @method void setSmtpPassword(?string $smtpPassword)
 * @method ?string getImapHost()
 * @method void setImapHost(?string $imapHost)
 * @method ?int getImapPort()
 * @method void setImapPort(?int $imapPort)
 * @method ?string getImapSecurity()
 * @method void setImapSecurity(?string $imapSecurity)
 * @method ?string getImapUser()
 * @method void setImapUser(?string $imapUser)
 * @method ?string getImapPassword()
 * @method void setImapPassword(?string $imapPassword)
 * @method int getImapCleanup()
 * @method void setImapCleanup(int $imapCleanup)
 * @method ?string getGreetingDefault()
 * @method void setGreetingDefault(?string $greetingDefault)
 * @method ?string getIntroDefault()
 * @method void setIntroDefault(?string $introDefault)
 * @method ?string getClosingDefault()
 * @method void setClosingDefault(?string $closingDefault)
 * @method ?string getSepaCreditorId()
 * @method void setSepaCreditorId(?string $sepaCreditorId)
 * @method ?int getSepaPrenoticeDays()
 * @method void setSepaPrenoticeDays(?int $sepaPrenoticeDays)
 * @method ?int getSepaLeadDays()
 * @method void setSepaLeadDays(?int $sepaLeadDays)
 * @method ?\DateTime getCreatedAt()
 * @method void setCreatedAt(?\DateTime $createdAt)
 * @method ?\DateTime getUpdatedAt()
 * @method void setUpdatedAt(?\DateTime $updatedAt)
 */
class Settings extends Entity implements JsonSerializable {
	public const DEFAULT_NUMBER_FORMAT = 'RE-{YYYY}-{####}';
	/** Default format for the independent quote number circle (#111). */
	public const DEFAULT_QUOTE_NUMBER_FORMAT = 'AN-{YYYY}-{####}';

	/** Counter resets to 1 each calendar year (needs a year component in the format). */
	public const RESET_MODE_YEARLY = 'yearly';
	/** Counter runs continuously across years (year component optional). */
	public const RESET_MODE_CONTINUOUS = 'continuous';
	public const RESET_MODES = [self::RESET_MODE_YEARLY, self::RESET_MODE_CONTINUOUS];
	public const DEFAULT_RESET_MODE = self::RESET_MODE_YEARLY;

	public const LOGO_POSITIONS = ['left', 'center', 'right'];
	public const DEFAULT_LOGO_POSITION = 'right';
	/** Optional info-block fields on the invoice PDF that can be switched off. */
	public const INFO_FIELDS = [
		'customerNumber', 'contactPerson', 'orderNumber', 'referenceNumber',
		'buyerReference', 'contractNumber', 'projectReference', 'supplierNumber',
	];

	/** File-name scheme for generated PDFs; '{nummer}' = historical behaviour. */
	public const DEFAULT_FILE_NAME_FORMAT = '{nummer}';

	/** EPC SDD rulebook: pre-notification at the latest 14 calendar days before the due date unless agreed otherwise. */
	public const DEFAULT_SEPA_PRENOTICE_DAYS = 14;
	/** Interbank D-1 plus the usual one day of the creditor bank's cut-off. */
	public const DEFAULT_SEPA_LEAD_DAYS = 2;

	protected ?string $ownerUserId = null;
	protected ?string $companyName = null;
	protected ?string $companyAddress = null;
	protected ?string $vatId = null;
	protected ?string $taxNumber = null;
	protected ?string $registerNumber = null;
	protected ?string $timezone = null;
	protected ?string $iban = null;
	protected ?string $bic = null;
	protected ?string $bankName = null;
	protected ?string $accountHolder = null;
	protected ?string $contactPerson = null;
	protected ?string $contactPhone = null;
	protected ?string $contactEmail = null;
	protected ?string $management = null;
	protected ?string $registeredOffice = null;
	protected ?string $registerCourt = null;
	protected ?string $website = null;
	protected ?string $footerText = null;
	protected ?string $logoPosition = null;
	protected ?string $infoHidden = null;
	protected ?int $logoFileId = null;
	protected ?string $accentColor = null;
	protected ?string $numberFormat = null;
	protected ?int $numberCounter = null;
	protected ?int $numberCounterYear = null;
	protected ?string $numberResetMode = null;
	protected ?string $quoteNumberFormat = null;
	protected ?int $quoteNumberCounter = null;
	protected ?int $quoteNumberCounterYear = null;
	protected ?string $quoteNumberResetMode = null;
	protected ?string $fileNameFormat = null;
	protected ?int $archiveEnabled = null;
	protected ?int $archiveFolderId = null;
	protected ?string $archiveSubfolder = null;
	protected ?int $girocodeEnabled = null;
	protected int $archived = 0;
	protected ?int $smallBusiness = null;
	protected ?string $smallBusinessNote = null;
	protected ?string $exemptDomesticReasonDefault = null;
	protected ?string $taxRates = null;
	protected ?int $defaultTaxRateBp = null;
	protected ?int $defaultPaymentTermDays = null;
	protected ?string $datevUploadMail = null;
	protected ?int $datevAutoSend = null;
	protected ?string $smtpFromName = null;
	protected ?string $smtpFromEmail = null;
	protected ?string $smtpHost = null;
	protected ?int $smtpPort = null;
	protected ?string $smtpSecurity = null;
	protected ?string $smtpUser = null;
	protected ?string $smtpPassword = null;
	protected ?string $imapHost = null;
	protected ?int $imapPort = null;
	protected ?string $imapSecurity = null;
	protected ?string $imapUser = null;
	protected ?string $imapPassword = null;
	protected ?int $imapCleanup = null;
	protected ?string $greetingDefault = null;
	protected ?string $introDefault = null;
	protected ?string $closingDefault = null;
	protected ?string $sepaCreditorId = null;
	protected ?int $sepaPrenoticeDays = null;
	protected ?int $sepaLeadDays = null;
	protected ?\DateTime $createdAt = null;
	protected ?\DateTime $updatedAt = null;

	public function __construct() {
		$this->addType('ownerUserId', Types::STRING);
		$this->addType('companyName', Types::STRING);
		$this->addType('companyAddress', Types::TEXT);
		$this->addType('vatId', Types::STRING);
		$this->addType('taxNumber', Types::STRING);
		$this->addType('registerNumber', Types::STRING);
		$this->addType('timezone', Types::STRING);
		$this->addType('iban', Types::STRING);
		$this->addType('bic', Types::STRING);
		$this->addType('bankName', Types::STRING);
		$this->addType('accountHolder', Types::STRING);
		$this->addType('contactPerson', Types::STRING);
		$this->addType('contactPhone', Types::STRING);
		$this->addType('contactEmail', Types::STRING);
		$this->addType('management', Types::STRING);
		$this->addType('registeredOffice', Types::STRING);
		$this->addType('registerCourt', Types::STRING);
		$this->addType('website', Types::STRING);
		$this->addType('footerText', Types::TEXT);
		$this->addType('logoPosition', Types::STRING);
		$this->addType('infoHidden', Types::TEXT);
		$this->addType('logoFileId', Types::INTEGER);
		$this->addType('accentColor', Types::STRING);
		$this->addType('numberFormat', Types::STRING);
		$this->addType('numberCounter', Types::INTEGER);
		$this->addType('numberCounterYear', Types::INTEGER);
		$this->addType('numberResetMode', Types::STRING);
		$this->addType('quoteNumberFormat', Types::STRING);
		$this->addType('quoteNumberCounter', Types::INTEGER);
		$this->addType('quoteNumberCounterYear', Types::INTEGER);
		$this->addType('quoteNumberResetMode', Types::STRING);
		$this->addType('fileNameFormat', Types::STRING);
		$this->addType('archiveEnabled', Types::SMALLINT);
		$this->addType('archiveFolderId', Types::INTEGER);
		$this->addType('archiveSubfolder', Types::STRING);
		$this->addType('girocodeEnabled', Types::SMALLINT);
		$this->addType('archived', Types::SMALLINT);
		$this->addType('smallBusiness', Types::SMALLINT);
		$this->addType('smallBusinessNote', Types::TEXT);
		$this->addType('exemptDomesticReasonDefault', Types::TEXT);
		$this->addType('taxRates', Types::TEXT);
		$this->addType('defaultTaxRateBp', Types::INTEGER);
		$this->addType('defaultPaymentTermDays', Types::INTEGER);
		$this->addType('datevUploadMail', Types::STRING);
		$this->addType('datevAutoSend', Types::SMALLINT);
		$this->addType('smtpFromName', Types::STRING);
		$this->addType('smtpFromEmail', Types::STRING);
		$this->addType('smtpHost', Types::STRING);
		$this->addType('smtpPort', Types::INTEGER);
		$this->addType('smtpSecurity', Types::STRING);
		$this->addType('smtpUser', Types::STRING);
		$this->addType('smtpPassword', Types::TEXT);
		$this->addType('imapHost', Types::STRING);
		$this->addType('imapPort', Types::INTEGER);
		$this->addType('imapSecurity', Types::STRING);
		$this->addType('imapUser', Types::STRING);
		$this->addType('imapPassword', Types::TEXT);
		$this->addType('imapCleanup', Types::SMALLINT);
		$this->addType('greetingDefault', Types::TEXT);
		$this->addType('introDefault', Types::TEXT);
		$this->addType('closingDefault', Types::TEXT);
		$this->addType('sepaCreditorId', Types::STRING);
		$this->addType('sepaPrenoticeDays', Types::INTEGER);
		$this->addType('sepaLeadDays', Types::INTEGER);
		$this->addType('createdAt', Types::DATETIME);
		$this->addType('updatedAt', Types::DATETIME);
	}

	/** Every company beyond the first; the keys start alike. */
	public function isFurtherCompany(): bool {
		$owner = (string)$this->getOwnerUserId();
		return $owner !== SettingsService::COMPANY_KEY && str_starts_with($owner, SettingsService::COMPANY_KEY);
	}

	public function jsonSerialize(): array {
		return [
			'id' => $this->getId(),
			'companyName' => $this->getCompanyName(),
			'companyAddress' => $this->getCompanyAddress(),
			'vatId' => $this->getVatId(),
			'taxNumber' => $this->getTaxNumber(),
			'registerNumber' => $this->getRegisterNumber(),
			'timezone' => $this->getTimezone(),
			'iban' => $this->getIban(),
			'bic' => $this->getBic(),
			'bankName' => $this->getBankName(),
			'accountHolder' => $this->getAccountHolder(),
			'contactPerson' => $this->getContactPerson(),
			'contactPhone' => $this->getContactPhone(),
			'contactEmail' => $this->getContactEmail(),
			'management' => $this->getManagement(),
			'registeredOffice' => $this->getRegisteredOffice(),
			'registerCourt' => $this->getRegisterCourt(),
			'website' => $this->getWebsite(),
			'footerText' => $this->getFooterText(),
			'logoPosition' => $this->effectiveLogoPosition(),
			'infoHidden' => $this->infoHiddenList(),
			'logoFileId' => $this->getLogoFileId(),
			'accentColor' => $this->getAccentColor(),
			'numberFormat' => $this->getNumberFormat(),
			'numberCounter' => $this->getNumberCounter(),
			'numberCounterYear' => $this->getNumberCounterYear(),
			'numberResetMode' => $this->getNumberResetMode() ?: self::DEFAULT_RESET_MODE,
			'quoteNumberFormat' => $this->getQuoteNumberFormat() ?: self::DEFAULT_QUOTE_NUMBER_FORMAT,
			'quoteNumberCounter' => (int)$this->getQuoteNumberCounter(),
			'quoteNumberCounterYear' => $this->getQuoteNumberCounterYear(),
			'quoteNumberResetMode' => $this->getQuoteNumberResetMode() ?: self::DEFAULT_RESET_MODE,
			'fileNameFormat' => $this->getFileNameFormat() ?: self::DEFAULT_FILE_NAME_FORMAT,
			'archiveEnabled' => (bool)$this->getArchiveEnabled(),
			'archiveFolderId' => $this->getArchiveFolderId(),
			'archiveSubfolder' => $this->getArchiveSubfolder(),
			'girocodeEnabled' => (bool)$this->getGirocodeEnabled(),
			'smallBusiness' => (bool)$this->getSmallBusiness(),
			'smallBusinessNote' => $this->getSmallBusinessNote(),
			'exemptDomesticReasonDefault' => $this->getExemptDomesticReasonDefault(),
			'taxRates' => $this->taxRatesList(),
			'defaultTaxRateBp' => $this->getDefaultTaxRateBp(),
			'defaultPaymentTermDays' => $this->getDefaultPaymentTermDays(),
			'datevUploadMail' => $this->getDatevUploadMail(),
			'datevAutoSend' => (bool)$this->getDatevAutoSend(),
			'smtpFromName' => $this->getSmtpFromName(),
			'smtpFromEmail' => $this->getSmtpFromEmail(),
			'smtpHost' => $this->getSmtpHost(),
			'smtpPort' => $this->getSmtpPort(),
			'smtpSecurity' => $this->getSmtpSecurity() ?? 'starttls',
			'smtpUser' => $this->getSmtpUser(),
			// Never expose the stored (encrypted) password; only whether one is set.
			'smtpPasswordSet' => ($this->getSmtpPassword() ?? '') !== '',
			'imapHost' => $this->getImapHost(),
			'imapPort' => $this->getImapPort(),
			'imapSecurity' => $this->getImapSecurity() ?? 'ssl',
			'imapUser' => $this->getImapUser(),
			'imapPasswordSet' => ($this->getImapPassword() ?? '') !== '',
			'imapCleanup' => (bool)$this->getImapCleanup(),
			'greetingDefault' => $this->getGreetingDefault(),
			'introDefault' => $this->getIntroDefault(),
			'closingDefault' => $this->getClosingDefault(),
			'sepaCreditorId' => $this->getSepaCreditorId(),
			'sepaPrenoticeDays' => $this->effectivePrenoticeDays(),
			'sepaLeadDays' => $this->effectiveLeadDays(),
		];
	}

	public function effectivePrenoticeDays(): int {
		return $this->sepaPrenoticeDays ?? self::DEFAULT_SEPA_PRENOTICE_DAYS;
	}

	public function effectiveLeadDays(): int {
		return $this->sepaLeadDays ?? self::DEFAULT_SEPA_LEAD_DAYS;
	}

	public function effectiveLogoPosition(): string {
		$pos = (string)$this->getLogoPosition();
		return in_array($pos, self::LOGO_POSITIONS, true) ? $pos : self::DEFAULT_LOGO_POSITION;
	}

	public function effectiveAccountHolder(): string {
		$holder = trim((string)$this->getAccountHolder());
		return $holder !== '' ? $holder : (string)$this->getCompanyName();
	}

	/** @return list<string> */
	public function infoHiddenList(): array {
		$list = json_decode((string)$this->getInfoHidden(), true);
		if (!is_array($list)) {
			return [];
		}
		return array_values(array_intersect(self::INFO_FIELDS, $list));
	}

	/** Fallback list while no tax rates are configured. */
	public const DEFAULT_TAX_RATES = [
		['rateBp' => 1900, 'label' => null],
		['rateBp' => 700, 'label' => null],
		['rateBp' => 0, 'label' => null],
	];

	/**
	 * Configured tax rates as list of {rateBp, label}; invalid or missing
	 * configuration falls back to the historical default list (19/7/0 %).
	 *
	 * @return list<array{rateBp: int, label: ?string}>
	 */
	public function taxRatesList(): array {
		$decoded = json_decode((string)$this->getTaxRates(), true);
		if (!is_array($decoded) || $decoded === []) {
			return self::DEFAULT_TAX_RATES;
		}
		$list = [];
		foreach ($decoded as $entry) {
			if (!is_array($entry) || !isset($entry['rateBp']) || !is_numeric($entry['rateBp'])) {
				continue;
			}
			$rateBp = (int)$entry['rateBp'];
			if ($rateBp < 0 || $rateBp > 9990 || $rateBp % 10 !== 0) {
				continue;
			}
			$label = isset($entry['label']) && is_string($entry['label']) && trim($entry['label']) !== ''
				? trim($entry['label'])
				: null;
			$list[] = ['rateBp' => $rateBp, 'label' => $label];
		}
		return $list === [] ? self::DEFAULT_TAX_RATES : $list;
	}
}
