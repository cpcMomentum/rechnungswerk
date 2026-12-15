/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Erfolgsmeldung für den Kundenversand — nennt zusätzliche Anhänge,
 * wenn welche mitgesendet wurden. Singular und Plural über zwei Keys, weil
 * der l10n-Spec der App kein n() kann.
 */

import { translate as t } from '@nextcloud/l10n'

export function sendNotice(isQuote: boolean, to: string, attachmentCount: number): string {
	if (isQuote) {
		if (attachmentCount === 1) {
			return t('rechnungswerk', 'Angebot mit 1 Anhang an {to} gesendet.', { to })
		}
		if (attachmentCount > 1) {
			return t('rechnungswerk', 'Angebot mit {count} Anhängen an {to} gesendet.', { to, count: attachmentCount })
		}
		return t('rechnungswerk', 'Angebot an {to} gesendet.', { to })
	}
	if (attachmentCount === 1) {
		return t('rechnungswerk', 'Rechnung mit 1 Anhang an {to} gesendet.', { to })
	}
	if (attachmentCount > 1) {
		return t('rechnungswerk', 'Rechnung mit {count} Anhängen an {to} gesendet.', { to, count: attachmentCount })
	}
	return t('rechnungswerk', 'Rechnung an {to} gesendet.', { to })
}
