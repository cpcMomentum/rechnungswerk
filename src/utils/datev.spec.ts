/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it } from 'vitest'
import { canSendToDatev } from './datev'

const base = { status: 'committed', invoiceType: 'invoice', datevStatus: null as string | null, hasUploadMail: true }

describe('canSendToDatev', () => {
	it('offers the resend without a DATEV status', () => {
		expect(canSendToDatev(base)).toBe(true)
	})

	it('offers the resend after a failed send', () => {
		expect(canSendToDatev({ ...base, datevStatus: 'send_failed' })).toBe(true)
	})

	it('offers the resend when the answer needs checking', () => {
		expect(canSendToDatev({ ...base, datevStatus: 'unknown' })).toBe(true)
	})

	it('hides the resend while the confirmation is pending', () => {
		expect(canSendToDatev({ ...base, datevStatus: 'pending' })).toBe(false)
	})

	it('hides the resend once DATEV confirmed', () => {
		expect(canSendToDatev({ ...base, datevStatus: 'confirmed' })).toBe(false)
	})

	it('hides the resend for drafts', () => {
		expect(canSendToDatev({ ...base, status: 'draft' })).toBe(false)
	})

	it('hides the resend for quotes', () => {
		expect(canSendToDatev({ ...base, invoiceType: 'quote' })).toBe(false)
	})

	it('hides the resend without an upload address', () => {
		expect(canSendToDatev({ ...base, hasUploadMail: false })).toBe(false)
	})
})
