<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp;

use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Mcp\Core\AuthenticatedCaller;
use OCA\Rechnungswerk\Mcp\Core\McpAudit;
use OCA\Rechnungswerk\Mcp\Core\McpRateLimiter;
use OCA\Rechnungswerk\Mcp\Core\Tool;
use OCA\Rechnungswerk\Mcp\Core\ToolResult;

/** Gemeinsamer Ablauf aller schreibenden Werkzeuge: Recht, Eingaben, Drossel, Ausführen, Protokoll. */
abstract class InvoiceWriteTool implements Tool {

	public const LIMIT_PER_HOUR = 60;
	public const FINAL_LIMIT_PER_HOUR = 20;

	public function __construct(
		protected InvoiceAccess $access,
		protected InvoicePresenter $presenter,
		protected McpRateLimiter $rateLimiter,
		protected McpAudit $audit,
	) {
	}

	public function annotations(): array {
		return ['readOnlyHint' => false, 'destructiveHint' => $this->irreversible(), 'idempotentHint' => false];
	}

	final public function call(AuthenticatedCaller $caller, array $arguments): ToolResult {
		if ($caller->readOnly) {
			return ToolResult::error('This key may only read.');
		}
		if (!$this->access->canEdit($caller->userId)) {
			return ToolResult::error('Your account may not make changes in RechnungsWerk.');
		}
		$invalid = $this->check($arguments);
		if ($invalid !== null) {
			return ToolResult::error($invalid);
		}
		if (!$this->rateLimiter->allowWrite($caller, $this->bucket(), $this->limitPerHour())) {
			return ToolResult::error('Limit of ' . $this->limitPerHour() . ' ' . $this->bucket() . ' actions per hour reached. Try again later.');
		}
		try {
			[$result, $id] = $this->perform($caller, $arguments);
		} catch (NotFoundException) {
			return ToolResult::notFound();
		} catch (ValidationException|IllegalStateException $e) {
			return ToolError::coded($e);
		} catch (AccessDenied $e) {
			return ToolResult::error($e->getMessage());
		}
		if ($id !== null) {
			$this->audit->record($caller, $this->name(), $this->auditSubject($id));
		}

		return $result;
	}

	protected function auditSubject(int $id): string {
		return 'invoice ' . $id;
	}

	/** Fehlermeldung für das Modell, bevor das Kontingent belastet wird. */
	protected function check(array $arguments): ?string {
		return null;
	}

	/** @return array{0: ToolResult, 1: ?int} Ergebnis und die ID fürs Protokoll, null ohne Änderung */
	abstract protected function perform(AuthenticatedCaller $caller, array $arguments): array;

	protected function irreversible(): bool {
		return false;
	}

	protected function bucket(): string {
		return 'write';
	}

	protected function limitPerHour(): int {
		return self::LIMIT_PER_HOUR;
	}

	protected static function idSchema(): array {
		return ['type' => 'integer', 'minimum' => 1, 'description' => 'The invoice id from list_invoices.'];
	}
}
