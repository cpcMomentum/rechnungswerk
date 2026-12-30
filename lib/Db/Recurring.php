<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Db;

use JsonSerializable;
use OCP\AppFramework\Db\Entity;
use OCP\DB\Types;

/**
 * A recurring invoice series and its template.
 *
 * @method string getOwnerUserId()
 * @method void setOwnerUserId(string $ownerUserId)
 * @method ?int getCompanyId()
 * @method void setCompanyId(?int $companyId)
 * @method string getName()
 * @method void setName(string $name)
 * @method int getTemplateId()
 * @method void setTemplateId(int $templateId)
 * @method ?int getCustomerId()
 * @method void setCustomerId(?int $customerId)
 * @method int getIntervalMonths()
 * @method void setIntervalMonths(int $intervalMonths)
 * @method int getAnchorDay()
 * @method void setAnchorDay(int $anchorDay)
 * @method \DateTime getStartDate()
 * @method void setStartDate(\DateTime $startDate)
 * @method string getBillingMode()
 * @method void setBillingMode(string $billingMode)
 * @method ?string getPeriodType()
 * @method void setPeriodType(?string $periodType)
 * @method string getEndType()
 * @method void setEndType(string $endType)
 * @method ?int getEndCount()
 * @method void setEndCount(?int $endCount)
 * @method ?\DateTime getEndDate()
 * @method void setEndDate(?\DateTime $endDate)
 * @method int getNextIndex()
 * @method void setNextIndex(int $nextIndex)
 * @method ?\DateTime getNextRunDate()
 * @method void setNextRunDate(?\DateTime $nextRunDate)
 * @method string getMode()
 * @method void setMode(string $mode)
 * @method ?string getMailSubject()
 * @method void setMailSubject(?string $mailSubject)
 * @method ?string getMailBody()
 * @method void setMailBody(?string $mailBody)
 * @method string getStatus()
 * @method void setStatus(string $status)
 * @method ?string getPauseReason()
 * @method void setPauseReason(?string $pauseReason)
 * @method ?string getLastErrorCode()
 * @method void setLastErrorCode(?string $lastErrorCode)
 * @method ?\DateTime getLastErrorAt()
 * @method void setLastErrorAt(?\DateTime $lastErrorAt)
 * @method ?int getApiKeyId()
 * @method void setApiKeyId(?int $apiKeyId)
 * @method ?string getIdempotencyKey()
 * @method void setIdempotencyKey(?string $idempotencyKey)
 * @method \DateTime getCreatedAt()
 * @method void setCreatedAt(\DateTime $createdAt)
 * @method \DateTime getUpdatedAt()
 * @method void setUpdatedAt(\DateTime $updatedAt)
 */
class Recurring extends Entity implements JsonSerializable {

	public const TYPE_SERIES = 'recurring';
	public const STATUS_ACTIVE = 'active';
	public const STATUS_PAUSED = 'paused';
	public const STATUS_ENDED = 'ended';
	public const STATUSES = [
		self::STATUS_ACTIVE,
		self::STATUS_PAUSED,
		self::STATUS_ENDED,
	];

	public const PAUSE_MANUAL = 'manual';
	public const PAUSE_OWNER_NO_ACCESS = 'owner_no_access';

	public const MODE_DRAFT = 'draft';
	public const MODE_COMMIT = 'commit';
	public const MODE_COMMIT_SEND = 'commit_send';
	public const MODES = [
		self::MODE_DRAFT,
		self::MODE_COMMIT,
		self::MODE_COMMIT_SEND,
	];

	public const BILLING_ADVANCE = 'advance';
	public const BILLING_ARREARS = 'arrears';
	public const BILLING_MODES = [
		self::BILLING_ADVANCE,
		self::BILLING_ARREARS,
	];

	public const PERIOD_CALENDAR = 'calendar';
	public const PERIOD_FROM_RUN = 'from_run';
	public const PERIOD_TYPES = [
		self::PERIOD_CALENDAR,
		self::PERIOD_FROM_RUN,
	];

	public const END_NONE = 'none';
	public const END_COUNT = 'count';
	public const END_DATE = 'date';
	public const END_TYPES = [
		self::END_NONE,
		self::END_COUNT,
		self::END_DATE,
	];

