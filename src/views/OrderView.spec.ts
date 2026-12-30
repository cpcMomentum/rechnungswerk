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
	final: vi.fn(),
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
vi.mock('@/api/orders', () => ({ listOrders: m.list, getOrder: m.get, createAdvance: m.advance, createFinal: m.final, deleteOrder: m.remove }))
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
import { companies, companyId } from '@/company'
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
finalNetCents: null,
started: true,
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

	it('zeigt den Auftrag unter seiner eigenen Firma, aber nicht mehr nach dem Verlassen', async () => {
		companies.value = [{ id: 3, name: 'A', archived: false, first: true }, { id: 8, name: 'B', archived: false, first: false }]
		companyId.value = 3
		await show(order({ companyId: 8 }))
		expect(companyId.value).toBe(8)

		let answer: (value: unknown) => void = () => {}
		m.get.mockReturnValue(new Promise(resolve => { answer = resolve }))
		const w = mount(OrderView, { props: { id: '7' }, global: { stubs: { RouterLink } } })
		w.unmount()
		answer(order({ companyId: 3 }))
		await flushPromises()
		expect(companyId.value).toBe(8)
		companies.value = []
		companyId.value = null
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

	it('legt die Schlussrechnung an und öffnet den Entwurf', async () => {
		const w = await show()
		m.final.mockRejectedValueOnce({ message: 'Empfänger fehlt' })
		await w.find('[data-test="final"]').trigger('click')
		await flushPromises()
		expect(w.text()).toContain('Empfänger fehlt')
		expect(m.push).not.toHaveBeenCalled()

		m.final.mockResolvedValueOnce({ id: 11, warnings: ['DIRECT_DEBIT_RESET_TO_TRANSFER'] })
		await w.find('[data-test="final"]').trigger('click')
		await flushPromises()
		expect(m.final).toHaveBeenLastCalledWith(7)
		expect(m.push).toHaveBeenCalledWith({ name: 'invoice-detail', params: { id: '11' } })
		expect(m.warn).toHaveBeenCalledOnce()
	})

	it.each([
		['ohne WerkPlus, angefangen', false, { started: true }, true],
		['ohne WerkPlus, nicht angefangen', false, { started: false, invoices: [] }, false],
		['mit WerkPlus, ohne Abschlag', true, { started: false, invoices: [] }, true],
		['Entwurf vorhanden', true, { invoices: [invoice({ id: 8, billingKind: 'final', status: 'draft', number: null, paymentStatus: null })] }, false],
		['Schlussrechnung storniert', true, { invoices: [invoice({ id: 8, billingKind: 'final', status: 'cancelled', paymentStatus: null })] }, true],
		['abgerechnet', true, { orderStatus: 'settled' }, false],
	])('bietet die Schlussrechnung an, wenn sie möglich ist: %s', async (_name, enabled, over, offered) => {
		m.enabled.value = enabled
		const w = await show(order(over))
		expect(w.find('[data-test="final"]').exists()).toBe(offered)
	})

	it('nimmt keinen Abschlag mehr an, solange ein Entwurf der Schlussrechnung besteht', async () => {
		const w = await show(order({ invoices: [invoice(), invoice({ id: 8, billingKind: 'final', status: 'draft', number: null, paymentStatus: null })] }))
		expect(w.find('[data-test="advance"]').exists()).toBe(false)
	})

	it('zeigt bei einem abgerechneten Auftrag die Endsumme und sperrt die abgezogenen Abschläge', async () => {
		const w = await show(order({
			orderStatus: 'settled',
			receivedNetCents: 300000,
			remainingNetCents: 0,
			finalNetCents: 1050000,
			invoices: [invoice({ paymentStatus: 'paid', paidAt: '2026-12-22' }), invoice({ id: 8, billingKind: 'final' })],
		}))
		expect(w.findAll('.rw-kpi__num').map(n => n.text())).toEqual([1000000, 1050000, 300000, 750000].map(c => formatCents(c)))
		expect(w.find('[data-test="unpay"]').exists()).toBe(false)
		await w.find('[data-test="pay"]').trigger('click')
		w.findComponent(AdvancePaymentDialog).vm.$emit('confirm', { date: '2026-12-22' })
		await flushPromises()
		expect(m.pay).toHaveBeenCalledWith(8, '2026-12-22', undefined)
	})

	it('bietet bei einer Schlussrechnung über 0 € kein Zurücknehmen der Zahlung an', async () => {
		const w = await show(order({ orderStatus: 'settled', finalNetCents: 300000, invoices: [invoice({ id: 8, billingKind: 'final', totalCents: 0, paymentStatus: 'paid', paidAt: '2026-12-22' })] }))
		expect(w.find('[data-test="unpay"]').exists()).toBe(false)
		await w.find('[data-test="cancel"]').trigger('click')
		await w.find('.stub-ok').trigger('click')
		await flushPromises()
		expect(m.cancel).toHaveBeenCalledWith(8)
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
		const w = await list([order(), order({ id: 8, orderStatus: 'settled', finalNetCents: 1050000 })])
		const rows = w.findAll('tbody tr')
		expect(rows[0].text()).toContain('Läuft')
		expect(rows[1].text()).toContain('Abgerechnet')
		expect(rows.map(r => r.findAll('td')[4].text())).toEqual([300000, 1050000].map(c => formatCents(c)))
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
