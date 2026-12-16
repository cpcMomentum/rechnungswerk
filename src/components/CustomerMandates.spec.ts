/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi, beforeEach } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import type { Mandate, RevokedMandate } from '@/api/mandates'

const listMandates = vi.fn<(customerId: number) => Promise<Mandate[]>>()
const revokeMandate = vi.fn<(id: number) => Promise<RevokedMandate>>()

vi.mock('@/api/mandates', () => ({
	listMandates: (customerId: number) => listMandates(customerId),
	revokeMandate: (id: number) => revokeMandate(id),
}))

vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: {
		name: 'NcButton',
		props: ['variant', 'disabled'],
		emits: ['click'],
		template: '<button class="stub-button" :disabled="disabled" @click="$emit(\'click\')"><slot /></button>',
	},
}))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: {
		name: 'NcNoteCard',
		props: ['type', 'text'],
		template: '<div :class="[\'stub-note\', \'stub-note--\' + type]"><slot>{{ text }}</slot></div>',
	},
}))
vi.mock('@/components/ConfirmDialog.vue', () => ({
	default: {
		name: 'ConfirmDialog',
		props: ['open', 'name', 'message', 'confirmLabel', 'destructive'],
		emits: ['close', 'confirm'],
		template: '<div v-if="open" class="stub-confirm">{{ message }}<button class="stub-confirm-ok" @click="$emit(\'confirm\')" /><button class="stub-confirm-cancel" @click="$emit(\'close\')" /></div>',
	},
}))

import CustomerMandates from './CustomerMandates.vue'

const MANDATE: Mandate = {
	id: 11,
	reference: 'M-2026-0001',
	scheme: 'CORE',
	recurring: true,
	signedAt: '2026-12-01',
	accountHolder: 'Erika Mustermann',
	ibanMasked: 'DE89 •••• 3000',
	bic: null,
	customerId: 7,
	status: 'active',
	sequenceType: 'RCUR',
	firstCollectedAt: null,
	lastCollectedAt: null,
	revokedAt: null,
	createdAt: 1781600000,
}

describe('CustomerMandates', () => {
	beforeEach(() => {
		listMandates.mockReset()
		revokeMandate.mockReset()
	})

	it('lädt die Mandate des Kunden und zeigt die IBAN nur maskiert', async () => {
		listMandates.mockResolvedValue([MANDATE])
		const wrapper = mount(CustomerMandates, { props: { customerId: 7 } })
		await flushPromises()

		expect(listMandates).toHaveBeenCalledWith(7)
		const table = wrapper.find('table').text()
		expect(table).toContain('M-2026-0001')
		expect(table).toContain('DE89 •••• 3000')
		expect(table).toContain('Basislastschrift')
		expect(table).toContain('Erika Mustermann')
		expect(table).toContain('Aktiv')
	})

	it('bietet keine Eingabefelder an, nur Ansicht und Widerruf', async () => {
		listMandates.mockResolvedValue([MANDATE])
		const wrapper = mount(CustomerMandates, { props: { customerId: 7 } })
		await flushPromises()

		expect(wrapper.findAll('input, textarea, select')).toHaveLength(0)
		expect(wrapper.findAll('.stub-button').map((b) => b.text())).toEqual(['Widerrufen'])
	})

	it('zeigt einen Hinweis ohne Mandate', async () => {
		listMandates.mockResolvedValue([])
		const wrapper = mount(CustomerMandates, { props: { customerId: 7 } })
		await flushPromises()

		expect(wrapper.text()).toContain('Für diesen Kunden sind keine SEPA-Mandate hinterlegt.')
		expect(wrapper.find('table').exists()).toBe(false)
	})

	it('widerruft erst nach Bestätigung und lädt neu', async () => {
		listMandates.mockResolvedValueOnce([MANDATE]).mockResolvedValueOnce([{ ...MANDATE, status: 'revoked', revokedAt: 1781700000 }])
		revokeMandate.mockResolvedValue({ id: 11, status: 'revoked', revokedAt: 1781700000 })
		const wrapper = mount(CustomerMandates, { props: { customerId: 7 } })
		await flushPromises()

		await wrapper.find('.stub-button').trigger('click')
		expect(revokeMandate).not.toHaveBeenCalled()
		expect(wrapper.find('.stub-confirm').text()).toContain('M-2026-0001')

		await wrapper.find('.stub-confirm-ok').trigger('click')
		await flushPromises()

		expect(revokeMandate).toHaveBeenCalledWith(11)
		expect(listMandates).toHaveBeenCalledTimes(2)
		expect(wrapper.find('table').text()).toContain('Widerrufen')
		expect(wrapper.findAll('.stub-button')).toHaveLength(0)
	})

	it('Abbrechen widerruft nichts', async () => {
		listMandates.mockResolvedValue([MANDATE])
		const wrapper = mount(CustomerMandates, { props: { customerId: 7 } })
		await flushPromises()

		await wrapper.find('.stub-button').trigger('click')
		await wrapper.find('.stub-confirm-cancel').trigger('click')
		await flushPromises()

		expect(revokeMandate).not.toHaveBeenCalled()
		expect(wrapper.find('.stub-confirm').exists()).toBe(false)
	})

	it('zeigt Firmenlastschrift, einmalige und abgelaufene Mandate verständlich', async () => {
		listMandates.mockResolvedValue([{ ...MANDATE, scheme: 'B2B', recurring: false, status: 'expired' }])
		const wrapper = mount(CustomerMandates, { props: { customerId: 7 } })
		await flushPromises()

		const table = wrapper.find('table').text()
		expect(table).toContain('Firmenlastschrift')
		expect(table).toContain('einmalig')
		expect(table).toContain('Abgelaufen')
	})

	it('meldet einen Ladefehler', async () => {
		listMandates.mockRejectedValue({ status: 500, message: 'Serverfehler' })
		const wrapper = mount(CustomerMandates, { props: { customerId: 7 } })
		await flushPromises()

		expect(wrapper.find('.stub-note--error').text()).toContain('Serverfehler')
	})

	it('meldet einen Fehler beim Widerruf', async () => {
		listMandates.mockResolvedValue([MANDATE])
		revokeMandate.mockRejectedValue({ status: 403, message: 'Zugriff verweigert' })
		const wrapper = mount(CustomerMandates, { props: { customerId: 7 } })
		await flushPromises()

		await wrapper.find('.stub-button').trigger('click')
		await wrapper.find('.stub-confirm-ok').trigger('click')
		await flushPromises()

		expect(wrapper.find('.stub-note--error').text()).toContain('Zugriff verweigert')
	})

	it('zeigt ein verbrauchtes Mandat als beendet und ohne Widerruf', async () => {
		listMandates.mockResolvedValue([{ ...MANDATE, status: 'completed' }])
		const wrapper = mount(CustomerMandates, { props: { customerId: 7 } })
		await flushPromises()

		expect(wrapper.find('table').text()).toContain('Beendet')
		expect(wrapper.findAll('.stub-button')).toHaveLength(0)
	})
})
