/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import type { AuditEntry } from '@/api/audit'

const getDocumentAudit = vi.fn()

vi.mock('@/api/audit', () => ({
	getDocumentAudit: (...args: unknown[]) => getDocumentAudit(...args),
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
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: {
		name: 'NcNoteCard',
		props: ['type', 'text'],
		template: '<div class="stub-note" :class="\'stub-note--\' + type">{{ text }}</div>',
	},
}))

import AuditTrail from './AuditTrail.vue'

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

const mountTrail = () => mount(AuditTrail, {
	props: { documentId: 7, documentType: 'invoice', refreshKey: 0 },
})

describe('AuditTrail', () => {
	beforeEach(() => {
		getDocumentAudit.mockReset()
	})

	it('zeigt während des Ladens keinen Leerhinweis und danach den leeren Verlauf', async () => {
		const pending = deferred<AuditEntry[]>()
		getDocumentAudit.mockReturnValue(pending.promise)
		const wrapper = mountTrail()

		expect(getDocumentAudit).toHaveBeenCalledWith(7, 'invoice')
		expect(wrapper.find('.rw-hint').exists()).toBe(false)
		expect(wrapper.find('.stub-note').exists()).toBe(false)

		pending.resolve([])
		await flushPromises()

		expect(wrapper.find('.rw-hint').text()).toContain('Noch keine Einträge')
	})

	it('zeigt Zeit, Aktion und Akteur eines Eintrags', async () => {
		getDocumentAudit.mockResolvedValue([entry({
			action: 'pay',
			apiKeyId: 3,
			apiKeyName: 'Shop',
		})])
		const wrapper = mountTrail()
		await flushPromises()

		const item = wrapper.find('.rw-audit-trail__item')
		expect(item.find('.rw-audit-trail__time').exists()).toBe(true)
		expect(item.find('.rw-audit-trail__action').text()).toBe('Als bezahlt markiert')
		expect(item.find('.rw-muted').text()).toBe('Alice über API-Schlüssel „Shop“')
	})

	it('zeigt einen Fehler und lädt nach einem Refresh erfolgreich neu', async () => {
		getDocumentAudit
			.mockRejectedValueOnce(new Error('Kaputt'))
			.mockResolvedValueOnce([entry({ id: 2, action: 'update', userDisplayName: 'Bob' })])
		const wrapper = mountTrail()
		await flushPromises()

		expect(wrapper.find('.stub-note--error').text()).toBe('Der Verlauf konnte nicht geladen werden.')
		expect(wrapper.find('.rw-hint').exists()).toBe(false)

		await wrapper.setProps({ documentType: 'quote', refreshKey: 1 })
		await flushPromises()

		expect(getDocumentAudit).toHaveBeenLastCalledWith(7, 'quote')
		expect(wrapper.find('.stub-note').exists()).toBe(false)
		const list = wrapper.find('.rw-audit-trail__list')
		expect(list.find('.rw-audit-trail__action').text()).toBe('Geändert')
		expect(list.find('.rw-muted').text()).toBe('Bob')
	})

	it('verwirft eine verspätete Antwort des alten Dokuments', async () => {
		const first = deferred<AuditEntry[]>()
		const second = deferred<AuditEntry[]>()
		getDocumentAudit
			.mockReturnValueOnce(first.promise)
			.mockReturnValueOnce(second.promise)
		const wrapper = mountTrail()

		await wrapper.setProps({ documentId: 8 })
		second.resolve([entry({ id: 2, documentId: 8, action: 'delete', userDisplayName: 'Neu' })])
		await flushPromises()
		first.resolve([entry({ id: 1, documentId: 7, action: 'create', userDisplayName: 'Alt' })])
		await flushPromises()

		const items = wrapper.findAll('.rw-audit-trail__item')
		expect(items).toHaveLength(1)
		expect(items[0].find('.rw-audit-trail__action').text()).toBe('Gelöscht')
		expect(items[0].find('.rw-muted').text()).toBe('Neu')
		expect(getDocumentAudit).toHaveBeenNthCalledWith(1, 7, 'invoice')
		expect(getDocumentAudit).toHaveBeenNthCalledWith(2, 8, 'invoice')
	})

	it('verwirft auch einen verspäteten Fehler des alten Dokuments', async () => {
		const first = deferred<AuditEntry[]>()
		const second = deferred<AuditEntry[]>()
		getDocumentAudit
			.mockReturnValueOnce(first.promise)
			.mockReturnValueOnce(second.promise)
		const wrapper = mountTrail()

		await wrapper.setProps({ documentId: 8 })
		second.resolve([entry({ id: 2, documentId: 8, action: 'update', userDisplayName: 'Neu' })])
		await flushPromises()
		first.reject(new Error('Alter Fehler'))
		await flushPromises()

		expect(wrapper.find('.stub-note').exists()).toBe(false)
		const list = wrapper.find('.rw-audit-trail__list')
		expect(list.find('.rw-audit-trail__action').text()).toBe('Geändert')
		expect(list.find('.rw-muted').text()).toBe('Neu')
		expect(getDocumentAudit).toHaveBeenNthCalledWith(1, 7, 'invoice')
		expect(getDocumentAudit).toHaveBeenNthCalledWith(2, 8, 'invoice')
	})
})
