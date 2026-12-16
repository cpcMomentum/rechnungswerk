/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import axios from '@nextcloud/axios'
import { createSepaBatch, discardSepaBatch, recordDebitReturn, downloadSepaBatch, fetchDueDebits, getSepaBatch, listSepaBatches, submitSepaBatch } from '@/api/sepaBatches'

vi.mock('@nextcloud/axios', () => ({ default: { get: vi.fn(), post: vi.fn() } }))
vi.mock('@nextcloud/router', () => ({ generateUrl: (path: string) => path }))

const BASE = '/apps/rechnungswerk/api/v1'

describe('sepa batch api', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		vi.mocked(axios.get).mockResolvedValue({ data: {} })
		vi.mocked(axios.post).mockResolvedValue({ data: {} })
	})

	it('reads due debits with and without a cut-off date', async () => {
		await fetchDueDebits()
		await fetchDueDebits('2026-12-24')

		expect(axios.get).toHaveBeenNthCalledWith(1, `${BASE}/direct-debits/due`)
		expect(axios.get).toHaveBeenNthCalledWith(2, `${BASE}/direct-debits/due?until=2026-12-24`)
	})

	it('lists, reads, creates, submits and discards batch files', async () => {
		await listSepaBatches()
		await getSepaBatch(40)
		await createSepaBatch([1, 2], 'B2B')
		await submitSepaBatch(40)
		await discardSepaBatch(41)

		expect(axios.get).toHaveBeenCalledWith(`${BASE}/sepa-batches`)
		expect(axios.get).toHaveBeenCalledWith(`${BASE}/sepa-batches/40`)
		expect(axios.post).toHaveBeenCalledWith(`${BASE}/sepa-batches`, { data: { invoiceIds: [1, 2], scheme: 'B2B' } })
		expect(axios.post).toHaveBeenCalledWith(`${BASE}/sepa-batches/40/submit`, {})
		expect(axios.post).toHaveBeenCalledWith(`${BASE}/sepa-batches/41/discard`, {})
	})

	it('downloads through a transient anchor', () => {
		const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})

		downloadSepaBatch(40)

		expect(click).toHaveBeenCalledOnce()
		expect(click.mock.contexts[0]).toMatchObject({ href: expect.stringContaining(`${BASE}/sepa-batches/40/xml`) })
		expect(document.querySelector('a[download]')).toBeNull()
	})

	it('records a returned direct debit at the invoice', async () => {
		await recordDebitReturn(7, 'AC04')
		await recordDebitReturn(8, '')

		expect(axios.post).toHaveBeenNthCalledWith(1, `${BASE}/invoices/7/debit-return`, { data: { reason: 'AC04' } })
		expect(axios.post).toHaveBeenNthCalledWith(2, `${BASE}/invoices/8/debit-return`, { data: { reason: null } })
	})
})
