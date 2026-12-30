<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTime;
use OCA\Rechnungswerk\Db\RowLock;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Db\SettingsMapper;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\DB\Exception as DBException;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;
use OCP\IL10N;
use OCP\Security\ICrypto;

class SettingsService {

	private const SETTINGS_TABLE = 'rechnungswerk_settings';

	private const SMTP_SECURITIES = ['none', 'starttls', 'ssl'];

	private const IMAP_SECURITIES = ['ssl', 'starttls', 'tls'];

	/** owner_user_id of the first company; every document points to its company by the row's id. */
	public const COMPANY_KEY = '__company__';

	public const SEPA_FIELDS = ['sepaCreditorId', 'sepaPrenoticeDays', 'sepaLeadDays'];

	public function __construct(
		private readonly SettingsMapper $mapper,
		private readonly IDBConnection $db,
		private readonly ICrypto $crypto,
		private readonly IL10N $l10n,
		private readonly CompanyClock $clock,
	) {
	}

	/**
	 * Decrypted SMTP server config for the mailer, or null if no own SMTP
	 * account is configured (host empty) → caller falls back to Nextcloud's
	 * system mailer.
	 */
	public function getSmtpConfig(?int $companyId): ?MailAccount {
		$s = $this->getCompany($companyId);
		$host = trim((string)$s->getSmtpHost());
		if ($host === '') {
			return null;
		}
		$password = '';
		$stored = (string)$s->getSmtpPassword();
		if ($stored !== '') {
			try {
				$password = $this->crypto->decrypt($stored);
			} catch (\Throwable) {
				$password = '';
			}
		}
		return new MailAccount(
			$host,
			(int)($s->getSmtpPort() ?: 587),
			$s->getSmtpSecurity() ?: 'starttls',
			(string)$s->getSmtpUser(),
			$password,
		);
	}

	/**
	 * Decrypted IMAP config for the DATEV confirmation poller (#36), or null if
	 * no IMAP account is configured (host empty).
	 */
	public function getImapConfig(?int $companyId): ?MailAccount {
		$s = $this->getCompany($companyId);
		$host = trim((string)$s->getImapHost());
		if ($host === '') {
			return null;
		}
		$password = '';
		$stored = (string)$s->getImapPassword();
		if ($stored !== '') {
			try {
				$password = $this->crypto->decrypt($stored);
			} catch (\Throwable) {
				$password = '';
			}
		}
		return new MailAccount(
			$host,
			(int)($s->getImapPort() ?: 993),
			$s->getImapSecurity() ?: 'ssl',
			(string)$s->getImapUser(),
			$password,
		);
	}

	public function addCompany(string $name): Settings {
		$settings = $this->freshCompany(self::COMPANY_KEY . bin2hex(random_bytes(8)));
		$settings->setCompanyName($name);
		return $this->mapper->insert($settings);
	}

	private function freshCompany(string $owner): Settings {
		$settings = new Settings();
		$settings->setOwnerUserId($owner);
		$settings->setNumberFormat(Settings::DEFAULT_NUMBER_FORMAT);
		$settings->setNumberCounter(0);
		$settings->setNumberCounterYear(null);
		$settings->setNumberResetMode(Settings::DEFAULT_RESET_MODE);
		$settings->setFileNameFormat(Settings::DEFAULT_FILE_NAME_FORMAT);
		$settings->setArchiveEnabled(0);
		$settings->setGirocodeEnabled(0);
		$settings->setSmallBusiness(0);
		$settings->setDatevAutoSend(0);
		$settings->setDefaultTaxRateBp(1900);
		$now = new DateTime(); // tz-ok: Zeitstempel
		$settings->setCreatedAt($now);
		$settings->setUpdatedAt($now);
		return $settings;
	}

	/** @return Settings[] the first company first */
	public function companies(): array {
		$companies = $this->mapper->findCompanies();
		return $companies !== [] ? $companies : [$this->getCompany(null)];
	}

	/**
	 * @param ?int $companyId null for the first company, which gets a default row on first access
	 * @throws DoesNotExistException for an id that is no company; it must never fall back to another letterhead
	 */
	public function getCompany(?int $companyId): Settings {
		if ($companyId !== null) {
			return $this->mapper->findById($companyId);
		}
		try {
			return $this->mapper->findByOwner(self::COMPANY_KEY);
		} catch (DoesNotExistException) {
			$settings = $this->freshCompany(self::COMPANY_KEY);
			try {
				return $this->mapper->insert($settings);
			} catch (DBException) {
				// Concurrent first-access: unique constraint hit; return the row that won.
				return $this->mapper->findByOwner(self::COMPANY_KEY);
			}
		}
	}

