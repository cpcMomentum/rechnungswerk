/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi, beforeEach } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import type { PermissionInfo } from '@/api/permissions'

const getPermissionInfo = vi.fn<() => Promise<PermissionInfo>>()
const openArchive = vi.fn()
const links = vi.hoisted(() => ({
	buy: '',
	features: '',
	trial: '',
	source: 'https://werkwolke.de/quellcode?app=rechnungswerk&version=0.10.0',
}))

vi.mock('@/api/permissions', () => ({
	getPermissionInfo: () => getPermissionInfo(),
}))
vi.mock('@/werkplusLinks', () => ({ werkplusLinks: () => links }))
const sepa = vi.fn<() => boolean>(() => false)
const openBatches = vi.fn<() => boolean>(() => false)
vi.mock('@/werkplusFeatures', () => ({ sepaEnabled: () => sepa(), sepaOpenBatches: () => openBatches() }))

vi.mock('@/components/WhatsNewDialog.vue', () => ({
	default: {
		name: 'WhatsNewDialog',
		setup(_: unknown, { expose }: { expose: (e: Record<string, unknown>) => void }) {
			expose({ openArchive })
			return () => null
		},
	},
}))

vi.mock('@nextcloud/vue/components/NcContent', () => ({ default: { name: 'NcContent', template: '<div><slot /></div>' } }))
vi.mock('@nextcloud/vue/components/NcAppContent', () => ({ default: { name: 'NcAppContent', template: '<div><slot /></div>' } }))
vi.mock('@nextcloud/vue/components/NcAppNavigation', () => ({
	default: { name: 'NcAppNavigation', template: '<nav><slot /><footer class="stub-footer"><slot name="footer" /></footer></nav>' },
}))
vi.mock('@nextcloud/vue/components/NcAppNavigationItem', () => ({
	default: {
		name: 'NcAppNavigationItem',
		props: ['name', 'to'],
		emits: ['click'],
		template: '<a class="stub-nav" href="#" @click="$emit(\'click\', $event)">{{ name }}</a>',
	},
}))
vi.mock('@nextcloud/vue/components/NcEmptyContent', () => ({
	default: { name: 'NcEmptyContent', props: ['name', 'description'], template: '<div class="stub-empty">{{ name }}<slot name="action" /></div>' },
}))
vi.mock('@/components/McpKeysSettings.vue', () => ({
	default: { name: 'McpKeysSettings', props: { silent: Boolean }, template: '<div class="stub-mcp-keys" />' },
}))
vi.mock('@nextcloud/vue/components/NcButton', () => ({ default: { name: 'NcButton', template: '<button><slot /></button>' } }))
vi.mock('@/components/CompanySwitcher.vue', () => ({ default: { name: 'CompanySwitcher', template: '<div class="stub-switcher" />' } }))
const loadCompanies = vi.fn<() => Promise<void>>()
vi.mock('@/company', async () => ({ companyReload: (await import('vue')).ref(0), loadCompanies: () => loadCompanies() }))
vi.mock('@nextcloud/vue/components/NcLoadingIcon', () => ({ default: { name: 'NcLoadingIcon', template: '<span />' } }))

import App from './App.vue'

const mountApp = async (info: PermissionInfo) => {
	getPermissionInfo.mockResolvedValue(info)
	const wrapper = mount(App, {
		global: { plugins: [createPinia()], stubs: { 'router-view': true } },
	})
	await flushPromises()
	return wrapper
}

const footer = (wrapper: Awaited<ReturnType<typeof mountApp>>) =>
	wrapper.findAll('.stub-footer .stub-nav').map(a => a.text())

