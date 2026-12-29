/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi } from 'vitest'

vi.mock('@/views/InvoicesView.vue', () => ({ default: {} }))
vi.mock('@/views/InvoiceEditorView.vue', () => ({ default: {} }))
vi.mock('@/views/QuotesView.vue', () => ({ default: {} }))
vi.mock('@/views/ReportsView.vue', () => ({ default: {} }))
vi.mock('@/views/ProductsView.vue', () => ({ default: {} }))
vi.mock('@/views/TextSnippetsView.vue', () => ({ default: {} }))
vi.mock('@/views/CustomersView.vue', () => ({ default: {} }))
vi.mock('@/views/MyContactView.vue', () => ({ default: {} }))
vi.mock('@/views/SettingsView.vue', () => ({ default: {} }))
vi.mock('@/views/AuditView.vue', () => ({ default: {} }))
vi.mock('@/views/SepaBatchesView.vue', () => ({ default: {} }))
vi.mock('@/views/OrdersView.vue', () => ({ default: {} }))
vi.mock('@/views/OrderView.vue', () => ({ default: {} }))
vi.mock('@/views/RecurringView.vue', () => ({ default: {} }))
vi.mock('@/views/EInvoiceCheckView.vue', () => ({ default: {} }))

import { router } from './router'

describe('Serienrechnungen-Routen', () => {
	it('registriert Liste, Neue-Serie und Detail mit Hash-Routing', () => {
		expect(router.hasRoute('recurring')).toBe(true)
		expect(router.hasRoute('recurring-new')).toBe(true)
		expect(router.hasRoute('recurring-detail')).toBe(true)
		expect(router.options.history).toBeDefined()
	})

	it('trennt Neuanlage, Ansicht und Bearbeitung eines Auftrags', () => {
		expect(router.resolve('/orders/new').name).toBe('order-new')
		expect(router.resolve('/orders/7').name).toBe('order-detail')
		expect(router.resolve('/orders/7/edit').name).toBe('order-edit')
	})
})
