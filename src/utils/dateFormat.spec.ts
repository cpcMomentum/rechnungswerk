/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi } from 'vitest'

const locale = vi.fn(() => 'de-DE')
vi.mock('@nextcloud/l10n', () => ({ getCanonicalLocale: () => locale() }))

import { formatIsoDate, formatTimestamp } from './dateFormat'

describe('dateFormat', () => {
	it('formatiert ein Kalenderdatum in der Nextcloud-Sprache ohne Zeitzonenverschiebung', () => {
		expect(formatIsoDate('2026-12-30')).toBe('30.12.2026')
		locale.mockReturnValue('en-US')
		expect(formatIsoDate('2026-12-30')).toBe('12/30/2026')
	})

	it('zeigt für fehlende Daten einen Strich', () => {
		expect(formatIsoDate(null)).toBe('—')
		expect(formatIsoDate('')).toBe('—')
	})

	it('formatiert Unix-Sekunden mit Uhrzeit', () => {
		locale.mockReturnValue('de-DE')
		expect(formatTimestamp(Date.UTC(2026, 11, 16, 12, 0, 0) / 1000)).toMatch(/16\.12\.26|16\.12\.2026/)
	})
})
