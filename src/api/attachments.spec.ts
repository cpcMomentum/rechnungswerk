/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'

const apiGet = vi.fn()
const apiUpload = vi.fn()
const apiDelete = vi.fn()

vi.mock('./client', () => ({
	apiGet: (...a: unknown[]) => apiGet(...a),
	apiUpload: (...a: unknown[]) => apiUpload(...a),
	apiDelete: (...a: unknown[]) => apiDelete(...a),
}))

import { deleteAttachment, listAttachments, uploadAttachment } from './attachments'

describe('Attachments-API (#489)', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('listet Anhänge je Typ am jeweiligen Endpunkt', async () => {
		await listAttachments('invoice', 7)
		await listAttachments('quote', 9)

		expect(apiGet).toHaveBeenNthCalledWith(1, '/invoices/7/attachments')
		expect(apiGet).toHaveBeenNthCalledWith(2, '/quotes/9/attachments')
	})

	it('lädt hoch als Multipart mit Feld "file" und Fortschritt', async () => {
		const file = new File(['x'], 'test.pdf', { type: 'application/pdf' })
		const onProgress = vi.fn()

		await uploadAttachment('invoice', 7, file, onProgress)

		expect(apiUpload).toHaveBeenCalledTimes(1)
		const [path, uploaded, progress] = apiUpload.mock.calls[0] as [string, File, typeof onProgress]
		expect(path).toBe('/invoices/7/attachments')
		expect(uploaded).toBe(file)
		expect(progress).toBe(onProgress)
	})

	it('löscht mit URL-kodiertem Namen als Query-Parameter', async () => {
		await deleteAttachment('quote', 9, 'a b&c=.pdf')

		expect(apiDelete).toHaveBeenCalledWith('/quotes/9/attachments?name=a%20b%26c%3D.pdf')
	})
})