describe('App-Navigation', () => {
	beforeEach(() => {
		openArchive.mockReset()
		loadCompanies.mockReset().mockResolvedValue()
	})

	it('zeigt ohne die Firmenliste keine Belege, sondern einen neuen Versuch', async () => {
		loadCompanies.mockRejectedValueOnce(new Error('offline'))
		const wrapper = await mountApp({ isAdmin: true, isNextcloudAdmin: false, hasAccess: true, canEdit: true })
		expect(wrapper.find('router-view-stub').exists()).toBe(false)

		await wrapper.find('button').trigger('click')
		await flushPromises()
		expect(wrapper.find('router-view-stub').exists()).toBe(true)
	})

	it('ordnet den Fuss nach dem Design-System', async () => {
		const wrapper = await mountApp({ isAdmin: true, isNextcloudAdmin: false, hasAccess: true, canEdit: true })

		expect(footer(wrapper)).toEqual(['Protokoll', 'Neuerungen', 'Einstellungen', 'Verwaltung', 'Quellcode (AGPL)'])
	})

	it('blendet die Verwaltung fuer Nicht-Admins aus', async () => {
		const wrapper = await mountApp({ isAdmin: false, isNextcloudAdmin: false, hasAccess: true, canEdit: true })

		expect(footer(wrapper)).toEqual(['Protokoll', 'Neuerungen', 'Einstellungen', 'Quellcode (AGPL)'])
	})

	it('oeffnet bei „Neuerungen" das Archiv, ohne die Seite zu wechseln', async () => {
		const wrapper = await mountApp({ isAdmin: false, isNextcloudAdmin: false, hasAccess: true, canEdit: true })
		const item = wrapper.findAll('.stub-nav').find(a => a.text() === 'Neuerungen')!
		const event = new MouseEvent('click', { cancelable: true })

		item.element.dispatchEvent(event)

		expect(openArchive).toHaveBeenCalledTimes(1)
		expect(event.defaultPrevented).toBe(true)
	})

	it('zeigt „Lastschriften“ nur mit der WerkPlus-Freischaltung', async () => {
		const main = (w: Awaited<ReturnType<typeof mountApp>>) => w.findAll('.stub-nav').map(a => a.text())
		sepa.mockReturnValue(false)
		expect(main(await mountApp({ isAdmin: false, isNextcloudAdmin: false, hasAccess: true, canEdit: true }))).not.toContain('Lastschriften')

		sepa.mockReturnValue(true)
		const items = main(await mountApp({ isAdmin: false, isNextcloudAdmin: false, hasAccess: true, canEdit: true }))
		expect(items.indexOf('Lastschriften')).toBe(items.indexOf('Aufträge') + 1)
	})

	it('zeigt „Lastschriften“ nach Lizenzende weiter, solange Sammeldateien offen sind', async () => {
		sepa.mockReturnValue(false)
		openBatches.mockReturnValue(true)

		const items = (await mountApp({ isAdmin: false, isNextcloudAdmin: false, hasAccess: true, canEdit: true })).findAll('.stub-nav').map(a => a.text())
		expect(items).toContain('Lastschriften')
		openBatches.mockReturnValue(false)
	})

	it('zeigt den Bereich Serienrechnungen in der Hauptnavigation', async () => {
		const wrapper = await mountApp({ isAdmin: false, isNextcloudAdmin: false, hasAccess: true, canEdit: true })
		const items = wrapper.findAll('.stub-nav').map(a => a.text())

		expect(items).toContain('Serienrechnungen')
		expect(items.indexOf('Aufträge')).toBe(items.indexOf('Rechnungen') + 1)
	})

	it('zeigt ohne Zugriff weder Navigation noch Neuerungen', async () => {
		const wrapper = await mountApp({ isAdmin: false, isNextcloudAdmin: false, hasAccess: false, canEdit: false })

		expect(wrapper.find('.stub-nav').exists()).toBe(false)
		expect(wrapper.find('.stub-empty').text()).toBe('Kein Zugriff')
	})

	it('bindet ohne Zugriff die eigenen KI-Schlüssel zum Widerrufen ein, ohne Fehlerkasten', async () => {
		const wrapper = await mountApp({ isAdmin: false, isNextcloudAdmin: false, hasAccess: false, canEdit: false })

		const keys = wrapper.findComponent({ name: 'McpKeysSettings' })
		expect(keys.exists()).toBe(true)
		expect(keys.props('silent')).toBe(true)
		expect(wrapper.find('.stub-empty').element.contains(keys.element)).toBe(true)
	})

	it('zeigt mit Zugriff keine KI-Schlüssel auf der Startseite', async () => {
		const wrapper = await mountApp({ isAdmin: false, isNextcloudAdmin: false, hasAccess: true, canEdit: true })

		expect(wrapper.findComponent({ name: 'McpKeysSettings' }).exists()).toBe(false)
	})
})
