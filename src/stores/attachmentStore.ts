/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Anhänge für den Kundenversand — Liste, Hochladen und Löschen je Dokument
 * ("<kind>:<id>"), damit Detailbereich und Sende-Dialog dieselbe Liste teilen.
 * Die Vorprüfung beim Hochladen gibt nur schnell Rückmeldung; maßgeblich
 * bleibt der Server.
 */

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import type { ApiError } from '@/types/api'
import {
	deleteAttachment,
	listAttachments,
	uploadAttachment,
	type AttachmentInfo,
	type AttachmentKind,
	type AttachmentLimits,
} from '@/api/attachments'
import { formatFileSize } from '@/utils/fileSize'

interface PendingUpload {
	fileName: string
	progress: number
}

function keyOf(kind: AttachmentKind, id: number): string {
	return `${kind}:${id}`
}

function byName(a: AttachmentInfo, b: AttachmentInfo): number {
	return a.name.localeCompare(b.name)
}

function messageOf(error: unknown): string {
	const message = (error as ApiError)?.message
	return message !== undefined && message !== '' ? message : t('rechnungswerk', 'Der Vorgang ist fehlgeschlagen.')
}

export const useAttachmentStore = defineStore('attachments', () => {
	const byDocument = ref<Record<string, AttachmentInfo[]>>({})
	const limits = ref<AttachmentLimits | null>(null)
	const uploads = ref<Record<string, PendingUpload[]>>({})
	const errors = ref<Record<string, string>>({})
	const loading = ref<Record<string, boolean>>({})

	function attachmentsFor(kind: AttachmentKind, id: number): AttachmentInfo[] {
		return byDocument.value[keyOf(kind, id)] ?? []
	}

	function errorsFor(kind: AttachmentKind, id: number): string {
		return errors.value[keyOf(kind, id)] ?? ''
	}

	function isLoading(kind: AttachmentKind, id: number): boolean {
		return loading.value[keyOf(kind, id)] === true
	}

	function isUploading(kind: AttachmentKind, id: number): boolean {
		return (uploads.value[keyOf(kind, id)] ?? []).length > 0
	}

	function pendingUploadsFor(kind: AttachmentKind, id: number): PendingUpload[] {
		return uploads.value[keyOf(kind, id)] ?? []
	}

	async function load(kind: AttachmentKind, id: number): Promise<void> {
		const key = keyOf(kind, id)
		loading.value[key] = true
		try {
			const result = await listAttachments(kind, id)
			byDocument.value[key] = [...result.attachments].sort(byName)
			limits.value = result.limits
			delete errors.value[key]
		} catch (e) {
			errors.value[key] = messageOf(e)
		} finally {
			loading.value[key] = false
		}
	}

	async function upload(kind: AttachmentKind, id: number, files: File[]): Promise<void> {
		const key = keyOf(kind, id)
		for (const file of files) {
			const extension = file.name.includes('.') ? file.name.split('.').pop()!.toLowerCase() : ''
			if (limits.value !== null && !limits.value.extensions.includes(extension)) {
				errors.value[key] = t('rechnungswerk', 'Dieser Dateityp ist nicht erlaubt.')
				continue
			}
			if (limits.value !== null && file.size > limits.value.maxFileSize) {
				errors.value[key] = t('rechnungswerk', 'Die Datei überschreitet die Grenze von {size}.', { size: formatFileSize(limits.value.maxFileSize) })
				continue
			}

			uploads.value[key] = [...(uploads.value[key] ?? []), { fileName: file.name, progress: 0 }]
			// Auf das reaktive Objekt zeigen, sonst läuft der Fortschritt ins Leere.
			const live = uploads.value[key][uploads.value[key].length - 1]
			try {
				const info = await uploadAttachment(kind, id, file, (percent) => {
					live.progress = percent
				})
				byDocument.value[key] = [...(byDocument.value[key] ?? []), info].sort(byName)
				delete errors.value[key]
			} catch (e) {
				const error = e as ApiError
				// Ein 413 ohne JSON-Körper kommt vom Webserver, nicht von der App.
				errors.value[key] = error.status === 413
					? t('rechnungswerk', 'Die Datei überschreitet die Grenze des Servers.')
					: messageOf(e)
			} finally {
				uploads.value[key] = uploads.value[key].filter((entry) => entry !== live)
			}
		}
	}

	async function remove(kind: AttachmentKind, id: number, name: string): Promise<void> {
		const key = keyOf(kind, id)
		try {
			await deleteAttachment(kind, id, name)
			byDocument.value[key] = (byDocument.value[key] ?? []).filter((attachment) => attachment.name !== name)
			delete errors.value[key]
		} catch (e) {
			errors.value[key] = messageOf(e)
		}
	}

	return {
		byDocument,
		limits,
		uploads,
		errors,
		attachmentsFor,
		errorsFor,
		isLoading,
		isUploading,
		pendingUploadsFor,
		load,
		upload,
		remove,
	}
})
