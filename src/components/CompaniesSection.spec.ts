/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

const api = vi.hoisted(() => ({ apiGet: vi.fn(), apiPost: vi.fn(), apiPut: vi.fn() }))
const enabled = vi.hoisted(() => vi.fn(() => true))
vi.mock('@/api/client', () => api)
vi.mock('@/werkplusFeatures', () => ({ companiesEnabled: () => enabled() }))
vi.mock('@/werkplusLinks', () => ({ werkplusLinks: () => ({ buy: 'https://example.org' }) }))
vi.mock('@nextcloud/vue/components/NcButton', () => ({ default: { name: 'NcButton', template: '<button><slot /></button>' } }))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({ default: { name: 'NcNoteCard', props: ['text'], template: '<div class="stub-note">{{ text }}<slot name="actions" /></div>' } }))
vi.mock('@/components/ConfirmDialog.vue', () => ({
	default: { name: 'ConfirmDialog', props: ['open'], emits: ['confirm', 'close'], template: '<div v-if="open"><slot /><button class="stub-confirm" @click="$emit(\'confirm\')" /></div>' },
}))

import { companies, companyId } from '@/company'
import CompaniesSection from './CompaniesSection.vue'

const A = { id: 3, name: 'Muster Bau GmbH', archived: false, first: true }
const B = { id: 8, name: 'Muster Immobilien GmbH', archived: false, first: false }
const button = (wrapper: ReturnType<typeof mount>, text: string) => wrapper.findAll('button').find(b => b.text() === text)

describe('CompaniesSection', () => {
	beforeEach(() => {
		companies.value = [A, B]
		companyId.value = 3
		enabled.mockReturnValue(true)
		api.apiGet.mockReset().mockResolvedValue([A, B])
		api.apiPost.mockReset()
		api.apiPut.mockReset().mockResolvedValue({ ...B, archived: true })
	})

	it('creates a company and opens it for its details', async () => {
		companies.value = [A]
		api.apiPost.mockResolvedValue(B)
		const wrapper = mount(CompaniesSection)
		await button(wrapper, 'Firma hinzufügen')!.trigger('click')
		await wrapper.find('[data-test="company-name"]').setValue('Muster Immobilien GmbH')
		await wrapper.find('.stub-confirm').trigger('click')
		await flushPromises()

		expect(api.apiPost).toHaveBeenCalledWith('/companies', { data: { name: 'Muster Immobilien GmbH' } })
		expect(companies.value).toHaveLength(2)
		expect(wrapper.emitted('edit')).toEqual([[8]])
	})

	it('shows why a company was refused and keeps the dialog', async () => {
		api.apiPost.mockRejectedValue({ message: 'Eine Firma mit diesem Namen gibt es schon.' })
		const wrapper = mount(CompaniesSection)
		await button(wrapper, 'Firma hinzufügen')!.trigger('click')
		await wrapper.find('.stub-confirm').trigger('click')
		await flushPromises()

		expect(wrapper.text()).toContain('gibt es schon')
		expect(wrapper.emitted('edit')).toBeUndefined()
	})

	it('offers WerkPlus instead of a further company', () => {
		enabled.mockReturnValue(false)
		const wrapper = mount(CompaniesSection)
		expect(button(wrapper, 'Firma hinzufügen')).toBeUndefined()
		expect(wrapper.text()).toContain('Die erste Firma bleibt kostenlos.')
	})

	it('names the company in its buttons', () => {
		companies.value = [A, B, { ...B, id: 9, name: 'Alt GmbH', archived: true }]
		const labels = mount(CompaniesSection).findAll('button').map(b => b.attributes('aria-label'))
		expect(labels).toEqual(expect.arrayContaining([`${B.name} archivieren`, 'Alt GmbH wieder öffnen']))
	})

	it('archives only further companies, after asking', async () => {
		const wrapper = mount(CompaniesSection)
		expect(wrapper.findAll('button').filter(b => b.text() === 'Archivieren')).toHaveLength(1)
		await button(wrapper, 'Archivieren')!.trigger('click')
		expect(api.apiPut).not.toHaveBeenCalled()
		await wrapper.find('.stub-confirm').trigger('click')
		await flushPromises()
		expect(api.apiPut).toHaveBeenCalledWith('/companies/8/archive', { archived: true })
	})
})
