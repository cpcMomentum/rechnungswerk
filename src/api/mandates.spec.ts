/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import axios from '@nextcloud/axios'
import { listMandates, revokeMandate } from '@/api/mandates'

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
