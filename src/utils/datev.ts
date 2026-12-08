/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

export interface DatevSendAvailability {
	status: string
	invoiceType: string
	datevStatus: string | null
	hasUploadMail: boolean
}

// pending/confirmed sind gesperrt: ein zweiter Versand würde die Rechnung bei DATEV duplizieren.
const RESENDABLE = new Set(['', 'send_failed', 'unknown'])

export function canSendToDatev(input: DatevSendAvailability): boolean {
	if (input.status !== 'committed' || input.invoiceType === 'quote' || !input.hasUploadMail) {
		return false
	}
	return RESENDABLE.has(input.datevStatus ?? '')
}
