/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import axios from '@nextcloud/axios'
import { listMandates, listUsableMandates, revokeMandate } from '@/api/mandates'

vi.mock('@nextcloud/axios', () => ({ default: { get: vi.fn(), post: vi.fn() } }))
vi.mock('@nextcloud/router', () => ({ generateUrl: (path: string) => path }))

describe('mandates api', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('lists the mandates of one customer', async () => {
		vi.mocked(axios.get).mockResolvedValue({ data: [] })

		await expect(listMandates(7)).resolves.toEqual([])
		expect(axios.get).toHaveBeenCalledWith('/apps/rechnungswerk/api/v1/mandates?customerId=7')
	})

	it('lists usable mandates of the customer plus those without customer, active only', async () => {
		vi.mocked(axios.get)
			.mockResolvedValueOnce({ data: [{ id: 1, status: 'active' }, { id: 2, status: 'expired' }] })
			.mockResolvedValueOnce({ data: [{ id: 3, status: 'active' }] })

		await expect(listUsableMandates(7, ' Muster ')).resolves.toEqual([{ id: 1, status: 'active' }, { id: 3, status: 'active' }])
		expect(axios.get).toHaveBeenNthCalledWith(1, '/apps/rechnungswerk/api/v1/mandates?customerId=7&status=active&limit=500&q=Muster')
		expect(axios.get).toHaveBeenNthCalledWith(2, '/apps/rechnungswerk/api/v1/mandates?withoutCustomer=1&status=active&limit=500&q=Muster')
	})

	it('lists only mandates without customer for a free recipient', async () => {
		vi.mocked(axios.get).mockResolvedValue({ data: [] })

		await listUsableMandates(null)
		expect(axios.get).toHaveBeenCalledTimes(1)
		expect(axios.get).toHaveBeenCalledWith('/apps/rechnungswerk/api/v1/mandates?withoutCustomer=1&status=active&limit=500')
	})

	it('revokes through the revoke endpoint', async () => {
		vi.mocked(axios.post).mockResolvedValue({ data: { id: 11, status: 'revoked' } })

		await expect(revokeMandate(11)).resolves.toEqual({ id: 11, status: 'revoked' })
		expect(axios.post).toHaveBeenCalledWith('/apps/rechnungswerk/api/v1/mandates/11/revoke', {})
	})

	it('passes the server message on errors', async () => {
		vi.mocked(axios.post).mockRejectedValue({ response: { status: 403, data: { error: 'Forbidden', code: 'SCOPE_MISSING' } } })

		await expect(revokeMandate(11)).rejects.toMatchObject({ status: 403, code: 'SCOPE_MISSING' })
	})
})