	/**
	 * @param array<string, mixed> $data
	 */
	public function save(array $data, ?int $companyId = null): Settings {
		$settings = $this->getCompany($companyId);
		$this->validate($data, $settings);
		$this->applySepa($settings, $data);

		$stringFields = [
			'companyName', 'companyAddress', 'vatId', 'taxNumber', 'registerNumber', 'iban', 'bic',
			'bankName', 'accountHolder', 'contactPerson', 'contactPhone', 'contactEmail',
			'accentColor', 'numberFormat', 'quoteNumberFormat', 'fileNameFormat', 'archiveSubfolder', 'datevUploadMail',
			'smtpFromName', 'smtpFromEmail', 'smtpHost', 'smtpUser',
			'imapHost', 'imapUser',
			'greetingDefault', 'introDefault', 'closingDefault',
			'smallBusinessNote',
			'management', 'registeredOffice', 'registerCourt', 'website', 'footerText', 'logoPosition',
		];
		foreach ($stringFields as $field) {
			if (array_key_exists($field, $data)) {
				$value = $data[$field];
				$settings->{'set' . ucfirst($field)}($value !== null ? (string)$value : null);
			}
		}
		if (array_key_exists('infoHidden', $data)) {
			$hidden = is_array($data['infoHidden']) ? array_values(array_unique(array_filter($data['infoHidden'], 'is_string'))) : [];
			$settings->setInfoHidden($hidden !== [] ? json_encode($hidden) : null);
		}
		if (array_key_exists('exemptDomesticReasonDefault', $data)) {
			$reason = trim((string)($data['exemptDomesticReasonDefault'] ?? ''));
			$settings->setExemptDomesticReasonDefault($reason !== '' ? $reason : null);
		}
		if (array_key_exists('taxRates', $data)) {
			$json = json_encode($this->taxRatesFromData($data['taxRates']));
			if ($json === false) {
				throw new ValidationException($this->l10n->t('Die Steuersatz-Liste konnte nicht gespeichert werden.'));
			}
			$settings->setTaxRates($json);
		}
		if (array_key_exists('timezone', $data)) {
			$tz = trim((string)($data['timezone'] ?? ''));
			$settings->setTimezone($tz !== '' ? $tz : null);
		}
		// logoFileId is intentionally NOT writable here. The logo is managed only
		// via the dedicated, validated endpoints (SettingsController::setLogo /
		// deleteLogo), which verify the file exists and is an allowed image type.
		// Accepting it on the generic save path would bypass that validation.
		if (array_key_exists('smallBusiness', $data)) {
			$settings->setSmallBusiness(!empty($data['smallBusiness']) ? 1 : 0);
		}
		if (array_key_exists('datevAutoSend', $data)) {
			$settings->setDatevAutoSend(!empty($data['datevAutoSend']) ? 1 : 0);
		}
		if (array_key_exists('imapCleanup', $data)) {
			$settings->setImapCleanup(!empty($data['imapCleanup']) ? 1 : 0);
		}
		if (array_key_exists('archiveEnabled', $data)) {
			// Only meaningful with a picked target folder (validated above).
			$settings->setArchiveEnabled(!empty($data['archiveEnabled']) ? 1 : 0);
		}
		if (array_key_exists('girocodeEnabled', $data)) {
			// Needs an IBAN to build an EPC payload (validated above).
			$settings->setGirocodeEnabled(!empty($data['girocodeEnabled']) ? 1 : 0);
		}
		if (array_key_exists('defaultTaxRateBp', $data)) {
			$settings->setDefaultTaxRateBp((int)$data['defaultTaxRateBp']);
		}
		if (array_key_exists('defaultPaymentTermDays', $data)) {
			$days = $data['defaultPaymentTermDays'];
			$settings->setDefaultPaymentTermDays($days !== null && $days !== '' ? max(0, (int)$days) : null);
		}
		if (array_key_exists('smtpPort', $data)) {
			$settings->setSmtpPort($data['smtpPort'] !== null && $data['smtpPort'] !== '' ? (int)$data['smtpPort'] : null);
		}
		if (array_key_exists('smtpSecurity', $data)) {
			$settings->setSmtpSecurity(in_array($data['smtpSecurity'], self::SMTP_SECURITIES, true) ? (string)$data['smtpSecurity'] : 'starttls');
		}
		// The password is masked in the API; only overwrite it when a new,
		// non-empty value is sent (encrypted at rest). An explicit empty string
		// clears it.
		if (array_key_exists('smtpPassword', $data)) {
			$pw = (string)$data['smtpPassword'];
			$settings->setSmtpPassword($pw !== '' ? $this->crypto->encrypt($pw) : '');
		}
		if (array_key_exists('imapPort', $data)) {
			$settings->setImapPort($data['imapPort'] !== null && $data['imapPort'] !== '' ? (int)$data['imapPort'] : null);
		}
		if (array_key_exists('imapSecurity', $data)) {
			$settings->setImapSecurity(in_array($data['imapSecurity'], self::IMAP_SECURITIES, true) ? (string)$data['imapSecurity'] : 'ssl');
		}
		if (array_key_exists('imapPassword', $data)) {
			$pw = (string)$data['imapPassword'];
			$settings->setImapPassword($pw !== '' ? $this->crypto->encrypt($pw) : '');
		}
		if (($settings->getNumberFormat() ?? '') === '') {
			$settings->setNumberFormat(Settings::DEFAULT_NUMBER_FORMAT);
		}
		if (trim((string)$settings->getFileNameFormat()) === '') {
			$settings->setFileNameFormat(Settings::DEFAULT_FILE_NAME_FORMAT);
		}
		if (array_key_exists('numberResetMode', $data)) {
			// validate() has already ensured the value is one of RESET_MODES.
			$oldMode = $settings->getNumberResetMode() ?: Settings::DEFAULT_RESET_MODE;
			$newMode = (string)$data['numberResetMode'];
			$settings->setNumberResetMode($newMode);
			// Mid-year switch continuous -> yearly: never restart the series
			// immediately (that could collide on the unique number index).
			// Anchor the counter to the current year so it keeps running for the
			// rest of the year; only the next Jan 1 resets to 1.
			if ($oldMode === Settings::RESET_MODE_CONTINUOUS && $newMode === Settings::RESET_MODE_YEARLY) {
				$settings->setNumberCounterYear($this->clock->currentYear($settings->getId()));
			}
		}
		// Manuell gesetzte nächste Rechnungsnummer (#270): die Anfrage trägt den
		// rohen Zähler (zuletzt vergeben = gewünschte nächste − 1, in der UI
		// umgerechnet). Das Zählerjahr wird aufs aktuelle Jahr verankert, damit
		// ein jährlicher Nummernkreis den Startwert auf DIESES Jahr anwendet
		// (fortlaufend ignoriert das Jahr). validate() hat die Vorwärts-Invariante
		// bereits erzwungen.
		if (array_key_exists('numberCounter', $data) && $data['numberCounter'] !== null && $data['numberCounter'] !== '') {
			$settings->setNumberCounter(max(0, (int)$data['numberCounter']));
			$settings->setNumberCounterYear($this->clock->currentYear($settings->getId()));
		}
		if (($settings->getQuoteNumberFormat() ?? '') === '') {
			$settings->setQuoteNumberFormat(Settings::DEFAULT_QUOTE_NUMBER_FORMAT);
		}
		if (array_key_exists('quoteNumberResetMode', $data)) {
			// validate() has already ensured the value is one of RESET_MODES.
			$oldMode = $settings->getQuoteNumberResetMode() ?: Settings::DEFAULT_RESET_MODE;
			$newMode = (string)$data['quoteNumberResetMode'];
			$settings->setQuoteNumberResetMode($newMode);
			if ($oldMode === Settings::RESET_MODE_CONTINUOUS && $newMode === Settings::RESET_MODE_YEARLY) {
				$settings->setQuoteNumberCounterYear($this->clock->currentYear($settings->getId()));
			}
		}

		$settings->setUpdatedAt(new DateTime());
		$saved = $this->mapper->update($settings);
		$this->clock->reset();
		return $saved;
	}

