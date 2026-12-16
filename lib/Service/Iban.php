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
		$rearranged = substr($iban, 4) . substr($iban, 0, 4);
		$remainder = 0;
		foreach (str_split($rearranged) as $ch) {
			$digits = ctype_alpha($ch) ? (string)(ord($ch) - 55) : $ch;
			foreach (str_split($digits) as $d) {
				$remainder = ($remainder * 10 + (int)$d) % 97;
			}
		}
		return $remainder === 1;
	}

	public static function isSepa(string $iban): bool {
		return in_array(substr(self::normalize($iban), 0, 2), self::SEPA_COUNTRIES, true);
	}

	public static function mask(string $iban): string {
		$iban = self::normalize($iban);
		return substr($iban, 0, 4) . ' •••• ' . substr($iban, -4);
	}

	public static function isValidBic(string $bic): bool {
		return preg_match('/^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/', self::normalizeBic($bic)) === 1;
	}

	public static function normalizeBic(string $bic): string {
		return strtoupper(str_replace(' ', '', trim($bic)));
	}
}
