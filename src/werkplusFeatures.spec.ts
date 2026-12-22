/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi } from 'vitest'

const loadState = vi.fn()
vi.mock('@nextcloud/initial-state', () => ({
	loadState: (app: string, key: string, fallback: unknown) => loadState(app, key, fallback),
}))

import { recurringEnabled, sepaEnabled, sepaOpenBatches } from './werkplusFeatures'

describe('werkplusFeatures', () => {
	it('liest die SEPA-Freischaltung aus dem Initial State', () => {
		loadState.mockReturnValue(true)

		expect(sepaEnabled()).toBe(true)
		expect(loadState).toHaveBeenCalledWith('rechnungswerk', 'sepaEnabled', false)
	})

	it('gilt nur bei echtem true als freigeschaltet', () => {
		loadState.mockReturnValue('true')

		expect(sepaEnabled()).toBe(false)
	})

	it('liest die Serien-Freischaltung aus dem Initial State', () => {
		loadState.mockReturnValue(true)

		expect(recurringEnabled()).toBe(true)
		expect(loadState).toHaveBeenCalledWith('rechnungswerk', 'recurringEnabled', false)
	})

	it('meldet offene Sammeldateien auch ohne Freischaltung', () => {
		loadState.mockReturnValue(true)

		expect(sepaOpenBatches()).toBe(true)
		expect(loadState).toHaveBeenCalledWith('rechnungswerk', 'sepaOpenBatches', false)
	})
})
