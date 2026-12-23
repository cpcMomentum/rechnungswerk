/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi, beforeEach } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import type { ApiKey, CreatedApiKey } from '@/api/apiKeys'

const getApiKeys = vi.fn<() => Promise<ApiKey[]>>()
const createApiKey = vi.fn<(name: string, scopes: string[], rateLimit: number | null) => Promise<CreatedApiKey>>()
const revokeApiKey = vi.fn<(id: number) => Promise<void>>()

vi.mock('@/api/apiKeys', () => ({
	getApiKeys: () => getApiKeys(),
	createApiKey: (name: string, scopes: string[], rateLimit: number | null) => createApiKey(name, scopes, rateLimit),
	revokeApiKey: (id: number) => revokeApiKey(id),
}))

const scopes = vi.fn<() => string[]>()
vi.mock('@/apiKeyScopes', () => ({
	apiKeyScopes: () => scopes(),
}))

vi.mock('@/werkplusLinks', () => ({
	werkplusLinks: () => ({ buy: 'https://werkwolke.de/preis?app=rechnungswerk', features: '', trial: '' }),
}))

vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: {
		name: 'NcButton',
		props: ['variant', 'disabled'],
		emits: ['click'],
		template: '<button class="stub-button" :disabled="disabled" @click="$emit(\'click\')"><slot /></button>',
	},
}))
vi.mock('@nextcloud/vue/components/NcModal', () => ({
	default: {
		name: 'NcModal',
		props: ['name'],
		emits: ['close'],
		template: '<div v-if="true" class="stub-modal"><slot /></div>',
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
		props: ['open', 'name', 'message', 'confirmLabel'],
		emits: ['close', 'confirm'],
		template: '<div v-if="open" class="stub-confirm"><button class="stub-confirm-ok" @click="$emit(\'confirm\')" /></div>',
	},
}))

import ApiKeysSection from './ApiKeysSection.vue'

const KEY: ApiKey = {
	id: 1,
	ownerId: 'alice',
	name: 'WerkPlus',
	keyPrefix: 'rwrk_abc123',
	scopes: ['invoices:create', 'invoices:read'],
	createdAt: 1760000000,
	lastUsedAt: null,
	revokedAt: null,
	rateLimit: null,
}

