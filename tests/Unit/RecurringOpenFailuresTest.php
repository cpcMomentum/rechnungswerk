<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\RecurringRunMapper;
use OCP\DB\IResult;
use OCP\DB\QueryBuilder\IExpressionBuilder;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

/** Runs the real query against SQLite, because only its result shows whether the conditions are right. */
class RecurringOpenFailuresTest extends TestCase {

	private \PDO $pdo;

	protected function setUp(): void {
		parent::setUp();
		if (!in_array('sqlite', \PDO::getAvailableDrivers(), true)) {
			$this->markTestSkipped('pdo_sqlite is missing');
		}
		$this->pdo = new \PDO('sqlite::memory:');
		$this->pdo->exec('CREATE TABLE rechnungswerk_recurring (id INTEGER, mode TEXT);
			CREATE TABLE rechnungswerk_recurring_run (id INTEGER, recurring_id INTEGER, invoice_id INTEGER, status TEXT);
			CREATE TABLE rechnungswerk_invoice (id INTEGER, status TEXT);
			CREATE TABLE rechnungswerk_audit (id INTEGER, document_id INTEGER, document_type TEXT, action TEXT);');
	}

	private function mapper(): RecurringRunMapper {
		$db = $this->createMock(IDBConnection::class);
		$db->method('getQueryBuilder')->willReturnCallback(fn (): IQueryBuilder => $this->sqliteQuery());
		return new RecurringRunMapper($db);
	}

	private function sqliteQuery(): IQueryBuilder {
		$sql = ['select' => [], 'from' => '', 'where' => '', 'order' => ''];
		$join = static fn (string $glue): \Closure => static fn (mixed ...$parts): RecordedExpression => new RecordedExpression('(' . implode($glue, array_map('strval', $parts)) . ')');
		$expr = $this->createMock(IExpressionBuilder::class);
		$expr->method('eq')->willReturnCallback(static fn (string $x, string $y): string => "$x = $y");
		$expr->method('in')->willReturnCallback(static fn (string $x, string $y): string => "$x IN $y");
		$expr->method('isNull')->willReturnCallback(static fn (string $x): string => "$x IS NULL");
		$expr->method('andX')->willReturnCallback($join(' AND '));
		$expr->method('orX')->willReturnCallback($join(' OR '));

		$qb = $this->createMock(IQueryBuilder::class);
		$add = static function (\Closure $change) use (&$sql, $qb): \Closure {
			return static function (mixed ...$args) use (&$sql, $change, $qb): IQueryBuilder {
				$change($sql, ...$args);
				return $qb;
			};
		};
		$qb->method('expr')->willReturn($expr);
		$qb->method('createNamedParameter')->willReturnCallback(fn (mixed $value): string => is_array($value)
			? '(' . implode(',', array_map('intval', $value)) . ')'
			: $this->pdo->quote((string)$value));
		$qb->method('select')->willReturnCallback($add(static function (array &$q, string ...$columns): void { $q['select'] = $columns; }));
		$qb->method('selectAlias')->willReturnCallback($add(static function (array &$q, string $column, string $alias): void { $q['select'][] = "$column AS $alias"; }));
		$qb->method('from')->willReturnCallback($add(static function (array &$q, string $table, string $alias): void { $q['from'] = "$table $alias"; }));
		$qb->method('innerJoin')->willReturnCallback($add(static function (array &$q, string $from, string $table, string $alias, mixed $on): void { $q['from'] .= " INNER JOIN $table $alias ON $on"; }));
		$qb->method('leftJoin')->willReturnCallback($add(static function (array &$q, string $from, string $table, string $alias, mixed $on): void { $q['from'] .= " LEFT JOIN $table $alias ON $on"; }));
		$qb->method('where')->willReturnCallback($add(static function (array &$q, mixed $clause): void { $q['where'] = (string)$clause; }));
		$qb->method('andWhere')->willReturnCallback($add(static function (array &$q, mixed $clause): void { $q['where'] .= " AND $clause"; }));
		$qb->method('orderBy')->willReturnCallback($add(static function (array &$q, string $column, string $direction): void { $q['order'] = "$column $direction"; }));
		$qb->method('executeQuery')->willReturnCallback(function () use (&$sql): IResult {
			$statement = $this->pdo->query('SELECT ' . implode(', ', $sql['select']) . " FROM {$sql['from']} WHERE {$sql['where']} ORDER BY {$sql['order']}");
			$result = $this->createMock(IResult::class);
			$result->method('fetch')->willReturnCallback(static fn (): mixed => $statement->fetch(\PDO::FETCH_ASSOC));
			return $result;
		});
		return $qb;
	}

	private function occurrence(int $id, string $mode, string $runStatus, ?string $invoiceStatus, string ...$audit): void {
		$this->pdo->exec("INSERT INTO rechnungswerk_recurring VALUES ($id, '$mode')");
		$this->pdo->exec("INSERT INTO rechnungswerk_recurring_run VALUES ($id, $id, $id, '$runStatus')");
		if ($invoiceStatus !== null) {
			$this->pdo->exec("INSERT INTO rechnungswerk_invoice VALUES ($id, '$invoiceStatus')");
		}
		foreach ($audit as $action) {
			$this->pdo->exec("INSERT INTO rechnungswerk_audit VALUES ($id, $id, 'invoice', '$action')");
		}
	}

	/** @return array<string, array{string, string, ?string, list<string>, ?string}> */
	public static function occurrences(): array {
		return [
			'draft nobody committed' => ['commit', 'commit_failed', 'draft', [], 'commit_failed'],
			'committed by hand' => ['commit', 'commit_failed', 'committed', ['commit'], null],
			'committed by hand but still unsent' => ['commit_send', 'commit_failed', 'committed', ['commit'], 'send_failed'],
			'committed and sent by hand' => ['commit_send', 'commit_failed', 'committed', ['commit', 'send'], null],
			'unsent' => ['commit_send', 'send_failed', 'committed', ['commit'], 'send_failed'],
			'sent by hand' => ['commit_send', 'send_failed', 'committed', ['commit', 'send'], null],
			'cancelled' => ['commit_send', 'send_failed', 'cancelled', ['commit'], null],
			'deleted draft' => ['commit_send', 'commit_failed', null, [], null],
			'plain draft' => ['draft', 'created', 'draft', [], null],
			'committed as planned' => ['commit', 'committed', 'committed', ['commit'], null],
			'sent as planned' => ['commit_send', 'sent', 'committed', ['commit', 'send'], null],
		];
	}

	/** @param list<string> $audit */
	#[DataProvider('occurrences')]
	public function testOnlyAnUnfinishedStepIsOpen(string $mode, string $runStatus, ?string $invoiceStatus, array $audit, ?string $expected): void {
		$this->occurrence(1, $mode, $runStatus, $invoiceStatus, ...$audit);

		$this->assertSame($expected === null ? [] : [['id' => 1, 'recurringId' => 1, 'status' => $expected]], $this->mapper()->openFailures([1]));
	}

	public function testOnlyTheAskedSeriesAreSearched(): void {
		$this->occurrence(1, 'commit', 'commit_failed', 'draft');
		$this->occurrence(2, 'commit', 'commit_failed', 'draft');

		$this->assertSame([2], array_column($this->mapper()->openFailures([2, 3]), 'recurringId'));
	}
}
