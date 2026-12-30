/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { InvoiceDetail, InvoiceStatus } from '@/types/api'

export type RecurringStatus = 'active' | 'paused' | 'ended'
export type RecurringMode = 'draft' | 'commit' | 'commit_send'
export type RecurringBillingMode = 'advance' | 'arrears'
export type RecurringPeriodType = 'calendar' | 'from_run'
export type RecurringEndType = 'none' | 'count' | 'date'

export interface RecurringSchedule {
	intervalMonths: number
	anchorDay: number
	startDate: string
	billingMode: RecurringBillingMode
	periodType: RecurringPeriodType | null
	endType: RecurringEndType
	endCount?: number | null
	endDate?: string | null
	mode: RecurringMode
	mailSubject?: string | null
	mailBody?: string | null
}

export interface RecurringPreviewPeriod {
	date: string
	start: string
	end: string
}

export interface RecurringPreview {
	dates: string[]
	periods: RecurringPreviewPeriod[]
}

export type RecurringRunStatus = 'created' | 'committing' | 'committed' | 'commit_failed' | 'sending' | 'sent' | 'send_failed'

export interface RecurringRunInvoice {
	id: number
	number: string | null
	status: InvoiceStatus
	totalCents: number
}

export interface RecurringRun {
	id: number
	recurringId: number
	runDate: string | null
	occurrenceIndex: number
	catchUp: boolean
	invoiceId: number | null
	status: RecurringRunStatus
	statusAt: string | null
	errorCode: string | null
	/** The step a person still has to do for this invoice. */
	openFailure: 'commit_failed' | 'send_failed' | null
	invoice: RecurringRunInvoice | null
}

export interface RecurringSeries extends RecurringSchedule {
	id: number
	companyId?: number | null
	name: string
	templateId: number
	customerId: number | null
	endCount: number | null
	endDate: string | null
	nextIndex: number
	nextRunDate: string | null
	mailSubject: string | null
	mailBody: string | null
	status: RecurringStatus
	pauseReason: 'manual' | 'owner_no_access' | null
	lastErrorCode: string | null
	lastErrorAt: string | null
	createdAt: string | null
	updatedAt: string | null
	template: InvoiceDetail
	preview?: RecurringPreview
	/** Only in the list. */
	openFailure?: 'commit_failed' | 'send_failed' | null
	/** Only in answers to get, create and update. */
	unknownPlaceholders?: string[]
	/** Only in answers to create and update. */
	warnings?: string[]
}
