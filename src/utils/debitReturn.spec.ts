/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'

const recordDebitReturn = vi.fn()
vi.mock('@/api/sepaBatches', () => ({ recordDebitReturn: (...a: unknown[]) => recordDebitReturn(...a) }))

import { submitDebitReturn } from './debitReturn'

describe('submitDebitReturn', () => {
	beforeEach(() => {
		recordDebitReturn.mockReset()
	})

	it('meldet eine erfasste Rücklastschrift und eine zurückgenommene Zahlung', async () => {
		recordDebitReturn.mockResolvedValue({ invoiceId: 7, number: 'RE-7', debitStatus: 'returned', paymentCleared: true, cancelled: false })

		const notice = await submitDebitReturn(7, 'RE-7', ' AC04 ')

		expect(recordDebitReturn).toHaveBeenCalledWith(7, ' AC04 ')
		expect(notice).toContain('RE-7')
		expect(notice).toContain('Zahlungseingang ist zurückgenommen')
	})

	it('meldet ohne Zahlung nur die Fälligkeit', async () => {
		recordDebitReturn.mockResolvedValue({ invoiceId: 7, number: 'RE-7', debitStatus: 'returned', paymentCleared: false, cancelled: false })

		expect(await submitDebitReturn(7, 'RE-7', '')).toContain('wieder fällig')
	})

	it('sagt bei einer stornierten Rechnung, dass die Zahlung stehen bleibt', async () => {
		recordDebitReturn.mockResolvedValue({ invoiceId: 7, number: 'RE-7', debitStatus: 'returned', paymentCleared: false, cancelled: true })

		const notice = await submitDebitReturn(7, 'RE-7', '')

		expect(notice).toContain('storniert')
		expect(notice).not.toContain('wieder fällig')
	})

	it('reicht Fehler des Servers weiter', async () => {
		recordDebitReturn.mockRejectedValue({ status: 400, message: 'Steuerzeichen' })

		let caught: unknown = null
		try {
			await submitDebitReturn(7, 'RE-7', 'x')
		} catch (e) {
			caught = e
		}
		expect(caught).toEqual({ status: 400, message: 'Steuerzeichen' })
	})
})
