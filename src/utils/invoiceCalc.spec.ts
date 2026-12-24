/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it } from 'vitest'
import { computeTotals, lineTotalCents } from './invoiceCalc'

describe('computeTotals', () => {
	it('adds a positive rounding adjustment to the total', () => {
		const totals = computeTotals([
			{ taxRateBp: 1900, lineTotalCents: 33613 },
			{ taxRateBp: 0, lineTotalCents: 10000 },
		], false, 1)
		expect(totals.subtotalCents).toBe(43613)
		expect(totals.totalCents).toBe(50000)
		expect(totals.roundingAdjustmentCents).toBe(1)
	})

	it('defaults the rounding adjustment to zero', () => {
		const totals = computeTotals([{ taxRateBp: 1900, lineTotalCents: 10000 }])
		expect(totals.totalCents).toBe(11900)
		expect(totals.roundingAdjustmentCents).toBe(0)
	})

	it('lowers the total for a negative rounding adjustment', () => {
		const totals = computeTotals([{ taxRateBp: 1900, lineTotalCents: 10000 }], false, -1)
		expect(totals.totalCents).toBe(11899)
	})

	it('applies the rounding adjustment for tax-exempt documents', () => {
		const totals = computeTotals([{ taxRateBp: 1900, lineTotalCents: 10000 }], true, 1)
		expect(totals.totalCents).toBe(10001)
	})

	it('yields exactly -50000 for a storno with negated adjustment', () => {
		const totals = computeTotals([
			{ taxRateBp: 1900, lineTotalCents: -33613 },
			{ taxRateBp: 0, lineTotalCents: -10000 },
		], false, -1)
		expect(totals.totalCents).toBe(-50000)
		expect(totals.roundingAdjustmentCents).toBe(-1)
	})

	it('rundet eine negative Steuergruppe wie der Server von null weg', () => {
		expect(computeTotals([{ taxRateBp: 1900, lineTotalCents: -50 }]).taxBreakdown[0].taxCents).toBe(-10)
		expect(lineTotalCents('-0,5', 100)).toBe(-1)
	})

	it('groups mixed decimal rates and rounds per group', () => {
		const totals = computeTotals([
			{ taxRateBp: 780, lineTotalCents: 10000 },
			{ taxRateBp: 1900, lineTotalCents: 20000 },
		])
		expect(totals.subtotalCents).toBe(30000)
		expect(totals.taxBreakdown).toEqual([
			{ rateBp: 780, netCents: 10000, taxCents: 780 },
			{ rateBp: 1900, netCents: 20000, taxCents: 3800 },
		])
		expect(totals.totalCents).toBe(34580)
	})
})
