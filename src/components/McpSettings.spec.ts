/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import type { McpAccess, McpStatus } from '@/api/mcp'
import McpSettings from './McpSettings.vue'

const get = vi.fn<() => Promise<McpStatus>>()
const setSwitchedOn = vi.fn<(on: boolean) => Promise<McpStatus>>()
const setKeyDays = vi.fn<(days: number) => Promise<McpStatus>>()
const blockAccess = vi.fn<(id: number) => Promise<McpStatus>>()
const unblockAccess = vi.fn<(id: number) => Promise<McpStatus>>()

vi.mock('@/api/mcp', () => ({
	default: {
		get: () => get(),
		setSwitchedOn: (on: boolean) => setSwitchedOn(on),
		setKeyDays: (days: number) => setKeyDays(days),
		blockAccess: (id: number) => blockAccess(id),
		unblockAccess: (id: number) => unblockAccess(id),
	},
}))
vi.mock('@nextcloud/dialogs', () => ({ showError: vi.fn(), showSuccess: vi.fn() }))
vi.mock('@/werkplusLinks', () => ({ werkplusLinks: () => ({ buy: 'https://werkwolke.de/preis?app=rechnungswerk' }) }))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: {
		name: 'NcNoteCard',
		props: ['type', 'text'],
		template: '<div :class="[\'stub-note\', \'stub-note--\' + type]"><slot>{{ text }}</slot></div>',
	},
}))
vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: {
		name: 'NcButton',
		props: ['disabled', 'variant'],
		emits: ['click'],
		template: '<button class="stub-button" :disabled="disabled" @click="$emit(\'click\')"><slot /></button>',
	},
}))
vi.mock('@nextcloud/vue/components/NcTextField', () => ({
	default: {
		name: 'NcTextField',
		props: ['modelValue', 'disabled'],
		emits: ['update:modelValue'],
		template: '<input class="stub-field" :value="modelValue" :disabled="disabled" @input="$emit(\'update:modelValue\', $event.target.value)">',
	},
}))
vi.mock('@nextcloud/vue/components/NcCheckboxRadioSwitch', () => ({
	default: {
		name: 'NcCheckboxRadioSwitch',
		props: ['modelValue', 'disabled', 'type'],
		emits: ['update:modelValue'],
		template: '<label class="stub-switch"><input type="checkbox" :checked="modelValue" :disabled="disabled" @change="$emit(\'update:modelValue\', $event.target.checked)"><slot /></label>',
	},
}))

const status = (overrides: Partial<McpStatus> = {}): McpStatus => ({
	switchedOn: false,
	ready: false,
	licensed: true,
	resourceUrl: 'https://cloud.example/apps/rechnungswerk/mcp',
	clients: 2,
	problems: [],
	keyDays: 90,
	minKeyDays: 1,
	maxKeyDays: 365,
	accesses: [],
	...overrides,
})

const access = (overrides: Partial<McpAccess> = {}): McpAccess => ({
	id: 3,
	userId: 'anna',
	displayName: 'Anna Muster',
	credential: 'key:7',
	via: 'key',
	keyName: 'Laptop',
	firstSeen: 1700000000,
	lastUsed: 1700100000,
	blockedAt: null,
	...overrides,
})

const buttons = (wrapper: ReturnType<typeof mount>, label: string) => wrapper.findAll('button').filter((b) => b.text() === label)

