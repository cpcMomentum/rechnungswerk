/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { InvoiceInput } from '@/api/invoices'
import type { RecurringPreview, RecurringRun, RecurringSchedule, RecurringSeries } from '@/types/recurring'
import { apiDelete, apiGet, apiPatch, apiPost } from './client'
import { companyGet, forCompany } from '@/company'

export interface RecurringQuery {
	status?: string
	customerId?: number
	limit?: number
	offset?: number
}

export interface RecurringRunsQuery {
	limit?: number
	offset?: number
}

export type RecurringInput = InvoiceInput & RecurringSchedule & {
	name: string
	fromInvoiceId?: number | null
	catchUp?: boolean
}

export type RecurringUpdateInput = Partial<RecurringInput>

export const listRecurring = (query: RecurringQuery = {}): Promise<RecurringSeries[]> => {
	const params = new URLSearchParams()
	for (const key of ['status', 'customerId', 'limit', 'offset'] as const) {
		const value = query[key]
		if (value !== undefined && value !== null && value !== '') {
			params.set(key, String(value))
		}
	}
	const suffix = params.size > 0 ? `?${params.toString()}` : ''
	return companyGet<RecurringSeries[]>(`/recurring${suffix}`)
}

export const getRecurring = (id: number): Promise<RecurringSeries> =>
	apiGet<RecurringSeries>(`/recurring/${id}`)

export const createRecurring = (data: RecurringInput, idempotencyKey?: string): Promise<RecurringSeries> => {
	const config = idempotencyKey
		? { headers: { 'Idempotency-Key': idempotencyKey } }
		: undefined
	return apiPost<RecurringSeries, { data: RecurringInput }>('/recurring', { data: forCompany(data) }, config)
}

export const updateRecurring = (id: number, data: RecurringUpdateInput): Promise<RecurringSeries> =>
	apiPatch<RecurringSeries, { data: RecurringUpdateInput }>(`/recurring/${id}`, { data })

export const deleteRecurring = (id: number): Promise<void> =>
	apiDelete<void>(`/recurring/${id}`)

export const pauseRecurring = (id: number): Promise<RecurringSeries> =>
	apiPost<RecurringSeries, Record<string, never>>(`/recurring/${id}/pause`, {})

export const resumeRecurring = (id: number, catchUp: boolean): Promise<RecurringSeries> =>
	apiPost<RecurringSeries, { data: { catchUp: boolean } }>(`/recurring/${id}/resume`, { data: { catchUp } })

export const endRecurring = (id: number): Promise<RecurringSeries> =>
	apiPost<RecurringSeries, Record<string, never>>(`/recurring/${id}/end`, {})

export const previewRecurring = (id: number): Promise<RecurringPreview> =>
	apiGet<RecurringPreview>(`/recurring/${id}/preview`)

export const listRecurringRuns = (id: number, query: RecurringRunsQuery = {}): Promise<RecurringRun[]> => {
	const params = new URLSearchParams()
	for (const key of ['limit', 'offset'] as const) {
		const value = query[key]
		if (value !== undefined && value !== null) {
			params.set(key, String(value))
		}
	}
	const suffix = params.size > 0 ? `?${params.toString()}` : ''
	return apiGet<RecurringRun[]>(`/recurring/${id}/runs${suffix}`)
}
