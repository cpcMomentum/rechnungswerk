/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'

const apiGet = vi.fn()

vi.mock('./client', () => ({
	apiGet: (...args: unknown[]) => apiGet(...args),
}))

import { getAudit, getDocumentAudit } from './audit'

describe('Audit-API', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('kodiert den Dokumenttyp in der Dokumenten-Historie', async () => {
		apiGet.mockResolvedValue([])

		await getDocumentAudit(7, 'recurring template&/')

		expect(apiGet).toHaveBeenCalledWith('/audit/documents/7?type=recurring%20template%26%2F')
	})

	it('kodiert die Nummer und übernimmt Limit und Offset', async () => {
		const entries = [{ id: 1 }]
		apiGet.mockResolvedValue(entries)

		await expect(getAudit('RE 2026/01&', 50, 100)).resolves.toBe(entries)
		expect(apiGet).toHaveBeenCalledWith('/audit?number=RE%202026%2F01%26&limit=50&offset=100')
	})

	it('übernimmt einen leeren Filter und Null-Offsets', async () => {
		apiGet.mockResolvedValue([])

		await getAudit('', 0, 0)

		expect(apiGet).toHaveBeenCalledWith('/audit?number=&limit=0&offset=0')
	})
})
