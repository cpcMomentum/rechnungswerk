/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { loadState } from '@nextcloud/initial-state'

/** Ohne die WerkPlus-Freischaltung sepa_export zeigt die Oberfläche nichts von SEPA; Quelle ist PageController. */
export function sepaEnabled(): boolean {
	return loadState<unknown>('rechnungswerk', 'sepaEnabled', false) === true
}

/** Offene Sammeldateien bleiben nach dem Lizenzende erreichbar, damit sie sich einreichen oder verwerfen lassen. */
export function sepaOpenBatches(): boolean {
	return loadState<unknown>('rechnungswerk', 'sepaOpenBatches', false) === true
}

/** Serien lassen sich ohne Flag lesen, pausieren und löschen; Schreiben und der Lauf sind gesperrt. */
export function recurringEnabled(): boolean {
	return loadState<unknown>('rechnungswerk', 'recurringEnabled', false) === true
}

/** Without the flag existing further companies stay usable; adding one and new documents there are locked. */
export function companiesEnabled(): boolean {
	return loadState<unknown>('rechnungswerk', 'companiesEnabled', false) === true
}

/** Without the flag started orders can still be edited and paid; only new orders and advances are locked. */
export function progressInvoicesEnabled(): boolean {
	return loadState<unknown>('rechnungswerk', 'progressInvoicesEnabled', false) === true
}
