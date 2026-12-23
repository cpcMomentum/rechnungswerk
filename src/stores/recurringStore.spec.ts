/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

const api = vi.hoisted(() => ({
	list: vi.fn(),
	get: vi.fn(),
	create: vi.fn(),
	update: vi.fn(),
	remove: vi.fn(),
	pause: vi.fn(),
	resume: vi.fn(),
	end: vi.fn(),
	preview: vi.fn(),
}))

vi.mock('@/api/recurring', () => ({
	listRecurring: (...args: unknown[]) => api.list(...args),
	getRecurring: (...args: unknown[]) => api.get(...args),
	createRecurring: (...args: unknown[]) => api.create(...args),
	updateRecurring: (...args: unknown[]) => api.update(...args),
	deleteRecurring: (...args: unknown[]) => api.remove(...args),
	pauseRecurring: (...args: unknown[]) => api.pause(...args),
	resumeRecurring: (...args: unknown[]) => api.resume(...args),
	endRecurring: (...args: unknown[]) => api.end(...args),
	previewRecurring: (...args: unknown[]) => api.preview(...args),
}))

import { useRecurringStore } from './recurringStore'

const series = (id: number, name = 'Miete') => ({
	id,
	name,
	templateId: id + 100,
	customerId: 7,
	intervalMonths: 1,
	anchorDay: 1,
	startDate: '2027-01-01',
	billingMode: 'advance',
	endType: 'none',
	endCount: null,
	endDate: null,
	nextIndex: 0,
	nextRunDate: '2027-01-01',
	mode: 'draft',
	mailSubject: null,
	mailBody: null,
	status: 'active',
	pauseReason: null,
	lastErrorCode: null,
	lastErrorAt: null,
	createdAt: null,
	updatedAt: null,
	template: { id: id + 100, recipientName: 'Kunde', totalCents: 12000 },
})

describe('recurringStore', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		setActivePinia(createPinia())
	})

	it('lädt die Serien und bietet Lesezugriff', async () => {
		api.list.mockResolvedValue([series(1)])
		api.get.mockResolvedValue(series(2))
		const store = useRecurringStore()

		await store.fetchAll()
		const detail = await store.get(2)

		expect(store.series).toHaveLength(1)
		expect(store.loading).toBe(false)
		expect(detail.name).toBe('Miete')
		expect(api.get).toHaveBeenCalledWith(2)
	})

	it('lädt die Serien seitenweise vollständig', async () => {
		api.list
			.mockResolvedValueOnce([series(1), series(2)])
			.mockResolvedValueOnce([series(3)])
		const store = useRecurringStore()

		await store.fetchAll({ limit: 2 })

		expect(api.list).toHaveBeenNthCalledWith(1, { limit: 2, offset: 0 })
		expect(api.list).toHaveBeenNthCalledWith(2, { limit: 2, offset: 2 })
		expect(store.series.map(item => item.id)).toEqual([1, 2, 3])
	})

	it('übernimmt neue und geänderte Serien in die Liste', async () => {
		api.list.mockResolvedValue([])
		api.create.mockResolvedValue(series(3, 'Neu'))
		api.update.mockResolvedValue(series(3, 'Geändert'))
		const store = useRecurringStore()
		await store.fetchAll()

		await store.create({
			name: 'Neu',
intervalMonths: 1,
anchorDay: 1,
startDate: '2027-01-01',
			billingMode: 'advance',
periodType: 'calendar',
endType: 'none',
mode: 'draft',
		})
		expect(store.series.map(s => s.name)).toEqual(['Neu'])

		await store.update(3, { name: 'Geändert' })
		expect(store.series[0].name).toBe('Geändert')
	})

	it('führt Statusaktionen und Löschen in der Liste aus', async () => {
		api.list.mockResolvedValue([series(1), series(2)])
		api.pause.mockResolvedValue(series(1))
		api.resume.mockResolvedValue(series(1))
		api.end.mockResolvedValue(series(1))
		api.remove.mockResolvedValue(undefined)
		const store = useRecurringStore()
		await store.fetchAll()

		await store.pause(1)
		expect(store.series[0].status).toBe('active')
		await store.resume(1, false)
		await store.end(1)
		await store.remove(2)

		expect(api.resume).toHaveBeenCalledWith(1, false)
		expect(store.series.map(s => s.id)).toEqual([1])
	})

	it('liefert die Vorschau ohne die Serienliste zu verändern', async () => {
		api.preview.mockResolvedValue({ dates: ['2027-01-01', '2027-02-01'] })
		const store = useRecurringStore()

		await expect(store.preview(9)).resolves.toEqual({ dates: ['2027-01-01', '2027-02-01'] })
		expect(api.preview).toHaveBeenCalledWith(9)
	})
})
