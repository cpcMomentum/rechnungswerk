/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import type { Customer } from '@/types/api'

const sepa = vi.fn<() => boolean>()
vi.mock('@/werkplusFeatures', () => ({
	sepaEnabled: () => sepa(),
}))
vi.mock('@/stores/settingsStore', () => ({
	useSettingsStore: () => ({ rateOptions: () => [] }),
}))
vi.mock('@nextcloud/vue/components/NcModal', () => ({
	default: { name: 'NcModal', props: ['name'], emits: ['close'], template: '<div class="stub-modal"><slot /></div>' },
}))
vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: { name: 'NcButton', props: ['variant', 'disabled'], emits: ['click'], template: '<button><slot /></button>' },
}))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: { name: 'NcNoteCard', props: ['type', 'text'], template: '<div><slot>{{ text }}</slot></div>' },
}))
vi.mock('@/components/CountrySelect.vue', () => ({
	default: { name: 'CountrySelect', props: ['modelValue', 'selectClass'], template: '<span />' },
}))
vi.mock('@/components/CustomerMandates.vue', () => ({
	default: { name: 'CustomerMandates', props: ['customerId'], template: '<div class="stub-mandates" />' },
}))

import CustomerEditModal from './CustomerEditModal.vue'

const CUSTOMER = { id: 7, customerNumber: 'K-1', name: 'Zusatz GmbH' } as Customer

describe('CustomerEditModal', () => {
	beforeEach(() => {
		sepa.mockReset()
	})

	it('zeigt die SEPA-Mandate eines Kunden mit WerkPlus-Freischaltung', () => {
		sepa.mockReturnValue(true)
		const wrapper = mount(CustomerEditModal, { props: { open: true, customer: CUSTOMER } })

		expect(wrapper.text()).toContain('SEPA-Mandate')
		expect(wrapper.find('.stub-mandates').exists()).toBe(true)
	})

	it('zeigt ohne Freischaltung nichts von SEPA, auch keine leere Sektion', () => {
		sepa.mockReturnValue(false)
		const wrapper = mount(CustomerEditModal, { props: { open: true, customer: CUSTOMER } })

		expect(wrapper.text()).not.toContain('SEPA')
		expect(wrapper.find('.stub-mandates').exists()).toBe(false)
	})

	it('zeigt beim Anlegen eines Kunden keine Mandate', () => {
		sepa.mockReturnValue(true)
		const wrapper = mount(CustomerEditModal, { props: { open: true, customer: null } })

		expect(wrapper.find('.stub-mandates').exists()).toBe(false)
	})
})