	/** @param array<string, mixed> $data */
	private function applySepa(Settings $settings, array $data): void {
		if (array_key_exists('sepaCreditorId', $data)) {
			$raw = $data['sepaCreditorId'];
			if ($raw !== null && !is_string($raw)) {
				throw new ValidationException($this->l10n->t('Die Gläubiger-ID ist ungültig (Aufbau oder Prüfziffer).'));
			}
			$id = Iban::normalizeCreditorId((string)$raw);
			if ($id !== '' && !Iban::isValidCreditorId($id)) {
				throw new ValidationException($this->l10n->t('Die Gläubiger-ID ist ungültig (Aufbau oder Prüfziffer).'));
			}
			$settings->setSepaCreditorId($id !== '' ? $id : null);
		}
		if (array_key_exists('sepaPrenoticeDays', $data)) {
			$days = $this->wholeNumber($data['sepaPrenoticeDays']);
			if ($days === null || $days < 1 || $days > 60) {
				throw new ValidationException($this->l10n->t('Die Vorabankündigungsfrist muss zwischen 1 und 60 Kalendertagen liegen.'));
			}
			$settings->setSepaPrenoticeDays($days);
		}
		if (array_key_exists('sepaLeadDays', $data)) {
			$days = $this->wholeNumber($data['sepaLeadDays']);
			if ($days === null || $days < 1 || $days > 10) {
				throw new ValidationException($this->l10n->t('Der Einreichungsvorlauf muss zwischen 1 und 10 Bankarbeitstagen liegen.'));
			}
			$settings->setSepaLeadDays($days);
		}
	}

