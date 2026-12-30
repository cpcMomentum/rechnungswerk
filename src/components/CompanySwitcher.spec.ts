/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

const push = vi.fn()
const route = vi.hoisted(() => ({ name: 'invoices', query: {} as Record<string, string> }))
vi.mock('vue-router', () => ({ useRoute: () => route, useRouter: () => ({ push }) }))
vi.mock('@/api/client', () => ({ apiGet: vi.fn(), apiPost: vi.fn(), apiPut: vi.fn() }))
vi.mock('@nextcloud/vue/components/NcActions', () => ({ default: { name: 'NcActions', template: '<div><slot /></div>' } }))
vi.mock('@nextcloud/vue/components/NcActionButton', () => ({ default: { name: 'NcActionButton', template: '<button class="stub-item"><slot /></button>' } }))
vi.mock('@nextcloud/vue/components/NcActionSeparator', () => ({ default: { name: 'NcActionSeparator', template: '<hr>' } }))
vi.mock('@/components/ConfirmDialog.vue', () => ({
	default: { name: 'ConfirmDialog', props: ['open', 'name'], emits: ['confirm', 'close'], template: '<button v-if="open" class="stub-confirm" @click="$emit(\'confirm\')" />' },
}))

import { companies, companyId, companyReload, setDraftCheck } from '@/company'
import CompanySwitcher from './CompanySwitcher.vue'

const A = { id: 3, name: 'Muster Bau GmbH', archived: false, first: true }
const B = { id: 8, name: 'Muster Immobilien GmbH', archived: false, first: false }
const open = (isAdmin = false) => mount(CompanySwitcher, { props: { isAdmin } })
const pick = (wrapper: ReturnType<typeof open>, text: string) =>
	wrapper.findAll('.stub-item').find(b => b.text().includes(text))!.trigger('click')

describe('CompanySwitcher', () => {
	beforeEach(() => {
		companies.value = [A, B]
		companyId.value = 3
		route.name = 'invoices'
		route.query = {}
		push.mockReset()
		setDraftCheck(null)
	})

	it('is not there with a single company', () => {
		companies.value = [A]
		expect(open().findAll('.stub-item')).toHaveLength(0)
	})

	it('switches a list at once', async () => {
		const before = companyReload.value
		await pick(open(), 'Immobilien')
		expect(companyId.value).toBe(8)
		expect(companyReload.value).toBe(before + 1)
		expect(push).not.toHaveBeenCalled()
	})

	it('leaves an opened document for the list of the other company', async () => {
		route.name = 'invoice-detail'
		await pick(open(), 'Immobilien')
		expect(push).toHaveBeenCalledWith({ name: 'invoices', query: { company: '8' } })
		expect(companyId.value).toBe(3)
	})

	it('leaves the check of an own invoice, but keeps the empty check page', async () => {
		route.name = 'einvoice-check'
		await pick(open(), 'Immobilien')
		expect(push).not.toHaveBeenCalled()

		companyId.value = 3
		route.query = { invoice: '5' }
		await pick(open(), 'Immobilien')
		expect(push).toHaveBeenCalledWith({ name: 'invoices', query: { company: '8' } })
	})

	it('asks before a started draft changes its sender and keeps the draft', async () => {
		route.name = 'invoice-new'
		setDraftCheck(() => true)
		const wrapper = open()
		const before = companyReload.value
		await pick(wrapper, 'Immobilien')
		expect(companyId.value).toBe(3)
		await wrapper.find('.stub-confirm').trigger('click')
		expect(companyId.value).toBe(8)
		expect(companyReload.value).toBe(before)
	})

	it('asks before unsaved settings are lost and then loads those of the other company', async () => {
		route.name = 'settings'
		setDraftCheck(() => true)
		const wrapper = open()
		const before = companyReload.value
		await pick(wrapper, 'Immobilien')
		expect(companyId.value).toBe(3)
		expect(wrapper.findComponent({ name: 'ConfirmDialog' }).props('name')).toBe('Ungespeicherte Änderungen')
		await wrapper.find('.stub-confirm').trigger('click')
		expect([companyId.value, companyReload.value]).toEqual([8, before + 1])
	})

	it('puts archived companies last and offers the administration to admins only', () => {
		companies.value = [{ ...A, archived: true }, B]
		companyId.value = 8
		expect(open().findAll('.stub-item').map(b => b.text())).toEqual(['Muster Immobilien GmbH', 'Muster Bau GmbH (archiviert)'])
		expect(open(true).text()).toContain('Firmen verwalten')
	})
})
