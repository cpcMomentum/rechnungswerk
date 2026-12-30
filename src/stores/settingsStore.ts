/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { TAX_RATES_BP, type Settings, type TaxRateOption } from '@/types/api'
import { companyId } from '@/company'
import { getSettings as apiGet, saveSettings as apiSave, type SettingsSave } from '@/api/settings'

export const useSettingsStore = defineStore('settings', () => {
	const settings = ref<Settings | null>(null)
	const loading = ref(false)
	const saving = ref(false)

	/** Configured tax rates; the historical default list while unset. */
	const taxRateOptions = computed<TaxRateOption[]>(() => {
		const list = settings.value?.taxRates
		if (Array.isArray(list) && list.length > 0) {
			return list
		}
		return TAX_RATES_BP.map((bp) => ({ rateBp: bp, label: null }))
	})

	async function fetch(): Promise<void> {
		loading.value = true
		try {
			settings.value = await apiGet()
		} finally {
			loading.value = false
		}
	}

	async function save(data: SettingsSave): Promise<Settings> {
		saving.value = true
		try {
			const company = companyId.value
			const saved = await apiSave(data)
			if (company === companyId.value) {
				settings.value = saved
			}
			return saved
		} finally {
			saving.value = false
		}
	}

	/** Configured rates plus `current` when it is no longer in the list. */
	function rateOptions(current: number | null): TaxRateOption[] {
		const options = taxRateOptions.value
		if (current === null || options.some((opt) => opt.rateBp === current)) {
			return options
		}
		return [...options, { rateBp: current, label: null }]
	}

	return { settings, loading, saving, taxRateOptions, rateOptions, fetch, save }
})
