/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { InvoiceDetail } from '@/types/api'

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
	/** Leistungszeitraum je Termin; null = Vorgabe 'calendar'. */
	periodType: RecurringPeriodType | null
	endType: RecurringEndType
	endCount?: number | null
	endDate?: string | null
	mode: RecurringMode
	mailSubject?: string | null
	mailBody?: string | null
}

/** Ein geplanter Termin mit seinem Leistungszeitraum. */
export interface RecurringPreviewPeriod {
	date: string
	start: string
	end: string
}

export interface RecurringPreview {
	dates: string[]
	periods: RecurringPreviewPeriod[]
}

export type RecurringRunStatus = 'created' | 'committed' | 'commit_failed' | 'sending' | 'sent' | 'send_failed'

/** Die Rechnung eines Laufs, gekürzt wie sie der runs-Endpunkt liefert. */
export interface RecurringRunInvoice {
	id: number
	number: string | null
	status: string
	totalCents: number
}

/** Ein geplanter oder erzeugter Termin einer Serie (GET /recurring/{id}/runs). */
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
	invoice: RecurringRunInvoice | null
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
	/** Nur in Antworten auf Anlegen und Ändern: Platzhalter der Vorlage ohne Zuordnung. */
	unknownPlaceholders?: string[]
}
