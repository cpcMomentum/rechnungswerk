/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { companyId } from '@/company'
import { listOrders } from '@/api/orders'
import type { Order } from '@/types/api'

export const useOrderStore = defineStore('order', () => {
	const orders = ref<Order[]>([])
	const loading = ref(false)

	// Orders of the previous company must not stand under the new one while its list loads.
	watch(companyId, () => { orders.value = [] }, { flush: 'sync' })

	async function fetchAll(): Promise<void> {
		loading.value = true
		try {
			orders.value = await listOrders()
		} finally {
			loading.value = false
		}
	}

	return { orders, loading, fetchAll }
})
