/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it } from 'vitest'
import { auditActionLabel } from '@/utils/auditLabels'

describe('auditActionLabel', () => {
	it('benennt die Schritte einer Lastschrift', () => {
		expect(auditActionLabel('debit_scheduled')).toBe('In Lastschrift-Sammeldatei eingeplant')
		expect(auditActionLabel('debit_submitted')).toBe('Lastschrift bei der Bank eingereicht')
		expect(auditActionLabel('debit_discarded')).toBe('Lastschrift-Sammeldatei verworfen')
		expect(auditActionLabel('debit_returned')).toBe('Rücklastschrift erfasst')
	})

	it('zeigt unbekannte Aktionen unverändert', () => {
		expect(auditActionLabel('something_new')).toBe('something_new')
	})
})
