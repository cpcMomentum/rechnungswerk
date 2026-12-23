/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

const store = vi.hoisted(() => ({ invoices: [] as unknown[], loading: false, fetchAll: vi.fn(async () => {}), markPaid: vi.fn(), markUnpaid: vi.fn(), duplicate: vi.fn() }))
vi.mock('vue-router', () => ({ useRouter: () => ({ push: vi.fn() }) }))
vi.mock('@nextcloud/dialogs', () => ({ showWarning: vi.fn() }))
vi.mock('@/stores/invoiceStore', () => ({ useInvoiceStore: () => store }))
vi.mock('@/stores/settingsStore', () => ({ useSettingsStore: () => ({ settings: { today: '2026-12-23' }, fetch: async () => {} }) }))
vi.mock('@/api/invoices', () => ({ downloadInvoicePdf: vi.fn() }))
vi.mock('@/components/InfoIcon.vue', () => ({ default: { template: '<i />' } }))
vi.mock('@/components/DebitStatusChip.vue', () => ({ default: { template: '<i />' } }))
vi.mock('@/components/AdvancePaymentDialog.vue', () => ({
	default: { name: 'AdvancePaymentDialog', props: ['invoice', 'today', 'error'], emits: ['close', 'confirm'], template: '<div v-if="invoice" class="stub-payment">{{ error }}</div>' },
}))
vi.mock('@/components/ConfirmDialog.vue', () => ({
	default: { name: 'ConfirmDialog', props: ['open', 'name', 'message'], emits: ['close', 'confirm'], template: '<div v-if="open" class="stub-confirm" />' },
}))
vi.mock('@nextcloud/vue/components/NcButton', () => ({ default: { template: '<button><slot /></button>' } }))
vi.mock('@nextcloud/vue/components/NcEmptyContent', () => ({ default: { template: '<div />' } }))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({ default: { props: ['text'], template: '<div class="stub-note">{{ text }}</div>' } }))

import AdvancePaymentDialog from '@/components/AdvancePaymentDialog.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import InvoicesView from './InvoicesView.vue'

const show = async (over: object) => {
	store.invoices = [{ id: 4, number: 'RE-4', status: 'committed', invoiceType: 'invoice', billingKind: null, issueDate: '2026-12-20', dueDate: '2026-12-30', paidAt: null, paymentStatus: 'unpaid', totalCents: 357000, receivedCents: null, ...over }]
	const w = mount(InvoicesView, { global: { directives: { tooltip: () => {} } } })
	await flushPromises()
	await w.find('.rw-paybox').trigger('click')
	await flushPromises()
	return w
}

describe('InvoicesView Zahlungen', () => {
	beforeEach(() => vi.clearAllMocks())

	it('setzt eine gewöhnliche Rechnung mit einem Klick auf bezahlt', async () => {
		const w = await show({})
		expect(store.markPaid).toHaveBeenCalledWith(4)
		expect(w.find('.stub-payment').exists()).toBe(false)
	})

	it('fragt bei einem Abschlag nach dem Betrag und behält den Dialog bei einer Ablehnung', async () => {
		const w = await show({ billingKind: 'partial' })
		expect(store.markPaid).not.toHaveBeenCalled()
		store.markPaid.mockRejectedValueOnce({ message: 'Zu hoch' })
		w.findComponent(AdvancePaymentDialog).vm.$emit('confirm', { date: '2026-12-22', received: '100,00' })
		await flushPromises()
		expect(store.markPaid).toHaveBeenCalledWith(4, '2026-12-22', '100,00')
		expect(w.find('.stub-payment').text()).toBe('Zu hoch')

		w.findComponent(AdvancePaymentDialog).vm.$emit('confirm', { date: '2026-12-22', received: '100,00' })
		await flushPromises()
		expect(w.find('.stub-payment').exists()).toBe(false)
	})

	it('nimmt die Zahlung eines Abschlags erst nach Bestätigung zurück', async () => {
		const w = await show({ billingKind: 'partial', paymentStatus: 'paid', paidAt: '2026-12-22T00:00:00+00:00', receivedCents: 10000 })
		expect(store.markUnpaid).not.toHaveBeenCalled()
		w.findComponent(ConfirmDialog).vm.$emit('confirm')
		await flushPromises()
		expect(store.markUnpaid).toHaveBeenCalledWith(4)
		expect(w.find('.stub-confirm').exists()).toBe(false)
	})
})
