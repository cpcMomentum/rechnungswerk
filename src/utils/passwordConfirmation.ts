/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { translate as t } from '@nextcloud/l10n'

interface PasswordConfirmation {
	requirePasswordConfirmation(done: () => void, options?: Record<string, unknown>, rejected?: () => void): void
}

export class PasswordConfirmationCancelled extends Error {
	constructor() {
		super(t('rechnungswerk', 'Die Passwortbestätigung wurde abgebrochen.'))
		this.name = 'PasswordConfirmationCancelled'
	}
}

/** Dialog der Nextcloud-Laufzeit statt eines Pakets; fehlt er, lehnt der Server ab. */
export async function confirmPassword(): Promise<void> {
	const dialog = (globalThis as { OC?: { PasswordConfirmation?: PasswordConfirmation } }).OC?.PasswordConfirmation
	if (dialog?.requirePasswordConfirmation === undefined) {
		return
	}

	await new Promise<void>((resolve, reject) => {
		dialog.requirePasswordConfirmation(resolve, {}, () => reject(new PasswordConfirmationCancelled()))
	})
}
