/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

vi.mock('@/api/client', () => ({ apiGet: vi.fn(), apiGetPaged: vi.fn(), apiPost: vi.fn(), apiPut: vi.fn(), apiPatch: vi.fn(), apiDelete: vi.fn(), apiUrl: vi.fn() }))

import { companyId } from '@/company'
import type { Invoice, Order } from '@/types/api'
import type { RecurringSeries } from '@/types/recurring'
import { useInvoiceStore } from './invoiceStore'
import { useOrderStore } from './orderStore'
import { useQuoteStore } from './quoteStore'
import { useRecurringStore } from './recurringStore'

describe('lists after a company switch', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
		companyId.value = 3
	})

	it('are empty at once, so nothing of the previous company stands under the new one', () => {
		const [invoices, quotes, recurring, orders] = [useInvoiceStore(), useQuoteStore(), useRecurringStore(), useOrderStore()]
		invoices.invoices = [{ id: 1 } as Invoice]
		quotes.quotes = [{ id: 2 } as Invoice]
		recurring.series = [{ id: 3 } as RecurringSeries]
		orders.orders = [{ id: 4 } as Order]

		companyId.value = 8

		expect([invoices.invoices, quotes.quotes, recurring.series, orders.orders]).toEqual([[], [], [], []])
	})
})
