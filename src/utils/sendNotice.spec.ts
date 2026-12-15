/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi } from 'vitest'

vi.mock('@nextcloud/l10n', () => ({
	translate: (_app: string, text: string, vars?: Record<string, string | number>) => {
		let out = text
		for (const [key, value] of Object.entries(vars ?? {})) {
			out = out.replace(`{${key}}`, String(value))
		}
		return out
	},
}))

import { sendNotice } from './sendNotice'

describe('sendNotice (#489)', () => {
	it('nennt ohne Anhänge denselben Text wie bisher', () => {
		expect(sendNotice(false, 'kunde@example.org', 0)).toBe('Rechnung an kunde@example.org gesendet.')
		expect(sendNotice(true, 'kunde@example.org', 0)).toBe('Angebot an kunde@example.org gesendet.')
	})

	it('nennt einen einzelnen Anhang im Singular', () => {
		expect(sendNotice(false, 'a@b.de', 1)).toBe('Rechnung mit 1 Anhang an a@b.de gesendet.')
		expect(sendNotice(true, 'a@b.de', 1)).toBe('Angebot mit 1 Anhang an a@b.de gesendet.')
	})

	it('nennt mehrere Anhänge im Plural', () => {
		expect(sendNotice(false, 'a@b.de', 2)).toBe('Rechnung mit 2 Anhängen an a@b.de gesendet.')
		expect(sendNotice(true, 'a@b.de', 3)).toBe('Angebot mit 3 Anhängen an a@b.de gesendet.')
	})
})
