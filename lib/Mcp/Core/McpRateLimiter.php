<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

use OCP\IUserManager;
use OCP\Security\RateLimiting\ILimiter;
use OCP\Security\RateLimiting\IRateLimitExceededException;

/** Budgets je Person, weil alle claude.ai-Nutzer aus demselben Anthropic-Adressbereich kommen. */
class McpRateLimiter {

	public const READ_LIMIT = 1200;
	public const PERIOD = 3600;

	public function __construct(
		private ILimiter $limiter,
		private IUserManager $users,
		private McpApp $app,
	) {
	}

	public function allowRead(AuthenticatedCaller $caller): bool {
		return $this->register($caller, 'read', self::READ_LIMIT);
	}

	/** Die App legt Eimer und Grenzen fest, passend zu ihren REST-Grenzen. */
	public function allowWrite(AuthenticatedCaller $caller, string $bucket, int $limitPerHour): bool {
		return $this->register($caller, $bucket, $limitPerHour);
	}

	private function register(AuthenticatedCaller $caller, string $bucket, int $limit): bool {
		$user = $this->users->get($caller->userId);
		if ($user === null) {
			return false;
		}

		try {
			$this->limiter->registerUserRequest($this->app->appId() . '-mcp-' . $bucket, $limit, self::PERIOD, $user);
		} catch (IRateLimitExceededException) {
			return false;
		}

		return true;
	}
}
