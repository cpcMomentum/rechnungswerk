/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { InvoiceDetail } from '@/types/api'

export type RecurringStatus = 'active' | 'paused' | 'ended'
export type RecurringMode = 'draft' | 'commit' | 'commit_send'
export type RecurringBillingMode = 'advance' | 'arrears'
export type RecurringEndType = 'none' | 'count' | 'date'

export interface RecurringSchedule {
	intervalMonths: number
	anchorDay: number
	startDate: string
	billingMode: RecurringBillingMode
	endType: RecurringEndType
	endCount?: number | null
	endDate?: string | null
	mode: RecurringMode
	mailSubject?: string | null
	mailBody?: string | null
}

export interface RecurringPreview {
	dates: string[]
}

export interface RecurringSeries extends RecurringSchedule {
	id: number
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
}
