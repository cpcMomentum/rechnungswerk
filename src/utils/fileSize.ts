/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Dateigrößen-Anzeige: Einheitsschritte à 1024, Zahlenformat in der NC-Locale.
 */

import { getCanonicalLocale } from '@nextcloud/l10n'

const UNITS = ['B', 'kB', 'MB', 'GB', 'TB'] as const

export function formatFileSize(bytes: number): string {
	if (!Number.isFinite(bytes) || bytes <= 0) {
		return `0 ${UNITS[0]}`
	}
	let value = bytes
	let unit = 0
	while (value >= 1024 && unit < UNITS.length - 1) {
		value /= 1024
		unit++
	}
	const formatted = new Intl.NumberFormat(getCanonicalLocale(), {
		maximumFractionDigits: unit === 0 ? 0 : 1,
	}).format(value)
	return `${formatted} ${UNITS[unit]}`
}
