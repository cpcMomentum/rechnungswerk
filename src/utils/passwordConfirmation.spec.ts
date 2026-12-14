/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { afterEach, describe, expect, it, vi } from 'vitest'
import { confirmPassword, PasswordConfirmationCancelled } from '@/utils/passwordConfirmation'

type Runtime = { OC?: unknown }

const setRuntime = (OC: unknown): void => {
	(globalThis as Runtime).OC = OC
}

describe('confirmPassword', () => {
	afterEach(() => {
		delete (globalThis as Runtime).OC
	})

	it('continues when the Nextcloud dialog is missing', async () => {
		await expect(confirmPassword()).resolves.toBeUndefined()
	})

	it('resolves once the dialog confirms', async () => {
		const requirePasswordConfirmation = vi.fn((done: () => void) => done())
		setRuntime({ PasswordConfirmation: { requirePasswordConfirmation } })

		await expect(confirmPassword()).resolves.toBeUndefined()
		expect(requirePasswordConfirmation).toHaveBeenCalledTimes(1)
	})

	it('rejects when the dialog is cancelled', async () => {
		setRuntime({
			PasswordConfirmation: {
				requirePasswordConfirmation: (_done: () => void, _options: unknown, rejected: () => void) => rejected(),
			},
		})

		const result = confirmPassword()
		await expect(result).rejects.toThrow('Die Passwortbestätigung wurde abgebrochen.')
		await expect(result).rejects.toBeInstanceOf(PasswordConfirmationCancelled)
	})
})
