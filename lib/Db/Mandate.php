<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Db;

use DateTimeInterface;
use JsonSerializable;
use OCP\AppFramework\Db\Entity;
use OCP\DB\Types;

/**
 * SEPA direct debit mandate. The IBAN exists only encrypted (ibanEnc) plus a keyed fingerprint
 * (ibanHmac) for lookups; responses carry ibanMasked only. Bank data is never edited, a mandate
 * ends by revocation.
 *
 * @method string getReference()
 * @method void setReference(string $reference)
 * @method ?int getCompanyId()
 * @method void setCompanyId(?int $companyId)
 * @method string getScheme()
 * @method void setScheme(string $scheme)
 * @method int getRecurring()
 * @method void setRecurring(int $recurring)
 * @method ?\DateTime getSignedAt()
 * @method void setSignedAt(?\DateTime $signedAt)
 * @method string getAccountHolder()
 * @method void setAccountHolder(string $accountHolder)
 * @method string getIbanEnc()
 * @method void setIbanEnc(string $ibanEnc)
 * @method string getIbanMasked()
 * @method void setIbanMasked(string $ibanMasked)
 * @method string getIbanHmac()
 * @method void setIbanHmac(string $ibanHmac)
 * @method ?string getBic()
 * @method void setBic(?string $bic)
 * @method ?int getCustomerId()
 * @method void setCustomerId(?int $customerId)
 * @method ?string getDebtorStreet()
 * @method void setDebtorStreet(?string $debtorStreet)
 * @method ?string getDebtorPostalCode()
 * @method void setDebtorPostalCode(?string $debtorPostalCode)
 * @method ?string getDebtorCity()
 * @method void setDebtorCity(?string $debtorCity)
 * @method ?string getDebtorCountry()
 * @method void setDebtorCountry(?string $debtorCountry)
 * @method string getStatus()
 * @method void setStatus(string $status)
 * @method int getFinalRequested()
 * @method void setFinalRequested(int $finalRequested)
 * @method ?\DateTime getFirstCollectedAt()
 * @method void setFirstCollectedAt(?\DateTime $firstCollectedAt)
 * @method ?\DateTime getLastCollectedAt()
 * @method void setLastCollectedAt(?\DateTime $lastCollectedAt)
 * @method ?int getRevokedAt()
 * @method void setRevokedAt(?int $revokedAt)
 * @method int getCreatedAt()
 * @method void setCreatedAt(int $createdAt)
 * @method string getCreatedBy()
 * @method void setCreatedBy(string $createdBy)
 * @method ?int getApiKeyId()
 * @method void setApiKeyId(?int $apiKeyId)
 */
class Mandate extends Entity implements JsonSerializable {

	public const SCHEME_CORE = 'CORE';
	public const SCHEME_B2B = 'B2B';
	public const SCHEMES = [self::SCHEME_CORE, self::SCHEME_B2B];

	public const STATUS_ACTIVE = 'active';
	public const STATUS_REVOKED = 'revoked';
	/** Stored after the final or one-off collection was submitted; the mandate is used up, not revoked. */
	public const STATUS_COMPLETED = 'completed';
	/** Derived, never stored: no collection within 36 months. */
	public const STATUS_EXPIRED = 'expired';

	public const SEQ_FRST = 'FRST';
	public const SEQ_RCUR = 'RCUR';
	public const SEQ_FNAL = 'FNAL';
	public const SEQ_OOFF = 'OOFF';

	public const EXPIRY_MONTHS = 36;

	protected ?string $reference = null;
	protected ?int $companyId = null;
	protected ?string $scheme = null;
	protected ?int $recurring = null;
	protected ?\DateTime $signedAt = null;
	protected ?string $accountHolder = null;
	protected ?string $ibanEnc = null;
	protected ?string $ibanMasked = null;
	protected ?string $ibanHmac = null;
	protected ?string $bic = null;
	protected ?int $customerId = null;
	protected ?string $debtorStreet = null;
	protected ?string $debtorPostalCode = null;
	protected ?string $debtorCity = null;
	protected ?string $debtorCountry = null;
	protected ?string $status = null;
	protected ?int $finalRequested = null;
	protected ?\DateTime $firstCollectedAt = null;
	protected ?\DateTime $lastCollectedAt = null;
	protected ?int $revokedAt = null;
	protected ?int $createdAt = null;
	protected ?string $createdBy = null;
	protected ?int $apiKeyId = null;

