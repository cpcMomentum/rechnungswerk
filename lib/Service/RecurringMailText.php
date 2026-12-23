<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTimeImmutable;

/** Subject and body of an automatic mail; German like the document itself, without own texts worded like the send dialog. */
final class RecurringMailText {

	public const DEFAULT_SUBJECT = 'Rechnung {rechnungsnummer}';
	private const DEFAULT_OPENING = "Guten Tag,\n\nanbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).";

	/**
	 * @param array<string, mixed> $invoice as presented by InvoiceService
	 * @return array{subject: string, body: string}
	 */
	public static function render(?string $subject, ?string $body, array $invoice): array {
		$render = static fn (string $text): string => RecurringPlaceholders::render(
			$text,
			new DateTimeImmutable((string)$invoice['performancePeriodStart']),
			new DateTimeImmutable((string)$invoice['performancePeriodEnd']),
			(string)$invoice['number'],
		);
		return [
			'subject' => $render($subject ?? self::DEFAULT_SUBJECT),
			'body' => $body !== null ? $render($body) : self::defaultBody($invoice),
		];
	}

	/** @param array<string, mixed> $invoice */
	private static function defaultBody(array $invoice): string {
		$opening = trim((string)($invoice['greeting'] ?? ''));
		$closing = trim((string)($invoice['extraText'] ?? ''));
		return implode("\n\n", array_filter([$opening !== '' ? $opening : self::DEFAULT_OPENING, $closing], static fn (string $part): bool => $part !== ''));
	}
}
