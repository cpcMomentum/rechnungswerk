/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { getCanonicalLocale, translate as t } from '@nextcloud/l10n'
import type { AuditEntry } from '@/api/audit'

export function auditActionLabel(action: string): string {
	switch (action) {
	case 'create': return t('rechnungswerk', 'Angelegt')
	case 'update': return t('rechnungswerk', 'Geändert')
	case 'delete': return t('rechnungswerk', 'Gelöscht')
	case 'recurring_pause': return t('rechnungswerk', 'Serie angehalten')
	case 'recurring_create': return t('rechnungswerk', 'Rechnung aus Serie angelegt')
	case 'recurring_automatic': return t('rechnungswerk', 'Automatische Verarbeitung durch die Serie')
	case 'recurring_takeover': return t('rechnungswerk', 'Serie übernommen')
	case 'recurring_resume': return t('rechnungswerk', 'Serie fortgesetzt')
	case 'recurring_end': return t('rechnungswerk', 'Serie beendet')
	case 'commit': return t('rechnungswerk', 'Festgeschrieben')
	case 'send': return t('rechnungswerk', 'Versendet')
	case 'pay': return t('rechnungswerk', 'Als bezahlt markiert')
	case 'unpay': return t('rechnungswerk', 'Als unbezahlt markiert')
	case 'cancel': return t('rechnungswerk', 'Storniert')
	case 'cancel_document': return t('rechnungswerk', 'Als Storno angelegt')
	case 'duplicate': return t('rechnungswerk', 'Als Kopie angelegt')
	case 'revise': return t('rechnungswerk', 'Als Überarbeitung angelegt')
	case 'accept': return t('rechnungswerk', 'Als angenommen markiert')
	case 'reject': return t('rechnungswerk', 'Als abgelehnt markiert')
	case 'convert': return t('rechnungswerk', 'In Rechnung oder Auftrag übernommen')
	case 'convert_document': return t('rechnungswerk', 'Aus Angebot angelegt')
	case 'supersede': return t('rechnungswerk', 'Durch Überarbeitung ersetzt')
	case 'datev_send': return t('rechnungswerk', 'An DATEV gesendet')
	case 'datev_send_failed': return t('rechnungswerk', 'DATEV-Versand fehlgeschlagen')
	case 'datev_confirm': return t('rechnungswerk', 'Von DATEV bestätigt')
	case 'datev_unknown': return t('rechnungswerk', 'DATEV-Antwort prüfen')
	case 'debit_scheduled': return t('rechnungswerk', 'In Lastschrift-Sammeldatei eingeplant')
	case 'debit_submitted': return t('rechnungswerk', 'Lastschrift bei der Bank eingereicht')
	case 'debit_discarded': return t('rechnungswerk', 'Lastschrift-Sammeldatei verworfen')
	case 'debit_returned': return t('rechnungswerk', 'Rücklastschrift erfasst')
	default: return action
	}
}

export function auditActor(entry: AuditEntry): string {
	const person = entry.userDisplayName ?? t('rechnungswerk', 'System')
	if (entry.apiKeyId === null) {
		return person
	}
	const key = entry.apiKeyName ?? `#${entry.apiKeyId}`
	// Vue escapes on render; escaping here as well would show names like "R&D" as "R&amp;D".
	return t('rechnungswerk', '{person} über API-Schlüssel „{key}“', { person, key }, undefined, { escape: false })
}

export function auditDocumentLabel(entry: AuditEntry): string {
	if (entry.documentNumber) {
		return entry.documentNumber
	}
	if (entry.documentType === 'recurring') {
		return t('rechnungswerk', 'Serie {id}', { id: entry.documentId })
	}
	if (entry.documentType === 'recurring_template') {
		return t('rechnungswerk', 'Serienvorlage {id}', { id: entry.documentId })
	}
	if (entry.documentType === 'order') {
		return t('rechnungswerk', 'Auftrag {id}', { id: entry.documentId })
	}
	return entry.documentType === 'quote'
		? t('rechnungswerk', 'Angebotsentwurf {id}', { id: entry.documentId })
		: t('rechnungswerk', 'Rechnungsentwurf {id}', { id: entry.documentId })
}

export function auditDocumentRoute(entry: AuditEntry): { name: string, params: { id: string } } | null {
	if (entry.documentType === 'recurring_template') {
		return null
	}
	const names: Record<string, string> = { recurring: 'recurring-detail', quote: 'quote-detail', order: 'order-detail' }
	const name = names[entry.documentType] ?? 'invoice-detail'
	return { name, params: { id: String(entry.documentId) } }
}

export function auditTime(unix: number): string {
	return new Date(unix * 1000).toLocaleString(getCanonicalLocale(), { dateStyle: 'short', timeStyle: 'short' })
}
