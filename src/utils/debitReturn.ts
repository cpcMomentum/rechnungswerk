/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { translate as t } from '@nextcloud/l10n'
import { recordDebitReturn } from '@/api/sepaBatches'

/** Records the return and gives the notice for the user; shared by the invoice editor and the batch view. */
export async function submitDebitReturn(invoiceId: number, number: string | null, reason: string): Promise<string> {
	const result = await recordDebitReturn(invoiceId, reason)
	const label = number ?? `#${invoiceId}`
	if (result.cancelled) {
		return t('rechnungswerk', 'Rücklastschrift für {number} erfasst. Die Rechnung ist storniert; ein erfasster Zahlungseingang bleibt stehen.', { number: label })
	}
	return result.paymentCleared
		? t('rechnungswerk', 'Rücklastschrift für {number} erfasst; der Zahlungseingang ist zurückgenommen. Die Rechnung ist wieder fällig.', { number: label })
		: t('rechnungswerk', 'Rücklastschrift für {number} erfasst. Die Rechnung ist wieder fällig.', { number: label })
}
