/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Anhang-Endpunkte (nur Sitzung, kein Maschinenzugang). Das Hochladen
 * läuft als Multipart mit dem Feld „file"; Löschen trägt den Namen als
 * Query-Parameter, weil Dateinamen mit Endung in Proxies sonst als
 * statische Dateien abgefangen werden können.
 */

import { apiDelete, apiGet, apiUpload } from './client'

export type AttachmentKind = 'invoice' | 'quote' | 'recurring'

export interface AttachmentInfo {
	name: string
	size: number
	mime: string
	uploadedAt: number
}

export interface AttachmentLimits {
	maxFileSize: number
	maxCount: number
	maxTotalSize: number
	extensions: string[]
}

function basePath(kind: AttachmentKind, id: number): string {
	return `/${{ invoice: 'invoices', quote: 'quotes', recurring: 'recurring' }[kind]}/${id}/attachments`
}

export const listAttachments = (kind: AttachmentKind, id: number): Promise<{ attachments: AttachmentInfo[], limits: AttachmentLimits }> =>
	apiGet<{ attachments: AttachmentInfo[], limits: AttachmentLimits }>(basePath(kind, id))

export const uploadAttachment = (kind: AttachmentKind, id: number, file: File, onProgress?: (percent: number) => void): Promise<AttachmentInfo> =>
	apiUpload<AttachmentInfo>(basePath(kind, id), file, onProgress)

export const deleteAttachment = (kind: AttachmentKind, id: number, name: string): Promise<void> =>
	apiDelete(`${basePath(kind, id)}?name=${encodeURIComponent(name)}`)
