/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import axios from '@nextcloud/axios'
import { generateUrl } from '@nextcloud/router'

const url = generateUrl('/apps/rechnungswerk/api/v1/settings/mcp')

/** Ein Zugang, der den Endpunkt benutzt hat (Schluessel oder OAuth-Client). */
export interface McpAccess {
	id: number
	userId: string
	displayName: string
	credential: string
	via: 'key' | 'oauth'
	/** Name des Schluessels, null bei OAuth oder geloeschtem Schluessel. */
	keyName: string | null
	/** Unix-Sekunden. */
	firstSeen: number
	/** Unix-Sekunden. */
	lastUsed: number
	/** Unix-Sekunden, null wenn nicht gesperrt. */
	blockedAt: number | null
}

/** Antwort von `GET /api/settings/mcp`, nur fuer Nextcloud-Admins. */
export interface McpStatus {
	switchedOn: boolean
	/** Eingeschaltet, Clients und URL eingetragen und keine Befunde der Diagnose. */
	ready: boolean
	licensed: boolean
	resourceUrl: string
	clients: number
	/** Uebersetzte Hinweise, woran der Endpunkt scheitert. */
	problems: string[]
	/** Gueltigkeit neuer Schluessel in Tagen. */
	keyDays: number
	minKeyDays: number
	maxKeyDays: number
	accesses: McpAccess[]
}

export default {
	async get(): Promise<McpStatus> {
		return (await axios.get<McpStatus>(url)).data
	},

	async setSwitchedOn(switchedOn: boolean): Promise<McpStatus> {
		return (await axios.put<McpStatus>(url, { switchedOn })).data
	},

	async setKeyDays(keyDays: number): Promise<McpStatus> {
		return (await axios.put<McpStatus>(url, { keyDays })).data
	},

	async blockAccess(id: number): Promise<McpStatus> {
		return (await axios.post<McpStatus>(`${url}/accesses/${id}/block`)).data
	},

	async unblockAccess(id: number): Promise<McpStatus> {
		return (await axios.post<McpStatus>(`${url}/accesses/${id}/unblock`)).data
	},
}
