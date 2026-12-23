/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it } from 'vitest'
import type { AuditEntry } from '@/api/audit'
import { auditActionLabel, auditActor, auditDocumentLabel, auditDocumentRoute, auditTime } from '@/utils/auditLabels'

describe('auditActionLabel', () => {
	it('benennt die Schritte einer Lastschrift', () => {
		expect(auditActionLabel('debit_scheduled')).toBe('In Lastschrift-Sammeldatei eingeplant')
		expect(auditActionLabel('debit_submitted')).toBe('Lastschrift bei der Bank eingereicht')
		expect(auditActionLabel('debit_discarded')).toBe('Lastschrift-Sammeldatei verworfen')
		expect(auditActionLabel('debit_returned')).toBe('Rücklastschrift erfasst')
	})

	it('benennt Serienaktionen und Vorlagen korrekt', () => {
		expect(auditActionLabel('recurring_pause')).toBe('Serie angehalten')
		expect(auditActionLabel('recurring_create')).toBe('Rechnung aus Serie angelegt')
		expect(auditActionLabel('recurring_takeover')).toBe('Serie übernommen')
		expect(auditActionLabel('recurring_resume')).toBe('Serie fortgesetzt')
		expect(auditActionLabel('recurring_end')).toBe('Serie beendet')
		expect(auditDocumentLabel({ documentId: 7, documentType: 'recurring_template', documentNumber: null } as AuditEntry))
			.toBe('Serienvorlage 7')
	})

	it('verlinkt Serien, aber keine Vorlagen als Rechnungen', () => {
		expect(auditDocumentRoute({ documentId: 7, documentType: 'recurring' } as AuditEntry))
			.toEqual({ name: 'recurring-detail', params: { id: '7' } })
		expect(auditDocumentRoute({ documentId: 7, documentType: 'recurring_template' } as AuditEntry)).toBeNull()
	})

	it('zeigt unbekannte Aktionen unverändert', () => {
		expect(auditActionLabel('something_new')).toBe('something_new')
	})

	it('benennt alle bekannten Dokument- und DATEV-Aktionen', () => {
		const labels = {
			create: 'Angelegt',
			update: 'Geändert',
			delete: 'Gelöscht',
			commit: 'Festgeschrieben',
			send: 'Versendet',
			pay: 'Als bezahlt markiert',
			unpay: 'Als unbezahlt markiert',
			cancel: 'Storniert',
			cancel_document: 'Als Storno angelegt',
			duplicate: 'Als Kopie angelegt',
			revise: 'Als Überarbeitung angelegt',
			accept: 'Als angenommen markiert',
			reject: 'Als abgelehnt markiert',
			convert: 'In Rechnung oder Auftrag übernommen',
			convert_document: 'Aus Angebot angelegt',
			supersede: 'Durch Überarbeitung ersetzt',
			datev_send: 'An DATEV gesendet',
			datev_send_failed: 'DATEV-Versand fehlgeschlagen',
			datev_confirm: 'Von DATEV bestätigt',
			datev_unknown: 'DATEV-Antwort prüfen',
		} as const
		for (const [action, label] of Object.entries(labels)) {
			expect(auditActionLabel(action)).toBe(label)
		}
	})

	it('formatiert Systembenutzer und API-Schlüssel ohne doppelte Escaping', () => {
		const base = {
			userDisplayName: 'Alice',
			apiKeyId: null,
			apiKeyName: null,
		} as AuditEntry
		expect(auditActor(base)).toBe('Alice')
		expect(auditActor({ ...base, userDisplayName: null })).toBe('System')
		expect(auditActor({ ...base, apiKeyId: 3 })).toBe('Alice über API-Schlüssel „#3“')
		expect(auditActor({ ...base, apiKeyId: 3, apiKeyName: 'R&D' })).toBe('Alice über API-Schlüssel „R&D“')
	})

	it('beschriftet alle Dokumenttypen und routes', () => {
		const base = { documentId: 7, documentNumber: null } as AuditEntry
		expect(auditDocumentLabel({ ...base, documentType: 'recurring' })).toBe('Serie 7')
		expect(auditDocumentLabel({ ...base, documentType: 'quote' })).toBe('Angebotsentwurf 7')
		expect(auditDocumentLabel({ ...base, documentType: 'invoice' })).toBe('Rechnungsentwurf 7')
		expect(auditDocumentLabel({ ...base, documentType: 'invoice', documentNumber: 'RE-7' })).toBe('RE-7')
		expect(auditDocumentLabel({ ...base, documentType: 'order' })).toBe('Auftrag 7')
		expect(auditDocumentRoute({ ...base, documentType: 'order' })).toEqual({ name: 'order-detail', params: { id: '7' } })
		expect(auditDocumentRoute({ ...base, documentType: 'quote' })).toEqual({ name: 'quote-detail', params: { id: '7' } })
		expect(auditDocumentRoute({ ...base, documentType: 'invoice' })).toEqual({ name: 'invoice-detail', params: { id: '7' } })
	})

	it('formatiert den Audit-Zeitpunkt', () => {
		expect(auditTime(1797415200)).toBeTypeOf('string')
		expect(auditTime(1797415200)).not.toBe('')
	})
})
