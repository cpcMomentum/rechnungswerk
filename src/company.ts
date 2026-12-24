/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { computed, ref } from 'vue'
import { apiGet, apiPost, apiPut } from '@/api/client'

export interface Company {
	id: number
	name: string
	archived: boolean
	first: boolean
}

const STORAGE_KEY = 'rechnungswerk.company'
/** White initials stay readable on each of them. */
const COLORS = ['#00679e', '#7a4b12', '#2d6a4f', '#7b2d8b', '#9b2226', '#3d405b']

export const companies = ref<Company[]>([])
export const companyId = ref<number | null>(null)
/** Key of the current view: a new value makes it load again for the chosen company. */
export const companyReload = ref(0)
export const multipleCompanies = computed(() => companies.value.length > 1)
export const currentCompany = computed(() => companies.value.find(c => c.id === companyId.value) ?? null)

const known = (id: number | null | undefined): id is number => companies.value.some(c => c.id === id)

function remember(id: number): void {
	companyId.value = id
	try {
		localStorage.setItem(STORAGE_KEY, String(id))
	} catch {
		// Without storage the choice only lasts until the next reload.
	}
}

function remembered(): number | null {
	try {
		return Number(localStorage.getItem(STORAGE_KEY)) || null
	} catch {
		return null
	}
}

export async function loadCompanies(): Promise<void> {
	companies.value = await apiGet<Company[]>('/companies')
	const wanted = [companyId.value, remembered()].find(known)
	companyId.value = wanted ?? companies.value[0]?.id ?? null
}

export function selectCompany(id: number): void {
	if (known(id) && id !== companyId.value) {
		remember(id)
		companyReload.value++
	}
}

/** An opened document decides the company; true means its settings have to be loaded. */
export function adoptCompany(id: number | null | undefined): boolean {
	if (!known(id) || id === companyId.value) {
		return false
	}
	remember(id)
	return true
}

export function withCompany(path: string): string {
	return multipleCompanies.value ? `${path}${path.includes('?') ? '&' : '?'}companyId=${companyId.value}` : path
}

export function forCompany<T extends object>(data: T): T {
	return multipleCompanies.value ? { ...data, companyId: companyId.value } : data
}

/** Asks again when the company changed while waiting, so no list ever shows documents of another company. */
export async function companyGet<T>(path: string): Promise<T> {
	const asked = companyId.value
	const answer = await apiGet<T>(withCompany(path))
	return asked === companyId.value ? answer : companyGet<T>(path)
}

export const createCompany = (name: string): Promise<Company> =>
	apiPost<Company>('/companies', { data: { name } })

export const archiveCompany = (id: number, archived: boolean): Promise<Company> =>
	apiPut<Company>(`/companies/${id}/archive`, { archived })

export function companyInitials(name: string): string {
	const words = name.split(/\s+/).filter(w => /^[\p{L}\p{N}]/u.test(w) && !/^(gmbh|ag|kg|ug|ohg|gbr|mbh|co\.?|e\.?k\.?|e\.?v\.?)$/i.test(w))
	return words.slice(0, 2).map(w => [...w][0].toUpperCase()).join('') || '?'
}

export function companyColor(id: number): string {
	return COLORS[Math.max(0, companies.value.findIndex(c => c.id === id)) % COLORS.length]
}

/** Lets the editor of a new document keep what was typed when the company changes. */
let draftCheck: (() => boolean) | null = null
export const setDraftCheck = (check: (() => boolean) | null): void => { draftCheck = check }
/** The next editor may already have registered itself when the previous one goes. */
export const clearDraftCheck = (check: () => boolean): void => { if (draftCheck === check) { draftCheck = null } }
export const draftStarted = (): boolean => draftCheck?.() ?? false
