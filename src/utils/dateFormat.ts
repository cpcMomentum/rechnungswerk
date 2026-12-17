/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { getCanonicalLocale } from '@nextcloud/l10n'

/** Calendar day (YYYY-MM-DD) in the Nextcloud language, read as UTC so no time zone shifts the day. */
export function formatIsoDate(iso: string | null): string {
	if (!iso) {
		return '—'
	}
	return new Intl.DateTimeFormat(getCanonicalLocale(), { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' })
		.format(new Date(iso + 'T00:00:00Z'))
}

/** Same formatter as useFormatTime() from @nextcloud/vue, for values in a list. */
export function formatTimestamp(seconds: number): string {
	return new Intl.DateTimeFormat(getCanonicalLocale(), { dateStyle: 'short', timeStyle: 'short' }).format(new Date(seconds * 1000))
}
