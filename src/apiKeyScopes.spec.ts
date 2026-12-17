/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi } from 'vitest'

const loadState = vi.fn()
vi.mock('@nextcloud/initial-state', () => ({
	loadState: (app: string, key: string, fallback: unknown) => loadState(app, key, fallback),
}))

import { apiKeyScopes } from './apiKeyScopes'

describe('apiKeyScopes', () => {
	it('liest die Rechteliste aus dem Initial State des Servers', () => {
		loadState.mockReturnValue(['invoices:read', 'mandates:create'])

		expect(apiKeyScopes()).toEqual(['invoices:read', 'mandates:create'])
		expect(loadState).toHaveBeenCalledWith('rechnungswerk', 'apiKeyScopes', [])
	})

	it('ignoriert Einträge, die keine Namen sind', () => {
		loadState.mockReturnValue(['invoices:read', 3, null])

		expect(apiKeyScopes()).toEqual(['invoices:read'])
	})

	it('liefert eine leere Liste, wenn der Server nichts mitgibt', () => {
		loadState.mockReturnValue('kaputt')

		expect(apiKeyScopes()).toEqual([])
	})
})
