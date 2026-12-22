/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'

const api = vi.hoisted(() => ({
	get: vi.fn(),
	post: vi.fn(),
	patch: vi.fn(),
	delete: vi.fn(),
}))

vi.mock('./client', () => ({
	apiGet: api.get,
	apiPost: api.post,
	apiPatch: api.patch,
	apiDelete: api.delete,
}))

import {
	createRecurring,
	deleteRecurring,
	endRecurring,
	getRecurring,
	listRecurring,
	listRecurringRuns,
	pauseRecurring,
	previewRecurring,
	resumeRecurring,
	updateRecurring,
} from './recurring'

const input = {
	name: 'Miete',
	intervalMonths: 1,
	anchorDay: 1,
	startDate: '2027-01-01',
	billingMode: 'advance' as const,
	periodType: 'calendar' as const,
	endType: 'none' as const,
	mode: 'draft' as const,
	items: [],
}

describe('recurring API', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('listet mit Filtern und Paginierung', async () => {
		api.get.mockResolvedValue([])
		await listRecurring({ status: 'active', customerId: 7, limit: 20, offset: 40 })

		expect(api.get).toHaveBeenCalledWith('/recurring?status=active&customerId=7&limit=20&offset=40')
	})

	it('liest Serie und Vorschau über die Serien-Endpunkte', async () => {
		api.get.mockResolvedValue({})
		await getRecurring(12)
		await previewRecurring(12)

		expect(api.get).toHaveBeenNthCalledWith(1, '/recurring/12')
		expect(api.get).toHaveBeenNthCalledWith(2, '/recurring/12/preview')
	})

	it('holt die Läufe einer Serie mit Paginierung', async () => {
		api.get.mockResolvedValue([])
		await listRecurringRuns(12, { limit: 25, offset: 50 })

		expect(api.get).toHaveBeenCalledWith('/recurring/12/runs?limit=25&offset=50')
	})

	it('legt mit dem verschachtelten data-Payload und Idempotenz-Header an', async () => {
		api.post.mockResolvedValue({})
		await createRecurring(input, 'retry-123')

		expect(api.post).toHaveBeenCalledWith('/recurring', { data: input }, {
			headers: { 'Idempotency-Key': 'retry-123' },
		})
	})

	it('ändert, hält an, setzt fort, beendet und löscht über die eigenen Aktionen', async () => {
		api.patch.mockResolvedValue({})
		api.post.mockResolvedValue({})
		api.delete.mockResolvedValue(undefined)

		await updateRecurring(12, { name: 'Neue Miete' })
		await pauseRecurring(12)
		await resumeRecurring(12, true)
		await endRecurring(12)
		await deleteRecurring(12)

		expect(api.patch).toHaveBeenCalledWith('/recurring/12', { data: { name: 'Neue Miete' } })
		expect(api.post).toHaveBeenNthCalledWith(1, '/recurring/12/pause', {})
		expect(api.post).toHaveBeenNthCalledWith(2, '/recurring/12/resume', { data: { catchUp: true } })
		expect(api.post).toHaveBeenNthCalledWith(3, '/recurring/12/end', {})
		expect(api.delete).toHaveBeenCalledWith('/recurring/12')
	})
})
