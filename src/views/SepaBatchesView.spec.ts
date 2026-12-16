/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import type { DueDebits, SepaBatch } from '@/api/sepaBatches'

const fetchDueDebits = vi.fn<(until?: string) => Promise<DueDebits>>()
const listSepaBatches = vi.fn<() => Promise<SepaBatch[]>>()
const createSepaBatch = vi.fn()
const submitSepaBatch = vi.fn()
const discardSepaBatch = vi.fn()
const downloadSepaBatch = vi.fn()
const getSepaBatch = vi.fn()
const recordDebitReturn = vi.fn()
vi.mock('@/api/sepaBatches', () => ({
	recordDebitReturn: (...a: unknown[]) => recordDebitReturn(...a),
	fetchDueDebits: (until?: string) => fetchDueDebits(until),
	listSepaBatches: () => listSepaBatches(),
	getSepaBatch: (...a: unknown[]) => getSepaBatch(...a),
	createSepaBatch: (...a: unknown[]) => createSepaBatch(...a),
	submitSepaBatch: (...a: unknown[]) => submitSepaBatch(...a),
	discardSepaBatch: (...a: unknown[]) => discardSepaBatch(...a),
	downloadSepaBatch: (...a: unknown[]) => downloadSepaBatch(...a),
}))
const sepa = vi.fn<() => boolean>()
vi.mock('@/werkplusFeatures', () => ({ sepaEnabled: () => sepa(), sepaOpenBatches: () => false }))
const canEdit = { value: true }
vi.mock('@/stores/permissionStore', () => ({ usePermissionStore: () => ({ info: { canEdit: canEdit.value } }) }))

vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: {
		name: 'NcButton',
		props: ['variant', 'disabled'],
		emits: ['click'],
		template: '<button class="stub-button" :disabled="disabled" @click="$emit(\'click\')"><slot /></button>',
	},
}))
vi.mock('@nextcloud/vue/components/NcActions', () => ({
	default: { name: 'NcActions', props: ['disabled'], template: '<div class="stub-actions"><slot /></div>' },
}))
vi.mock('@nextcloud/vue/components/NcActionButton', () => ({
	default: { name: 'NcActionButton', props: ['closeAfterClick'], emits: ['click'], template: '<button class="stub-action" @click="$emit(\'click\')"><slot /></button>' },
}))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: { name: 'NcNoteCard', props: ['text', 'type'], template: '<div :class="[\'stub-note\', \'stub-note--\' + type]">{{ text }}<slot /></div>' },
}))
vi.mock('@nextcloud/vue/components/NcEmptyContent', () => ({
	default: { name: 'NcEmptyContent', props: ['name', 'description'], template: '<div class="stub-empty">{{ name }} {{ description }}</div>' },
}))
vi.mock('@nextcloud/vue/components/NcLoadingIcon', () => ({
	default: { name: 'NcLoadingIcon', template: '<span class="stub-loading" />' },
}))
vi.mock('@/components/ConfirmDialog.vue', () => ({
	default: {
		name: 'ConfirmDialog',
		props: ['open', 'name', 'message', 'confirmLabel', 'destructive'],
		emits: ['close', 'confirm'],
		template: '<div v-if="open" class="stub-confirm"><p class="stub-confirm__message">{{ message }}</p><slot /><button class="stub-confirm__ok" @click="$emit(\'confirm\')">{{ confirmLabel }}</button></div>',
	},
}))

import SepaBatchesView from './SepaBatchesView.vue'

const DUE: DueDebits = {
	until: '2026-12-30',
	earliestCollection: '2026-12-18',
	blocking: [],
	items: [
		{ invoiceId: 1, number: 'RE-2026-0001', recipientName: 'Kunde A', totalCents: 10000, dueDate: '2026-12-10', collectionDate: '2026-12-18', scheme: 'CORE', sequenceType: 'RCUR', mandateId: 5, mandateReference: 'M-5', problem: null },
		{ invoiceId: 2, number: 'RE-2026-0002', recipientName: 'Kunde B', totalCents: 2500, dueDate: '2026-12-22', collectionDate: '2026-12-22', scheme: 'CORE', sequenceType: 'FNAL', mandateId: 6, mandateReference: 'M-6', problem: null },
		{ invoiceId: 3, number: 'RE-2026-0003', recipientName: 'Kunde C', totalCents: 700, dueDate: '2026-12-22', collectionDate: '2026-12-22', scheme: 'CORE', sequenceType: 'RCUR', mandateId: 7, mandateReference: 'M-7', problem: { code: 'MANDATE_REVOKED', message: 'Das Mandat ist widerrufen.' } },
		{ invoiceId: 4, number: 'RE-2026-0004', recipientName: 'Firma D', totalCents: 9900, dueDate: '2026-12-22', collectionDate: '2026-12-22', scheme: 'B2B', sequenceType: 'RCUR', mandateId: 8, mandateReference: 'M-8', problem: null },
	],
}

