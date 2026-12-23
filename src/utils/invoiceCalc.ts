/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Client-side mirror of the backend InvoiceCalculator for live editor previews.
 * The server stays authoritative on save; this only drives the UI.
 */

import type { TaxBreakdownRow } from '@/types/api'
import { parseQuantity } from './numberInput'

/** PHP rounds halves away from zero, Math.round towards positive infinity. */
const roundHalfAway = (value: number): number => Math.sign(value) * Math.round(Math.abs(value))

/**
 * Line total in cents from a decimal quantity string and a unit price in
 * ten-thousandths of a euro (1/10000 €, #147). Rounded to whole cents once.
 */
export function lineTotalCents(quantity: string | number, unitPriceE4: number): number {
	// Dieselbe Auswertung wie im Backend, sonst zeigt die Zeile einen anderen
	// Betrag an, als gespeichert wird (#157).
	const normalized = parseQuantity(quantity)
	if (normalized === null) {
		return 0
	}
	const milli = Math.round(Number(normalized) * 1000)
	return roundHalfAway((milli * unitPriceE4) / 100000)
}

export interface Totals {
	subtotalCents: number
	taxBreakdown: TaxBreakdownRow[]
	totalCents: number
	roundingAdjustmentCents: number
}

/** Aggregate lines into subtotal, per-rate tax breakdown and gross total; taxExempt drops VAT, roundingAdjustmentCents is a signed cent adjustment (BT-114). */
export function computeTotals(lines: Array<{ taxRateBp: number, lineTotalCents: number }>, taxExempt = false, roundingAdjustmentCents = 0): Totals {
	const netByRate = new Map<number, number>()
	let subtotal = 0
	for (const line of lines) {
		const rate = Number(line.taxRateBp)
		const net = Number(line.lineTotalCents)
		subtotal += net
		netByRate.set(rate, (netByRate.get(rate) ?? 0) + net)
	}

	const breakdown: TaxBreakdownRow[] = [...netByRate.entries()]
		.sort((a, b) => a[0] - b[0])
		.map(([rateBp, netCents]) => ({
			rateBp,
			netCents,
			taxCents: taxExempt ? 0 : roundHalfAway((netCents * rateBp) / 10000),
		}))

	const totalTax = breakdown.reduce((sum, row) => sum + row.taxCents, 0)
	return {
		subtotalCents: subtotal,
		taxBreakdown: breakdown,
		totalCents: subtotal + totalTax + roundingAdjustmentCents,
		roundingAdjustmentCents,
	}
}
