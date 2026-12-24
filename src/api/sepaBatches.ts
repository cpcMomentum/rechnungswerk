/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { apiGet, apiPost, apiUrl } from './client'
import { companyGet, forCompany } from '@/company'

export type DebitScheme = 'CORE' | 'B2B'

export interface DueDebit {
	invoiceId: number
	number: string | null
	recipientName: string | null
	totalCents: number
	dueDate: string | null
	collectionDate: string
	scheme: DebitScheme | null
	sequenceType: 'RCUR' | 'OOFF' | 'FNAL' | null
	mandateId: number | null
	mandateReference: string | null
	problem: { code: string, message: string } | null
}

export interface DueDebits {
	until: string
	earliestCollection: string
	blocking: string[]
	items: DueDebit[]
}

export interface SepaBatch {
	id: number
	msgId: string
	scheme: DebitScheme
	status: 'created' | 'submitted' | 'discarded'
	txCount: number
	totalCents: number
	collectionDateMin: string | null
	collectionDateMax: string | null
	createdAt: number
	createdBy: string
	submittedAt: number | null
	submittedBy: string | null
	discardedAt: number | null
	discardedBy: string | null
	createdByName?: string | null
	submittedByName?: string | null
	discardedByName?: string | null
}

export interface SepaBatchItem {
	id: number
	invoiceId: number
	invoiceNumber: string | null
	mandateReference: string
	debtorName: string | null
	amountCents: number
	sequenceType: string
	collectionDate: string
	mandateUsable: boolean
	status: 'included' | 'returned'
	returnReason: string | null
	returnedAt: number | null
	returnedBy: string | null
}

export interface SkippedDebit {
	invoiceId: number
	number: string | null
	code: string
	message: string
}

export const fetchDueDebits = (until = ''): Promise<DueDebits> =>
	companyGet<DueDebits>('/direct-debits/due' + (until !== '' ? `?until=${encodeURIComponent(until)}` : ''))

export const listSepaBatches = (): Promise<SepaBatch[]> => companyGet<SepaBatch[]>('/sepa-batches')

export const getSepaBatch = (id: number): Promise<SepaBatch & { items: SepaBatchItem[] }> =>
	apiGet<SepaBatch & { items: SepaBatchItem[] }>(`/sepa-batches/${id}`)

export const createSepaBatch = (invoiceIds: number[], scheme: DebitScheme): Promise<{ batch: SepaBatch, skipped: SkippedDebit[] }> =>
	apiPost<{ batch: SepaBatch, skipped: SkippedDebit[] }, { data: { invoiceIds: number[], scheme: DebitScheme } }>('/sepa-batches', { data: forCompany({ invoiceIds, scheme }) })

export const submitSepaBatch = (id: number): Promise<{ batch: SepaBatch, warnings: { revokedMandates?: string[] } | [] }> =>
	apiPost<{ batch: SepaBatch, warnings: { revokedMandates?: string[] } | [] }, Record<string, never>>(`/sepa-batches/${id}/submit`, {})

export const discardSepaBatch = (id: number): Promise<{ batch: SepaBatch }> =>
	apiPost<{ batch: SepaBatch }, Record<string, never>>(`/sepa-batches/${id}/discard`, {})

/** Same transient-anchor download as the invoice PDF: the server answers with Content-Disposition: attachment. */
export const downloadSepaBatch = (id: number): void => {
	const a = document.createElement('a')
	a.href = apiUrl(`/sepa-batches/${id}/xml`)
	a.download = ''
	a.rel = 'noopener'
	a.style.display = 'none'
	document.body.appendChild(a)
	a.click()
	a.remove()
}

export interface DebitReturnResult {
	invoiceId: number
	number: string | null
	debitStatus: 'returned'
	paymentCleared: boolean
	cancelled: boolean
}

export const recordDebitReturn = (invoiceId: number, reason: string): Promise<DebitReturnResult> =>
	apiPost<DebitReturnResult, { data: { reason: string | null } }>(
		`/invoices/${invoiceId}/debit-return`,
{ data: { reason: reason.trim() === '' ? null : reason.trim() } }
)
