<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

use OCP\AppFramework\Utility\ITimeFactory;
use OCP\IAppConfig;

/** App-Schlüssel anlegen, prüfen, widerrufen, sperren und „zuletzt benutzt“; gespeichert wird nur der SHA-256. */
class McpKeyStore {

	public const KEY_DAYS = 'mcp_key_days';
	public const DEFAULT_KEY_DAYS = 90;
	public const MIN_KEY_DAYS = 1;
	public const MAX_KEY_DAYS = 365;
	public const MAX_PER_USER = 5;
	public const NAME_MAX = 64;
	/** Sekunden, in denen „zuletzt benutzt“ höchstens einmal geschrieben wird. */
	public const USED_INTERVAL = 300;

	private const LOOKUP_CHARS = 8;
	private const BODY_LENGTH = 43;

	public function __construct(
		private McpKeyRepository $repository,
		private ITimeFactory $time,
		private IAppConfig $appConfig,
		private McpApp $app,
		private McpAudit $audit,
	) {
	}

	/** Hat das Token das Schlüsselformat? Ohne Datenbank. */
	public function isKey(#[\SensitiveParameter] string $token): bool {
		return preg_match('/^' . preg_quote($this->prefix(), '/') . '[A-Za-z0-9_-]{' . self::BODY_LENGTH . '}$/D', $token) === 1;
	}

	/** null bei unbekanntem oder falschem Schlüssel; ein abgelaufener kommt mit expired zurück. */
	public function resolve(#[\SensitiveParameter] string $token): ?ResolvedKey {
		if (!$this->isKey($token)) {
			return null;
		}

		$hash = hash('sha256', $token);
		foreach ($this->repository->findKeysByPrefix(substr($token, 0, strlen($this->prefix()) + self::LOOKUP_CHARS)) as $row) {
			if (!hash_equals((string)$row['key_hash'], $hash)) {
				continue;
			}

			return new ResolvedKey((string)$row['user_id'], (string)$row['id'], (int)$row['read_only'] === 1, (int)$row['expires_at'] <= $this->time->getTime());
		}

		return null;
	}

	/**
	 * @return array{token: string, key: array<string, mixed>}
	 * @throws McpKeyException
	 */
	public function create(string $userId, string $name, bool $readOnly): array {
		$name = trim($name);
		if ($name === '' || mb_strlen($name) > self::NAME_MAX) {
			throw new McpKeyException(McpKeyException::NAME);
		}
		$now = $this->time->getTime();
		if ($this->repository->countActiveKeys($userId, $now) >= self::MAX_PER_USER) {
			throw new McpKeyException(McpKeyException::LIMIT);
		}

		$token = $this->prefix() . rtrim(strtr(base64_encode(random_bytes(32)), '+/', '-_'), '=');
		$id = $this->repository->insertKey([
			'user_id' => $userId,
			'name' => $name,
			'key_prefix' => substr($token, 0, strlen($this->prefix()) + self::LOOKUP_CHARS),
			'key_hash' => hash('sha256', $token),
			'read_only' => $readOnly ? 1 : 0,
			'created_at' => $now,
			'expires_at' => $now + $this->keyDays() * 86400,
		]);
		$this->audit->recordAdmin($userId, 'key created', 'key ' . $id);

		$row = $this->repository->findKey($id);

		return ['token' => $token, 'key' => $row === null ? [] : $this->present($row, null)];
	}

	/**
	 * @return list<array<string, mixed>> id, name, readOnly, createdAt, expiresAt, expired, lastUsedAt; nie der Hash
	 */
	public function keysOf(string $userId): array {
		$used = [];
		foreach ($this->repository->accessesForUser($userId) as $access) {
			$used[(string)$access['credential']] = (int)$access['last_used'];
		}

		return array_map(
			fn (array $row): array => $this->present($row, $used[self::credentialOf((int)$row['id'])] ?? null),
			$this->repository->findKeysForUser($userId),
		);
	}

	/** Nur der eigene Schlüssel, endgültig gelöscht. Seine Zugriffszeile geht mit, außer sie trägt die Sperre der Person. */
	public function revoke(string $userId, int $id): bool {
		$row = $this->repository->findKey($id);
		if ($row === null || $row['user_id'] !== $userId) {
			return false;
		}

		$this->repository->deleteKeyForUser($id, $userId);
		$this->repository->deleteUnblockedAccess($userId, self::credentialOf($id));
		$this->audit->recordAdmin($userId, 'key revoked', 'key ' . $id);

		return true;
	}

	/** Beim Löschen eines Kontos; ohne Audit, das protokolliert Nextcloud selbst. */
	public function deleteForUser(string $userId): void {
		$this->repository->deleteKeysForUser($userId);
		$this->repository->deleteAccessesForUser($userId);
	}

	/**
	 * Eine gesperrte Zeile sperrt die Person: für jeden Schlüssel und jeden Client, auch für später angelegte.
	 *
	 * @return string|null null erlaubt den Zugriff, sonst der Grund fürs Log
	 */
	public function blockedReason(AuthenticatedCaller $caller): ?string {
		return $this->isBlocked($caller->userId) ? 'Zugriff gesperrt' : null;
	}

	/** Legt die Zugriffszeile beim ersten Aufruf an, danach höchstens alle USED_INTERVAL Sekunden ein Schreibzugriff. */
	public function used(AuthenticatedCaller $caller): void {
		$now = $this->time->getTime();
		$credential = self::credentialFor($caller);
		$access = $this->repository->findAccess($caller->userId, $credential);
		if ($access === null) {
			$this->repository->insertAccess($caller->userId, $credential, $caller->via, $now);

			return;
		}
		if ($now - (int)$access['last_used'] >= self::USED_INTERVAL) {
			$this->repository->touchAccess((int)$access['id'], $now);
		}
	}

