/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import type { AuditEntry } from '@/api/audit'

const getAudit = vi.fn()

vi.mock('@/api/audit', () => ({
	getAudit: (...args: unknown[]) => getAudit(...args),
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
		props: ['disabled'],
		emits: ['click'],
		template: '<button class="stub-button" :disabled="disabled" @click="$emit(\'click\')"><slot /></button>',
	},
}))
vi.mock('@nextcloud/vue/components/NcEmptyContent', () => ({
	default: {
		name: 'NcEmptyContent',
		props: ['name'],
		template: '<div class="stub-empty"><h3>{{ name }}</h3><slot name="icon" /></div>',
	},
}))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: {
		name: 'NcNoteCard',
		props: ['type', 'text'],
		template: '<div class="stub-note" :class="\'stub-note--\' + type">{{ text }}</div>',
	},
}))
vi.mock('vue-material-design-icons/History.vue', () => ({
	default: { template: '<span class="stub-history" />' },
}))

import AuditView from './AuditView.vue'

function deferred<T>() {
	let resolve!: (value: T) => void
	let reject!: (reason?: unknown) => void
	const promise = new Promise<T>((res, rej) => {
		resolve = res
		reject = rej
	})
	return { promise, resolve, reject }
}

const entry = (over: Partial<AuditEntry> = {}): AuditEntry => ({
	id: 1,
	createdAt: 1797415200,
	action: 'create',
	documentId: 7,
	documentType: 'invoice',
	documentNumber: 'RE-7',
	documentExists: true,
	userId: 'alice',
	userDisplayName: 'Alice',
	apiKeyId: null,
	apiKeyName: null,
	...over,
})

const mountView = () => mount(AuditView, {
	global: {
		stubs: {
			RouterLink: {
				props: ['to'],
				template: '<a class="stub-route" :data-route="JSON.stringify(to)"><slot /></a>',
			},
		},
	},
})

