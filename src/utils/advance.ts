/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { decimalToInput, parseNumberInput } from './numberInput'

/** Euro input in German notation -> cents; null when unreadable or finer than a cent. */
export function euroInputToCents(input: string): number | null {
	const parsed = parseNumberInput(input, 2, 9)
	return parsed === null ? null : Math.round(Number(parsed) * 100)
}

/** Cents -> euro input with two decimals, e.g. 300000 -> "3.000,00". */
export function centsToEuroInput(cents: number): string {
	const [int, frac] = (cents / 100).toFixed(2).split('.')
	return `${int.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${frac}`
}

/** "30" percent of an order -> net amount as euro input; empty when unreadable. */
export function netFromPercent(percent: string, orderNetCents: number): string {
	const parsed = parseNumberInput(percent, 2, 3)
	return parsed === null ? '' : centsToEuroInput(Math.round((orderNetCents * Math.round(Number(parsed) * 100)) / 10000))
}

/** Net amount -> percent of the order with up to two decimals; empty when unreadable. */
export function percentFromNet(net: string, orderNetCents: number): string {
	const cents = euroInputToCents(net)
	return cents === null || orderNetCents <= 0 ? '' : decimalToInput(((cents / orderNetCents) * 100).toFixed(2))
}
