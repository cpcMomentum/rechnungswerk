<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Listener;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Mcp\Core\McpKeyStore;
use OCP\EventDispatcher\Event;
use OCP\EventDispatcher\IEventListener;
use OCP\User\Events\UserDeletedEvent;
use Psr\Log\LoggerInterface;

/** @template-implements IEventListener<UserDeletedEvent> */
class UserDeletedListener implements IEventListener {

	public function __construct(
		private McpKeyStore $mcpKeys,
		private LoggerInterface $logger,
	) {
	}

	public function handle(Event $event): void {
		if (!$event instanceof UserDeletedEvent) {
			return;
		}
		try {
			$this->mcpKeys->deleteForUser($event->getUser()->getUID());
		} catch (\Throwable $e) {
			$this->logger->error('Failed to remove MCP keys of deleted user', ['app' => Application::APP_ID, 'exception' => $e]);
		}
	}
}
