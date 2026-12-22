/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { PermissionInfo } from '@/api/permissions'

/** Bereiche, deren Endpunkte nur Nextcloud-Server-Admins zulassen. */
const SERVER_ADMIN_SECTIONS = ['mcp']

export function isSettingsSectionVisible(key: string, info: PermissionInfo | null): boolean {
	return !SERVER_ADMIN_SECTIONS.includes(key) || info?.isNextcloudAdmin === true
}
