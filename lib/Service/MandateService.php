<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTime;
use OCA\Rechnungswerk\Db\CustomerMapper;
use OCA\Rechnungswerk\Db\Mandate;
use OCA\Rechnungswerk\Db\MandateMapper;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\DB\Exception as DbException;
use OCP\IL10N;
use OCP\Security\ICrypto;
use Psr\Log\LoggerInterface;

/**
 * SEPA mandates handed over by a client. The reference is the natural key: the same reference with
 * the same data returns the stored mandate, with other data it is a conflict. The plaintext IBAN
 * never leaves this class except encrypted.
 */
class MandateService {

	public const AUDIT_CREATE = 'mandate_create';
	public const AUDIT_REVOKE = 'mandate_revoke';
	public const LIST_LIMIT_DEFAULT = 100;
	public const LIST_LIMIT_MAX = 500;
	public const SEARCH_MAX_LENGTH = 70;

	private const REFERENCE_PATTERN = "/^[A-Za-z0-9+?\\/\\-:().,']{1,35}$/";

	public function __construct(
		private readonly MandateMapper $mapper,
		private readonly CustomerMapper $customerMapper,
		private readonly ICrypto $crypto,
		private readonly CompanyClock $clock,
		private readonly SettingsService $settingsService,
		private readonly AuditService $auditService,
		private readonly ITimeFactory $timeFactory,
		private readonly LoggerInterface $logger,
		private readonly IL10N $l10n,
	) {
	}

	/**
	 * @param array<string, mixed> $data
	 * @return array{mandate: array<string, mixed>, created: bool}
	 * @throws ValidationException
	 * @throws IllegalStateException on a reference already taken by other data
	 */
	public function create(string $userId, array $data, ?int $apiKeyId): array {
		$companyId = CompanyChoice::of($data['companyId'] ?? null, $this->settingsService, $this->l10n)->getId();
		$input = $this->validate($data, $companyId);
		// calculateHMAC() returns the raw 64-byte digest; hex gives the 128 characters of iban_hmac.
		$hmac = bin2hex($this->crypto->calculateHMAC($input['iban']));

		$existing = $this->mapper->findByReference($input['reference']);
		if ($existing !== null) {
			return ['mandate' => $this->present($this->assertSame($existing, $input, $hmac, $companyId)), 'created' => false];
		}

		$mandate = new Mandate();
		$mandate->setCompanyId($companyId);
		$mandate->setReference($input['reference']);
		$mandate->setScheme($input['scheme']);
		$mandate->setRecurring($input['recurring']);
		$mandate->setSignedAt($input['signedAt']);
		$mandate->setAccountHolder($input['accountHolder']);
		$mandate->setIbanEnc($this->crypto->encrypt($input['iban']));
		$mandate->setIbanMasked(Iban::mask($input['iban']));
		$mandate->setIbanHmac($hmac);
		$mandate->setBic($input['bic']);
		$mandate->setCustomerId($input['customerId']);
		$mandate->setDebtorStreet($input['street']);
		$mandate->setDebtorPostalCode($input['postalCode']);
		$mandate->setDebtorCity($input['city']);
		$mandate->setDebtorCountry($input['country']);
		$mandate->setStatus(Mandate::STATUS_ACTIVE);
		$mandate->setFinalRequested(0);
		$mandate->setCreatedAt($this->timeFactory->getTime());
		$mandate->setCreatedBy($userId);
		$mandate->setApiKeyId($apiKeyId);

		try {
			$mandate = $this->mapper->insert($mandate);
		} catch (DbException $e) {
			if ($e->getReason() !== DbException::REASON_UNIQUE_CONSTRAINT_VIOLATION) {
				throw $e;
			}
			$winner = $this->mapper->findByReference($input['reference']);
			if ($winner === null) {
				throw $e;
			}
			$this->logger->info('Rechnungswerk: concurrent mandate create resolved to the stored mandate', ['mandate' => $winner->getId()]);
			return ['mandate' => $this->present($this->assertSame($winner, $input, $hmac, $companyId)), 'created' => false];
		}

		$this->auditService->recordMandate(self::AUDIT_CREATE, $mandate);
		return ['mandate' => $this->present($mandate), 'created' => true];
	}