	public function __construct() {
		$this->addType('reference', Types::STRING);
		$this->addType('companyId', Types::INTEGER);
		$this->addType('scheme', Types::STRING);
		$this->addType('recurring', Types::SMALLINT);
		$this->addType('signedAt', Types::DATE);
		$this->addType('accountHolder', Types::STRING);
		$this->addType('ibanEnc', Types::TEXT);
		$this->addType('ibanMasked', Types::STRING);
		$this->addType('ibanHmac', Types::STRING);
		$this->addType('bic', Types::STRING);
		$this->addType('customerId', Types::INTEGER);
		$this->addType('debtorStreet', Types::STRING);
		$this->addType('debtorPostalCode', Types::STRING);
		$this->addType('debtorCity', Types::STRING);
		$this->addType('debtorCountry', Types::STRING);
		$this->addType('status', Types::STRING);
		$this->addType('finalRequested', Types::SMALLINT);
		$this->addType('firstCollectedAt', Types::DATE);
		$this->addType('lastCollectedAt', Types::DATE);
		$this->addType('revokedAt', Types::INTEGER);
		$this->addType('createdAt', Types::INTEGER);
		$this->addType('createdBy', Types::STRING);
		$this->addType('apiKeyId', Types::INTEGER);
	}

	/** Since 2016 a first CORE collection may go as RCUR; FRST only when the export asks for it. */
	public function sequenceType(bool $distinguishFirst = false): string {
		if ($this->recurring !== 1) {
			return self::SEQ_OOFF;
		}
		if ($this->finalRequested === 1) {
			return self::SEQ_FNAL;
		}
		if ($distinguishFirst && $this->firstCollectedAt === null) {
			return self::SEQ_FRST;
		}
		return self::SEQ_RCUR;
	}

	/** A mandate only authorises the company it was given to. */
	public function belongsTo(?int $companyId): bool {
		return $this->companyId === null || $this->companyId === $companyId;
	}

	public function effectiveStatus(DateTimeInterface $today): string {
		if ($this->status === self::STATUS_REVOKED || $this->status === self::STATUS_COMPLETED) {
			return $this->status;
		}
		$since = $this->lastCollectedAt ?? $this->signedAt;
		if ($since !== null) {
			$expiresAfter = \DateTimeImmutable::createFromInterface($since)
				->setTime(0, 0)
				->modify('+' . self::EXPIRY_MONTHS . ' months');
			if ($today->format('Y-m-d') > $expiresAfter->format('Y-m-d')) {
				return self::STATUS_EXPIRED;
			}
		}
		return (string)$this->status;
	}

	public function jsonSerialize(): array {
		return [
			'id' => $this->getId(),
			'reference' => $this->reference,
			'scheme' => $this->scheme,
			'recurring' => $this->recurring === 1,
			'signedAt' => $this->signedAt?->format('Y-m-d'),
			'accountHolder' => $this->accountHolder,
			'ibanMasked' => $this->ibanMasked,
			'bic' => $this->bic,
			'customerId' => $this->customerId,
			'debtorAddress' => [
				'street' => $this->debtorStreet,
				'postalCode' => $this->debtorPostalCode,
				'city' => $this->debtorCity,
				'country' => $this->debtorCountry,
			],
			'status' => $this->status,
			'sequenceType' => $this->sequenceType(),
			'firstCollectedAt' => $this->firstCollectedAt?->format('Y-m-d'),
			'lastCollectedAt' => $this->lastCollectedAt?->format('Y-m-d'),
			'revokedAt' => $this->revokedAt,
			'createdAt' => $this->createdAt,
		];
	}
}