describe('ApiKeysSection', () => {
	beforeEach(() => {
		scopes.mockReset()
		scopes.mockReturnValue([
			'invoices:create',
'invoices:commit',
'invoices:send',
'invoices:pay',
'invoices:cancel',
			'invoices:read',
'invoices:pdf',
'invoices:delete',
'mandates:create',
'mandates:read',
'mandates:revoke',
			'recurring:read',
			'recurring:write',
		])
		getApiKeys.mockReset()
		createApiKey.mockReset()
		revokeApiKey.mockReset()
	})

	it('zeigt einen leeren Hinweis ohne Schlüssel', async () => {
		getApiKeys.mockResolvedValue([])
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		expect(wrapper.text()).toContain('Noch kein API-Schlüssel angelegt.')
		expect(wrapper.find('table').exists()).toBe(false)
	})

	it('listet die Schlüssel mit ihren Rechten', async () => {
		getApiKeys.mockResolvedValue([KEY])
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		expect(wrapper.find('table').text()).toContain('WerkPlus')
		expect(wrapper.find('table').text()).toContain('rwrk_abc123')
		expect(wrapper.find('table').text()).toContain('Rechnungen anlegen, Rechnungen lesen')
	})

	it('legt die Tabelle in einen Scroll-Wrapper', async () => {
		getApiKeys.mockResolvedValue([KEY])
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		expect(wrapper.find('.rw-api-keys__wrap > .rw-api-keys__table').exists()).toBe(true)
	})

	it('zeigt widerrufene Schlüssel ohne Widerrufs-Knopf', async () => {
		getApiKeys.mockResolvedValue([{ ...KEY, revokedAt: 1759999999 }])
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		const labels = wrapper.findAll('.stub-button').map((b) => b.text())
		expect(wrapper.text()).toContain('Widerrufen')
		expect(labels).toContain('API-Schlüssel anlegen')
		expect(labels).not.toContain('Widerrufen')
	})

	it('zeigt den Klartext nach dem Anlegen genau einmal', async () => {
		getApiKeys.mockResolvedValue([])
		createApiKey.mockResolvedValue({ ...KEY, plaintext: 'rwrk_newplaintext' })
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		await wrapper.find('.stub-button').trigger('click')
		const nameInput = wrapper.find('input[type="text"]')
		await nameInput.setValue('WerkPlus')
		const checkboxes = wrapper.findAll('input[type="checkbox"]')
		await checkboxes[0].setValue(true)
		// [0] anlegen öffnet das Modal, [1] ist Abbrechen, [2] ist Anlegen.
		await wrapper.findAll('.stub-button')[2].trigger('click')
		await flushPromises()

		expect(createApiKey).toHaveBeenCalledWith('WerkPlus', ['invoices:create'], null)
		expect(wrapper.text()).toContain('rwrk_newplaintext')
	})

	it('Grenze des freien Umfangs: Meldung mit Link „Mit WerkPlus freischalten“', async () => {
		getApiKeys.mockResolvedValue([])
		createApiKey.mockRejectedValue({ status: 403, message: 'API-Schlüssel erfordern eine aktive WerkPlus-Lizenz.', werkplusLimit: true })
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		await wrapper.find('.stub-button').trigger('click')
		await wrapper.find('input[type="text"]').setValue('WerkPlus')
		await wrapper.findAll('input[type="checkbox"]')[0].setValue(true)
		await wrapper.findAll('.stub-button')[2].trigger('click')
		await flushPromises()

		const note = wrapper.find('.stub-note--error')
		expect(note.text()).toContain('API-Schlüssel erfordern eine aktive WerkPlus-Lizenz.')
		const link = note.find('a')
		expect(link.text()).toBe('Mit WerkPlus freischalten')
		expect(link.attributes('href')).toBe('https://werkwolke.de/preis?app=rechnungswerk')
	})

	it('andere Fehler beim Anlegen: kein Freischalt-Link', async () => {
		getApiKeys.mockResolvedValue([])
		createApiKey.mockRejectedValue({ status: 400, message: 'Ungültige Rechte.' })
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		await wrapper.find('.stub-button').trigger('click')
		await wrapper.find('input[type="text"]').setValue('WerkPlus')
		await wrapper.findAll('input[type="checkbox"]')[0].setValue(true)
		await wrapper.findAll('.stub-button')[2].trigger('click')
		await flushPromises()

		expect(wrapper.find('.stub-note--error').text()).toContain('Ungültige Rechte.')
		expect(wrapper.find('.stub-note--error a').exists()).toBe(false)
	})

	it('bietet das Löschen eigener Entwürfe als eigenes Recht an', async () => {
		getApiKeys.mockResolvedValue([])
		createApiKey.mockResolvedValue({ ...KEY, plaintext: 'rwrk_newplaintext' })
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		await wrapper.find('.stub-button').trigger('click')
		expect(wrapper.text()).toContain('Der Name ist im Protokoll für alle App-Nutzer sichtbar.')
		const deleteScope = wrapper.findAll('.rw-api-keys__scope').find((l) => l.text() === 'Eigene Entwürfe löschen')
		expect(deleteScope).toBeDefined()
		await wrapper.find('input[type="text"]').setValue('WerkPlus')
		await deleteScope!.find('input').setValue(true)
		await wrapper.findAll('.stub-button')[2].trigger('click')
		await flushPromises()

		expect(createApiKey).toHaveBeenCalledWith('WerkPlus', ['invoices:delete'], null)
	})

	it('übergibt ein gesetztes Rate-Limit', async () => {
		getApiKeys.mockResolvedValue([])
		createApiKey.mockResolvedValue({ ...KEY, plaintext: 'rwrk_newplaintext' })
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		await wrapper.find('.stub-button').trigger('click')
		await wrapper.find('input[type="text"]').setValue('WerkPlus')
		await wrapper.find('input[type="checkbox"]').setValue(true)
		await wrapper.find('input[type="number"]').setValue('500')
		await wrapper.findAll('.stub-button')[2].trigger('click')
		await flushPromises()

		expect(createApiKey).toHaveBeenCalledWith('WerkPlus', ['invoices:create'], 500)
	})

	it('zeigt ein eigenes Rate-Limit und den Standard an', async () => {
		getApiKeys.mockResolvedValue([
			{ ...KEY, id: 1, rateLimit: 500 },
			{ ...KEY, id: 2 },
		])
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		expect(wrapper.find('table').text()).toContain('500')
		expect(wrapper.find('table').text()).toContain('Standard (60)')
	})

	it('bietet genau die Rechte aus der Liste des Servers an', async () => {
		scopes.mockReturnValue(['invoices:read', 'mandates:create'])
		getApiKeys.mockResolvedValue([])
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		await wrapper.find('.stub-button').trigger('click')

		expect(wrapper.findAll('.rw-api-keys__scope').map((l) => l.text())).toEqual(['Rechnungen lesen', 'Mandate anlegen'])
	})

	it('zeigt ein Recht ohne Beschriftung mit seinem Namen', async () => {
		scopes.mockReturnValue(['future:thing'])
		getApiKeys.mockResolvedValue([])
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		await wrapper.find('.stub-button').trigger('click')

		expect(wrapper.findAll('.rw-api-keys__scope').map((l) => l.text())).toEqual(['future:thing'])
	})

	it('bietet die Serienrechte mit verständlichen Labels an', async () => {
		scopes.mockReturnValue(['recurring:read', 'recurring:write'])
		getApiKeys.mockResolvedValue([])
		const wrapper = mount(ApiKeysSection)

		await wrapper.find('.stub-button').trigger('click')

		expect(wrapper.findAll('.rw-api-keys__scope').map((label) => label.text())).toEqual([
			'Serienrechnungen lesen',
			'Serienrechnungen verwalten',
		])
	})

	it('vergibt die Mandatsrechte einzeln', async () => {
		getApiKeys.mockResolvedValue([])
		createApiKey.mockResolvedValue({ ...KEY, plaintext: 'rwrk_newplaintext' })
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		await wrapper.find('.stub-button').trigger('click')
		const labels = wrapper.findAll('.rw-api-keys__scope')
		expect(labels.map((l) => l.text())).toEqual(expect.arrayContaining(['Mandate anlegen', 'Alle Mandate lesen', 'Selbst angelegte Mandate widerrufen']))
		await wrapper.find('input[type="text"]').setValue('Shop')
		await labels.find((l) => l.text() === 'Mandate anlegen')!.find('input').setValue(true)
		await wrapper.findAll('.stub-button')[2].trigger('click')
		await flushPromises()

		expect(createApiKey).toHaveBeenCalledWith('Shop', ['mandates:create'], null)
	})

	it('beschriftet vergebene Mandatsrechte in der Liste', async () => {
		getApiKeys.mockResolvedValue([{ ...KEY, scopes: ['mandates:read', 'mandates:revoke'] }])
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		expect(wrapper.find('table').text()).toContain('Alle Mandate lesen, Selbst angelegte Mandate widerrufen')
	})

	it('zeigt Ladefehler und formatiert die letzte Verwendung', async () => {
		getApiKeys.mockRejectedValueOnce(new Error('Laden fehlgeschlagen'))
		const failed = mount(ApiKeysSection)
		await flushPromises()
		expect(failed.find('.stub-note--error').text()).toContain('Laden fehlgeschlagen')

		getApiKeys.mockResolvedValueOnce([{ ...KEY, lastUsedAt: 1760000001 }])
		const wrapper = mount(ApiKeysSection)
		await flushPromises()
		expect(wrapper.find('table').text()).not.toContain('nie')
	})

	it('widerruft einen Schlüssel nach Bestätigung', async () => {
		getApiKeys.mockResolvedValueOnce([KEY]).mockResolvedValueOnce([])
		revokeApiKey.mockResolvedValue(undefined)
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		const revoke = wrapper.findAll('.stub-button').find(button => button.text() === 'Widerrufen')!
		await revoke.trigger('click')
		await wrapper.find('.stub-confirm-ok').trigger('click')
		await flushPromises()

		expect(revokeApiKey).toHaveBeenCalledWith(1)
		expect(wrapper.text()).toContain('Noch kein API-Schlüssel angelegt.')
	})

	it('kopiert den neu angelegten Schlüssel und bestätigt das Kopieren', async () => {
		getApiKeys.mockResolvedValue([])
		createApiKey.mockResolvedValue({ ...KEY, plaintext: 'rwrk_newplaintext' })
		const writeText = vi.fn().mockResolvedValue(undefined)
		Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
		const wrapper = mount(ApiKeysSection)
		await flushPromises()

		await wrapper.find('.stub-button').trigger('click')
		await wrapper.find('input[type="text"]').setValue('WerkPlus')
		await wrapper.find('input[type="checkbox"]').setValue(true)
		await wrapper.findAll('.stub-button')[2].trigger('click')
		await flushPromises()
		const copy = wrapper.findAll('.stub-button').find(button => button.text() === 'Kopieren')!
		await copy.trigger('click')
		await flushPromises()

		expect(writeText).toHaveBeenCalledWith('rwrk_newplaintext')
		expect(wrapper.text()).toContain('Kopiert')
	})
})
