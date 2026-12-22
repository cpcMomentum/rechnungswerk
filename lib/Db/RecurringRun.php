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
 * One scheduled occurrence of a recurring invoice series.
 *
 * @method int getRecurringId()
 * @method void setRecurringId(int $recurringId)
 * @method \DateTime getRunDate()
 * @method void setRunDate(\DateTime $runDate)
 * @method int getOccurrenceIndex()
 * @method void setOccurrenceIndex(int $occurrenceIndex)
 * @method int getCatchUp()
 * @method void setCatchUp(int $catchUp)
 * @method ?int getInvoiceId()
 * @method void setInvoiceId(?int $invoiceId)
 * @method string getStatus()
 * @method void setStatus(string $status)
 * @method ?\DateTime getStatusAt()
 * @method void setStatusAt(?\DateTime $statusAt)
 * @method ?string getErrorCode()
 * @method void setErrorCode(?string $errorCode)
 */
class RecurringRun extends Entity implements JsonSerializable {

	public const STATUS_CREATED = 'created';
	public const STATUS_COMMITTING = 'committing';
	public const STATUS_COMMITTED = 'committed';
	public const STATUS_COMMIT_FAILED = 'commit_failed';
	public const STATUS_SENDING = 'sending';
	public const STATUS_SENT = 'sent';
	public const STATUS_SEND_FAILED = 'send_failed';
	public const STATUSES = [
		self::STATUS_CREATED,
		self::STATUS_COMMITTING,
		self::STATUS_COMMITTED,
		self::STATUS_COMMIT_FAILED,
		self::STATUS_SENDING,
		self::STATUS_SENT,
		self::STATUS_SEND_FAILED,
	];

	protected ?int $recurringId = null;
	protected ?\DateTime $runDate = null;
	protected ?int $occurrenceIndex = null;
	protected ?int $catchUp = null;
	protected ?int $invoiceId = null;
	protected ?string $status = null;
	protected ?\DateTime $statusAt = null;
	protected ?string $errorCode = null;

	public function __construct() {
		$this->addType('recurringId', Types::INTEGER);
		$this->addType('runDate', Types::DATE);
		$this->addType('occurrenceIndex', Types::INTEGER);
		$this->addType('catchUp', Types::SMALLINT);
		$this->addType('invoiceId', Types::INTEGER);
		$this->addType('status', Types::STRING);
		$this->addType('statusAt', Types::DATETIME);
		$this->addType('errorCode', Types::STRING);
	}

	public function jsonSerialize(): array {
		return [
			'id' => $this->getId(),
			'recurringId' => $this->getRecurringId(),
			'runDate' => $this->getRunDate()?->format('Y-m-d'),
			'occurrenceIndex' => $this->getOccurrenceIndex(),
			'catchUp' => (bool)$this->getCatchUp(),
			'invoiceId' => $this->getInvoiceId(),
			'status' => $this->getStatus(),
			'statusAt' => $this->getStatusAt()?->format(\DateTimeInterface::ATOM),
			'errorCode' => $this->getErrorCode(),
		];
	}
}
