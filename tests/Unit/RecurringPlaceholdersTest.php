<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTimeImmutable;
use DateTimeZone;
use OCA\Rechnungswerk\Service\RecurringPlaceholders;
use PHPUnit\Framework\TestCase;

class RecurringPlaceholdersTest extends TestCase {

	private function start(): DateTimeImmutable {
		return new DateTimeImmutable('2026-03-01 10:30:00', new DateTimeZone('Europe/Berlin'));
	}

	private function end(): DateTimeImmutable {
		return new DateTimeImmutable('2026-03-31 0:00:00', new DateTimeZone('Europe/Berlin'));
	}

	public function testRenderReplacesKnownPlaceholdersFromThePeriodStart(): void {
		$text = 'Leistung für {leistungsmonat} {jahr}, {quartal}: {zeitraum_von} bis {zeitraum_bis}.';

		$this->assertSame(
			'Leistung für März 2026, 1. Quartal: 01.03.2026 bis 31.03.2026.',
			RecurringPlaceholders::render($text, $this->start(), $this->end()),
		);
	}

	public function testRenderKeepsUmlautsAndLineBreaks(): void {
		$text = "Grüße aus München\nzweite Zeile mit {leistungsmonat} und Größe.";

		$this->assertSame(
			"Grüße aus München\nzweite Zeile mit März und Größe.",
			RecurringPlaceholders::render($text, $this->start(), $this->end()),
		);
	}

	public function testRenderReplacesEachKnownPlaceholderInOnePass(): void {
		$text = '{jahr}-{jahr}-{leistungsmonat}';

		$this->assertSame('2026-2026-März', RecurringPlaceholders::render($text, $this->start(), $this->end()));
	}

	public function testUnknownReturnsEachUnknownPlaceholderOnceInOrder(): void {
		$text = '{foo} und {bar}, noch einmal {foo}; {quistral} bleibt.';

		$this->assertSame(['foo', 'bar', 'quistral'], RecurringPlaceholders::unknown($text));
	}

	public function testUnknownIgnoresKnownAndNonPlaceholderBraces(): void {
		$text = '{jahr} {foo} {Foo} {foo-bar} {123} {} {baz}';

		$this->assertSame(['foo', 'baz'], RecurringPlaceholders::unknown($text));
	}

	public function testRenderLeavesUnknownPlaceholdersUnchanged(): void {
		$text = '{jahr} für {leistungsjahr}';

		$this->assertSame('2026 für {leistungsjahr}', RecurringPlaceholders::render($text, $this->start(), $this->end()));
	}

	public function testTheInvoiceNumberIsFilledOnlyWhenThereIsOne(): void {
		$day = new \DateTime('2026-03-01');
		$this->assertSame('Nr. RE-1', RecurringPlaceholders::render('Nr. {rechnungsnummer}', $day, $day, 'RE-1'));
		$this->assertSame('Nr. {rechnungsnummer}', RecurringPlaceholders::render('Nr. {rechnungsnummer}', $day, $day));
		$this->assertSame(['rechnungsnummer'], RecurringPlaceholders::unknown('{rechnungsnummer}'));
		$this->assertSame([], RecurringPlaceholders::unknown('{rechnungsnummer}', true));
	}
}
