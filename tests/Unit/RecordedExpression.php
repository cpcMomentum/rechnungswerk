<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCP\DB\QueryBuilder\ICompositeExpression;
use Stringable;

/** A composite expression that remembers how it would read in SQL. */
final class RecordedExpression implements ICompositeExpression, Stringable {

	public function __construct(private readonly string $text) {
	}

	public function addMultiple(array $parts = []): ICompositeExpression {
		return $this;
	}

	public function add($part): ICompositeExpression {
		return $this;
	}

	public function count(): int {
		return 1;
	}

	public function getType(): string {
		return 'OR';
	}

	public function __toString(): string {
		return $this->text;
	}
}