	/**
	 * @param array<string, mixed> $filters reference, customerId, limit (default 100, at most 500), offset
	 * @return list<array<string, mixed>>
	 * @throws ValidationException
	 */
	public function list(array $filters): array {
		$companyId = (int)CompanyChoice::of($filters['companyId'] ?? null, $this->settingsService, $this->l10n)->getId();
		$reference = $filters['reference'] ?? null;
		if ($reference !== null && !is_string($reference)) {
			throw $this->invalid($this->l10n->t('Die Mandatsreferenz im Filter muss ein einzelner Text sein.'));
		}
		$reference = $reference !== null && trim($reference) !== '' ? trim($reference) : null;
		$customerId = $this->optionalId($filters['customerId'] ?? null);
		$limit = $this->pagingNumber($filters['limit'] ?? null, 'limit', 1) ?? self::LIST_LIMIT_DEFAULT;
		$offset = $this->pagingNumber($filters['offset'] ?? null, 'offset', 0) ?? 0;
		$withoutCustomer = $this->flag($filters['withoutCustomer'] ?? null);
		if ($withoutCustomer && $customerId !== null) {
			throw $this->invalid($this->l10n->t('Kunde und „ohne Kunde“ schließen sich im Filter aus.'));
		}
		$status = $filters['status'] ?? null;
		if ($status === '') {
			$status = null;
		}
		if ($status !== null && !in_array($status, [Mandate::STATUS_ACTIVE, Mandate::STATUS_REVOKED, Mandate::STATUS_COMPLETED], true)) {
			throw $this->invalid($this->l10n->t('Der Status im Filter muss active, revoked oder completed sein.'));
		}
		$search = $filters['q'] ?? null;
		if ($search !== null && !is_string($search)) {
			throw $this->invalid($this->l10n->t('Die Suche muss ein einzelner Text sein.'));
		}
		$search = $search !== null && trim($search) !== '' ? trim($search) : null;
		if ($search !== null && mb_strlen($search) > self::SEARCH_MAX_LENGTH) {
			throw $this->invalid($this->l10n->t('Die Suche darf höchstens %d Zeichen lang sein.', [self::SEARCH_MAX_LENGTH]));
		}
		$mandates = $this->mapper->findFiltered($companyId, $reference, $customerId, min($limit, self::LIST_LIMIT_MAX), $offset, $withoutCustomer, $status, $search);
		return array_map(fn (Mandate $m): array => $this->present($m), $mandates);
	}

	/**
	 * @return array<string, mixed>
	 * @throws NotFoundException
	 */
	public function get(int $id): array {
		return $this->present($this->find($id));
	}

	/**
	 * Revoking twice is harmless. A key ($apiKeyId) may only revoke mandates it created itself, any other
	 * mandate is reported as not found; a session user (null) acts for the whole company. The answer is
	 * deliberately small, so the revoke right reads nothing.
	 *
	 * @return array{id: int, status: string, revokedAt: ?int}
	 * @throws NotFoundException
	 */
	public function revoke(int $id, ?int $apiKeyId): array {
		$mandate = $this->find($id);
		if ($apiKeyId !== null && $mandate->getApiKeyId() !== $apiKeyId) {
			throw $this->notFound();
		}
		if ($mandate->getStatus() !== Mandate::STATUS_REVOKED) {
			$mandate = $this->markRevoked($mandate);
		}
		return [
			'id' => (int)$mandate->getId(),
			'status' => Mandate::STATUS_REVOKED,
			'revokedAt' => $mandate->getRevokedAt(),
		];
	}

	/**
	 * For a customer being deleted: the records stay for the proof obligations, only the status changes.
	 *
	 * @return int number of mandates revoked
	 */
	public function revokeForCustomer(int $customerId): int {
		$mandates = $this->mapper->findActiveByCustomer($customerId);
		foreach ($mandates as $mandate) {
			$this->markRevoked($mandate);
		}
		return count($mandates);
	}

	private function markRevoked(Mandate $mandate): Mandate {
		$mandate->setStatus(Mandate::STATUS_REVOKED);
		$mandate->setRevokedAt($this->timeFactory->getTime());
		$mandate = $this->mapper->update($mandate);
		$this->auditService->recordMandate(self::AUDIT_REVOKE, $mandate);
		return $mandate;
	}

	/** @return array<string, mixed> */
	private function present(Mandate $mandate): array {
		$data = $mandate->jsonSerialize();
		$data['status'] = $mandate->effectiveStatus($this->clock->today($mandate->getCompanyId()));
		return $data;
	}

	private function find(int $id): Mandate {
		$mandate = $this->mapper->find($id);
		if ($mandate === null) {
			throw $this->notFound();
		}
		return $mandate;
	}