	private function wholeNumber(mixed $value): ?int {
		if (is_int($value)) {
			return $value;
		}
		return is_string($value) && preg_match('/^\d{1,4}$/', trim($value)) === 1 ? (int)trim($value) : null;
	}

	/**
	 * Validate incoming settings data against format and column-length limits.
	 *
	 * The number format and the reset mode are validated together against the
	 * effective (merged) state — a change to either can make the combination
	 * invalid, even if the other field is not part of this request.
	 *
	 * @param array<string, mixed> $data
	 * @param Settings $current the persisted settings the request is applied onto
	 * @throws ValidationException
	 */
	private function validate(array $data, Settings $current): void {
		if (array_key_exists('timezone', $data)) {
			$tz = trim((string)($data['timezone'] ?? ''));
			if ($tz !== '' && !CompanyClock::isValid($tz)) {
				throw new ValidationException($this->l10n->t('Unbekannte Zeitzone.'));
			}
		}
		if (array_key_exists('numberResetMode', $data)
			&& !in_array((string)$data['numberResetMode'], Settings::RESET_MODES, true)) {
			throw new ValidationException($this->l10n->t('Ungültiger Nummernkreis-Modus.'));
		}

		if (array_key_exists('numberFormat', $data)) {
			$format = trim((string)$data['numberFormat']);
			if ($format !== '' && !preg_match('/\{#+\}/', $format)) {
				throw new ValidationException($this->l10n->t('Das Nummernformat muss einen Zählerplatzhalter wie {####} enthalten.'));
			}
		}

		if (array_key_exists('quoteNumberResetMode', $data)
			&& !in_array((string)$data['quoteNumberResetMode'], Settings::RESET_MODES, true)) {
			throw new ValidationException($this->l10n->t('Ungültiger Angebots-Nummernkreis-Modus.'));
		}

		if (array_key_exists('quoteNumberFormat', $data)) {
			$format = trim((string)$data['quoteNumberFormat']);
			if ($format !== '' && !preg_match('/\{#+\}/', $format)) {
				throw new ValidationException($this->l10n->t('Das Angebots-Nummernformat muss einen Zählerplatzhalter wie {####} enthalten.'));
			}
		}

		if (array_key_exists('fileNameFormat', $data)) {
			$format = trim((string)$data['fileNameFormat']);
			if ($format !== '') {
				// {nummer} keeps file names unique per invoice — without it,
				// mails and the NC filing would silently overwrite each other.
				if (!str_contains($format, '{nummer}')) {
					throw new ValidationException($this->l10n->t('Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben.'));
				}
				if (preg_match('/[\/\\\\]/', $format)) {
					throw new ValidationException($this->l10n->t('Das Dateinamen-Schema darf keine Pfadtrenner (/ oder \\) enthalten.'));
				}
				// Reject unknown {…} tokens early instead of rendering them literally.
				$unknown = array_diff(
					preg_match_all('/\{[^{}]*\}/', $format, $m) ? $m[0] : [],
					InvoiceCalculator::FILE_NAME_PLACEHOLDERS,
				);
				if ($unknown !== []) {
					throw new ValidationException($this->l10n->t('Unbekannte Platzhalter im Dateinamen-Schema: %1$s. Erlaubt sind %2$s.',
						[implode(', ', $unknown), implode(', ', InvoiceCalculator::FILE_NAME_PLACEHOLDERS)]));
				}
			}
		}

		if (array_key_exists('archiveEnabled', $data) && !empty($data['archiveEnabled'])) {
			$effectiveFolderId = $current->getArchiveFolderId();
			if ($effectiveFolderId === null) {
				throw new ValidationException($this->l10n->t('Für die Ablage muss zuerst ein Zielordner gewählt werden.'));
			}
		}

		// Cross-field: the Girocode payload needs an IBAN; check the effective
		// (merged) state because both fields live in the same form.
		if (array_key_exists('girocodeEnabled', $data) && !empty($data['girocodeEnabled'])) {
			$effectiveIban = array_key_exists('iban', $data)
				? trim((string)$data['iban'])
				: trim((string)$current->getIban());
			if ($effectiveIban === '') {
				throw new ValidationException($this->l10n->t('Für den Girocode muss eine IBAN hinterlegt sein.'));
			}
		}

		if (array_key_exists('archiveSubfolder', $data) && $data['archiveSubfolder'] !== null) {
			$pattern = trim((string)$data['archiveSubfolder']);
			if ($pattern !== '') {
				if (str_contains($pattern, '..')) {
					throw new ValidationException($this->l10n->t('Der Unterordner darf kein ".." enthalten.'));
				}
				$unknown = array_diff(
					preg_match_all('/\{[^{}]*\}/', $pattern, $m) ? $m[0] : [],
					ArchiveService::SUBFOLDER_PLACEHOLDERS,
				);
				if ($unknown !== []) {
					throw new ValidationException($this->l10n->t('Unbekannte Platzhalter im Unterordner: %1$s. Erlaubt sind %2$s.',
						[implode(', ', $unknown), implode(', ', ArchiveService::SUBFOLDER_PLACEHOLDERS)]));
				}
			}
		}

		// Cross-field: a yearly-resetting counter needs a year component in the
		// format, otherwise the number repeats every Jan 1 and violates the
		// unique index over `number`. Checked whenever either field changes.
		if (array_key_exists('numberFormat', $data) || array_key_exists('numberResetMode', $data)) {
			$effectiveFormat = array_key_exists('numberFormat', $data)
				? trim((string)$data['numberFormat'])
				: (string)$current->getNumberFormat();
			if ($effectiveFormat === '') {
				$effectiveFormat = Settings::DEFAULT_NUMBER_FORMAT;
			}
			$effectiveMode = array_key_exists('numberResetMode', $data)
				? (string)$data['numberResetMode']
				: ($current->getNumberResetMode() ?: Settings::DEFAULT_RESET_MODE);
			if ($effectiveMode === Settings::RESET_MODE_YEARLY
				&& !InvoiceCalculator::formatHasYear($effectiveFormat)) {
				throw new ValidationException($this->l10n->t('Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern.'));
			}
		}

		// #270: eine manuell gesetzte nächste Rechnungsnummer darf den Kreis nur
		// VORWÄRTS bewegen. Ein Wert unter einer bereits vergebenen Nummer ließe
		// die App eine Nummer erneut vergeben und verletzt die §14-UStG-
		// Einmaligkeit (der Unique-Index über `number` ist der harte Backstop;
		// diese Prüfung meldet es früh und verständlich). Der effektive aktive
		// Zähler ist bei fortlaufend der gespeicherte, bei jährlich nur dann,
		// wenn das Zählerjahr das laufende Jahr ist — sonst 0 (neues Jahr, Reset).
		if (array_key_exists('numberCounter', $data) && $data['numberCounter'] !== null && $data['numberCounter'] !== '') {
			$newCounter = (int)$data['numberCounter'];
			if ($newCounter < 0) {
				throw new ValidationException($this->l10n->t('Die nächste Rechnungsnummer muss positiv sein.'));
			}
			$effectiveMode = array_key_exists('numberResetMode', $data)
				? (string)$data['numberResetMode']
				: ($current->getNumberResetMode() ?: Settings::DEFAULT_RESET_MODE);
			$currentYear = $this->clock->currentYear($current->getId());
			$activeCounter = ($effectiveMode === Settings::RESET_MODE_CONTINUOUS
				|| $current->getNumberCounterYear() === $currentYear)
				? (int)$current->getNumberCounter() : 0;
			if ($newCounter < $activeCounter) {
				throw new ValidationException($this->l10n->t('Die nächste Rechnungsnummer muss mindestens %1$s sein, da bereits die Nummer %2$s vergeben wurde. Nummern können nur vorwärts gesetzt werden.', [$activeCounter + 1, $activeCounter]));
			}
		}

		// Same cross-field rule for the independent quote number circle (#111).
		if (array_key_exists('quoteNumberFormat', $data) || array_key_exists('quoteNumberResetMode', $data)) {
			$effectiveFormat = array_key_exists('quoteNumberFormat', $data)
				? trim((string)$data['quoteNumberFormat'])
				: (string)$current->getQuoteNumberFormat();
			if ($effectiveFormat === '') {
				$effectiveFormat = Settings::DEFAULT_QUOTE_NUMBER_FORMAT;
			}
			$effectiveMode = array_key_exists('quoteNumberResetMode', $data)
				? (string)$data['quoteNumberResetMode']
				: ($current->getQuoteNumberResetMode() ?: Settings::DEFAULT_RESET_MODE);
			if ($effectiveMode === Settings::RESET_MODE_YEARLY
				&& !InvoiceCalculator::formatHasYear($effectiveFormat)) {
				throw new ValidationException($this->l10n->t('Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Angebotsnummern.'));
			}
		}

		// Cross-field: the default rate must stay one of the configured
		// rates, checked against the effective merged state. Under §19 the
		// default rate is irrelevant (everything goes to 0) and the field is
		// hidden in the UI, so the check would create a save dead-end.
		if (array_key_exists('taxRates', $data) || array_key_exists('defaultTaxRateBp', $data)) {
			$smallBusiness = array_key_exists('smallBusiness', $data)
				? !empty($data['smallBusiness'])
				: ($current->getSmallBusiness() === 1);
			if (!$smallBusiness) {
				$list = array_key_exists('taxRates', $data)
					? $this->taxRatesFromData($data['taxRates'])
					: $current->taxRatesList();
				$default = array_key_exists('defaultTaxRateBp', $data)
					? (int)$data['defaultTaxRateBp']
					: (int)$current->getDefaultTaxRateBp();
				if (!in_array($default, array_column($list, 'rateBp'), true)) {
					throw new ValidationException($this->l10n->t('Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein.'));
				}
			}
		}

		// Column-length limits mirror the migration schema.
		$maxLengths = [
			'companyName' => 255, 'vatId' => 64, 'taxNumber' => 64, 'registerNumber' => 128, 'iban' => 34,
			'bic' => 16, 'bankName' => 255, 'accountHolder' => 70, 'accentColor' => 9, 'numberFormat' => 64,
			'quoteNumberFormat' => 64,
			'fileNameFormat' => 128, 'archiveSubfolder' => 64,
			'contactPerson' => 255, 'contactPhone' => 64, 'contactEmail' => 255,
			'datevUploadMail' => 255, 'smtpFromName' => 255, 'smtpFromEmail' => 255,
			'smtpHost' => 255, 'smtpUser' => 255,
			'imapHost' => 255, 'imapUser' => 255,
			'management' => 255, 'registeredOffice' => 128, 'registerCourt' => 128, 'website' => 255,
			'footerText' => 300, 'exemptDomesticReasonDefault' => 255,
		];
		foreach (['management', 'registeredOffice', 'registerCourt', 'website', 'footerText'] as $field) {
			$value = $data[$field] ?? null;
			if ($value !== null && (!is_string($value) || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $value) === 1)) {
				throw new ValidationException($this->l10n->t('Feld "%s" enthält ungültige Zeichen.', [$field]));
			}
		}
		$holder = $data['accountHolder'] ?? null;
		if ($holder !== null && (!is_string($holder) || preg_match('/[\x00-\x1F\x7F]/', $holder) === 1)) {
			throw new ValidationException($this->l10n->t('Feld "%s" enthält ungültige Zeichen.', ['accountHolder']));
		}
		foreach ($maxLengths as $field => $max) {
			if (array_key_exists($field, $data) && $data[$field] !== null && mb_strlen((string)$data[$field]) > $max) {
				throw new ValidationException($this->l10n->t('Feld "%1$s" darf höchstens %2$d Zeichen lang sein.', [$field, $max]));
			}
		}

