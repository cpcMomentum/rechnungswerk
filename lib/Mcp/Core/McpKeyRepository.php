<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

use OCP\DB\Exception;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;

/** Das gesamte SQL der App-Schlüssel über den Query Builder; Tabellennamen aus McpCredentials. */
class McpKeyRepository {

	public function __construct(
		private IDBConnection $db,
		private McpApp $app,
	) {
	}

	/** @param array{user_id: string, name: string, key_prefix: string, key_hash: string, read_only: int, created_at: int, expires_at: int} $row */
	public function insertKey(array $row): int {
		$qb = $this->db->getQueryBuilder();
		$qb->insert($this->keys())->values([
			'user_id' => $qb->createNamedParameter($row['user_id']),
			'name' => $qb->createNamedParameter($row['name']),
			'key_prefix' => $qb->createNamedParameter($row['key_prefix']),
			'key_hash' => $qb->createNamedParameter($row['key_hash']),
			'read_only' => $qb->createNamedParameter($row['read_only'], IQueryBuilder::PARAM_INT),
			'created_at' => $qb->createNamedParameter($row['created_at'], IQueryBuilder::PARAM_INT),
			'expires_at' => $qb->createNamedParameter($row['expires_at'], IQueryBuilder::PARAM_INT),
		])->executeStatement();

		return $qb->getLastInsertId();
	}

