<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTimeInterface;

final class RecurringPlaceholders {

	private const MONTHS = [
		1 => 'Januar',
		2 => 'Februar',
		3 => 'März',
		4 => 'April',
		5 => 'Mai',
		6 => 'Juni',
		7 => 'Juli',
		8 => 'August',
		9 => 'September',
		10 => 'Oktober',
		11 => 'November',
		12 => 'Dezember',
	];

	private const KNOWN = ['leistungsmonat', 'quartal', 'jahr', 'zeitraum_von', 'zeitraum_bis'];
	private const NUMBER = 'rechnungsnummer';

	/** $number only exists once the invoice is committed; without it {rechnungsnummer} stays as it is. */
	public static function render(string $text, DateTimeInterface $start, DateTimeInterface $end, ?string $number = null): string {
		return (string)preg_replace_callback(
			'/\{([a-z_]+)\}/',
			static fn (array $matches): string => self::value($matches[1], $start, $end, $number) ?? $matches[0],
			$text,
		);
	}

	/** @return list<string> */
	public static function unknown(string $text, bool $inMail = false): array {
		preg_match_all('/\{([a-z_]+)\}/', $text, $matches);
		$unknown = [];
		foreach ($matches[1] as $name) {
			if (!in_array($name, self::KNOWN, true) && !($inMail && $name === self::NUMBER) && !in_array($name, $unknown, true)) {
				$unknown[] = $name;
			}
		}
		return $unknown;
	}

	private static function value(string $name, DateTimeInterface $start, DateTimeInterface $end, ?string $number): ?string {
		return match ($name) {
			'leistungsmonat' => self::MONTHS[(int)$start->format('n')],
			'quartal' => (intdiv((int)$start->format('n') - 1, 3) + 1) . '. Quartal',
			'jahr' => $start->format('Y'),
			'zeitraum_von' => $start->format('d.m.Y'),
			'zeitraum_bis' => $end->format('d.m.Y'),
			self::NUMBER => $number,
			default => null,
		};
	}
}
