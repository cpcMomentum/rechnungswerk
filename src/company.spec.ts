/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'

const apiGet = vi.fn()
vi.mock('@/api/client', () => ({ apiGet: (path: string) => apiGet(path), apiPost: vi.fn(), apiPut: vi.fn() }))

const memory = new Map<string, string>()
vi.stubGlobal('localStorage', { getItem: (k: string) => memory.get(k) ?? null, setItem: (k: string, v: string) => memory.set(k, v) })

import {
	adoptCompany,
companyGet,
companyId,
companyInitials,
companyReload,
forCompany,
loadCompanies,
multipleCompanies,
selectCompany,
withCompany,
} from './company'

const A = { id: 3, name: 'Muster Bau GmbH', archived: false, first: true }
const B = { id: 8, name: 'Muster Immobilien GmbH', archived: false, first: false }

const load = async (list: unknown[]) => {
	apiGet.mockResolvedValueOnce(list)
	await loadCompanies()
}

describe('company', () => {
	beforeEach(() => {
		apiGet.mockReset()
		memory.clear()
	})

	it('leaves every request alone while there is only one company', async () => {
		await load([A])
		expect(multipleCompanies.value).toBe(false)
		expect(withCompany('/invoices')).toBe('/invoices')
		expect(forCompany({ a: 1 })).toEqual({ a: 1 })
	})

	it('names the chosen company in lists and new documents', async () => {
		await load([A, B])
		expect(companyId.value).toBe(3)
		selectCompany(8)
		expect(withCompany('/invoices')).toBe('/invoices?companyId=8')
		expect(withCompany('/mandates?q=x')).toBe('/mandates?q=x&companyId=8')
		expect(forCompany({ a: 1 })).toEqual({ a: 1, companyId: 8 })
	})

	it('remembers the choice and falls back when that company is gone', async () => {
		await load([A, B])
		selectCompany(8)
		await load([A, B])
		expect(companyId.value).toBe(8)
		await load([A, { ...B, id: 9 }])
		expect(companyId.value).toBe(3)
	})

	it('ignores an unknown company', async () => {
		await load([A, B])
		selectCompany(99)
		expect(companyId.value).toBe(3)
	})

	it('never hands out an answer of the company that was left meanwhile', async () => {
		await load([A, B])
		let answer: (rows: string[]) => void = () => {}
		apiGet.mockImplementationOnce(() => new Promise(resolve => { answer = resolve }))
		apiGet.mockResolvedValueOnce(['of B'])
		const rows = companyGet<string[]>('/invoices')
		selectCompany(8)
		answer(['of A'])
		expect(await rows).toEqual(['of B'])
		expect(apiGet).toHaveBeenLastCalledWith('/invoices?companyId=8')
	})

	it('follows an opened document without reloading the view', async () => {
		await load([A, B])
		selectCompany(3)
		const before = companyReload.value
		expect(adoptCompany(8)).toBe(true)
		expect(adoptCompany(8)).toBe(false)
		expect(adoptCompany(undefined)).toBe(false)
		expect(companyId.value).toBe(8)
		expect(companyReload.value).toBe(before)
		selectCompany(3)
		expect(companyReload.value).toBe(before + 1)
	})

	it('builds initials from the words that tell companies apart', () => {
		expect(companyInitials('Muster Immobilien GmbH')).toBe('MI')
		expect(companyInitials('Beispiel')).toBe('B')
		expect(companyInitials('')).toBe('?')
	})
})
