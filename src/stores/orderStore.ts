/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { listOrders } from '@/api/orders'
import type { Order } from '@/types/api'

export const useOrderStore = defineStore('order', () => {
	const orders = ref<Order[]>([])
	const loading = ref(false)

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
