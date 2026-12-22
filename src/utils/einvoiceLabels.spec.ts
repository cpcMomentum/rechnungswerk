/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it } from 'vitest'
import { codeLabel, documentTypeLabel, formatDecimal, formatEInvoiceDate, formatRate, paymentMeansLabel, unitLabel, vatCategoryLabel } from './einvoiceLabels'

describe('einvoiceLabels', () => {
	it('names known codes and keeps the code visible', () => {
		expect(documentTypeLabel('380')).toBe('Rechnung (380)')
		expect(documentTypeLabel('384')).toBe('Rechnungskorrektur (384)')
		expect(paymentMeansLabel('58')).toBe('SEPA-Überweisung (58)')
		expect(vatCategoryLabel('AE')).toBe('Steuerschuldnerschaft des Leistungsempfängers (AE)')
		expect(unitLabel('HUR')).toBe('Stunde (HUR)')
	})

	it('falls back to the raw code', () => {
		expect(documentTypeLabel('999')).toBe('999')
		expect(unitLabel('XYZ')).toBe('XYZ')
		expect(unitLabel('constructor')).toBe('constructor')
		expect(codeLabel({}, null)).toBe('—')
	})

	it('formats rates from basis points', () => {
		expect(formatRate(1900)).toMatch(/^19\s?%$/)
		expect(formatRate(750)).toMatch(/^7[,.]5\s?%$/)
		expect(formatRate(null)).toBe('—')
	})

	it('formats decimals without changing their value', () => {
		expect(formatDecimal('1234.5')).toMatch(/^1[.,\s]?234[,.]5$/)
		expect(formatDecimal('0.3456')).toMatch(/^0[,.]3456$/)
		expect(formatDecimal('abc')).toBe('abc')
		expect(formatDecimal(null)).toBe('—')
	})

	it('formats ISO dates and leaves anything else untouched', () => {
		expect(formatEInvoiceDate('2026-11-30')).toMatch(/30/)
		expect(formatEInvoiceDate('202611')).toBe('202611')
		expect(formatEInvoiceDate(null)).toBe('—')
	})
})
