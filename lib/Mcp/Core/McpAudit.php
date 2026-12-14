<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

use OCP\EventDispatcher\IEventDispatcher;
use OCP\Log\Audit\CriticalActionPerformedEvent;

/** Eine Zeile im Audit-Log von Nextcloud je Änderung über MCP, nie mit Inhalten. */
class McpAudit {

	public function __construct(
		private IEventDispatcher $events,
		private McpApp $app,
	) {
	}

	/** $subject nur mit Kennungen, etwa `contract 12`, damit kein Vertragsinhalt ins Log gerät. */
	public function record(AuthenticatedCaller $caller, string $action, string $subject): void {
		$this->events->dispatchTyped(new CriticalActionPerformedEvent(
			str_replace('%', '%%', $this->app->displayName()) . ' MCP: %s by %s on %s via client %s',
			[
				'action' => $action,
				'user' => $caller->userId,
				'subject' => $subject,
				'client' => $caller->clientId,
			],
		));
	}

	/** Für Handlungen ohne Aufrufer über MCP (Schlüssel verwalten, Zugriffe sperren); nur Kennungen als $subject, etwa `key 12`. */
	public function recordAdmin(string $actor, string $action, string $subject): void {
		$this->events->dispatchTyped(new CriticalActionPerformedEvent(
			str_replace('%', '%%', $this->app->displayName()) . ' MCP: %s by %s on %s',
			[
				'action' => $action,
				'actor' => $actor,
				'subject' => $subject,
			],
		));
	}
}