	/** @return list<array<string, mixed>> */
	public function findKeysByPrefix(string $prefix): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->keys())
			->where($qb->expr()->eq('key_prefix', $qb->createNamedParameter($prefix)));

		return $this->rows($qb, self::keyRow(...));
	}

	/** @return list<array<string, mixed>> */
	public function findKeysForUser(string $userId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->keys())
			->where($qb->expr()->eq('user_id', $qb->createNamedParameter($userId)))
			->orderBy('id', 'ASC');

		return $this->rows($qb, self::keyRow(...));
	}

	/** @return array<string, mixed>|null */
	public function findKey(int $id): ?array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->keys())
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)));

		return $this->rows($qb, self::keyRow(...))[0] ?? null;
	}

	/** @return array<int, string> Schlüssel-ID => Name, für die Übersicht der Zugriffe */
	public function keyNames(): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('id', 'name')->from($this->keys());
		$result = $qb->executeQuery();
		$names = [];
		while (($row = $result->fetch()) !== false) {
			$names[(int)$row['id']] = (string)$row['name'];
		}
		$result->closeCursor();

		return $names;
	}

	public function deleteKeyForUser(int $id, string $userId): void {
		$qb = $this->db->getQueryBuilder();
		$qb->delete($this->keys())
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->eq('user_id', $qb->createNamedParameter($userId)))
			->executeStatement();
	}

	public function deleteKeysForUser(string $userId): void {
		$qb = $this->db->getQueryBuilder();
		$qb->delete($this->keys())
			->where($qb->expr()->eq('user_id', $qb->createNamedParameter($userId)))
			->executeStatement();
	}

	public function countActiveKeys(string $userId, int $now): int {
		$qb = $this->db->getQueryBuilder();
		$qb->select($qb->func()->count('*', 'total'))->from($this->keys())
			->where($qb->expr()->eq('user_id', $qb->createNamedParameter($userId)))
			->andWhere($qb->expr()->gt('expires_at', $qb->createNamedParameter($now, IQueryBuilder::PARAM_INT)));
		$result = $qb->executeQuery();
		$total = (int)$result->fetchOne();
		$result->closeCursor();

		return $total;
	}

	/** @return array<string, mixed>|null */
	public function findAccess(string $userId, string $credential): ?array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->access())
			->where($qb->expr()->eq('user_id', $qb->createNamedParameter($userId)))
			->andWhere($qb->expr()->eq('credential', $qb->createNamedParameter($credential)));

		return $this->rows($qb, self::accessRow(...))[0] ?? null;
	}

	/** @return array<string, mixed>|null */
	public function findAccessById(int $id): ?array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->access())
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)));

		return $this->rows($qb, self::accessRow(...))[0] ?? null;
	}

	/** @return list<array<string, mixed>> */
	public function accessesForUser(string $userId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->access())
			->where($qb->expr()->eq('user_id', $qb->createNamedParameter($userId)));

		return $this->rows($qb, self::accessRow(...));
	}

	/** @return list<array<string, mixed>> */
	public function allAccesses(): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from($this->access())->orderBy('last_used', 'DESC');

		return $this->rows($qb, self::accessRow(...));
	}

	/** Zwei gleichzeitige erste Aufrufe legen die Zeile nur einmal an; der zweite Versuch ist kein Fehler. */
	public function insertAccess(string $userId, string $credential, string $via, int $now): void {
		$qb = $this->db->getQueryBuilder();
		$qb->insert($this->access())->values([
			'user_id' => $qb->createNamedParameter($userId),
			'credential' => $qb->createNamedParameter($credential),
			'via' => $qb->createNamedParameter($via),
			'first_seen' => $qb->createNamedParameter($now, IQueryBuilder::PARAM_INT),
			'last_used' => $qb->createNamedParameter($now, IQueryBuilder::PARAM_INT),
		]);
		try {
			$qb->executeStatement();
		} catch (Exception $e) {
			if ($e->getReason() !== Exception::REASON_UNIQUE_CONSTRAINT_VIOLATION) {
				throw $e;
			}
		}
	}

	public function touchAccess(int $id, int $now): void {
		$qb = $this->db->getQueryBuilder();
		$qb->update($this->access())
			->set('last_used', $qb->createNamedParameter($now, IQueryBuilder::PARAM_INT))
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)))
			->executeStatement();
	}

	/** Schon gesperrte Zeilen behalten ihren Zeitpunkt. */
	public function blockUser(string $userId, int $now): void {
		$qb = $this->db->getQueryBuilder();
		$qb->update($this->access())
			->set('blocked_at', $qb->createNamedParameter($now, IQueryBuilder::PARAM_INT))
			->where($qb->expr()->eq('user_id', $qb->createNamedParameter($userId)))
			->andWhere($qb->expr()->isNull('blocked_at'))
			->executeStatement();
	}

	public function unblockUser(string $userId): void {
		$qb = $this->db->getQueryBuilder();
		$qb->update($this->access())
			->set('blocked_at', $qb->createNamedParameter(null, IQueryBuilder::PARAM_NULL))
			->where($qb->expr()->eq('user_id', $qb->createNamedParameter($userId)))
			->executeStatement();
	}

	/** Eine gesperrte Zeile bleibt stehen, sonst höbe die Person mit dem Widerruf ihre eigene Sperre auf. */
	public function deleteUnblockedAccess(string $userId, string $credential): void {
		$qb = $this->db->getQueryBuilder();
		$qb->delete($this->access())
			->where($qb->expr()->eq('user_id', $qb->createNamedParameter($userId)))
			->andWhere($qb->expr()->eq('credential', $qb->createNamedParameter($credential)))
			->andWhere($qb->expr()->isNull('blocked_at'))
			->executeStatement();
	}

	public function deleteAccessesForUser(string $userId): void {
		$qb = $this->db->getQueryBuilder();
		$qb->delete($this->access())
			->where($qb->expr()->eq('user_id', $qb->createNamedParameter($userId)))
			->executeStatement();
	}

	private function keys(): string {
		return $this->credentials()->keyTable();
	}

	private function access(): string {
		return $this->credentials()->accessTable();
	}

	private function credentials(): McpCredentials {
		if (!$this->app instanceof McpCredentials) {
			throw new \LogicException('The MCP app class must implement McpCredentials to use app keys.');
		}

		return $this->app;
	}

	/**
	 * @param callable(array<string, mixed>): array<string, mixed> $cast
	 * @return list<array<string, mixed>>
	 */
	private function rows(IQueryBuilder $qb, callable $cast): array {
		$result = $qb->executeQuery();
		$rows = [];
		while (($row = $result->fetch()) !== false) {
			$rows[] = $cast($row);
		}
		$result->closeCursor();

		return $rows;
	}

	/**
	 * @param array<string, mixed> $row
	 * @return array<string, mixed>
	 */
	private static function keyRow(array $row): array {
		return [
			'id' => (int)$row['id'],
			'user_id' => (string)$row['user_id'],
			'name' => (string)$row['name'],
			'key_prefix' => (string)$row['key_prefix'],
			'key_hash' => (string)$row['key_hash'],
			'read_only' => (int)$row['read_only'],
			'created_at' => (int)$row['created_at'],
			'expires_at' => (int)$row['expires_at'],
		];
	}

	/**
	 * @param array<string, mixed> $row
	 * @return array<string, mixed>
	 */
	private static function accessRow(array $row): array {
		return [
			'id' => (int)$row['id'],
			'user_id' => (string)$row['user_id'],
			'credential' => (string)$row['credential'],
			'via' => (string)$row['via'],
			'first_seen' => (int)$row['first_seen'],
			'last_used' => (int)$row['last_used'],
			'blocked_at' => $row['blocked_at'] === null ? null : (int)$row['blocked_at'],
		];
	}
}
