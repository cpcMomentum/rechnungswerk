/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Settings } from '@/types/api'
import { apiDelete, apiPost, apiPut, apiUrl } from './client'
import { companyGet, forCompany, withCompany } from '@/company'

export interface SmtpTestInput {
	host: string
	port: number
	security: string
	user: string
	password: string
}

/** Test an SMTP account; resolves on success, rejects with ApiError otherwise. */
export const testSmtp = (data: SmtpTestInput): Promise<{ ok: boolean }> =>
	apiPost<{ ok: boolean }, SmtpTestInput>('/smtp/test', forCompany(data))

// numberCounter is writable (#270: set the next invoice number). numberCounterYear
// stays server-derived; the quote counters remain read-only for now.
export type SettingsSave = Partial<Omit<Settings, 'id' | 'numberCounterYear' | 'quoteNumberCounter' | 'quoteNumberCounterYear' | 'smtpPasswordSet' | 'imapPasswordSet'>>
	& { smtpPassword?: string, imapPassword?: string }

export const getSettings = (): Promise<Settings> =>
	companyGet<Settings>('/settings')

export const saveSettings = (data: SettingsSave): Promise<Settings> =>
	apiPut<Settings, { data: SettingsSave }>(withCompany('/settings'), { data })

/** Set the company logo from a file path in the admin's Nextcloud files. */
export const setLogo = (path: string): Promise<{ logoFileId: number | null }> =>
	apiPut<{ logoFileId: number | null }, { path: string }>(withCompany('/settings/logo'), { path })

/** Remove the company logo. */
export const deleteLogo = (): Promise<{ logoFileId: number | null }> =>
	apiDelete<{ logoFileId: number | null }>(withCompany('/settings/logo'))

/**
 * Absolute URL of the company logo for use in <img src>. The cacheBuster
 * (the current file id) forces the browser to reload after the logo changes.
 */
export const logoUrl = (cacheBuster: number | string): string =>
	apiUrl(withCompany(`/settings/logo?v=${cacheBuster}`))

export interface ArchiveFolderResult {
	archiveFolderId: number | null
	archiveFolderPath: string | null
}

/** Set the archive target folder from a folder path in the admin's Nextcloud files. */
export const setArchiveFolder = (path: string): Promise<ArchiveFolderResult> =>
	apiPut<ArchiveFolderResult, { path: string }>(withCompany('/settings/archive-folder'), { path })

/** Clear the archive target folder (also switches the toggle off server-side). */
export const deleteArchiveFolder = (): Promise<ArchiveFolderResult> =>
	apiDelete<ArchiveFolderResult>(withCompany('/settings/archive-folder'))
