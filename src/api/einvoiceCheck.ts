/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * E-Rechnung prüfen: hochgeladene fremde E-Rechnung oder eigene
 * festgeschriebene Rechnung. Die hochgeladene Datei wird nicht gespeichert.
 */

import type { EInvoiceReport } from '@/types/api'
import { apiGet, apiUpload } from './client'

export const checkEInvoiceFile = (file: File, onProgress?: (percent: number) => void): Promise<EInvoiceReport> =>
	apiUpload<EInvoiceReport>('/einvoice-check', file, onProgress)

export const checkOwnInvoice = (id: number): Promise<EInvoiceReport> =>
	apiGet<EInvoiceReport>(`/invoices/${id}/einvoice-check`)
