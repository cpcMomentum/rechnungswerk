/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { loadState } from '@nextcloud/initial-state'

/** Ohne die WerkPlus-Freischaltung sepa_export zeigt die Oberfläche nichts von SEPA; Quelle ist PageController. */
export function sepaEnabled(): boolean {
	return loadState<unknown>('rechnungswerk', 'sepaEnabled', false) === true
}