describe('McpSettings', () => {
	beforeEach(() => {
		get.mockReset()
		setSwitchedOn.mockReset()
		setKeyDays.mockReset()
		blockAccess.mockReset()
		unblockAccess.mockReset()
	})

	it('shows a neutral note instead of an error when the server allows only Nextcloud admins (#518)', async () => {
		get.mockRejectedValue({ response: { status: 403 } })
		const wrapper = mount(McpSettings)
		await flushPromises()

		expect(wrapper.find('.stub-note--error').exists()).toBe(false)
		expect(wrapper.find('.stub-note--info').text()).toBe('Diesen Bereich verwalten Nextcloud-Server-Administratoren.')
		expect(wrapper.text()).not.toContain('Den KI-Zugriff schalten nur Nextcloud-Administratoren ein.')
		expect(wrapper.find('.stub-switch').exists()).toBe(false)
	})

	it('still reports other load failures as an error', async () => {
		get.mockRejectedValue({ response: { status: 500 } })
		const wrapper = mount(McpSettings)
		await flushPromises()

		expect(wrapper.find('.stub-note--error').text()).toBe('Der Stand des KI-Zugriffs konnte nicht geladen werden.')
	})

	it('names WerkPlus and locks the switch without a license', async () => {
		get.mockResolvedValue(status({ licensed: false }))
		const wrapper = mount(McpSettings)
		await flushPromises()

		expect(wrapper.find('.stub-note--info').text()).toContain('Teil von WerkPlus')
		expect(wrapper.find('.rw-werkplus-unlock').attributes('href')).toContain('werkwolke.de')
		expect(wrapper.find('input').attributes('disabled')).toBeDefined()
	})

	it('keeps an already switched-on endpoint switchable off without a license', async () => {
		get.mockResolvedValue(status({ licensed: false, switchedOn: true }))
		setSwitchedOn.mockResolvedValue(status({ licensed: false, switchedOn: false }))
		const wrapper = mount(McpSettings)
		await flushPromises()

		const input = wrapper.find('input')
		expect(input.attributes('disabled')).toBeUndefined()
		await input.setValue(false)
		await flushPromises()

		expect(setSwitchedOn).toHaveBeenCalledWith(false)
		expect((wrapper.find('input').element as HTMLInputElement).checked).toBe(false)
	})

	it('shows the address to enter in Claude once ready', async () => {
		get.mockResolvedValue(status({ switchedOn: true, ready: true }))
		const wrapper = mount(McpSettings)
		await flushPromises()

		expect(wrapper.find('.stub-note--success code').text()).toBe('https://cloud.example/apps/rechnungswerk/mcp')
		expect(wrapper.find('.stub-note--info').exists()).toBe(false)
	})

	it('lists what is missing while switched on', async () => {
		get.mockResolvedValue(status({ switchedOn: true, problems: ['oidc fehlt', 'URL fehlt'] }))
		const wrapper = mount(McpSettings)
		await flushPromises()

		expect(wrapper.findAll('.stub-note--warning p').map((p) => p.text())).toEqual(['oidc fehlt', 'URL fehlt'])
	})

	it('shows the server message when switching on is refused', async () => {
		get.mockResolvedValue(status())
		setSwitchedOn.mockRejectedValue({ response: { data: { error: 'Der KI-Zugriff über MCP ist Teil von WerkPlus.' } } })
		const wrapper = mount(McpSettings)
		await flushPromises()

		await wrapper.find('input').setValue(true)
		await flushPromises()

		expect(wrapper.find('.stub-note--error').text()).toBe('Der KI-Zugriff über MCP ist Teil von WerkPlus.')
	})

	it('says that keys need no occ', async () => {
		get.mockResolvedValue(status())
		const wrapper = mount(McpSettings)
		await flushPromises()

		expect(wrapper.text()).toContain('Für Schlüssel ist kein occ nötig')
		expect(wrapper.text()).toContain('oidc-Clients für claude.ai')
	})

	it('saves the key validity in days', async () => {
		get.mockResolvedValue(status())
		setKeyDays.mockResolvedValue(status({ keyDays: 30 }))
		const wrapper = mount(McpSettings)
		await flushPromises()

		expect((wrapper.find('.stub-field').element as HTMLInputElement).value).toBe('90')
		expect(buttons(wrapper, 'Speichern')[0]!.attributes('disabled')).toBeDefined()

		await wrapper.find('.stub-field').setValue('30')
		await buttons(wrapper, 'Speichern')[0]!.trigger('click')
		await flushPromises()

		expect(setKeyDays).toHaveBeenCalledWith(30)
		expect((wrapper.find('.stub-field').element as HTMLInputElement).value).toBe('30')
	})

	it('rejects a non-integer validity without calling the server', async () => {
		get.mockResolvedValue(status())
		const wrapper = mount(McpSettings)
		await flushPromises()

		await wrapper.find('.stub-field').setValue('1.5')
		await buttons(wrapper, 'Speichern')[0]!.trigger('click')

		expect(setKeyDays).not.toHaveBeenCalled()
		expect(wrapper.find('.stub-note--error').text()).toBe('Bitte eine ganze Zahl eingeben.')
	})

	it('shows the server message for an invalid validity', async () => {
		get.mockResolvedValue(status())
		setKeyDays.mockRejectedValue({ response: { data: { error: 'Zwischen 1 und 365 Tagen.' } } })
		const wrapper = mount(McpSettings)
		await flushPromises()

		await wrapper.find('.stub-field').setValue('999')
		await buttons(wrapper, 'Speichern')[0]!.trigger('click')
		await flushPromises()

		expect(wrapper.find('.stub-note--error').text()).toBe('Zwischen 1 und 365 Tagen.')
	})

	it('lists accesses with person, credential and status', async () => {
		get.mockResolvedValue(status({
			accesses: [
				access(),
				access({ id: 4, displayName: 'Ben', via: 'oauth', credential: 'abcdefghijklmnopqrstuvwxyz', keyName: null, blockedAt: 1700200000 }),
			],
		}))
		const wrapper = mount(McpSettings)
		await flushPromises()

		const rows = wrapper.findAll('tbody tr')
		expect(rows).toHaveLength(2)
		expect(rows[0]!.find('th').text()).toContain('Anna Muster')
		expect(rows[0]!.find('th').text()).toContain('Schlüssel „Laptop“')
		expect(rows[0]!.text()).toContain('Aktiv')
		expect(rows[1]!.find('th').text()).toContain('OAuth-Client abcdefghijklmnop…')
		expect(rows[1]!.text()).toContain('Gesperrt')
	})

	it('blocks an access and takes over the returned state', async () => {
		get.mockResolvedValue(status({ accesses: [access()] }))
		blockAccess.mockResolvedValue(status({ accesses: [access({ blockedAt: 1700200000 })] }))
		const wrapper = mount(McpSettings)
		await flushPromises()

		await buttons(wrapper, 'Person sperren')[0]!.trigger('click')
		await flushPromises()

		expect(blockAccess).toHaveBeenCalledWith(3)
		expect(wrapper.find('tbody').text()).toContain('Gesperrt')
		expect(buttons(wrapper, 'Person entsperren')).toHaveLength(1)
	})

	it('unblocks an access', async () => {
		get.mockResolvedValue(status({ accesses: [access({ blockedAt: 1700200000 })] }))
		unblockAccess.mockResolvedValue(status({ accesses: [access()] }))
		const wrapper = mount(McpSettings)
		await flushPromises()

		await buttons(wrapper, 'Person entsperren')[0]!.trigger('click')
		await flushPromises()

		expect(unblockAccess).toHaveBeenCalledWith(3)
		expect(buttons(wrapper, 'Person sperren')).toHaveLength(1)
	})

	it('shows a message when blocking fails', async () => {
		get.mockResolvedValue(status({ accesses: [access()] }))
		blockAccess.mockRejectedValue({ response: { data: { error: 'Zugang nicht gefunden.' } } })
		const wrapper = mount(McpSettings)
		await flushPromises()

		await buttons(wrapper, 'Person sperren')[0]!.trigger('click')
		await flushPromises()

		expect(wrapper.find('.stub-note--error').text()).toBe('Zugang nicht gefunden.')
	})

	it('explains that a block covers the whole person', async () => {
		get.mockResolvedValue(status({ accesses: [access()] }))
		const wrapper = mount(McpSettings)
		await flushPromises()

		expect(wrapper.text()).toContain('Eine Sperre gilt für die ganze Person: für alle ihre Schlüssel und verbundenen Werkzeuge, auch für später angelegte.')
	})

	it('shows an empty hint without accesses', async () => {
		get.mockResolvedValue(status())
		const wrapper = mount(McpSettings)
		await flushPromises()

		expect(wrapper.text()).toContain('Noch keine Verbindungen.')
		expect(wrapper.find('table').exists()).toBe(false)
	})
})
