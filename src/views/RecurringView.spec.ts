/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { formatCents } from '@/utils/money'

const api = vi.hoisted(() => ({
	list: vi.fn(),
	get: vi.fn(),
	create: vi.fn(),
	update: vi.fn(),
	remove: vi.fn(),
	pause: vi.fn(),
	resume: vi.fn(),
	end: vi.fn(),
	preview: vi.fn(),
}))
const push = vi.fn()
const permission = vi.hoisted(() => ({ info: { canEdit: true } }))
const recurring = vi.hoisted(() => ({ enabled: true }))

vi.mock('@/api/recurring', () => ({
	listRecurring: (...args: unknown[]) => api.list(...args),
	getRecurring: (...args: unknown[]) => api.get(...args),
	createRecurring: (...args: unknown[]) => api.create(...args),
	updateRecurring: (...args: unknown[]) => api.update(...args),
	deleteRecurring: (...args: unknown[]) => api.remove(...args),
	pauseRecurring: (...args: unknown[]) => api.pause(...args),
	resumeRecurring: (...args: unknown[]) => api.resume(...args),
	endRecurring: (...args: unknown[]) => api.end(...args),
	previewRecurring: (...args: unknown[]) => api.preview(...args),
}))
vi.mock('vue-router', () => ({ useRouter: () => ({ push }) }))
vi.mock('@/stores/permissionStore', () => ({ usePermissionStore: () => permission }))
vi.mock('@/werkplusFeatures', () => ({ recurringEnabled: () => recurring.enabled }))
vi.mock('@/components/WerkPlusUnlockLink.vue', () => ({
	default: { template: '<a class="stub-unlock" href="https://werkwolke.de/preis?app=rechnungswerk">Mit WerkPlus freischalten</a>' },
}))
vi.mock('@nextcloud/l10n', () => ({
	translate: (_app: string, text: string, vars?: Record<string, string | number>) => {
		let out = text
		for (const [key, value] of Object.entries(vars ?? {})) {
			out = out.replace(`{${key}}`, String(value))
		}
		return out
	},
	getCanonicalLocale: () => 'de-DE',
}))
vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: {
		name: 'NcButton',
props: ['variant', 'disabled'],
emits: ['click'],
		template: '<button class="stub-button" :disabled="disabled" @click="$emit(\'click\', $event)"><slot /></button>',
	},
}))
vi.mock('@nextcloud/vue/components/NcEmptyContent', () => ({
	default: { name: 'NcEmptyContent', props: ['name', 'description'], template: '<div class="stub-empty"><h3>{{ name }}</h3><p>{{ description }}</p></div>' },
}))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: {
		name: 'NcNoteCard',
		props: ['text'],
		template: '<div class="stub-note"><slot v-if="$slots.default" /><p v-else>{{ text }}</p><slot name="actions" /></div>',
	},
}))
vi.mock('@nextcloud/vue/components/NcLoadingIcon', () => ({
	default: { name: 'NcLoadingIcon', template: '<span class="stub-loading" />' },
}))
vi.mock('@/components/ConfirmDialog.vue', () => ({
	default: {
		name: 'ConfirmDialog',
props: ['open', 'name', 'message'],
emits: ['close', 'confirm'],
		template: '<div v-if="open" class="stub-confirm"><h3>{{ name }}</h3><p>{{ message }}</p><slot /><button class="stub-confirm-action" @click="$emit(\'confirm\')">Bestätigen</button></div>',
	},
}))

import RecurringView from './RecurringView.vue'

const series = (id: number, status: 'active' | 'paused' | 'ended' = 'active') => ({
	id,
	name: id === 1 ? 'Miete' : 'Wartung',
	templateId: id + 100,
	customerId: 7,
	intervalMonths: 1,
	anchorDay: 1,
	startDate: '2027-01-01',
	billingMode: 'advance',
	endType: 'none',
	endCount: null,
	endDate: null,
	nextIndex: 0,
	nextRunDate: status === 'ended' ? null : '2027-01-01',
	mode: 'draft',
	mailSubject: null,
	mailBody: null,
	status,
	pauseReason: status === 'paused' ? 'manual' : null,
	lastErrorCode: null,
	lastErrorAt: null,
	createdAt: null,
	updatedAt: null,
	template: { id: id + 100, recipientName: id === 1 ? 'Muster GmbH' : 'Service AG', totalCents: 12000 },
})

const mountView = async () => {
	const wrapper = mount(RecurringView, { global: { plugins: [createPinia()] } })
	await flushPromises()
	return wrapper
}

const button = (wrapper: Awaited<ReturnType<typeof mountView>>, label: string) =>
	wrapper.findAll('.stub-button').find(item => item.text() === label)!

