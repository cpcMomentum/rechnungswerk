/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { loadState } from '@nextcloud/initial-state'

/** Einzige Quelle ist ApiKeyService::SCOPES; PageController reicht sie durch. */
export function apiKeyScopes(): string[] {
	const scopes = loadState<unknown>('rechnungswerk', 'apiKeyScopes', [])
	return Array.isArray(scopes) ? scopes.filter((s): s is string => typeof s === 'string') : []
}
