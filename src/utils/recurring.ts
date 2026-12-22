/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { InvoiceInput } from '@/api/invoices'
import type { RecurringInput } from '@/api/recurring'
import type { RecurringSchedule, RecurringSeries } from '@/types/recurring'

/** Build the shared UI/API payload without changing the invoice header shape. */
export function makeRecurringInput(
	document: InvoiceInput,
	name: string,
	schedule: RecurringSchedule,
	fromInvoiceId: number | null = null,
	catchUp = false,
): RecurringInput {
	return {
		...document,
		name,
		intervalMonths: schedule.intervalMonths,
		anchorDay: schedule.anchorDay,
		startDate: schedule.startDate,
		billingMode: schedule.billingMode,
		periodType: schedule.periodType ?? 'calendar',
		endType: schedule.endType,
		endCount: schedule.endType === 'count' ? schedule.endCount ?? null : null,
		endDate: schedule.endType === 'date' ? schedule.endDate ?? null : null,
		mode: schedule.mode,
		mailSubject: schedule.mailSubject?.trim() || null,
		mailBody: schedule.mailBody ? schedule.mailBody : null,
		fromInvoiceId,
		catchUp,
	}
}

export function scheduleFromSeries(series: RecurringSeries): RecurringSchedule {
	return {
		intervalMonths: series.intervalMonths,
		anchorDay: series.anchorDay,
		startDate: series.startDate,
		billingMode: series.billingMode,
		periodType: series.periodType ?? 'calendar',
		endType: series.endType,
		endCount: series.endCount,
		endDate: series.endDate,
		mode: series.mode,
		mailSubject: series.mailSubject,
		mailBody: series.mailBody,
	}
}