describe('RecurringView', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		permission.info.canEdit = true
		recurring.enabled = true
		api.list.mockResolvedValue([])
	})

	it('zeigt einen Leerzustand mit Anleitung und öffnet den Neue-Serie-Dialog', async () => {
		const wrapper = await mountView()

		expect(wrapper.find('.stub-empty').text()).toContain('Noch keine Serienrechnungen')
		expect(wrapper.find('.stub-empty').text()).toContain('als Entwurf zur Prüfung oder gleich festgeschrieben')
		await button(wrapper, 'Serie anlegen').trigger('click')
		expect(push).toHaveBeenCalledWith({ name: 'recurring-new' })
	})

	it('zeigt Name, Empfänger, Intervall, nächsten Termin und Betrag', async () => {
		api.list.mockResolvedValue([series(1), series(2, 'paused')])
		const wrapper = await mountView()

		expect(wrapper.text()).toContain('Miete')
		expect(wrapper.text()).toContain('Muster GmbH')
		expect(wrapper.text()).toContain('monatlich')
		expect(wrapper.text()).toContain('01.01.2027')
		expect(wrapper.text()).toContain(formatCents(12000))
		await wrapper.find('.rw-recurring-row').trigger('click')
		expect(push).toHaveBeenCalledWith({ name: 'recurring-detail', params: { id: '1' } })
	})

	it('hält eine Serie nach Bestätigung an', async () => {
		api.list.mockResolvedValue([series(1)])
		api.pause.mockResolvedValue(series(1, 'paused'))
		const wrapper = await mountView()

		await button(wrapper, 'Anhalten').trigger('click')
		expect(wrapper.find('.stub-confirm').text()).toContain('Solange die Serie angehalten ist, werden für sie keine Termine vorgemerkt.')
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()

		expect(api.pause).toHaveBeenCalledWith(1)
		expect(wrapper.text()).toContain('Angehalten')
	})

	it('fragt bei Fortsetzen nach dem Nachholen verpasster Termine', async () => {
		api.list.mockResolvedValue([series(2, 'paused')])
		api.resume.mockResolvedValue(series(2))
		const wrapper = await mountView()

		await button(wrapper, 'Fortsetzen').trigger('click')
		expect(wrapper.find('.stub-confirm').text()).toContain('Verpasste Termine als Entwürfe nachholen')
		await wrapper.find('.stub-confirm input[type=checkbox]').setValue(true)
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()

		expect(api.resume).toHaveBeenCalledWith(2, true)
	})

	it('beendet und löscht eine Serie nur nach Bestätigung', async () => {
		api.list.mockResolvedValue([series(1), series(2)])
		api.end.mockResolvedValue(series(1, 'ended'))
		api.remove.mockResolvedValue(undefined)
		const wrapper = await mountView()

		await button(wrapper, 'Beenden').trigger('click')
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()
		expect(api.end).toHaveBeenCalledWith(1)

		const rows = wrapper.findAll('.rw-recurring-row')
		const deleteButton = rows[1].findAll('.stub-button').find(item => item.text() === 'Löschen')!
		await deleteButton.trigger('click')
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()
		expect(api.remove).toHaveBeenCalledWith(2)
	})

	it('sperrt Anlegen, Bearbeiten und Fortsetzen ohne Flag, aber nicht Pause und Löschen', async () => {
		recurring.enabled = false
		api.list.mockResolvedValue([series(1), series(2, 'paused')])
		const wrapper = await mountView()

		expect(button(wrapper, 'Serie anlegen')).toBeUndefined()
		expect(button(wrapper, 'Fortsetzen')).toBeUndefined()
		expect(button(wrapper, 'Beenden')).toBeUndefined()
		expect(button(wrapper, 'Anhalten')).toBeDefined()
		expect(button(wrapper, 'Löschen')).toBeDefined()
		expect(wrapper.text()).toContain('Serienrechnungen sind Teil von WerkPlus')
		expect(wrapper.text()).toContain('Der geplante Lauf ist pausiert')
		expect(wrapper.find('.stub-unlock').exists()).toBe(true)
	})

	it('blendet alle Änderungsaktionen ohne Bearbeitungsrecht aus', async () => {
		permission.info.canEdit = false
		api.list.mockResolvedValue([series(1), series(2, 'paused')])
		const wrapper = await mountView()

		expect(button(wrapper, 'Serie anlegen')).toBeUndefined()
		expect(button(wrapper, 'Anhalten')).toBeUndefined()
		expect(button(wrapper, 'Fortsetzen')).toBeUndefined()
		expect(button(wrapper, 'Beenden')).toBeUndefined()
		expect(button(wrapper, 'Löschen')).toBeUndefined()
	})

	it('zeigt einen fehlgeschlagenen letzten Lauf in der Statusspalte', async () => {
		api.list.mockResolvedValue([{ ...series(1), lastErrorCode: 'RECURRING_RUN_FAILED', status: 'paused', pauseReason: 'manual' }])
		const wrapper = await mountView()

		expect(wrapper.text()).toContain('Letzter Lauf fehlgeschlagen')
	})

	it('zeigt bei owner_no_access den Hinweis „Zuständige Person ohne Zugriff"', async () => {
		api.list.mockResolvedValue([{ ...series(2, 'paused'), pauseReason: 'owner_no_access' }])
		const wrapper = await mountView()

		expect(wrapper.text()).toContain('Zuständige Person ohne Zugriff')
	})

	it('zeigt die Servermeldung, wenn eine Serie mit erzeugten Läufen nicht gelöscht werden kann', async () => {
		api.list.mockResolvedValue([series(1)])
		api.remove.mockRejectedValue(new Error('Eine Serie mit erzeugten Läufen kann nicht gelöscht werden.'))
		const wrapper = await mountView()

		await button(wrapper, 'Löschen').trigger('click')
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()

		expect(wrapper.find('.stub-note').text()).toContain('kann nicht gelöscht werden')
	})

	it('nennt in der Liste, was an einer Serie noch offen ist', async () => {
		api.list.mockResolvedValue([{ ...series(1), openFailure: 'send_failed' }, { ...series(2), openFailure: 'commit_failed' }])
		const wrapper = await mountView()

		const rows = wrapper.findAll('.rw-recurring-row')
		expect(rows[0].text()).toContain('Versand gescheitert')
		expect(rows[1].text()).toContain('Festschreiben gescheitert')
	})
})