	private function notFound(): NotFoundException {
		return (new NotFoundException($this->l10n->t('Mandat nicht gefunden.')))->withErrorCode(ErrorCode::MANDATE_NOT_FOUND);
	}

	/**
	 * Only a still usable mandate may be answered as a replay: a 200 on a revoked one would read as
	 * "go ahead and collect".
	 *
	 * @param array<string, mixed> $input
	 */
	private function assertSame(Mandate $stored, array $input, string $hmac, ?int $companyId): Mandate {
		if ($stored->getStatus() === Mandate::STATUS_COMPLETED) {
			throw (new IllegalStateException($this->l10n->t('Das Mandat mit der Referenz %s ist beendet. Bitte für ein neues Mandat eine neue Referenz verwenden.', [$input['reference']])))
				->withErrorCode(ErrorCode::MANDATE_REFERENCE_CONFLICT);
		}
		if ($stored->getStatus() === Mandate::STATUS_REVOKED) {
			throw (new IllegalStateException($this->l10n->t('Das Mandat mit der Referenz %s ist widerrufen. Bitte für ein neues Mandat eine neue Referenz verwenden.', [$input['reference']])))
				->withErrorCode(ErrorCode::MANDATE_REFERENCE_CONFLICT);
		}
		$same = $stored->belongsTo($companyId)
			&& $stored->getScheme() === $input['scheme']
			&& $stored->getRecurring() === $input['recurring']
			&& $stored->getSignedAt()?->format('Y-m-d') === $input['signedAt']->format('Y-m-d')
			&& $stored->getAccountHolder() === $input['accountHolder']
			&& hash_equals((string)$stored->getIbanHmac(), $hmac)
			&& $stored->getBic() === $input['bic']
			&& $stored->getCustomerId() === $input['customerId']
			&& $stored->getDebtorStreet() === $input['street']
			&& $stored->getDebtorPostalCode() === $input['postalCode']
			&& $stored->getDebtorCity() === $input['city']
			&& $stored->getDebtorCountry() === $input['country'];
		if (!$same) {
			throw (new IllegalStateException($this->l10n->t('Die Mandatsreferenz %s ist bereits mit anderen Daten vergeben.', [$input['reference']])))
				->withErrorCode(ErrorCode::MANDATE_REFERENCE_CONFLICT);
		}
		return $stored;
	}

	/**
	 * @param array<string, mixed> $data
	 * @return array{reference: string, scheme: string, recurring: int, signedAt: DateTime, accountHolder: string, iban: string, bic: ?string, customerId: ?int, street: ?string, postalCode: ?string, city: ?string, country: ?string}
	 * @throws ValidationException
	 */
	private function validate(array $data, ?int $companyId): array {
		$reference = $data['reference'] ?? null;
		$reference = is_string($reference) ? trim($reference) : '';
		if (!preg_match(self::REFERENCE_PATTERN, $reference) || str_starts_with($reference, '/') || str_contains($reference, '//')) {
			throw $this->invalid($this->l10n->t('Die Mandatsreferenz fehlt oder ist ungültig. Erlaubt sind bis zu 35 Zeichen aus A bis Z, a bis z, 0 bis 9 und + ? / - : ( ) . , \'; sie darf nicht mit / beginnen und kein // enthalten.'));
		}

		$scheme = $data['scheme'] ?? null;
		$scheme = is_string($scheme) ? strtoupper(trim($scheme)) : '';
		if (!in_array($scheme, Mandate::SCHEMES, true)) {
			throw $this->invalid($this->l10n->t('Der Lastschrift-Typ muss CORE oder B2B sein.'));
		}

		$recurring = $data['recurring'] ?? true;
		if (!is_bool($recurring)) {
			throw $this->invalid($this->l10n->t('Wiederkehrend muss true oder false sein.'));
		}

		$signedAt = $this->signatureDate($data['signedAt'] ?? null, $companyId);

		$holder = $data['accountHolder'] ?? null;
		$holder = is_string($holder) ? trim($holder) : '';
		if ($holder === '' || mb_strlen($holder) > 70) {
			throw $this->invalid($this->l10n->t('Bitte den Kontoinhaber mit höchstens 70 Zeichen angeben.'));
		}

		$iban = $data['iban'] ?? null;
		$iban = is_string($iban) ? Iban::normalize($iban) : '';
		if (!Iban::isValid($iban)) {
			throw $this->invalid($this->l10n->t('Die IBAN ist ungültig (Format oder Prüfziffer).'));
		}
		if (!Iban::isSepa($iban)) {
			throw $this->invalid($this->l10n->t('Die IBAN gehört zu keinem Land im SEPA-Raum.'));
		}

		$bic = $data['bic'] ?? null;
		if (is_string($bic) && trim($bic) === '') {
			$bic = null;
		}
		if ($bic !== null && (!is_string($bic) || !Iban::isValidBic($bic))) {
			throw $this->invalid($this->l10n->t('Die BIC ist ungültig.'));
		}
		$bic = $bic === null ? null : Iban::normalizeBic($bic);

		$customerId = $this->optionalId($data['customerId'] ?? null);
		if ($customerId !== null) {
			try {
				$this->customerMapper->findOne($customerId);
			} catch (DoesNotExistException) {
				throw $this->invalid($this->l10n->t('Kunde nicht gefunden.'));
			}
		}

		$address = $data['debtorAddress'] ?? null;
		if ($address !== null && !is_array($address)) {
			throw $this->invalid($this->l10n->t('Die Anschrift des Zahlers ist ungültig.'));
		}
		$address ??= [];
		$street = $this->optionalText($address['street'] ?? null, 70);
		$postalCode = $this->optionalText($address['postalCode'] ?? null, 16);
		$city = $this->optionalText($address['city'] ?? null, 35);
		$country = $this->optionalText($address['country'] ?? null, 2);
		if ($country !== null) {
			$country = strtoupper($country);
			if (!preg_match('/^[A-Z]{2}$/', $country)) {
				throw $this->invalid($this->l10n->t('Die Anschrift des Zahlers ist ungültig.'));
			}
		}

		return [
			'reference' => $reference,
			'scheme' => $scheme,
			'recurring' => $recurring ? 1 : 0,
			'signedAt' => $signedAt,
			'accountHolder' => $holder,
			'iban' => $iban,
			'bic' => $bic,
			'customerId' => $customerId,
			'street' => $street,
			'postalCode' => $postalCode,
			'city' => $city,
			'country' => $country,
		];
	}

