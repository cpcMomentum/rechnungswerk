/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

export interface DatevSendAvailability {
	status: string
	invoiceType: string
	datevStatus: string | null
	datevStatusAt?: string | null
	hasUploadMail: boolean
}

export const DATEV_SEND_LEASE_MS = 20 * 60 * 1000

// pending/confirmed und ein frischer sending-Claim sind gesperrt: ein zweiter Versand würde die Rechnung bei DATEV duplizieren.
const RESENDABLE = new Set(['', 'send_failed', 'unknown'])

export function canSendToDatev(input: DatevSendAvailability, now: number = Date.now()): boolean {
	if (input.status !== 'committed' || input.invoiceType === 'quote' || !input.hasUploadMail) {
		return false
	}
	if (input.datevStatus === 'sending') {
		return isStaleClaim(input.datevStatusAt ?? null, now)
	}
	return RESENDABLE.has(input.datevStatus ?? '')
}

// The server decides with the same lease; a clock skew only costs a 409.
function isStaleClaim(claimedAt: string | null, now: number): boolean {
	const at = claimedAt ? Date.parse(claimedAt) : NaN
	return Number.isNaN(at) || now - at > DATEV_SEND_LEASE_MS
}
