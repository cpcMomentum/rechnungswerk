/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, flushPromises, shallowMount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'

const m = vi.hoisted(() => ({
	get: vi.fn(),
	put: vi.fn(),
	replace: vi.fn(),
	route: { query: {} as Record<string, string> },
	perms: vi.fn(async () => {}),
	getPerms: vi.fn(),
}))
vi.mock('vue-router', () => ({ useRoute: () => m.route, useRouter: () => ({ replace: m.replace, push: vi.fn() }) }))
vi.mock('@nextcloud/dialogs', () => ({ getFilePickerBuilder: vi.fn(), FilePickerClosed: class {} }))
vi.mock('@nextcloud/dialogs/style.css', () => ({}))
vi.mock('@/api/client', () => ({ apiGet: m.get, apiPut: m.put, apiPost: vi.fn(), apiDelete: vi.fn(), apiUrl: (path: string) => path }))
vi.mock('@/api/permissions', () => ({ getPermissions: m.getPerms, updatePermissions: m.perms, searchPrincipals: vi.fn() }))
vi.mock('@/stores/permissionStore', () => ({ usePermissionStore: () => ({ info: { isAdmin: true, isServerAdmin: true } }) }))
vi.mock('@/werkplusFeatures', () => ({ sepaEnabled: () => false }))

vi.mock('@nextcloud/vue/components/NcButton', () => ({ default: { name: 'NcButton', template: '<button><slot /></button>' } }))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({ default: { name: 'NcNoteCard', props: ['text'], template: '<p>{{ text }}</p>' } }))
vi.mock('@nextcloud/vue/components/NcCheckboxRadioSwitch', () => ({ default: { name: 'NcCheckboxRadioSwitch', template: '<span />' } }))
vi.mock('@nextcloud/vue/components/NcSelect', () => ({ default: { name: 'NcSelect', template: '<span />' } }))
vi.mock('@nextcloud/vue/components/NcColorPicker', () => ({ default: { name: 'NcColorPicker', template: '<span />' } }))
vi.mock('@nextcloud/vue/components/NcDialog', () => ({ default: { name: 'NcDialog', template: '<div />' } }))
vi.mock('@/components/ApiKeysSection.vue', () => ({ default: { name: 'ApiKeysSection', template: '<div />' } }))
vi.mock('@/components/McpSettings.vue', () => ({ default: { name: 'McpSettings', template: '<div />' } }))
vi.mock('@/components/WerkPlusSettings.vue', () => ({ default: { name: 'WerkPlusSettings', template: '<div />' } }))
vi.mock('@/components/WerkPlusUnlockLink.vue', () => ({ default: { name: 'WerkPlusUnlockLink', template: '<div />' } }))

import { companies, companyId, draftStarted } from '@/company'
import CompaniesSection from '@/components/CompaniesSection.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import SettingsView from './SettingsView.vue'

const A = { id: 3, name: 'Muster Bau GmbH', archived: false, first: true }
const B = { id: 8, name: 'Muster Immobilien GmbH', archived: false, first: false }
const settings = {
	id: 8,
	companyName: B.name,
	numberCounter: 4,
	numberCounterYear: 2026,
	numberFormat: 'RE-{YYYY}-{####}',
	numberResetMode: 'yearly',
	quoteNumberCounter: 0,
	quoteNumberCounterYear: null,
	quoteNumberFormat: 'AN-{YYYY}-{####}',
	quoteNumberResetMode: 'yearly',
	fileNameFormat: '{nummer}',
	infoHidden: [],
	taxRates: [{ rateBp: 1900, label: null }],
	defaultTaxRateBp: 1900,
}

enableAutoUnmount(afterEach)

