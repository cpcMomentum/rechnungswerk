/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { companyId } from '@/company'
import type { RecurringPreview, RecurringRun, RecurringSeries } from '@/types/recurring'
import {
	createRecurring as apiCreate,
	deleteRecurring as apiDelete,
	endRecurring as apiEnd,
	getRecurring as apiGet,
	listRecurring as apiList,
	listRecurringRuns as apiRuns,
	pauseRecurring as apiPause,
	previewRecurring as apiPreview,
	resumeRecurring as apiResume,
	updateRecurring as apiUpdate,
	type RecurringInput,
	type RecurringQuery,
	type RecurringRunsQuery,
	type RecurringUpdateInput,
} from '@/api/recurring'

export const useRecurringStore = defineStore('recurring', () => {
	const series = ref<RecurringSeries[]>([])
	const loading = ref(false)

	watch(companyId, () => { series.value = [] }, { flush: 'sync' })

	function upsert(item: RecurringSeries): void {
		const index = series.value.findIndex(entry => entry.id === item.id)
		if (index === -1) {
			series.value.push(item)
		} else {
			// Only the list answers with openFailure.
			series.value[index] = { openFailure: series.value[index].openFailure, ...item }
		}
	}

	async function fetchAll(query: RecurringQuery = {}): Promise<void> {
		const limit = query.limit ?? 100
		let offset = query.offset ?? 0
		const all: RecurringSeries[] = []
		const company = companyId.value
		loading.value = true
		try {
			while (true) {
				const page = await apiList({ ...query, limit, offset })
				all.push(...page)
				if (page.length === 0 || page.length < limit) {
					break
				}
				offset += page.length
			}
			// Pages of two companies must not mix.
			if (company !== companyId.value) {
				return await fetchAll(query)
			}
			series.value = all
		} finally {
			loading.value = false
		}
	}

	const get = (id: number): Promise<RecurringSeries> => apiGet(id)

	async function create(data: RecurringInput): Promise<RecurringSeries> {
		const created = await apiCreate(data)
		upsert(created)
		return created
	}

	async function update(id: number, data: RecurringUpdateInput): Promise<RecurringSeries> {
		const updated = await apiUpdate(id, data)
		upsert(updated)
		return updated
	}

	async function remove(id: number): Promise<void> {
		await apiDelete(id)
		series.value = series.value.filter(item => item.id !== id)
	}

	async function pause(id: number): Promise<RecurringSeries> {
		const updated = await apiPause(id)
		upsert(updated)
		return updated
	}

	async function resume(id: number, catchUp: boolean): Promise<RecurringSeries> {
		const updated = await apiResume(id, catchUp)
		upsert(updated)
		return updated
	}

	async function end(id: number): Promise<RecurringSeries> {
		const updated = await apiEnd(id)
		upsert(updated)
		return updated
	}

	const preview = (id: number): Promise<RecurringPreview> => apiPreview(id)

	const runs = (id: number, query: RecurringRunsQuery = {}): Promise<RecurringRun[]> => apiRuns(id, query)

	return { series, loading, fetchAll, get, create, update, remove, pause, resume, end, preview, runs }
})
