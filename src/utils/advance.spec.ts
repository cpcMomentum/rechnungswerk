/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it } from 'vitest'
import { centsToEuroInput, euroInputToCents, netFromPercent, percentFromNet } from './advance'

describe('Betrag eines Abschlags', () => {
	it.each([['3.000,00', 300000], ['0,01', 1], ['1250', 125000], ['1,001', null], ['12.5', null], ['', null], ['-5', -500]])('liest %s', (input, cents) => {
		expect(euroInputToCents(input)).toBe(cents)
	})

	it.each([[300000, '3.000,00'], [1, '0,01'], [2500000000, '25.000.000,00']])('schreibt %i Cent', (cents, input) => {
		expect(centsToEuroInput(cents)).toBe(input)
		expect(euroInputToCents(input)).toBe(cents)
	})

	it('rechnet Prozent und Betrag ineinander um', () => {
		expect(netFromPercent('30', 1000000)).toBe('3.000,00')
		expect(netFromPercent('33,33', 10001)).toBe('33,33')
		expect(netFromPercent('abc', 1000000)).toBe('')
		expect(percentFromNet('3.000,00', 1000000)).toBe('30')
		expect(percentFromNet('1.234,00', 1000000)).toBe('12,34')
		expect(percentFromNet('x', 1000000)).toBe('')
		expect(percentFromNet('5', 0)).toBe('')
	})
})
