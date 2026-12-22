<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service\EInvoice;

/**
 * Exact conversion of XML decimal strings ("238.00") without floats:
 * amounts to integer cents, percentages to basis points.
 */
final class Decimal {
	private const PATTERN = '/^([+-]?)(?=\.?\d)(\d{0,12})(?:\.(\d{0,20}))?$/';

	private function __construct() {
	}

	public static function toCents(?string $raw): ?int {
		return self::toScaled($raw, 2);
	}

	public static function toBasisPoints(?string $raw): ?int {
		return self::toScaled($raw, 2);
	}

	/** Canonical form without superfluous zeros, e.g. "2.0000" → "2", "-1.50" → "-1.5". */
	public static function normalize(?string $raw): ?string {
		$parts = self::parse($raw);
		if ($parts === null) {
			return null;
		}
		[$sign, $int, $fraction] = $parts;
		$int = ltrim($int, '0');
		$fraction = rtrim($fraction, '0');
		$value = ($int === '' ? '0' : $int) . ($fraction === '' ? '' : '.' . $fraction);
		return ($sign === '-' && $value !== '0') ? '-' . $value : $value;
	}

	public static function fractionDigits(?string $raw): ?int {
		$parts = self::parse($raw);
		return $parts === null ? null : strlen($parts[2]);
	}

	private static function toScaled(?string $raw, int $scale): ?int {
		$parts = self::parse($raw);
		if ($parts === null) {
			return null;
		}
		[$sign, $int, $fraction] = $parts;
		if (strlen($fraction) > $scale && trim(substr($fraction, $scale), '0') !== '') {
			return null;
		}
		$value = (int)$int * (10 ** $scale) + (int)str_pad(substr($fraction, 0, $scale), $scale, '0');
		return $sign === '-' ? -$value : $value;
	}

	/** @return array{0: string, 1: string, 2: string}|null */
	private static function parse(?string $raw): ?array {
		if ($raw === null || preg_match(self::PATTERN, trim($raw), $m) !== 1) {
			return null;
		}
		return [$m[1], $m[2], $m[3] ?? ''];
	}
}
