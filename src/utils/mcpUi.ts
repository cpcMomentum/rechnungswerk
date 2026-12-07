/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { getCanonicalLocale, translate as t } from '@nextcloud/l10n'
import { showError, showSuccess } from '@nextcloud/dialogs'

/** Text in die Zwischenablage legen und das Ergebnis melden. */
export async function copyText(text: string): Promise<void> {
	try {
		await navigator.clipboard.writeText(text)
		showSuccess(t('rechnungswerk', 'In die Zwischenablage kopiert'))
	} catch {
		showError(t('rechnungswerk', 'Kopieren nicht möglich, bitte manuell markieren'))
	}
}

export function formatUnixDate(seconds: number | null | undefined): string {
	if (seconds === null || seconds === undefined) {
		return ''
	}

	return new Date(seconds * 1000).toLocaleDateString(getCanonicalLocale(), { day: '2-digit', month: '2-digit', year: 'numeric' })
}
