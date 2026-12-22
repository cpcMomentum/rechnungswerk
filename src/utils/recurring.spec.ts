/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it } from 'vitest'
import type { RecurringSchedule, RecurringSeries } from '@/types/recurring'
import { makeRecurringInput, scheduleFromSeries } from './recurring'

const schedule: RecurringSchedule = {
	intervalMonths: 3,
	anchorDay: 31,
	startDate: '2027-01-31',
	billingMode: 'arrears',
	endType: 'date',
	endCount: 12,
	endDate: '2027-12-31',
	mode: 'draft',
	mailSubject: ' Miete ',
	mailBody: '',
}

describe('recurring editor payload', () => {
	it('übernimmt Vorlage und Zeitplan in einen API-konformen Datensatz', () => {
		const input = makeRecurringInput({ recipientName: 'Kunde' }, 'Miete', schedule, 42)

		expect(input).toMatchObject({
			recipientName: 'Kunde',
name: 'Miete',
intervalMonths: 3,
anchorDay: 31,
			startDate: '2027-01-31',
billingMode: 'arrears',
endType: 'date',
			endCount: null,
endDate: '2027-12-31',
mode: 'draft',
			mailSubject: 'Miete',
mailBody: null,
fromInvoiceId: 42,
		})
	})

	it('lässt Endanzahl nur bei Ende nach Anzahl stehen', () => {
		const input = makeRecurringInput({}, 'Miete', { ...schedule, endType: 'count' })

		expect(input.endCount).toBe(12)
		expect(input.endDate).toBeNull()
	})

	it('kopiert den gespeicherten Zeitplan für den Editor', () => {
		const series = { ...schedule, id: 1, name: 'Miete' } as RecurringSeries

		expect(scheduleFromSeries(series)).toEqual(schedule)
	})
})