describe('AuditView', () => {
	beforeEach(() => {
		getAudit.mockReset()
		getAudit.mockResolvedValue([])
	})

	afterEach(() => {
		vi.useRealTimers()
	})

	it('lädt die erste Seite und verlinkt nur existente Belege mit dem passenden Ziel', async () => {
		getAudit.mockResolvedValue([
			entry({ id: 1, documentId: 7, documentType: 'invoice', documentNumber: 'RE-7' }),
			entry({ id: 2, documentId: 8, documentType: 'quote', documentNumber: 'AN-8' }),
			entry({ id: 3, documentId: 9, documentType: 'recurring', documentNumber: null }),
			entry({ id: 4, documentId: 10, documentType: 'recurring_template', documentNumber: null }),
			entry({ id: 5, documentId: 11, documentType: 'invoice', documentNumber: 'RE-11', documentExists: false }),
		])
		const wrapper = mountView()
		await flushPromises()

		expect(getAudit).toHaveBeenCalledWith('', 50, 0)
		expect(wrapper.findAll('tbody tr')).toHaveLength(5)
		const links = wrapper.findAll('a.stub-route')
		expect(links).toHaveLength(3)
		expect(links.map(link => JSON.parse(link.attributes('data-route') ?? ''))).toEqual([
			{ name: 'invoice-detail', params: { id: '7' } },
			{ name: 'quote-detail', params: { id: '8' } },
			{ name: 'recurring-detail', params: { id: '9' } },
		])
		expect(wrapper.text()).toContain('Serienvorlage 10')
		expect(wrapper.find('button').exists()).toBe(false)
	})

	it('zeigt den Leerzustand ohne Tabelle', async () => {
		const wrapper = mountView()
		await flushPromises()

		expect(wrapper.find('.stub-empty').text()).toContain('Keine Einträge')
		expect(wrapper.find('table').exists()).toBe(false)
	})

	it('zeigt einen Ladefehler statt des Leerzustands', async () => {
		getAudit.mockRejectedValue(new Error('Kaputt'))
		const wrapper = mountView()
		await flushPromises()

		expect(wrapper.find('.stub-note--error').text()).toBe('Das Protokoll konnte nicht geladen werden.')
		expect(wrapper.find('.stub-empty').exists()).toBe(false)
	})

	it('lädt weitere Seiten, sperrt den Knopf und entfernt doppelte Einträge', async () => {
		const firstPage = Array.from({ length: 50 }, (_, index) => entry({
			id: index + 1,
			documentId: index + 1,
			documentNumber: `RE-${index + 1}`,
		}))
		const secondPage = deferred<AuditEntry[]>()
		getAudit
			.mockResolvedValueOnce(firstPage)
			.mockReturnValueOnce(secondPage.promise)
		const wrapper = mountView()
		await flushPromises()

		await wrapper.find('button').trigger('click')
		expect(getAudit).toHaveBeenLastCalledWith('', 50, 50)
		expect((wrapper.find('button').element as HTMLButtonElement).disabled).toBe(true)

		secondPage.resolve([
			entry({ id: 1, documentNumber: 'DOPPELT' }),
			entry({ id: 51, documentId: 51, documentNumber: 'NEU' }),
		])
		await flushPromises()

		expect(wrapper.findAll('tbody tr')).toHaveLength(51)
		expect(wrapper.find('tbody').text()).toContain('NEU')
		expect(wrapper.find('tbody').text()).not.toContain('DOPPELT')
		expect(wrapper.find('button').exists()).toBe(false)
	})

	it('filtert nach 300 Millisekunden mit getrimmter Nummer', async () => {
		const wrapper = mountView()
		await flushPromises()
		vi.useFakeTimers()

		await wrapper.find('input[type="search"]').setValue('  RE 2026/01  ')
		await vi.advanceTimersByTimeAsync(299)
		expect(getAudit).toHaveBeenCalledTimes(1)

		await vi.advanceTimersByTimeAsync(1)
		await wrapper.vm.$nextTick()
		expect(getAudit).toHaveBeenCalledTimes(2)
		expect(getAudit).toHaveBeenLastCalledWith('RE 2026/01', 50, 0)
	})

	it('setzt die Filterverzögerung bei jeder neuen Eingabe zurück', async () => {
		const wrapper = mountView()
		await flushPromises()
		vi.useFakeTimers()
		const input = wrapper.find('input[type="search"]')

		await input.setValue('A')
		await vi.advanceTimersByTimeAsync(200)
		await input.setValue('AB')
		await vi.advanceTimersByTimeAsync(299)
		expect(getAudit).toHaveBeenCalledTimes(1)

		await vi.advanceTimersByTimeAsync(1)
		await wrapper.vm.$nextTick()
		expect(getAudit).toHaveBeenCalledTimes(2)
		expect(getAudit).toHaveBeenLastCalledWith('AB', 50, 0)
	})

	it('verwirft eine verspätete Antwort des alten Filters', async () => {
		const wrapper = mountView()
		await flushPromises()
		vi.useFakeTimers()
		const first = deferred<AuditEntry[]>()
		const second = deferred<AuditEntry[]>()
		getAudit
			.mockReturnValueOnce(first.promise)
			.mockReturnValueOnce(second.promise)
		const input = wrapper.find('input[type="search"]')

		await input.setValue('A')
		await vi.advanceTimersByTimeAsync(300)
		await input.setValue('B')
		await vi.advanceTimersByTimeAsync(300)
		second.resolve([entry({ id: 2, documentNumber: 'NEU' })])
		await vi.advanceTimersByTimeAsync(0)
		await wrapper.vm.$nextTick()
		first.resolve([entry({ id: 1, documentNumber: 'ALT' })])
		await vi.advanceTimersByTimeAsync(0)
		await wrapper.vm.$nextTick()

		expect(wrapper.find('tbody').text()).toContain('NEU')
		expect(wrapper.find('tbody').text()).not.toContain('ALT')
	})
})
