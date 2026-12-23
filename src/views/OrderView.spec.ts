/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

const m = vi.hoisted(() => ({
	push: vi.fn(),
	get: vi.fn(),
	list: vi.fn(),
	advance: vi.fn(),
	remove: vi.fn(),
	pay: vi.fn(),
	unpay: vi.fn(),
	cancel: vi.fn(),
	warn: vi.fn(),
	permission: { info: { canEdit: true } },
	enabled: { value: true },
}))
vi.mock('vue-router', () => ({ useRouter: () => ({ push: m.push }) }))
vi.mock('@nextcloud/dialogs', () => ({ showWarning: m.warn }))
vi.mock('@/api/orders', () => ({ listOrders: m.list, getOrder: m.get, createAdvance: m.advance, deleteOrder: m.remove }))
vi.mock('@/api/invoices', () => ({ markInvoicePaid: m.pay, markInvoiceUnpaid: m.unpay, cancelInvoice: m.cancel }))
vi.mock('@/stores/permissionStore', () => ({ usePermissionStore: () => m.permission }))
vi.mock('@/stores/settingsStore', () => ({ useSettingsStore: () => ({ settings: { today: '2026-12-23' }, fetch: async () => {} }) }))
vi.mock('@/werkplusFeatures', () => ({ progressInvoicesEnabled: () => m.enabled.value }))
vi.mock('@/components/WerkPlusUnlockLink.vue', () => ({ default: { template: '<a class="stub-unlock" />' } }))
vi.mock('@/components/AuditTrail.vue', () => ({ default: { template: '<div />' } }))
vi.mock('@/components/AdvanceDialog.vue', () => ({
	default: { name: 'AdvanceDialog', props: ['open', 'orderNetCents', 'remainingCents', 'error'], emits: ['close', 'confirm'], template: '<div v-if="open" class="stub-advance">{{ error }}</div>' },
}))
vi.mock('@/components/AdvancePaymentDialog.vue', () => ({
	default: { name: 'AdvancePaymentDialog', props: ['invoice', 'today', 'error'], emits: ['close', 'confirm'], template: '<div v-if="invoice" class="stub-payment">{{ error }}</div>' },
}))
vi.mock('@/components/ConfirmDialog.vue', () => ({
	default: {
		name: 'ConfirmDialog',
		props: ['open', 'name', 'message', 'confirmLabel'],
		emits: ['close', 'confirm'],
		template: '<div v-if="open" class="stub-confirm"><h3>{{ name }}</h3><slot /><button class="stub-ok" @click="$emit(\'confirm\')" /></div>',
	},
}))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: { name: 'NcNoteCard', props: ['text', 'type'], template: '<div class="stub-note"><slot />{{ text }}<slot name="actions" /></div>' },
}))
vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: { name: 'NcButton', props: ['variant', 'disabled'], emits: ['click'], template: '<button class="stub-button" :disabled="disabled" @click="$emit(\'click\', $event)"><slot /></button>' },
}))
vi.mock('@nextcloud/vue/components/NcBreadcrumbs', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('@nextcloud/vue/components/NcBreadcrumb', () => ({ default: { props: ['name'], template: '<span>{{ name }}</span>' } }))
vi.mock('@nextcloud/vue/components/NcLoadingIcon', () => ({ default: { template: '<span class="stub-loading" />' } }))
vi.mock('@nextcloud/vue/components/NcEmptyContent', () => ({ default: { props: ['name'], template: '<div class="stub-empty">{{ name }}</div>' } }))

import { createPinia } from 'pinia'
import AdvanceDialog from '@/components/AdvanceDialog.vue'
import AdvancePaymentDialog from '@/components/AdvancePaymentDialog.vue'
import { formatCents } from '@/utils/money'
import OrderView from './OrderView.vue'
import OrdersView from './OrdersView.vue'

const invoice = (over = {}) => ({
	id: 4,
number: 'RE-4',
status: 'committed',
billingKind: 'partial',
issueDate: '2026-12-20',
paidAt: null,
paymentStatus: 'unpaid',
totalCents: 357000,
receivedCents: null,
...over,
})
const order = (over = {}) => ({
	id: 7,
orderTitle: 'Dachausbau',
recipientName: 'Familie Sommer',
orderStatus: 'running',
subtotalCents: 1000000,
invoicedNetCents: 300000,
draftNetCents: 0,
receivedNetCents: 0,
remainingNetCents: 700000,
relatedQuoteId: null,
items: [],
invoices: [invoice()],
...over,
})
const RouterLink = { props: ['to'], template: '<a><slot /></a>' }

async function show(data = order()) {
	m.get.mockResolvedValue(data)
	const w = mount(OrderView, { props: { id: '7' }, global: { stubs: { RouterLink } } })
	await flushPromises()
	return w
}

beforeEach(() => {
	vi.clearAllMocks()
	m.permission.info.canEdit = true
	m.enabled.value = true
})

describe('OrderView', () => {
	it('zeigt die vier Beträge des Auftrags', async () => {
		const w = await show(order({ receivedNetCents: 200000, draftNetCents: 100000, remainingNetCents: 600000 }))
		expect(w.findAll('.rw-kpi__num').map(n => n.text())).toEqual([1000000, 300000, 200000, 700000].map(c => formatCents(c)))
	})

	it('öffnet nach dem Anlegen den Entwurf und behält bei einer Ablehnung den Dialog', async () => {
		const w = await show()
		await w.find('[data-test="advance"]').trigger('click')
		m.advance.mockRejectedValueOnce({ message: 'Rest zu klein' })
		w.findComponent(AdvanceDialog).vm.$emit('confirm', { label: 'A', netInput: '1' })
		await flushPromises()
		expect(w.find('.stub-advance').text()).toBe('Rest zu klein')
		expect(m.push).not.toHaveBeenCalled()

		m.advance.mockResolvedValueOnce({ id: 9, warnings: ['DIRECT_DEBIT_RESET_TO_TRANSFER'] })
		w.findComponent(AdvanceDialog).vm.$emit('confirm', { label: 'A', netInput: '1' })
		await flushPromises()
		expect(m.advance).toHaveBeenLastCalledWith(7, { label: 'A', netInput: '1' })
		expect(m.push).toHaveBeenCalledWith({ name: 'invoice-detail', params: { id: '9' } })
		expect(m.warn).toHaveBeenCalledOnce()
	})

	it('erfasst eine Zahlung mit Betrag und lädt den Auftrag neu', async () => {
		const w = await show()
		await w.find('[data-test="pay"]').trigger('click')
		w.findComponent(AdvancePaymentDialog).vm.$emit('confirm', { date: '2026-12-22', received: '100,00' })
		await flushPromises()
		expect(m.pay).toHaveBeenCalledWith(4, '2026-12-22', '100,00')
		expect(m.get).toHaveBeenCalledTimes(2)
		expect(w.find('.stub-payment').exists()).toBe(false)
	})

	it('bietet bei einer bezahlten Rechnung nur das Zurücknehmen an', async () => {
		const w = await show(order({ invoices: [invoice({ paymentStatus: 'paid', paidAt: '2026-12-22T00:00:00+00:00', receivedCents: 10000 })] }))
		expect(w.find('[data-test="cancel"]').exists()).toBe(false)
		expect(w.text()).toContain(formatCents(10000))
		await w.find('[data-test="unpay"]').trigger('click')
		await w.find('.stub-ok').trigger('click')
		await flushPromises()
		expect(m.unpay).toHaveBeenCalledWith(4)
	})

	it('storniert erst nach Bestätigung und meldet einen gescheiterten DATEV-Versand', async () => {
		const w = await show()
		await w.find('[data-test="cancel"]').trigger('click')
		expect(m.cancel).not.toHaveBeenCalled()
		m.cancel.mockResolvedValue({ datevMailSent: null })
		await w.find('.stub-ok').trigger('click')
		await flushPromises()
		expect(m.cancel).toHaveBeenCalledWith(4)
		expect(m.warn).toHaveBeenCalledOnce()
	})

	it('zeigt den Grund, wenn eine Aktion scheitert', async () => {
		const w = await show()
		m.cancel.mockRejectedValue({ message: 'Zahlung zuerst zurücknehmen' })
		await w.find('[data-test="cancel"]').trigger('click')
		await w.find('.stub-ok').trigger('click')
		await flushPromises()
		expect(w.text()).toContain('Zahlung zuerst zurücknehmen')
	})

	it('löscht nur einen Auftrag ohne Rechnungen', async () => {
		expect((await show()).find('[data-test="delete"]').exists()).toBe(false)
		const w = await show(order({ invoices: [] }))
		await w.find('[data-test="delete"]').trigger('click')
		await w.find('.stub-ok').trigger('click')
		await flushPromises()
		expect(m.remove).toHaveBeenCalledWith(7)
		expect(m.push).toHaveBeenCalledWith({ name: 'orders' })
	})

	it('sperrt ohne WerkPlus nur neue Abschläge', async () => {
		m.enabled.value = false
		const w = await show()
		expect(w.find('.stub-unlock').exists()).toBe(true)
		expect(w.find('[data-test="advance"]').exists()).toBe(false)
		expect(w.find('[data-test="edit"]').exists()).toBe(true)
		expect(w.find('[data-test="pay"]').exists()).toBe(true)
	})

	it('bietet ohne Schreibrecht keine Aktion an, und nach der Abrechnung keinen Abschlag', async () => {
		expect((await show(order({ orderStatus: 'settled' }))).find('[data-test="advance"]').exists()).toBe(false)
		expect((await show(order({ remainingNetCents: 0 }))).find('[data-test="advance"]').exists()).toBe(false)
		m.permission.info.canEdit = false
		expect((await show()).findAll('.stub-button')).toHaveLength(0)
	})

	it('meldet, wenn nach einer Zahlung das Neuladen scheitert', async () => {
		const w = await show()
		await w.find('[data-test="pay"]').trigger('click')
		m.get.mockRejectedValue({ message: 'Server nicht erreichbar' })
		w.findComponent(AdvancePaymentDialog).vm.$emit('confirm', { date: '2026-12-22', received: '100,00' })
		await flushPromises()
		expect(w.text()).toContain('Server nicht erreichbar')
		expect(w.text()).toContain('Zahlung erfasst.')
	})

	it('zeigt einen Ladefehler', async () => {
		m.get.mockRejectedValue({ message: 'Auftrag nicht gefunden.' })
		const w = mount(OrderView, { props: { id: '7' }, global: { stubs: { RouterLink } } })
		await flushPromises()
		expect(w.text()).toContain('Auftrag nicht gefunden.')
		expect(w.find('.stub-loading').exists()).toBe(false)
	})
})

describe('OrdersView', () => {
	const list = async (orders: unknown[]) => {
		m.list.mockResolvedValue(orders)
		const w = mount(OrdersView, { global: { plugins: [createPinia()], stubs: { RouterLink } } })
		await flushPromises()
		return w
	}

	it('listet Aufträge und öffnet sie', async () => {
		const w = await list([order(), order({ id: 8, orderStatus: 'settled' })])
		const rows = w.findAll('tbody tr')
		expect(rows[0].text()).toContain('Läuft')
		expect(rows[1].text()).toContain('Abgerechnet')
		await rows[1].trigger('click')
		expect(m.push).toHaveBeenCalledWith({ name: 'order-detail', params: { id: '8' } })
	})

	it('zeigt bei einem Ladefehler nicht „Noch keine Aufträge“', async () => {
		m.list.mockRejectedValue({ message: 'Kein Zugriff' })
		const w = mount(OrdersView, { global: { plugins: [createPinia()], stubs: { RouterLink } } })
		await flushPromises()
		expect(w.text()).toContain('Kein Zugriff')
		expect(w.find('.stub-empty').exists()).toBe(false)
	})

	it('zeigt ohne WerkPlus den Hinweis statt „Neuer Auftrag“', async () => {
		expect((await list([])).text()).toContain('Neuer Auftrag')
		m.enabled.value = false
		const w = await list([])
		expect(w.text()).not.toContain('Neuer Auftrag')
		expect(w.find('.stub-unlock').exists()).toBe(true)
		expect(w.find('.stub-empty').exists()).toBe(true)
	})
})
