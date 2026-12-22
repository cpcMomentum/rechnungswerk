<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Exception\ValidationException;
use OCP\IL10N;

/** limit/offset aus der Anfrage; ohne beide bleibt eine Liste der ganze Bestand. */
final class ListPaging {

	public const LIMIT_MAX = 500;

	/**
	 * @param array<string, mixed> $query Rohwerte; leere, fehlende und Array-Werte zählen nicht
	 * @return array{limit?: int, offset?: int}
	 * @throws ValidationException
	 */
	public static function parse(array $query, IL10N $l10n): array {
		$paging = [];
		foreach (['limit' => 1, 'offset' => 0] as $key => $min) {
			if (!isset($query[$key]) || !is_scalar($query[$key]) || trim((string)$query[$key]) === '') {
				continue;
			}
			$raw = trim((string)$query[$key]);
			if (!ctype_digit($raw) || (int)$raw < $min) {
				throw new ValidationException($l10n->t('"%1$s" ist keine gültige Angabe für %2$s. Erwartet wird eine ganze Zahl ab %3$s.', [$raw, $key, (string)$min]));
			}
			$paging[$key] = (int)$raw;
		}
		if ($paging !== []) {
			$paging['limit'] = min($paging['limit'] ?? self::LIMIT_MAX, self::LIMIT_MAX);
		}
		return $paging;
	}
}