async function open() {
	const wrapper = shallowMount(SettingsView)
	await flushPromises()
	return wrapper
}
type View = Awaited<ReturnType<typeof open>>
const typeName = (wrapper: View, name: string) => wrapper.find('input[type="text"]').setValue(name)
const save = async (wrapper: View) => {
	await (wrapper.vm as unknown as { onSave: () => Promise<void> }).onSave()
	await flushPromises()
}
const question = (wrapper: View) => wrapper.findAllComponents(ConfirmDialog).find(d => d.props('name') === 'Ungespeicherte Änderungen')!

describe('SettingsView with several companies', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
		vi.clearAllMocks()
		companies.value = [A, B]
		companyId.value = 8
		m.route.query = {}
		m.getPerms.mockResolvedValue({ admins: ['user:alice'], users: [] })
		m.get.mockImplementation(async (path: string) => path === '/companies' ? [A, { ...B, name: 'Neu GmbH' }] : settings)
		m.put.mockResolvedValue({ ...settings, companyName: 'Neu GmbH' })
	})

	it('says which company the fields belong to, except in the shared sections', async () => {
		expect((await open()).find('[data-test="settings-company"]').exists()).toBe(true)

		m.route.query = { section: 'firmen' }
		expect((await open()).find('[data-test="settings-company"]').exists()).toBe(false)
	})

	it('saves to the chosen company and shows its new name in the switcher', async () => {
		const wrapper = await open()
		expect(m.get).toHaveBeenCalledWith('/settings?companyId=8')
		await typeName(wrapper, 'Neu GmbH')
		expect(draftStarted()).toBe(true)

		await save(wrapper)

		expect(m.put).toHaveBeenCalledWith('/settings?companyId=8', { data: expect.objectContaining({ companyName: 'Neu GmbH' }) })
		expect(companies.value[1].name).toBe('Neu GmbH')
		expect(draftStarted()).toBe(false)
	})

	it('does not report a failed save when only the list of companies could not be loaded', async () => {
		const wrapper = await open()
		m.get.mockRejectedValue(new Error('offline'))

		await save(wrapper)

		expect(m.perms).toHaveBeenCalledOnce()
		expect((wrapper.vm as unknown as { error: string }).error).toBe('')
	})

	it('asks before editing another company discards what was typed', async () => {
		const wrapper = await open()
		wrapper.findComponent(CompaniesSection).vm.$emit('edit', 3)
		expect(m.replace).toHaveBeenCalledWith({ name: 'settings', query: { company: '3' } })
		m.replace.mockClear()

		await typeName(wrapper, 'Halb getippt')
		wrapper.findComponent(CompaniesSection).vm.$emit('edit', 3)
		await flushPromises()
		expect(m.replace).not.toHaveBeenCalled()
		expect(question(wrapper).props('open')).toBe(true)

		question(wrapper).vm.$emit('confirm')
		expect(m.replace).toHaveBeenCalledWith({ name: 'settings', query: { company: '3' } })
	})

	it('notices input typed while the access lists are still loading or could not be loaded', async () => {
		let fail: (reason: Error) => void = () => {}
		m.getPerms.mockReturnValue(new Promise((_resolve, reject) => { fail = reject }))
		const wrapper = await open()
		expect(draftStarted()).toBe(false)
		await typeName(wrapper, 'Halb getippt')
		fail(new Error('offline'))
		await flushPromises()
		expect(draftStarted()).toBe(true)
	})

	it('has nothing unsaved after the access lists arrived or the archive folder was removed', async () => {
		m.get.mockResolvedValue({ ...settings, archiveEnabled: true, archiveFolderId: 60 })
		const wrapper = await open()
		expect(draftStarted()).toBe(false)
		await (wrapper.vm as unknown as { onRemoveArchiveFolder: () => Promise<void> }).onRemoveArchiveFolder()
		expect(draftStarted()).toBe(false)
	})

	it('no longer asks once the page is left', async () => {
		const wrapper = await open()
		await typeName(wrapper, 'Halb getippt')
		wrapper.unmount()
		expect(draftStarted()).toBe(false)
	})
})
