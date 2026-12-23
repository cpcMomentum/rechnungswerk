/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Der Klartext-Schluessel kommt nur einmal, in der Antwort von `create`, und wird hier nicht gehalten.
 */

import axios from '@nextcloud/axios'
import { generateUrl } from '@nextcloud/router'
import { confirmPassword } from '@/utils/passwordConfirmation'

const url = generateUrl('/apps/rechnungswerk/api/v1/mcp/keys')

export interface McpKey {
	id: number
	name: string
	readOnly: boolean
	/** Unix-Sekunden. */
	createdAt: number
	/** Unix-Sekunden. */
	expiresAt: number
	expired: boolean
	/** Unix-Sekunden, null wenn nie benutzt. */
	lastUsedAt: number | null
}

export interface McpKeyList {
	enabled: boolean
	licensed: boolean
	url: string
	keyDays: number
	maxKeys: number
	keys: McpKey[]
	/** Darf die Person Schluessel anlegen; sonst nur ansehen und widerrufen. */
	allowed: boolean
}

export interface CreatedMcpKey {
	token: string
	key: McpKey
}

export default {
	async list(): Promise<McpKeyList> {
		return (await axios.get<McpKeyList>(url)).data
	},

	/** Erzeugt einen Schluessel, nach der Passwortbestaetigung. */
	async create(name: string, readOnly: boolean): Promise<CreatedMcpKey> {
		await confirmPassword()

		return (await axios.post<CreatedMcpKey>(url, { name, readOnly })).data
	},

	async revoke(id: number): Promise<void> {
		await axios.delete(`${url}/${id}`)
	},
}
