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
 * A pain.008 file for one scheme. The file itself is frozen in the app data; this row holds its checksum.
 *
 * @method string getMsgId()
 * @method void setMsgId(string $msgId)
 * @method ?int getCompanyId()
 * @method void setCompanyId(?int $companyId)
 * @method string getScheme()
 * @method void setScheme(string $scheme)
 * @method string getStatus()
 * @method void setStatus(string $status)
 * @method int getTxCount()
 * @method void setTxCount(int $txCount)
 * @method int getTotalCents()
 * @method void setTotalCents(int $totalCents)
 * @method ?\DateTime getCollectionDateMin()
 * @method void setCollectionDateMin(?\DateTime $collectionDateMin)
 * @method ?\DateTime getCollectionDateMax()
 * @method void setCollectionDateMax(?\DateTime $collectionDateMax)
 * @method ?string getFileSha256()
 * @method void setFileSha256(?string $fileSha256)
 * @method int getCreatedAt()
 * @method void setCreatedAt(int $createdAt)
 * @method string getCreatedBy()
 * @method void setCreatedBy(string $createdBy)
 * @method ?int getSubmittedAt()
 * @method void setSubmittedAt(?int $submittedAt)
 * @method ?string getSubmittedBy()
 * @method void setSubmittedBy(?string $submittedBy)
 * @method ?int getDiscardedAt()
 * @method void setDiscardedAt(?int $discardedAt)
 * @method ?string getDiscardedBy()
 * @method void setDiscardedBy(?string $discardedBy)
 */
class SepaBatch extends Entity implements JsonSerializable {

	public const STATUS_CREATED = 'created';
	public const STATUS_SUBMITTED = 'submitted';
	public const STATUS_DISCARDED = 'discarded';

	protected ?string $msgId = null;
	protected ?int $companyId = null;
	protected ?string $scheme = null;
	protected ?string $status = null;
	protected ?int $txCount = null;
	protected ?int $totalCents = null;
	protected ?\DateTime $collectionDateMin = null;
	protected ?\DateTime $collectionDateMax = null;
	protected ?string $fileSha256 = null;
	protected ?int $createdAt = null;
	protected ?string $createdBy = null;
	protected ?int $submittedAt = null;
	protected ?string $submittedBy = null;
	protected ?int $discardedAt = null;
	protected ?string $discardedBy = null;

	public function __construct() {
		$this->addType('msgId', Types::STRING);
		$this->addType('companyId', Types::INTEGER);
		$this->addType('scheme', Types::STRING);
		$this->addType('status', Types::STRING);
		$this->addType('txCount', Types::INTEGER);
		$this->addType('totalCents', Types::INTEGER);
		$this->addType('collectionDateMin', Types::DATE);
		$this->addType('collectionDateMax', Types::DATE);
		$this->addType('fileSha256', Types::STRING);
		$this->addType('createdAt', Types::INTEGER);
		$this->addType('createdBy', Types::STRING);
		$this->addType('submittedAt', Types::INTEGER);
		$this->addType('submittedBy', Types::STRING);
		$this->addType('discardedAt', Types::INTEGER);
		$this->addType('discardedBy', Types::STRING);
	}

	public function jsonSerialize(): array {
		return [
			'id' => $this->getId(),
			'msgId' => $this->msgId,
			'scheme' => $this->scheme,
			'status' => $this->status,
			'txCount' => $this->txCount,
			'totalCents' => $this->totalCents,
			'collectionDateMin' => $this->collectionDateMin?->format('Y-m-d'),
			'collectionDateMax' => $this->collectionDateMax?->format('Y-m-d'),
			'createdAt' => $this->createdAt,
			'createdBy' => $this->createdBy,
			'submittedAt' => $this->submittedAt,
			'submittedBy' => $this->submittedBy,
			'discardedAt' => $this->discardedAt,
			'discardedBy' => $this->discardedBy,
		];
	}
}
