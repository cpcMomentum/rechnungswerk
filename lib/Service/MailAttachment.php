<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

/**
 * Ein Anhang für den Kundenversand jenseits des Beleg-PDF.
 * Wertklasse aus Name, MIME-Typ und Inhalt; der MailService hängt jeden
 * Eintrag in beiden Transports einzeln an.
 */
final class MailAttachment {

	public function __construct(
		public readonly string $name,
		public readonly string $mime,
		public readonly string $content,
	) {
	}
}