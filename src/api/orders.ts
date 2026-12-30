/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { InvoiceDetail, Order, OrderDetail } from '@/types/api'
import type { InvoiceInput } from '@/api/invoices'
import { apiDelete, apiGet, apiPatch, apiPost } from './client'
import { companyGet, forCompany } from '@/company'

export interface AdvanceInput {
	label: string
	/** Net amount in euro as typed; the server parses and checks it. */
	netInput: string
}

export const listOrders = (): Promise<Order[]> =>
	companyGet<Order[]>('/orders')

export const getOrder = (id: number): Promise<OrderDetail> =>
	apiGet<OrderDetail>(`/orders/${id}`)

export const createOrder = (data: InvoiceInput | { quoteId: number, orderTitle: string }): Promise<OrderDetail> =>
	apiPost<OrderDetail>('/orders', { data: forCompany(data) })

export const updateOrder = (id: number, data: InvoiceInput): Promise<OrderDetail> =>
	apiPatch<OrderDetail>(`/orders/${id}`, { data })

export const deleteOrder = (id: number): Promise<void> =>
	apiDelete(`/orders/${id}`)

export const createFinal = (id: number): Promise<InvoiceDetail> =>
	apiPost<InvoiceDetail>(`/orders/${id}/final`, {})

export const createAdvance = (id: number, data: AdvanceInput): Promise<InvoiceDetail> =>
	apiPost<InvoiceDetail>(`/orders/${id}/advances`, { data })
