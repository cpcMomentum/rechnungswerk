/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi } from 'vitest'

vi.mock('@nextcloud/l10n', () => ({
	getCanonicalLocale: () => 'de-DE',
}))

import { formatFileSize } from './fileSize'

describe('formatFileSize (#489)', () => {
	it('zeigt Bytes ohne Einheitsschritt', () => {
		expect(formatFileSize(0)).toBe('0 B')
		expect(formatFileSize(512)).toBe('512 B')
		// Deutsche Gruppierung: Tausendertrennzeichen ist der Punkt.
		expect(formatFileSize(1023)).toBe('1.023 B')
	})

	it('wechselt zu kB und MB mit deutschem Komma', () => {
		expect(formatFileSize(1024)).toBe('1 kB')
		expect(formatFileSize(1536)).toBe('1,5 kB')
		expect(formatFileSize(183422)).toBe('179,1 kB')
		expect(formatFileSize(10485760)).toBe('10 MB')
		expect(formatFileSize(20971520)).toBe('20 MB')
	})

	it('geht mit ungültigen Eingaben behutsam um', () => {
		expect(formatFileSize(Number.NaN)).toBe('0 B')
		expect(formatFileSize(-5)).toBe('0 B')
		expect(formatFileSize(Number.POSITIVE_INFINITY)).toBe('0 B')
	})
})
