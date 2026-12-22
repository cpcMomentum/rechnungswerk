/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Steuerformate und -parser: eine Nachkommastelle mit deutschem Komma,
 * der Eingabe-Parser nimmt genau diese eine Nachkommastelle an.
 */

import { describe, expect, it } from 'vitest'
import { formatTaxRate, formatTaxRateInput, parseTaxRatePercent } from '@/utils/money'

describe('formatTaxRate', () => {
	it('formats whole percentages without decimals', () => {
		expect(formatTaxRate(1900)).toBe('19 %')
		expect(formatTaxRate(0)).toBe('0 %')
	})

	it('formats one decimal place with a comma', () => {
		expect(formatTaxRate(780)).toBe('7,8 %')
		expect(formatTaxRate(550)).toBe('5,5 %')
	})
})

describe('parseTaxRatePercent', () => {
	it('reads German comma input', () => {
		expect(parseTaxRatePercent('7,8')).toBe(780)
		expect(parseTaxRatePercent('19')).toBe(1900)
	})

	it('rejects more than one decimal place and garbage', () => {
		expect(parseTaxRatePercent('7,85')).toBeNull()
		expect(parseTaxRatePercent('')).toBeNull()
		expect(parseTaxRatePercent('abc')).toBeNull()
		expect(parseTaxRatePercent('100')).toBeNull()
	})
})

describe('formatTaxRateInput', () => {
	it('writes the editable input string with comma', () => {
		expect(formatTaxRateInput(780)).toBe('7,8')
		expect(formatTaxRateInput(1900)).toBe('19')
	})
})
