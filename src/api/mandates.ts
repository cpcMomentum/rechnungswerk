/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { apiPost } from './client'
import { companyGet } from '@/company'

/** Die volle IBAN kommt nie beim Client an, nur ibanMasked. */
export interface Mandate {
	id: number
	reference: string
	scheme: 'CORE' | 'B2B'
	recurring: boolean
	signedAt: string
	accountHolder: string
	ibanMasked: string
	bic: string | null
	customerId: number | null
	status: 'active' | 'revoked' | 'expired' | 'completed'
	sequenceType: 'FRST' | 'RCUR' | 'FNAL' | 'OOFF'
	firstCollectedAt: string | null
	lastCollectedAt: string | null
	revokedAt: number | null
	createdAt: number
	debtorAddress?: {
		street: string | null
		postalCode: string | null
		city: string | null
		country: string | null
	}
}

/** Bewusst ohne Mandatsdaten: das Widerrufsrecht liest nichts. */
export interface RevokedMandate {
	id: number
	status: 'revoked'
	revokedAt: number | null
}

export const listMandates = (customerId: number): Promise<Mandate[]> =>
	companyGet<Mandate[]>(`/mandates?customerId=${encodeURIComponent(String(customerId))}`)

/** Höchstzahl je Abruf; darüber hinaus grenzt die Suche ein. */
export const USABLE_MANDATES_LIMIT = 500

/** Verwendbare Mandate des Kunden plus die ohne Kunde; ohne Kunde (freie Anschrift) nur die ohne Kunde. */
export const listUsableMandates = async (customerId: number | null, search = ''): Promise<Mandate[]> => {
	const fetchPart = (filter: Record<string, string>) => {
		const query = new URLSearchParams({ ...filter, status: 'active', limit: String(USABLE_MANDATES_LIMIT) })
		if (search.trim() !== '') {
			query.set('q', search.trim())
		}
		return companyGet<Mandate[]>(`/mandates?${query.toString()}`)
	}
	const parts = await Promise.all([
		...(customerId === null ? [] : [fetchPart({ customerId: String(customerId) })]),
		fetchPart({ withoutCustomer: '1' }),
	])
	return parts.flat().filter((m) => m.status === 'active')
}

export const revokeMandate = (id: number): Promise<RevokedMandate> =>
	apiPost<RevokedMandate, Record<string, never>>(`/mandates/${id}/revoke`, {})