const batch = (over: Partial<SepaBatch> = {}): SepaBatch => ({
	id: 40, msgId: 'RW20261216120000ABCDEF', scheme: 'CORE', status: 'created', txCount: 2, totalCents: 12500,
	collectionDateMin: '2026-12-18', collectionDateMax: '2026-12-22', createdAt: 1797415200, createdBy: 'alice',
	submittedAt: null, submittedBy: null, discardedAt: null, discardedBy: null, ...over,
})

describe('SepaBatchesView', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		sepa.mockReturnValue(true)
		canEdit.value = true
		fetchDueDebits.mockImplementation(async (until?: string) => ({ ...structuredClone(DUE), until: until || DUE.until }))
		listSepaBatches.mockResolvedValue([])
		getSepaBatch.mockResolvedValue({ ...batch(), items: [] })
	})

	const rows = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('tbody.rw-due tr')
	const mountView = () => mount(SepaBatchesView, {
		global: { stubs: { RouterLink: { props: ['to'], template: '<a class="stub-link" :data-to="JSON.stringify(to)"><slot /></a>' } } },
	})

	it('lässt offene Dateien ohne WerkPlus-Freischaltung abschließen, aber keine neuen erzeugen', async () => {
		sepa.mockReturnValue(false)
		listSepaBatches.mockResolvedValue([batch()])
		const wrapper = mountView()
		await flushPromises()

		expect(fetchDueDebits).not.toHaveBeenCalled()
		expect(wrapper.find('button.rw-create').exists()).toBe(false)
		expect(wrapper.find('.stub-note--warning').text()).toContain('WerkPlus')
		expect(wrapper.find('button.rw-submit').exists()).toBe(true)
		expect(wrapper.find('button.rw-discard').exists()).toBe(true)
	})

	it('bietet verworfene Dateien nicht mehr zum Herunterladen an', async () => {
		listSepaBatches.mockResolvedValue([batch({ status: 'discarded' })])
		const wrapper = mountView()
		await flushPromises()

		expect(wrapper.find('tbody.rw-batches button.rw-download').exists()).toBe(false)
	})

	it('nennt den späteren Einzug auch für Screenreader', async () => {
		const wrapper = mountView()
		await flushPromises()

		expect(rows(wrapper)[0].find('.hidden-visually').text()).toContain('Später als angekündigt')
	})

	it('listet die fälligen Basislastschriften, wählt die einziehbaren vor und zeigt Probleme', async () => {
		const wrapper = mountView()
		await flushPromises()

		expect(rows(wrapper)).toHaveLength(2)
		const boxes = wrapper.findAll<HTMLInputElement>('tbody.rw-due input[type="checkbox"]')
		expect(boxes.map((b) => b.element.checked)).toEqual([true, true])
		expect(wrapper.find('tbody.rw-problems').text()).toContain('Das Mandat ist widerrufen.')
		expect(wrapper.text()).toContain('Letztmalig')
		expect(wrapper.find('.rw-due-sum').text()).toMatch(/125[.,]00/)
	})

	it('zeigt ein späteres Einzugsdatum als die Fälligkeit an', async () => {
		const wrapper = mountView()
		await flushPromises()

		expect(rows(wrapper)[0].find('.rw-later').exists()).toBe(true)
		expect(rows(wrapper)[1].find('.rw-later').exists()).toBe(false)
	})

	it('trennt Firmenlastschriften in eine eigene Datei', async () => {
		const wrapper = mountView()
		await flushPromises()

		await wrapper.find('button[data-scheme="B2B"]').trigger('click')

		expect(rows(wrapper)).toHaveLength(1)
		expect(wrapper.text()).toContain('RE-2026-0004')
	})

	it('erzeugt nach Bestätigung eine Datei mit den angehakten Rechnungen und meldet Aussortiertes', async () => {
		createSepaBatch.mockResolvedValue({ batch: batch(), skipped: [{ invoiceId: 2, number: 'RE-2026-0002', code: 'MANDATE_REVOKED', message: 'Das Mandat ist widerrufen.' }] })
		const wrapper = mountView()
		await flushPromises()
		await wrapper.findAll('tbody.rw-due input[type="checkbox"]')[1].setValue(false)

		await wrapper.find('button.rw-create').trigger('click')
		expect(createSepaBatch).not.toHaveBeenCalled()
		expect(wrapper.find('.stub-confirm__message').text()).toContain('1')
		await wrapper.find('.stub-confirm__ok').trigger('click')
		await flushPromises()

		expect(createSepaBatch).toHaveBeenCalledWith([1], 'CORE')
		expect(wrapper.text()).toContain('RE-2026-0002')
		expect(fetchDueDebits).toHaveBeenCalledTimes(2)
		expect(listSepaBatches).toHaveBeenCalledTimes(2)
	})

	it('sperrt das Erzeugen, solange Gläubiger-ID oder Konto fehlen', async () => {
		fetchDueDebits.mockResolvedValue({ ...structuredClone(DUE), blocking: ['In den Einstellungen fehlt eine gültige Gläubiger-ID.'] })
		const wrapper = mountView()
		await flushPromises()

		expect(wrapper.find('.stub-note--error').text()).toContain('Gläubiger-ID')
		expect(wrapper.find<HTMLButtonElement>('button.rw-create').element.disabled).toBe(true)
	})

	it('lädt die Liste für einen anderen Stichtag neu', async () => {
		const wrapper = mountView()
		await flushPromises()

		await wrapper.find('input.rw-until').setValue('2026-12-24')
		await wrapper.find('input.rw-until').trigger('change')
		await flushPromises()

		expect(fetchDueDebits).toHaveBeenLastCalledWith('2026-12-24')
	})

	it('bietet an offenen Dateien Herunterladen, Einreichen und Verwerfen, an eingereichten nur Herunterladen', async () => {
		listSepaBatches.mockResolvedValue([batch(), batch({ id: 41, status: 'submitted', submittedBy: 'bob' })])
		const wrapper = mountView()
		await flushPromises()

		const [open, done] = wrapper.findAll('tbody.rw-batches tr.rw-batch')
		expect(open.find('button.rw-download').exists()).toBe(true)
		expect(open.find('button.rw-submit').exists()).toBe(true)
		expect(open.find('button.rw-discard').exists()).toBe(true)
		expect(done.find('button.rw-download').exists()).toBe(true)
		expect(done.find('button.rw-submit').exists()).toBe(false)
		expect(done.find('button.rw-discard').exists()).toBe(false)

		await open.find('button.rw-download').trigger('click')
		expect(downloadSepaBatch).toHaveBeenCalledWith(40)
	})

	it('markiert erst nach Bestätigung als eingereicht und meldet widerrufene Mandate', async () => {
		listSepaBatches.mockResolvedValue([batch()])
		submitSepaBatch.mockResolvedValue({ batch: batch({ status: 'submitted' }), warnings: { revokedMandates: ['M-6'] } })
		const wrapper = mountView()
		await flushPromises()

		await wrapper.find('button.rw-submit').trigger('click')
		expect(submitSepaBatch).not.toHaveBeenCalled()
		await wrapper.find('.stub-confirm__ok').trigger('click')
		await flushPromises()

		expect(submitSepaBatch).toHaveBeenCalledWith(40)
		expect(wrapper.text()).toContain('M-6')
	})

	it('verwirft erst nach Bestätigung', async () => {
		listSepaBatches.mockResolvedValue([batch()])
		discardSepaBatch.mockResolvedValue({ batch: batch({ status: 'discarded' }) })
		const wrapper = mountView()
		await flushPromises()

		await wrapper.find('button.rw-discard').trigger('click')
		await wrapper.find('.stub-confirm__ok').trigger('click')
		await flushPromises()

		expect(discardSepaBatch).toHaveBeenCalledWith(40)
	})

	it('zeigt Lesern keine ändernden Aktionen', async () => {
		canEdit.value = false
		listSepaBatches.mockResolvedValue([batch()])
		const wrapper = mountView()
		await flushPromises()

		expect(wrapper.find('button.rw-create').exists()).toBe(false)
		expect(wrapper.find('button.rw-submit').exists()).toBe(false)
		expect(wrapper.find('button.rw-download').exists()).toBe(true)
	})

	it('zeigt Fehler beim Laden an', async () => {
		fetchDueDebits.mockRejectedValue({ message: 'Kaputt' })
		const wrapper = mountView()
		await flushPromises()

		expect(wrapper.text()).toContain('Kaputt')
	})

	it('sammelt alle Probleme mit Grund und Link zur Rechnung, auch ohne Lastschriftart', async () => {
		fetchDueDebits.mockResolvedValue({
			...structuredClone(DUE),
			items: [
				...structuredClone(DUE).items,
				{ invoiceId: 9, number: 'RE-2026-0009', recipientName: 'Kunde X', totalCents: 100, dueDate: '2026-12-22', collectionDate: '2026-12-22', scheme: null, sequenceType: null, mandateId: 99, mandateReference: null, problem: { code: 'MANDATE_MISSING', message: 'Das Mandat fehlt.' } },
				{ invoiceId: 10, number: 'RE-2026-0010', recipientName: 'Firma Y', totalCents: 100, dueDate: '2027-01-08', collectionDate: '2027-01-08', scheme: 'B2B', sequenceType: 'RCUR', mandateId: 8, mandateReference: 'M-8', problem: { code: 'TOO_EARLY', message: 'Zu früh.' } },
			],
		})
		const wrapper = mountView()
		await flushPromises()

		const problems = wrapper.findAll('tbody.rw-problems tr')
		expect(problems.map((r) => r.text())).toEqual([
			expect.stringContaining('Das Mandat ist widerrufen.'),
			expect.stringContaining('Das Mandat fehlt.'),
			expect.stringContaining('Zu früh.'),
		])
		expect(problems[1].find('.stub-link').attributes('data-to')).toContain('"id":"9"')
	})

	it('zeigt in der Historie, wann und von wem eingereicht oder verworfen wurde', async () => {
		listSepaBatches.mockResolvedValue([
			batch({ id: 41, status: 'submitted', submittedAt: Date.UTC(2026, 11, 17, 9) / 1000, submittedBy: 'bob' }),
			batch({ id: 42, status: 'discarded', discardedAt: Date.UTC(2026, 11, 18, 9) / 1000, discardedBy: 'carol' }),
		])
		const wrapper = mountView()
		await flushPromises()

		const [submitted, discarded] = wrapper.findAll('tbody.rw-batches > tr.rw-batch')
		expect(submitted.text()).toContain('bob')
		expect(submitted.text()).toMatch(/17\.12\.|12\/17/)
		expect(discarded.text()).toContain('carol')
	})

	it('zeigt die Positionen einer eingereichten Datei und erfasst eine Rücklastschrift mit Grund', async () => {
		listSepaBatches.mockResolvedValue([batch({ status: 'submitted', submittedBy: 'bob' })])
		getSepaBatch.mockResolvedValue({ ...batch({ status: 'submitted' }), items: [
			{ id: 1, invoiceId: 7, invoiceNumber: 'RE-2026-0007', mandateReference: 'M-5', debtorName: 'Erika', amountCents: 11900, sequenceType: 'RCUR', collectionDate: '2026-12-30', mandateUsable: true, status: 'included', returnReason: null, returnedAt: null, returnedBy: null },
			{ id: 2, invoiceId: 8, invoiceNumber: 'RE-2026-0008', mandateReference: 'M-6', debtorName: 'Max', amountCents: 500, sequenceType: 'RCUR', collectionDate: '2026-12-30', mandateUsable: true, status: 'returned', returnReason: 'AC04', returnedAt: 1797415200, returnedBy: 'carol' },
		] })
		recordDebitReturn.mockResolvedValue({ invoiceId: 7, number: 'RE-2026-0007', debitStatus: 'returned', paymentCleared: true, cancelled: false })
		const wrapper = mountView()
		await flushPromises()

		await wrapper.find('button.rw-positions').trigger('click')
		await flushPromises()
		expect(getSepaBatch).toHaveBeenCalledWith(40)
		const items = wrapper.findAll('tr.rw-item')
		expect(items[1].text()).toContain('AC04')
		expect(items[1].find('button.rw-return').exists()).toBe(false)

		await items[0].find('button.rw-return').trigger('click')
		expect(recordDebitReturn).not.toHaveBeenCalled()
		expect(wrapper.find('.stub-confirm__message').text()).toContain('Das Mandat wird nicht verändert.')
		await wrapper.find('input.rw-return-reason').setValue('MD06 Widerspruch')
		await wrapper.find('.stub-confirm__ok').trigger('click')
		await flushPromises()

		expect(recordDebitReturn).toHaveBeenCalledWith(7, 'MD06 Widerspruch')
		expect(wrapper.text()).toContain('RE-2026-0007')
		expect(getSepaBatch).toHaveBeenCalledTimes(2)
	})

	it('bietet an offenen Dateien keine Rücklastschrift an', async () => {
		listSepaBatches.mockResolvedValue([batch()])
		getSepaBatch.mockResolvedValue({ ...batch(), items: [
			{ id: 1, invoiceId: 7, invoiceNumber: 'RE-2026-0007', mandateReference: 'M-5', debtorName: 'Erika', amountCents: 11900, sequenceType: 'RCUR', collectionDate: '2026-12-30', mandateUsable: true, status: 'included', returnReason: null, returnedAt: null, returnedBy: null },
		] })
		const wrapper = mountView()
		await flushPromises()

		await wrapper.find('button.rw-positions').trigger('click')
		await flushPromises()

		expect(wrapper.find('button.rw-return').exists()).toBe(false)
	})

	it('verwirft eine veraltete Positionsliste, wenn inzwischen eine andere Datei aufgeklappt ist', async () => {
		listSepaBatches.mockResolvedValue([batch({ id: 40, status: 'submitted' }), batch({ id: 41, status: 'submitted' })])
		let resolveFirst: (v: unknown) => void = () => {}
		getSepaBatch.mockImplementationOnce(() => new Promise((resolve) => { resolveFirst = resolve }))
		getSepaBatch.mockResolvedValueOnce({ ...batch({ id: 41 }), items: [
			{ id: 2, invoiceId: 8, invoiceNumber: 'NEU-8', mandateReference: 'M-6', debtorName: 'Max', amountCents: 500, sequenceType: 'RCUR', collectionDate: '2026-12-30', mandateUsable: true, status: 'included', returnReason: null, returnedAt: null, returnedBy: null },
		] })
		const wrapper = mountView()
		await flushPromises()
		const [first, second] = wrapper.findAll('tr.rw-batch')

		await first.find('button.rw-positions').trigger('click')
		await second.find('button.rw-positions').trigger('click')
		await flushPromises()
		resolveFirst({ ...batch({ id: 40 }), items: [
			{ id: 1, invoiceId: 7, invoiceNumber: 'ALT-7', mandateReference: 'M-5', debtorName: 'Erika', amountCents: 100, sequenceType: 'RCUR', collectionDate: '2026-12-30', mandateUsable: true, status: 'included', returnReason: null, returnedAt: null, returnedBy: null },
		] })
		await flushPromises()

		expect(wrapper.text()).toContain('NEU-8')
		expect(wrapper.text()).not.toContain('ALT-7')
	})

	it('nennt in der Historie den Anzeigenamen', async () => {
		listSepaBatches.mockResolvedValue([batch({ status: 'submitted', submittedAt: 1797415200, submittedBy: 'bob', submittedByName: 'Bob Berg' } as Partial<SepaBatch>)])
		const wrapper = mountView()
		await flushPromises()

		expect(wrapper.find('tr.rw-batch').text()).toContain('Bob Berg')
	})

	it('erklärt, dass Probleme derzeit nicht eingezogen werden können', async () => {
		const wrapper = mountView()
		await flushPromises()

		expect(wrapper.text()).toContain('können derzeit nicht eingezogen werden')
	})
})
