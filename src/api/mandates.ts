/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { apiGet, apiPost } from './client'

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
	status: 'active' | 'revoked' | 'expired'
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
	apiGet<Mandate[]>(`/mandates?customerId=${encodeURIComponent(String(customerId))}`)

export const revokeMandate = (id: number): Promise<RevokedMandate> =>
	apiPost<RevokedMandate, Record<string, never>>(`/mandates/${id}/revoke`, {})