	/**
	 * `blockedAt` gilt für die Person und steht deshalb an jeder ihrer Zeilen.
	 *
	 * @return list<array{id: int, userId: string, credential: string, via: string, keyName: string|null, firstSeen: int, lastUsed: int, blockedAt: int|null}>
	 */
	public function accesses(): array {
		$names = [];
		foreach ($this->repository->keyNames() as $id => $name) {
			$names[self::credentialOf($id)] = $name;
		}
		$rows = $this->repository->allAccesses();
		$blocked = [];
		foreach ($rows as $row) {
			if ($row['blocked_at'] !== null) {
				$userId = (string)$row['user_id'];
				$blocked[$userId] = min($blocked[$userId] ?? PHP_INT_MAX, (int)$row['blocked_at']);
			}
		}

		return array_map(static fn (array $row): array => [
			'id' => (int)$row['id'],
			'userId' => (string)$row['user_id'],
			'credential' => (string)$row['credential'],
			'via' => (string)$row['via'],
			'keyName' => $row['via'] === AuthenticatedCaller::VIA_KEY ? ($names[(string)$row['credential']] ?? null) : null,
			'firstSeen' => (int)$row['first_seen'],
			'lastUsed' => (int)$row['last_used'],
			'blockedAt' => $blocked[(string)$row['user_id']] ?? null,
		], $rows);
	}

	/** Sperrt die Person hinter der Zeile, nicht nur diesen einen Zugang. */
	public function block(string $adminId, int $accessId): bool {
		$access = $this->repository->findAccessById($accessId);
		if ($access === null) {
			return false;
		}
		$userId = (string)$access['user_id'];
		$this->repository->blockUser($userId, $this->time->getTime());
		// Ein gleichzeitiger Widerruf kann die letzte Zeile entfernt haben; dann gäbe es keine Sperre.
		if (!$this->isBlocked($userId)) {
			return false;
		}
		$this->audit->recordAdmin($adminId, 'access blocked', 'user ' . $userId);

		return true;
	}

	/** Hebt die Sperre der Person auf und räumt die Zeilen ihrer inzwischen widerrufenen Schlüssel weg. */
	public function unblock(string $adminId, int $accessId): bool {
		$access = $this->repository->findAccessById($accessId);
		if ($access === null) {
			return false;
		}
		$userId = (string)$access['user_id'];
		if (!$this->isBlocked($userId)) {
			return true;
		}
		$this->repository->unblockUser($userId);
		$this->audit->recordAdmin($adminId, 'access unblocked', 'user ' . $userId);
		$existing = array_map(static fn (array $key): string => self::credentialOf((int)$key['id']), $this->repository->findKeysForUser($userId));
		foreach ($this->repository->accessesForUser($userId) as $row) {
			if ($row['via'] === AuthenticatedCaller::VIA_KEY && !in_array($row['credential'], $existing, true)) {
				$this->repository->deleteUnblockedAccess($userId, (string)$row['credential']);
			}
		}

		return true;
	}

	public function keyDays(): int {
		return $this->clampDays($this->appConfig->getValueInt($this->app->appId(), self::KEY_DAYS, self::DEFAULT_KEY_DAYS));
	}

	public function setKeyDays(int $days): void {
		$this->appConfig->setValueInt($this->app->appId(), self::KEY_DAYS, $this->clampDays($days));
	}

	private function isBlocked(string $userId): bool {
		foreach ($this->repository->accessesForUser($userId) as $access) {
			if ($access['blocked_at'] !== null) {
				return true;
			}
		}

		return false;
	}

	private function clampDays(int $days): int {
		return max(self::MIN_KEY_DAYS, min(self::MAX_KEY_DAYS, $days));
	}

	/** Der Schlüssel in der Zugriffsliste heißt `key:<id>`, wie die clientId im Log. */
	private static function credentialOf(int $keyId): string {
		return AuthenticatedCaller::keyClientId((string)$keyId);
	}

	private static function credentialFor(AuthenticatedCaller $caller): string {
		return $caller->via === AuthenticatedCaller::VIA_KEY && $caller->keyId !== null
			? AuthenticatedCaller::keyClientId($caller->keyId)
			: $caller->clientId;
	}

	/**
	 * @param array<string, mixed> $row
	 * @return array<string, mixed>
	 */
	private function present(array $row, ?int $lastUsedAt): array {
		return [
			'id' => (int)$row['id'],
			'name' => (string)$row['name'],
			'readOnly' => (int)$row['read_only'] === 1,
			'createdAt' => (int)$row['created_at'],
			'expiresAt' => (int)$row['expires_at'],
			'expired' => (int)$row['expires_at'] <= $this->time->getTime(),
			'lastUsedAt' => $lastUsedAt,
		];
	}

	private function prefix(): string {
		if (!$this->app instanceof McpCredentials) {
			throw new \LogicException('The MCP app class must implement McpCredentials to use app keys.');
		}
		$prefix = $this->app->keyPrefix();
		if (preg_match('/^[a-z]{1,9}_$/', $prefix) !== 1) {
			throw new \LogicException('The MCP key prefix must be 1 to 9 lowercase letters followed by an underscore.');
		}

		return $prefix;
	}
}
