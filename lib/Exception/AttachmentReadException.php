<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Exception;

/**
 * Ein Anhang war beim Kundenversand nicht lesbar. Es wird nichts
 * versendet (fail closed): eine Mail ohne die erwarteten Anhänge wäre
 * still falsch.
 */
class AttachmentReadException extends CodedException {
}