		if (($data['logoPosition'] ?? '') !== '' && !in_array($data['logoPosition'], Settings::LOGO_POSITIONS, true)) {
			throw new ValidationException($this->l10n->t('Die Position des Logos muss links, mittig oder rechts sein.'));
		}
		if (array_key_exists('infoHidden', $data) && $data['infoHidden'] !== null) {
			if (!is_array($data['infoHidden'])
				|| array_filter($data['infoHidden'], 'is_string') !== $data['infoHidden']
				|| array_diff($data['infoHidden'], Settings::INFO_FIELDS) !== []) {
				throw new ValidationException($this->l10n->t('Unbekanntes Feld für den Infoblock.'));
			}
		}

		if (!empty($data['accentColor']) && !preg_match('/^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/', (string)$data['accentColor'])) {
			throw new ValidationException($this->l10n->t('Die Akzentfarbe muss ein Hex-Farbwert wie #1a2b3c sein.'));
		}

		if (array_key_exists('smtpPort', $data) && $data['smtpPort'] !== null && $data['smtpPort'] !== '') {
			$port = (int)$data['smtpPort'];
			if ($port < 1 || $port > 65535) {
				throw new ValidationException($this->l10n->t('Der SMTP-Port muss zwischen 1 und 65535 liegen.'));
			}
		}

