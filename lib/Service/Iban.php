<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

/** IBAN and BIC rules shared by customer master data and SEPA mandates. */
final class Iban {

	/** IBAN country codes of the SEPA schemes, EPC409-09 v8.0 (24.12.2025). */
	public const SEPA_COUNTRIES = [
		'AD', 'AL', 'AT', 'BE', 'BG', 'CH', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR',
		'GB', 'GI', 'GR', 'HR', 'HU', 'IE', 'IS', 'IT', 'LI', 'LT', 'LU', 'LV', 'MC', 'MD',
		'ME', 'MK', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'RS', 'SE', 'SI', 'SK', 'SM', 'VA',
	];

	private function __construct() {
	}

	public static function normalize(string $iban): string {
		return strtoupper(str_replace([' ', '-'], '', trim($iban)));
	}

	/** ISO 13616: structure plus ISO 7064 mod-97 checksum. */
	public static function isValid(string $iban): bool {
		$iban = self::normalize($iban);
		if (!preg_match('/^[A-Z]{2}\d{2}[A-Z0-9]{1,30}$/', $iban) || strlen($iban) > 34) {
			return false;
		}
		return self::mod97(substr($iban, 4) . substr($iban, 0, 4)) === 1;
	}

	public static function isSepa(string $iban): bool {
		return in_array(substr(self::normalize($iban), 0, 2), self::SEPA_COUNTRIES, true);
	}

	public static function mask(string $iban): string {
		$iban = self::normalize($iban);
		return substr($iban, 0, 4) . ' •••• ' . substr($iban, -4);
	}

	/** For documents that leave the house (e-invoice BT-91): plain ASCII, same length, first and last four kept. */
	public static function maskForDocument(string $iban): string {
		$iban = self::normalize($iban);
		return substr($iban, 0, 4) . str_repeat('X', max(0, strlen($iban) - 8)) . substr($iban, -4);
	}

	public static function normalizeCreditorId(string $id): string {
		return strtoupper((string)preg_replace('/\s+/', '', trim($id)));
	}

	/** SEPA creditor id (EPC262-08): MOD 97-10 without the business code at positions 5 to 7. */
	public static function isValidCreditorId(string $id): bool {
		$id = self::normalizeCreditorId($id);
		if (strlen($id) > 35 || !preg_match('/^[A-Z]{2}\d{2}[A-Z0-9]{3}[A-Z0-9]{1,28}$/', $id)) {
			return false;
		}
		if (str_starts_with($id, 'DE') && preg_match('/^DE\d{2}[A-Z0-9]{3}\d{11}$/', $id) !== 1) {
			return false;
		}
		return self::mod97(substr($id, 7) . substr($id, 0, 4)) === 1;
	}

	public static function isValidBic(string $bic): bool {
		return preg_match('/^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/', self::normalizeBic($bic)) === 1;
	}

	/** ISO 7064 MOD 97-10 remainder; letters count as A=10 … Z=35, computed piecewise to stay in int range. */
	private static function mod97(string $value): int {
		$remainder = 0;
		foreach (str_split($value) as $ch) {
			$digits = ctype_alpha($ch) ? (string)(ord($ch) - 55) : $ch;
			foreach (str_split($digits) as $d) {
				$remainder = ($remainder * 10 + (int)$d) % 97;
			}
		}
		return $remainder;
	}

	public static function normalizeBic(string $bic): string {
		return strtoupper(str_replace(' ', '', trim($bic)));
	}
}