	private function signatureDate(mixed $value, ?int $companyId): DateTime {
		$date = is_string($value) ? DateTime::createFromFormat('!Y-m-d', $value) : false;
		if ($date === false || $date->format('Y-m-d') !== $value) {
			throw $this->invalid($this->l10n->t('Das Unterschriftsdatum muss ein gültiges Datum im Format JJJJ-MM-TT sein.'));
		}
		if ($value > $this->clock->today($companyId)->format('Y-m-d')) {
			throw $this->invalid($this->l10n->t('Das Unterschriftsdatum darf nicht in der Zukunft liegen.'));
		}
		return $date;
	}

	private function optionalId(mixed $value): ?int {
		if ($value === null || $value === '') {
			return null;
		}
		if (is_int($value) && $value > 0) {
			return $value;
		}
		if (is_string($value) && preg_match('/^[1-9]\d{0,17}$/', $value)) {
			return (int)$value;
		}
		throw $this->invalid($this->l10n->t('Die Kunden-ID muss eine positive Zahl sein.'));
	}

	private function flag(mixed $value): bool {
		if ($value === null || $value === '' || $value === false || $value === '0' || $value === 0 || $value === 'false') {
			return false;
		}
		if ($value === true || $value === '1' || $value === 1 || $value === 'true') {
			return true;
		}
		throw $this->invalid($this->l10n->t('„withoutCustomer“ muss 0 oder 1 sein.'));
	}

	private function pagingNumber(mixed $value, string $name, int $min): ?int {
		if ($value === null || $value === '') {
			return null;
		}
		$raw = is_int($value) ? (string)$value : (is_string($value) ? trim($value) : null);
		if ($raw === null || !ctype_digit($raw) || (int)$raw < $min) {
			throw $this->invalid($this->l10n->t('"%1$s" ist keine gültige Angabe für %2$s. Erwartet wird eine ganze Zahl ab %3$s.', [is_scalar($value) ? (string)$value : '…', $name, (string)$min]));
		}
		return (int)$raw;
	}

	private function optionalText(mixed $value, int $maxLength): ?string {
		if ($value === null) {
			return null;
		}
		if (!is_string($value) || mb_strlen(trim($value)) > $maxLength) {
			throw $this->invalid($this->l10n->t('Die Anschrift des Zahlers ist ungültig.'));
		}
		$value = trim($value);
		return $value === '' ? null : $value;
	}

	private function invalid(string $message): ValidationException {
		return (new ValidationException($message))->withErrorCode(ErrorCode::VALIDATION_FAILED);
	}
}
