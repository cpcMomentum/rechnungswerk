/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Anhang-Bereich — Liste, Hinzufügen, Entfernen, Fortschritt, Fehler.
 * Dateinamen werden nur als Text gerendert (kein v-html).
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'

const api = vi.hoisted(() => ({
	list: vi.fn(),
	upload: vi.fn(),
	remove: vi.fn(),
}))

vi.mock('@/api/attachments', () => ({
	listAttachments: (...a: unknown[]) => api.list(...a),
	uploadAttachment: (...a: unknown[]) => api.upload(...a),
	deleteAttachment: (...a: unknown[]) => api.remove(...a),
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
		props: ['variant', 'ariaLabel', 'disabled'],
		emits: ['click'],
		template: '<button :aria-label="ariaLabel" :disabled="disabled" @click="$emit(\'click\')"><slot name="icon" /><slot /></button>',
	},
}))
vi.mock('@nextcloud/vue/components/NcLoadingIcon', () => ({
	default: { name: 'NcLoadingIcon', template: '<div class="stub-loading" />' },
}))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: { name: 'NcNoteCard', props: ['type', 'text'], template: '<div class="stub-note">{{ text }}</div>' },
}))
vi.mock('@nextcloud/vue/components/NcProgressBar', () => ({
	default: { name: 'NcProgressBar', props: ['value', 'size'], template: '<div class="stub-progress" :data-value="value" />' },
}))

import DocumentAttachments from '@/components/DocumentAttachments.vue'

const LIMITS = {
	maxFileSize: 10485760,
	maxCount: 10,
	maxTotalSize: 20971520,
	extensions: ['pdf', 'png'],
}

function withList(entries: Array<{ name: string, size: number }>): void {
	api.list.mockResolvedValue({
		attachments: entries.map((entry) => ({ ...entry, mime: 'application/pdf', uploadedAt: 1 })),
		limits: LIMITS,
	})
}

function component(): ReturnType<typeof mount> {
	return mount(DocumentAttachments, { props: { kind: 'invoice', documentId: 7 } })
}

async function chooseFile(w: ReturnType<typeof mount>, file: File): Promise<void> {
	const input = w.find('input[type="file"]')
	await vi.waitFor(() => expect(input.exists()).toBe(true))
	Object.defineProperty(input.element, 'files', { value: [file], configurable: true })
	await input.trigger('change')
}

describe('DocumentAttachments (#489)', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		setActivePinia(createPinia())
	})

	it('listet Anhänge mit Name und formatierter Größe', async () => {
		withList([{ name: 'Nachweis.pdf', size: 183422 }])
		const w = component()

		await vi.waitFor(() => expect(w.text()).toContain('Nachweis.pdf'))
		expect(w.text()).toContain('179,1 kB')
	})

	it('zeigt den Leeren-Zustand als Hinweistext', async () => {
		withList([])
		const w = component()

		await vi.waitFor(() => expect(w.text()).toContain('Noch keine Anhänge'))
	})

	it('der Entfernen-Knopf löscht beim Namen', async () => {
		withList([{ name: 'Nachweis.pdf', size: 10 }])
		const w = component()
		await vi.waitFor(() => expect(w.findAll('button')).toHaveLength(2))

		await w.findAll('button')[0].trigger('click')

		await vi.waitFor(() => expect(api.remove).toHaveBeenCalledWith('invoice', 7, 'Nachweis.pdf'))
	})

	it('lädt die gewählte Datei hoch und zeigt den Fortschritt', async () => {
		withList([])
		let finishUpload: ((value: unknown) => void) | undefined
		api.upload.mockImplementation(
			(_kind: unknown, _id: unknown, _file: unknown, onProgress?: (p: number) => void) => {
				onProgress?.(40)
				return new Promise((resolve) => { finishUpload = resolve })
			},
		)
		const w = component()

		await chooseFile(w, new File(['inhalt'], 'foto.png', { type: 'image/png' }))

		await vi.waitFor(() => expect(api.upload).toHaveBeenCalledTimes(1))
		expect(api.upload.mock.calls[0][0]).toBe('invoice')
		expect(api.upload.mock.calls[0][1]).toBe(7)
		expect(w.find('.stub-progress').exists()).toBe(true)

		finishUpload?.({ name: 'foto.png', size: 6, mime: 'image/png', uploadedAt: 2 })
		await vi.waitFor(() => expect(w.find('.stub-progress').exists()).toBe(false))
	})

	it('macht einen Server-413 an seine eigene Meldung fest', async () => {
		withList([])
		api.upload.mockRejectedValue({ status: 413, message: 'Request failed with status code 413' })
		const w = component()

		await chooseFile(w, new File(['x'], 'gross.pdf'))

		await vi.waitFor(() => expect(w.find('.stub-note').text()).toBe('Die Datei überschreitet die Grenze des Servers.'))
	})

	it('lehnt eine unerlaubte Endung lokal ab', async () => {
		withList([])
		const w = component()

		await chooseFile(w, new File(['x'], 'skript.svg'))

		await vi.waitFor(() => expect(w.find('.stub-note').text()).not.toBe(''))
		expect(api.upload).not.toHaveBeenCalled()
	})

	it('setzt das accept-Attribut aus den erlaubten Endungen zusammen', async () => {
		withList([])
		const w = component()

		await vi.waitFor(() => expect(w.find('input[type="file"]').exists()).toBe(true))
		expect((w.find('input[type="file"]').element as HTMLInputElement).accept).toBe('.pdf,.png')
	})

	it('rendert einen Anhangnamen als Text, nicht als HTML', async () => {
		withList([{ name: '<script>alert(1)</script>.pdf', size: 5 }])
		const w = component()

		await vi.waitFor(() => expect(w.text()).toContain('<script>alert(1)</script>.pdf'))
		expect(w.find('script').exists()).toBe(false)
	})

	it('zeigt die Limits-Hinweise mit formatierten Größen', async () => {
		withList([])
		const w = component()

		await vi.waitFor(() => expect(w.text()).toContain('höchstens 10 Anhänge'))
		expect(w.text()).toContain('20 MB')
		expect(w.text()).toContain('10 MB')
	})

	it('bietet nur lesend weder Hinzufügen noch Entfernen an', async () => {
		api.list.mockResolvedValue({ attachments: [{ name: 'a.pdf', size: 1, mime: 'application/pdf', uploadedAt: 1 }], limits: LIMITS })
		const wrapper = mount(DocumentAttachments, { props: { kind: 'recurring', documentId: 9, readonly: true } })
		await vi.waitFor(() => expect(wrapper.text()).toContain('a.pdf'))

		expect(wrapper.findAll('button')).toHaveLength(0)
	})
})
