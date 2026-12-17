/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it } from 'vitest'
import { isSettingsSectionVisible } from './settingsAccess'

const appAdmin = { isAdmin: true, isNextcloudAdmin: false, hasAccess: true, canEdit: true }
const serverAdmin = { isAdmin: true, isNextcloudAdmin: true, hasAccess: true, canEdit: true }

describe('isSettingsSectionVisible (#518)', () => {
	it('shows the MCP section only to Nextcloud server admins', () => {
		expect(isSettingsSectionVisible('mcp', serverAdmin)).toBe(true)
		expect(isSettingsSectionVisible('mcp', appAdmin)).toBe(false)
		expect(isSettingsSectionVisible('mcp', null)).toBe(false)
	})

	it('keeps every other section visible to app admins', () => {
		for (const key of ['firma', 'zugriff', 'werkplus', 'apikeys']) {
			expect(isSettingsSectionVisible(key, appAdmin)).toBe(true)
		}
	})
})