	protected ?string $ownerUserId = null;
	protected ?int $companyId = null;
	protected ?string $name = null;
	protected ?int $templateId = null;
	protected ?int $customerId = null;
	protected ?int $intervalMonths = null;
	protected ?int $anchorDay = null;
	protected ?\DateTime $startDate = null;
	protected ?string $billingMode = null;
	protected ?string $periodType = null;
	protected ?string $endType = null;
	protected ?int $endCount = null;
	protected ?\DateTime $endDate = null;
	protected ?int $nextIndex = null;
	protected ?\DateTime $nextRunDate = null;
	protected ?string $mode = null;
	protected ?string $mailSubject = null;
	protected ?string $mailBody = null;
	protected ?string $status = null;
	protected ?string $pauseReason = null;
	protected ?string $lastErrorCode = null;
	protected ?\DateTime $lastErrorAt = null;
	protected ?int $apiKeyId = null;
	protected ?string $idempotencyKey = null;
	protected ?\DateTime $createdAt = null;
	protected ?\DateTime $updatedAt = null;

	public function __construct() {
		$this->addType('ownerUserId', Types::STRING);
		$this->addType('companyId', Types::INTEGER);
		$this->addType('name', Types::STRING);
		$this->addType('templateId', Types::INTEGER);
		$this->addType('customerId', Types::INTEGER);
		$this->addType('intervalMonths', Types::SMALLINT);
		$this->addType('anchorDay', Types::SMALLINT);
		$this->addType('startDate', Types::DATE);
		$this->addType('billingMode', Types::STRING);
		$this->addType('periodType', Types::STRING);
		$this->addType('endType', Types::STRING);
		$this->addType('endCount', Types::INTEGER);
		$this->addType('endDate', Types::DATE);
		$this->addType('nextIndex', Types::INTEGER);
		$this->addType('nextRunDate', Types::DATE);
		$this->addType('mode', Types::STRING);
		$this->addType('mailSubject', Types::STRING);
		$this->addType('mailBody', Types::TEXT);
		$this->addType('status', Types::STRING);
		$this->addType('pauseReason', Types::STRING);
		$this->addType('lastErrorCode', Types::STRING);
		$this->addType('lastErrorAt', Types::DATETIME);
		$this->addType('apiKeyId', Types::INTEGER);
		$this->addType('idempotencyKey', Types::STRING);
		$this->addType('createdAt', Types::DATETIME);
		$this->addType('updatedAt', Types::DATETIME);
	}

	private function formatDate(?\DateTime $date): ?string {
		return $date?->format('Y-m-d');
	}

	private function formatDateTime(?\DateTime $date): ?string {
		return $date?->format(\DateTimeInterface::ATOM);
	}

	public function jsonSerialize(): array {
		return [
			'id' => $this->getId(),
			'companyId' => $this->getCompanyId(),
			'name' => $this->getName(),
			'templateId' => $this->getTemplateId(),
			'customerId' => $this->getCustomerId(),
			'intervalMonths' => $this->getIntervalMonths(),
			'anchorDay' => $this->getAnchorDay(),
			'startDate' => $this->formatDate($this->getStartDate()),
			'billingMode' => $this->getBillingMode(),
			'periodType' => $this->getPeriodType(),
			'endType' => $this->getEndType(),
			'endCount' => $this->getEndCount(),
			'endDate' => $this->formatDate($this->getEndDate()),
			'nextIndex' => $this->getNextIndex(),
			'nextRunDate' => $this->formatDate($this->getNextRunDate()),
			'mode' => $this->getMode(),
			'mailSubject' => $this->getMailSubject(),
			'mailBody' => $this->getMailBody(),
			'status' => $this->getStatus(),
			'pauseReason' => $this->getPauseReason(),
			'lastErrorCode' => $this->getLastErrorCode(),
			'lastErrorAt' => $this->formatDateTime($this->getLastErrorAt()),
			'createdAt' => $this->formatDateTime($this->getCreatedAt()),
			'updatedAt' => $this->formatDateTime($this->getUpdatedAt()),
		];
	}
}