		foreach (['datevUploadMail', 'smtpFromEmail', 'contactEmail'] as $emailField) {
			if (!empty($data[$emailField]) && filter_var((string)$data[$emailField], FILTER_VALIDATE_EMAIL) === false) {
				throw new ValidationException($this->l10n->t('Bitte eine gültige E-Mail-Adresse angeben.'));
			}
		}
	}

	/**
	 * Validate and normalize the configured tax-rate list: 1 to 10
	 * entries, rate in basis points (0..9990, one decimal place), unique,
	 * optional label trimmed to 80 characters.
	 *
	 * @param mixed $raw
	 * @return list<array{rateBp: int, label: ?string}>
	 */
	private function taxRatesFromData(mixed $raw): array {
		if (!is_array($raw) || $raw === []) {
			throw new ValidationException($this->l10n->t('Bitte mindestens einen Steuersatz hinterlegen.'));
		}
		if (count($raw) > 10) {
			throw new ValidationException($this->l10n->t('Es sind höchstens 10 Steuersätze möglich.'));
		}
		$list = [];
		$seen = [];
		foreach ($raw as $entry) {
			if (!is_array($entry) || !isset($entry['rateBp']) || !is_numeric($entry['rateBp'])) {
				throw new ValidationException($this->l10n->t('Jeder Steuersatz braucht einen Satz in Prozent.'));
			}
			$rateBp = (int)$entry['rateBp'];
			if ($rateBp < 0 || $rateBp > 9990 || $rateBp % 10 !== 0 || (float)$entry['rateBp'] !== (float)$rateBp) {
				throw new ValidationException($this->l10n->t('Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %).'));
			}
			if (isset($seen[$rateBp])) {
				throw new ValidationException($this->l10n->t('Steuersätze dürfen nicht doppelt vorkommen.'));
			}
			$seen[$rateBp] = true;
			$label = isset($entry['label']) && is_string($entry['label']) ? trim($entry['label']) : '';
			if (mb_strlen($label) > 80) {
				throw new ValidationException($this->l10n->t('Die Beschriftung darf höchstens 80 Zeichen lang sein.'));
			}
			if (!mb_check_encoding($label, 'UTF-8') || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $label) === 1) {
				throw new ValidationException($this->l10n->t('Die Beschriftung enthält ungültige Zeichen.'));
			}
			$list[] = ['rateBp' => $rateBp, 'label' => $label !== '' ? $label : null];
		}
		return $list;
	}

	/**
	 * Persist the company logo file id (or null to clear it). Called only from
	 * the dedicated logo endpoints, which have already validated that the file
	 * exists and is an allowed image type.
	 */
	public function saveLogoFileId(?int $fileId, ?int $companyId = null): Settings {
		$settings = $this->getCompany($companyId);
		$settings->setLogoFileId($fileId);
		$settings->setUpdatedAt(new DateTime());
		return $this->mapper->update($settings);
	}

	/** Target folder for the Nextcloud filing (#38); managed like the logo via a dedicated, validated endpoint. */
	public function saveArchiveFolderId(?int $folderId, ?int $companyId = null): Settings {
		$settings = $this->getCompany($companyId);
		$settings->setArchiveFolderId($folderId);
		if ($folderId === null) {
			// Without a target the toggle is meaningless — switch it off so the
			// commit path does not log a failed filing on every invoice.
			$settings->setArchiveEnabled(0);
		}
		$settings->setUpdatedAt(new DateTime());
		return $this->mapper->update($settings);
	}

	/**
	 * Reserve and return the next invoice number for the given year, persisting
	 * the incremented counter.
	 *
	 * The counter either resets per calendar year ('yearly') or runs
	 * continuously across years ('continuous'), depending on number_reset_mode
	 * (see InvoiceCalculator::nextCounter). number_counter_year is always kept
	 * in sync so switching back to 'yearly' has a correct anchor.
	 *
	 * MUST be called inside a DB transaction owned by the caller. The central
	 * company settings row is locked (SELECT ... FOR UPDATE where the database
	 * supports it, see RowLock) so that concurrent commits serialise and can
	 * never hand out the same sequential number (a duplicate invoice number
	 * would violate GoBD).
	 */
	public function reserveNextNumber(\DateTimeInterface $date, ?int $companyId): string {
		$companyId = (int)$this->getCompany($companyId)->getId();
		$year = (int)$date->format('Y');

		// Lock the company settings row for the rest of the caller's transaction.
		$select = $this->db->getQueryBuilder();
		$select->select('number_counter', 'number_counter_year', 'number_format', 'number_reset_mode')
			->from(self::SETTINGS_TABLE)
			->where($select->expr()->eq('id', $select->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)));
		$select = RowLock::apply($select, $this->db);
		$result = $select->executeQuery();
		$row = $result->fetch();
		$result->closeCursor();

		$counter = (int)($row['number_counter'] ?? 0);
		$counterYear = isset($row['number_counter_year']) && $row['number_counter_year'] !== null
			? (int)$row['number_counter_year'] : null;
		$format = (string)($row['number_format'] ?? '');
		if ($format === '') {
			$format = Settings::DEFAULT_NUMBER_FORMAT;
		}
		$mode = (string)($row['number_reset_mode'] ?? Settings::DEFAULT_RESET_MODE);
		if (!in_array($mode, Settings::RESET_MODES, true)) {
			$mode = Settings::DEFAULT_RESET_MODE;
		}
		// Defence in depth: a yearly reset with a year-less format repeats the
		// number every Jan 1 (unique-index collision). validate() blocks this on
		// the write path, but a row migrated from a pre-#39 install can still hold
		// this combination — never reset in that case (continuous is collision-free
		// with a year-less format).
		if ($mode === Settings::RESET_MODE_YEARLY && !InvoiceCalculator::formatHasYear($format)) {
			$mode = Settings::RESET_MODE_CONTINUOUS;
		}

		$next = InvoiceCalculator::nextCounter($mode, $counter, $counterYear, $year);

		$update = $this->db->getQueryBuilder();
		$update->update(self::SETTINGS_TABLE)
			->set('number_counter', $update->createNamedParameter($next, IQueryBuilder::PARAM_INT))
			->set('number_counter_year', $update->createNamedParameter($year, IQueryBuilder::PARAM_INT))
			->set('updated_at', $update->createNamedParameter(new DateTime(), IQueryBuilder::PARAM_DATETIME_MUTABLE))
			->where($update->expr()->eq('id', $update->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)));
		$update->executeStatement();

		return InvoiceCalculator::formatNumber($format, $next, $date);
	}

	/**
	 * Reserve and return the next quote number for the given year (#111),
	 * persisting the incremented counter. Independent of the invoice number
	 * circle — quotes have no §14-UStG numbering duty, so a gap here is harmless,
	 * but the same row lock keeps concurrent commits from handing out the same
	 * quote number.
	 *
	 * MUST be called inside a DB transaction owned by the caller (the company
	 * settings row is locked for the rest of it, see RowLock).
	 */
	public function reserveNextQuoteNumber(\DateTimeInterface $date, ?int $companyId): string {
		$companyId = (int)$this->getCompany($companyId)->getId();
		$year = (int)$date->format('Y');

		$select = $this->db->getQueryBuilder();
		$select->select('quote_number_counter', 'quote_number_counter_year', 'quote_number_format', 'quote_number_reset_mode')
			->from(self::SETTINGS_TABLE)
			->where($select->expr()->eq('id', $select->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)));
		$select = RowLock::apply($select, $this->db);
		$result = $select->executeQuery();
		$row = $result->fetch();
		$result->closeCursor();

		$counter = (int)($row['quote_number_counter'] ?? 0);
		$counterYear = isset($row['quote_number_counter_year']) && $row['quote_number_counter_year'] !== null
			? (int)$row['quote_number_counter_year'] : null;
		$format = (string)($row['quote_number_format'] ?? '');
		if ($format === '') {
			$format = Settings::DEFAULT_QUOTE_NUMBER_FORMAT;
		}
		$mode = (string)($row['quote_number_reset_mode'] ?? Settings::DEFAULT_RESET_MODE);
		if (!in_array($mode, Settings::RESET_MODES, true)) {
			$mode = Settings::DEFAULT_RESET_MODE;
		}
		// Same defence in depth as the invoice circle: a yearly reset with a
		// year-less format would repeat every Jan 1 — fall back to continuous.
		if ($mode === Settings::RESET_MODE_YEARLY && !InvoiceCalculator::formatHasYear($format)) {
			$mode = Settings::RESET_MODE_CONTINUOUS;
		}

		$next = InvoiceCalculator::nextCounter($mode, $counter, $counterYear, $year);

		$update = $this->db->getQueryBuilder();
		$update->update(self::SETTINGS_TABLE)
			->set('quote_number_counter', $update->createNamedParameter($next, IQueryBuilder::PARAM_INT))
			->set('quote_number_counter_year', $update->createNamedParameter($year, IQueryBuilder::PARAM_INT))
			->set('updated_at', $update->createNamedParameter(new DateTime(), IQueryBuilder::PARAM_DATETIME_MUTABLE))
			->where($update->expr()->eq('id', $update->createNamedParameter($companyId, IQueryBuilder::PARAM_INT)));
		$update->executeStatement();

		return InvoiceCalculator::formatNumber($format, $next, $date);
	}
}
