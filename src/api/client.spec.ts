/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
	get: vi.fn(),
	post: vi.fn(),
	patch: vi.fn(),
	put: vi.fn(),
	delete: vi.fn(),
	generateUrl: vi.fn(),
}))

vi.mock('@nextcloud/axios', () => ({
	default: {
		get: mocks.get,
		post: mocks.post,
		patch: mocks.patch,
		put: mocks.put,
		delete: mocks.delete,
	},
}))
vi.mock('@nextcloud/router', () => ({
	generateUrl: (path: string) => mocks.generateUrl(path),
}))

import {
	apiDelete,
	apiGet,
	apiPatch,
	apiPost,
	apiPut,
	apiUpload,
	apiUrl,
} from './client'

const url = (path: string) => `https://cloud.test/apps/rechnungswerk/api/v1${path}`

type UploadConfig = {
	onUploadProgress: (event: { loaded: number, total?: number }) => void
}

describe('API-Client', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		mocks.generateUrl.mockImplementation((path: string) => `https://cloud.test${path}`)
	})

	it('baut die URL innerhalb der RechnungsWerk-API', () => {
		expect(apiUrl('/invoices/7')).toBe(url('/invoices/7'))
		expect(mocks.generateUrl).toHaveBeenCalledWith('/apps/rechnungswerk/api/v1/invoices/7')
	})

	it('liefert die Daten von GET', async () => {
		mocks.get.mockResolvedValue({ data: { id: 7 } })

		await expect(apiGet('/invoices/7')).resolves.toEqual({ id: 7 })
		expect(mocks.get).toHaveBeenCalledWith(url('/invoices/7'))
	})

	it('sendet POST ohne zusätzliche Konfiguration', async () => {
		const body = { number: 'RE-7' }
		mocks.post.mockResolvedValue({ data: { id: 7 } })

		await expect(apiPost('/invoices', body)).resolves.toEqual({ id: 7 })
		expect(mocks.post).toHaveBeenCalledWith(url('/invoices'), body)
	})

	it('sendet POST mit Headern wie einem Idempotenz-Key', async () => {
		const body = { name: 'Miete' }
		const config = { headers: { 'Idempotency-Key': 'retry-123' } }
		mocks.post.mockResolvedValue({ data: { id: 8 } })

		await apiPost('/recurring', body, config)

		expect(mocks.post).toHaveBeenCalledWith(url('/recurring'), body, config)
	})

	it('sendet PATCH mit Body', async () => {
		mocks.patch.mockResolvedValue({ data: { id: 7, name: 'Neu' } })

		await expect(apiPatch('/invoices/7', { name: 'Neu' })).resolves.toEqual({ id: 7, name: 'Neu' })
		expect(mocks.patch).toHaveBeenCalledWith(url('/invoices/7'), { name: 'Neu' })
	})

	it('sendet PUT mit Body', async () => {
		mocks.put.mockResolvedValue({ data: { id: 7 } })

		await expect(apiPut('/invoices/7', { status: 'paid' })).resolves.toEqual({ id: 7 })
		expect(mocks.put).toHaveBeenCalledWith(url('/invoices/7'), { status: 'paid' })
	})

	it('liefert die Daten von DELETE', async () => {
		mocks.delete.mockResolvedValue({ data: undefined })

		await expect(apiDelete('/invoices/7')).resolves.toBeUndefined()
		expect(mocks.delete).toHaveBeenCalledWith(url('/invoices/7'))
	})

	it('lädt als Multipart hoch und meldet den Fortschritt gerundet', async () => {
		const file = new File(['x'], 'test.pdf', { type: 'application/pdf' })
		const onProgress = vi.fn()
		let uploadedForm: FormData | undefined
		let uploadConfig: UploadConfig | undefined
		mocks.post.mockImplementation(async (_url: string, form: FormData, config: UploadConfig) => {
			uploadedForm = form
			uploadConfig = config
			return { data: { ok: true } }
		})

		await expect(apiUpload('/invoices/7/attachments', file, onProgress)).resolves.toEqual({ ok: true })

		expect(uploadedForm).toBeInstanceOf(FormData)
		expect(uploadedForm?.get('file')).toBe(file)
		expect(uploadConfig?.onUploadProgress).toBeTypeOf('function')
		uploadConfig!.onUploadProgress({ loaded: 1, total: 4 })
		uploadConfig!.onUploadProgress({ loaded: 1, total: 3 })
		uploadConfig!.onUploadProgress({ loaded: 1, total: 0 })
		uploadConfig!.onUploadProgress({ loaded: 1 })
		expect(onProgress).toHaveBeenNthCalledWith(1, 25)
		expect(onProgress).toHaveBeenNthCalledWith(2, 33)
		expect(onProgress).toHaveBeenCalledTimes(2)
		expect(mocks.post.mock.calls[0][2].headers).toBeUndefined()
	})

	it('überspringt den Fortschritt ohne Callback', async () => {
		const file = new File(['x'], 'test.pdf')
		let uploadConfig: UploadConfig | undefined
		mocks.post.mockImplementation(async (_url: string, _form: FormData, config: UploadConfig) => {
			uploadConfig = config
			return { data: null }
		})

		await expect(apiUpload('/upload', file)).resolves.toBeNull()
		expect(() => uploadConfig!.onUploadProgress({ loaded: 1, total: 2 })).not.toThrow()
	})

	it('wandelt Serverfehler mit Code und WerkPlus-Grenze um', async () => {
		mocks.get.mockRejectedValue({
			response: {
				status: 422,
				data: { error: 'Ungültige Rechnung', code: 'INVALID_INVOICE', werkplusLimit: true },
			},
		})

		await expect(apiGet('/invoices')).rejects.toEqual({
			status: 422,
			message: 'Ungültige Rechnung',
			code: 'INVALID_INVOICE',
			werkplusLimit: true,
		})
	})

	it('wandelt Netzwerkfehler ohne Response um', async () => {
		mocks.post.mockRejectedValue(new Error('Netzwerk nicht erreichbar'))

		await expect(apiPost('/invoices', {})).rejects.toEqual({
			status: 0,
			message: 'Netzwerk nicht erreichbar',
		})
	})

	it('wandelt Fehler von PATCH ohne optionale Felder um', async () => {
		mocks.patch.mockRejectedValue({ response: { status: 409, data: { error: 'Konflikt' } } })

		await expect(apiPatch('/invoices/7', {})).rejects.toEqual({ status: 409, message: 'Konflikt' })
	})

	it('verwendet bei unbekannten Fehlern den Fallback', async () => {
		mocks.put.mockRejectedValue({})

		await expect(apiPut('/invoices/7', {})).rejects.toEqual({ status: 0, message: 'Unknown error' })
	})

	it('wandelt Fehler von DELETE um', async () => {
		mocks.delete.mockRejectedValue({ response: { status: 404, data: { error: 'Nicht gefunden' } } })

		await expect(apiDelete('/invoices/7')).rejects.toEqual({ status: 404, message: 'Nicht gefunden' })
	})

	it('wandelt Fehler von Uploads um', async () => {
		mocks.post.mockRejectedValue({ response: { status: 413, data: { error: 'Datei zu groß' } } })

		await expect(apiUpload('/upload', new File(['x'], 'test.pdf'))).rejects.toEqual({
			status: 413,
			message: 'Datei zu groß',
		})
	})
})
