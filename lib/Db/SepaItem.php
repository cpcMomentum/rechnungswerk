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
 * One collection in a batch file. Kept after discarding or a return, as the history of an invoice's collections.
 * Holds no bank account data.
 *
 * @method int getBatchId()
 * @method void setBatchId(int $batchId)
 * @method int getInvoiceId()
 * @method void setInvoiceId(int $invoiceId)
 * @method ?string getInvoiceNumber()
 * @method void setInvoiceNumber(?string $invoiceNumber)
 * @method int getMandateId()
 * @method void setMandateId(int $mandateId)
 * @method string getMandateReference()
 * @method void setMandateReference(string $mandateReference)
 * @method ?string getDebtorName()
 * @method void setDebtorName(?string $debtorName)
 * @method int getAmountCents()
 * @method void setAmountCents(int $amountCents)
 * @method string getSequenceType()
 * @method void setSequenceType(string $sequenceType)
 * @method ?\DateTime getCollectionDate()
 * @method void setCollectionDate(?\DateTime $collectionDate)
 * @method string getEndToEndId()
 * @method void setEndToEndId(string $endToEndId)
 * @method string getStatus()
 * @method void setStatus(string $status)
 * @method ?string getReturnReason()
 * @method void setReturnReason(?string $returnReason)
 * @method ?int getReturnedAt()
 * @method void setReturnedAt(?int $returnedAt)
 * @method ?string getReturnedBy()
 * @method void setReturnedBy(?string $returnedBy)
 */
class SepaItem extends Entity implements JsonSerializable {

	public const STATUS_INCLUDED = 'included';
	public const STATUS_RETURNED = 'returned';

	protected ?int $batchId = null;
	protected ?int $invoiceId = null;
	protected ?string $invoiceNumber = null;
	protected ?int $mandateId = null;
	protected ?string $mandateReference = null;
	protected ?string $debtorName = null;
	protected ?int $amountCents = null;
	protected ?string $sequenceType = null;
	protected ?\DateTime $collectionDate = null;
	protected ?string $endToEndId = null;
	protected ?string $status = null;
	protected ?string $returnReason = null;
	protected ?int $returnedAt = null;
	protected ?string $returnedBy = null;

	public function __construct() {
		$this->addType('batchId', Types::INTEGER);
		$this->addType('invoiceId', Types::INTEGER);
		$this->addType('invoiceNumber', Types::STRING);
		$this->addType('mandateId', Types::INTEGER);
		$this->addType('mandateReference', Types::STRING);
		$this->addType('debtorName', Types::STRING);
		$this->addType('amountCents', Types::INTEGER);
		$this->addType('sequenceType', Types::STRING);
		$this->addType('collectionDate', Types::DATE);
		$this->addType('endToEndId', Types::STRING);
		$this->addType('status', Types::STRING);
		$this->addType('returnReason', Types::STRING);
		$this->addType('returnedAt', Types::INTEGER);
		$this->addType('returnedBy', Types::STRING);
	}

	public function jsonSerialize(): array {
		return [
			'id' => $this->getId(),
			'batchId' => $this->batchId,
			'invoiceId' => $this->invoiceId,
			'invoiceNumber' => $this->invoiceNumber,
			'mandateId' => $this->mandateId,
			'mandateReference' => $this->mandateReference,
			'debtorName' => $this->debtorName,
			'amountCents' => $this->amountCents,
			'sequenceType' => $this->sequenceType,
			'collectionDate' => $this->collectionDate?->format('Y-m-d'),
			'endToEndId' => $this->endToEndId,
			'status' => $this->status,
			'returnReason' => $this->returnReason,
			'returnedAt' => $this->returnedAt,
			'returnedBy' => $this->returnedBy,
		];
	}
}
