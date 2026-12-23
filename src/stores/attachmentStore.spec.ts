/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Anhang-Store — Liste je Beleg, hochladen (nacheinander, mit
 * Vorprüfung), löschen, Fehler je Dokument.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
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

import { useAttachmentStore } from './attachmentStore'

const LIMITS = {
	maxFileSize: 10485760,
	maxCount: 10,
	maxTotalSize: 20971520,
	extensions: ['pdf', 'png'],
}

function file(name: string, sizeBytes = 10): File {
	return new File([new Uint8Array(sizeBytes)], name, { type: 'application/pdf' })
}

describe('attachmentStore (#489)', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		setActivePinia(createPinia())
	})

	it('lädt Liste und Limits je Dokument', async () => {
		api.list.mockResolvedValue({
			attachments: [{ name: 'a.pdf', size: 10, mime: 'application/pdf', uploadedAt: 1 }],
			limits: LIMITS,
		})
		const store = useAttachmentStore()

		await store.load('invoice', 7)

		expect(api.list).toHaveBeenCalledWith('invoice', 7)
		expect(store.attachmentsFor('invoice', 7)).toHaveLength(1)
		expect(store.limits?.maxCount).toBe(10)
		expect(store.isLoading('invoice', 7)).toBe(false)
		expect(store.errorsFor('invoice', 7)).toBe('')
	})

	it('meldet einen Ladefehler und behält die leere Liste', async () => {
		api.list.mockRejectedValue({ status: 500, message: 'boom' })
		const store = useAttachmentStore()

		await store.load('invoice', 7)

		expect(store.errorsFor('invoice', 7)).toBe('boom')
		expect(store.attachmentsFor('invoice', 7)).toHaveLength(0)
	})

	it('lädt Dateien nacheinander hoch und hängt sie ein', async () => {
		api.list.mockResolvedValue({ attachments: [], limits: LIMITS })
		const uploaded: string[] = []
		api.upload.mockImplementation(
			async (_kind: unknown, _id: unknown, f: File, onProgress?: (p: number) => void) => {
				uploaded.push(f.name)
				onProgress?.(100)
				return { name: f.name, size: f.size, mime: 'application/pdf', uploadedAt: 2 }
			},
		)
		const store = useAttachmentStore()
		await store.load('invoice', 7)

		await store.upload('invoice', 7, [file('a.pdf'), file('b.pdf')])

		expect(uploaded).toEqual(['a.pdf', 'b.pdf'])
		expect(store.attachmentsFor('invoice', 7).map((a) => a.name)).toEqual(['a.pdf', 'b.pdf'])
		expect(store.isUploading('invoice', 7)).toBe(false)
		expect(store.errorsFor('invoice', 7)).toBe('')
	})

	it('lehnt unerlaubte Endungen lokal ab, ohne den Server zu fragen', async () => {
		api.list.mockResolvedValue({ attachments: [], limits: LIMITS })
		const store = useAttachmentStore()
		await store.load('invoice', 7)

		await store.upload('invoice', 7, [file('skript.svg')])

		expect(api.upload).not.toHaveBeenCalled()
		expect(store.errorsFor('invoice', 7)).not.toBe('')
	})

	it('lehnt Dateien über dem Limit lokal ab', async () => {
		api.list.mockResolvedValue({ attachments: [], limits: { ...LIMITS, maxFileSize: 100 } })
		const store = useAttachmentStore()
		await store.load('invoice', 7)

		await store.upload('invoice', 7, [file('gross.pdf', 101)])

		expect(api.upload).not.toHaveBeenCalled()
		expect(store.errorsFor('invoice', 7)).not.toBe('')
	})

	it('übersetzt einen Server-413 ohne JSON-Körper in eine eigene Meldung', async () => {
		api.list.mockResolvedValue({ attachments: [], limits: LIMITS })
		api.upload.mockRejectedValue({ status: 413, message: 'Request failed with status code 413' })
		const store = useAttachmentStore()
		await store.load('invoice', 7)

		await store.upload('invoice', 7, [file('gross.pdf')])

		expect(store.errorsFor('invoice', 7)).toBe('Die Datei überschreitet die Grenze des Servers.')
		expect(store.isUploading('invoice', 7)).toBe(false)
	})

	it('zeigt bei anderen Fehlern die Servermeldung', async () => {
		api.list.mockResolvedValue({ attachments: [], limits: LIMITS })
		api.upload.mockRejectedValue({ status: 409, message: 'Ein Anhang mit diesem Namen ist bereits vorhanden.' })
		const store = useAttachmentStore()
		await store.load('invoice', 7)

		await store.upload('invoice', 7, [file('a.pdf')])

		expect(store.errorsFor('invoice', 7)).toBe('Ein Anhang mit diesem Namen ist bereits vorhanden.')
	})

	it('entfernt den Eintrag nach erfolgreichem Löschen', async () => {
		api.list.mockResolvedValue({
			attachments: [
				{ name: 'a.pdf', size: 1, mime: 'application/pdf', uploadedAt: 1 },
				{ name: 'b.pdf', size: 2, mime: 'application/pdf', uploadedAt: 2 },
			],
			limits: LIMITS,
		})
		api.remove.mockResolvedValue(undefined)
		const store = useAttachmentStore()
		await store.load('invoice', 7)

		await store.remove('invoice', 7, 'a.pdf')

		expect(api.remove).toHaveBeenCalledWith('invoice', 7, 'a.pdf')
		expect(store.attachmentsFor('invoice', 7).map((a) => a.name)).toEqual(['b.pdf'])
	})

	it('behält die Liste bei einem fehlgeschlagenen Löschen', async () => {
		api.list.mockResolvedValue({
			attachments: [{ name: 'a.pdf', size: 1, mime: 'application/pdf', uploadedAt: 1 }],
			limits: LIMITS,
		})
		api.remove.mockRejectedValue({ status: 404, message: 'Anhang nicht gefunden.' })
		const store = useAttachmentStore()
		await store.load('invoice', 7)

		await store.remove('invoice', 7, 'a.pdf')

		expect(store.attachmentsFor('invoice', 7)).toHaveLength(1)
		expect(store.errorsFor('invoice', 7)).toBe('Anhang nicht gefunden.')
	})

	it('führt Liste und Fehler je Dokumenttyp und -ID getrennt', async () => {
		api.list.mockResolvedValue({ attachments: [], limits: LIMITS })
		const store = useAttachmentStore()

		await store.load('invoice', 7)
		await store.load('quote', 7)

		expect(api.list).toHaveBeenNthCalledWith(1, 'invoice', 7)
		expect(api.list).toHaveBeenNthCalledWith(2, 'quote', 7)
		expect(store.errorsFor('invoice', 99)).toBe('')
		expect(store.attachmentsFor('quote', 99)).toHaveLength(0)
	})
})
