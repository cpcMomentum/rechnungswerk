<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Db;

use OCP\AppFramework\Db\Entity;
use OCP\DB\Types;

/** Magic setters/getters via Entity::__call for all protected fields. */
class AuditEntry extends Entity {
	public const CREATE = 'create';
	public const UPDATE = 'update';
	public const DELETE = 'delete';
	public const RECURRING_PAUSE = 'recurring_pause';
	public const RECURRING_RESUME = 'recurring_resume';
	public const RECURRING_CREATE = 'recurring_create';
	public const RECURRING_AUTOMATIC = 'recurring_automatic';
	public const RECURRING_TAKEOVER = 'recurring_takeover';
	public const RECURRING_END = 'recurring_end';
	public const COMMIT = 'commit';
	public const SEND = 'send';
	public const PAY = 'pay';
	public const UNPAY = 'unpay';
	public const CANCEL = 'cancel';
	public const CANCEL_DOCUMENT = 'cancel_document';
	public const DUPLICATE = 'duplicate';
	public const REVISE = 'revise';
	public const ACCEPT = 'accept';
	public const REJECT = 'reject';
	public const CONVERT = 'convert';
	public const CONVERT_DOCUMENT = 'convert_document';
	public const SUPERSEDE = 'supersede';
	public const DATEV_SEND = 'datev_send';
	public const DATEV_SEND_FAILED = 'datev_send_failed';
	public const DATEV_CONFIRM = 'datev_confirm';
	public const DATEV_UNKNOWN = 'datev_unknown';
	public const DEBIT_SCHEDULED = 'debit_scheduled';
	public const DEBIT_SUBMITTED = 'debit_submitted';
	public const DEBIT_DISCARDED = 'debit_discarded';
	public const DEBIT_RETURNED = 'debit_returned';

	protected ?int $createdAt = null;
	protected ?string $userId = null;
	protected ?int $apiKeyId = null;
	protected ?string $action = null;
	protected ?int $documentId = null;
	protected ?string $documentType = null;
	protected ?string $documentNumber = null;
	protected ?int $companyId = null;

	public function __construct() {
		$this->addType('createdAt', Types::INTEGER);
		$this->addType('userId', Types::STRING);
		$this->addType('apiKeyId', Types::INTEGER);
		$this->addType('action', Types::STRING);
		$this->addType('documentId', Types::INTEGER);
		$this->addType('documentType', Types::STRING);
		$this->addType('documentNumber', Types::STRING);
		$this->addType('companyId', Types::INTEGER);
	}
}
