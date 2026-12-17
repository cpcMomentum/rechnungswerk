/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Bezeichnungen für die Codes einer E-Rechnung (EN 16931 / UNTDID / UN/ECE).
 * Unbekannte Codes bleiben als Code stehen, bekannte zeigen den Code dahinter.
 * Einheiten wie in UNIT_CODE_LABELS (types/api.ts), ergänzt um weitere übliche Codes.
 */

import { getCanonicalLocale, translate as t } from '@nextcloud/l10n'
import { formatIsoDate } from './dateFormat'

export function codeLabel(labels: Record<string, string>, code: string | null): string {
	if (code === null || code === '') {
		return '—'
	}
	const label = labels[code]
	return label === undefined ? code : `${label} (${code})`
}

export const documentTypeLabel = (code: string | null): string => codeLabel({
	326: t('rechnungswerk', 'Teilrechnung'),
	380: t('rechnungswerk', 'Rechnung'),
	381: t('rechnungswerk', 'Gutschrift'),
	384: t('rechnungswerk', 'Rechnungskorrektur'),
	386: t('rechnungswerk', 'Vorauszahlungsrechnung'),
	389: t('rechnungswerk', 'Selbst ausgestellte Rechnung'),
	751: t('rechnungswerk', 'Rechnungsinformation'),
	875: t('rechnungswerk', 'Abschlagsrechnung (Bau)'),
	876: t('rechnungswerk', 'Teilschlussrechnung (Bau)'),
	877: t('rechnungswerk', 'Schlussrechnung (Bau)'),
}, code)

export const paymentMeansLabel = (code: string | null): string => codeLabel({
	1: t('rechnungswerk', 'Nicht festgelegt'),
	10: t('rechnungswerk', 'Bargeld'),
	30: t('rechnungswerk', 'Überweisung'),
	42: t('rechnungswerk', 'Zahlung auf Bankkonto'),
	48: t('rechnungswerk', 'Kartenzahlung'),
	49: t('rechnungswerk', 'Lastschrift'),
	57: t('rechnungswerk', 'Dauerauftrag'),
	58: t('rechnungswerk', 'SEPA-Überweisung'),
	59: t('rechnungswerk', 'SEPA-Lastschrift'),
	97: t('rechnungswerk', 'Verrechnung'),
	ZZZ: t('rechnungswerk', 'Sonstige'),
}, code)

export const vatCategoryLabel = (code: string | null): string => codeLabel({
	S: t('rechnungswerk', 'Regelsteuersatz'),
	Z: t('rechnungswerk', 'Nullsatz'),
	E: t('rechnungswerk', 'Steuerbefreit'),
	AE: t('rechnungswerk', 'Steuerschuldnerschaft des Leistungsempfängers'),
	K: t('rechnungswerk', 'Innergemeinschaftliche Lieferung'),
	G: t('rechnungswerk', 'Ausfuhr'),
	O: t('rechnungswerk', 'Nicht steuerbar'),
	L: t('rechnungswerk', 'Kanarische Inseln'),
	M: t('rechnungswerk', 'Ceuta und Melilla'),
}, code)

export const unitLabel = (code: string | null): string => codeLabel({
	C62: t('rechnungswerk', 'Stück'),
	H87: t('rechnungswerk', 'Stück'),
	XPP: t('rechnungswerk', 'Stück'),
	HUR: t('rechnungswerk', 'Stunde'),
	MIN: t('rechnungswerk', 'Minute'),
	DAY: t('rechnungswerk', 'Tag'),
	WEE: t('rechnungswerk', 'Woche'),
	MON: t('rechnungswerk', 'Monat'),
	ANN: t('rechnungswerk', 'Jahr'),
	LS: t('rechnungswerk', 'Pauschal'),
	SET: t('rechnungswerk', 'Satz'),
	GRM: t('rechnungswerk', 'Gramm'),
	KGM: t('rechnungswerk', 'kg'),
	TNE: t('rechnungswerk', 'Tonne'),
	MTR: t('rechnungswerk', 'Meter'),
	KMT: t('rechnungswerk', 'Kilometer'),
	MTK: t('rechnungswerk', 'm²'),
	MTQ: t('rechnungswerk', 'Kubikmeter'),
	LTR: t('rechnungswerk', 'Liter'),
	KWH: t('rechnungswerk', 'kWh'),
	P1: t('rechnungswerk', 'Prozent'),
}, code)

/** Steuersatz in Basispunkten (1900 = 19 %) in der Sprache von Nextcloud. */
export function formatRate(rateBp: number | null): string {
	if (rateBp === null) {
		return '—'
	}
	return new Intl.NumberFormat(getCanonicalLocale(), { style: 'percent', maximumFractionDigits: 2 }).format(rateBp / 10000)
}

/** Menge oder Preis aus der E-Rechnung, ohne Rundung lokal geschrieben. */
export function formatDecimal(value: string | null): string {
	if (value === null) {
		return '—'
	}
	const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(value)
	if (match === null) {
		return value
	}
	const parts = new Intl.NumberFormat(getCanonicalLocale()).formatToParts(1234.5)
	const group = parts.find(p => p.type === 'group')?.value ?? ''
	const decimal = parts.find(p => p.type === 'decimal')?.value ?? ','
	const int = match[2].replace(/\B(?=(\d{3})+(?!\d))/g, group)
	return match[1] + int + (match[3] ? decimal + match[3] : '')
}

export function formatEInvoiceDate(value: string | null): string {
	if (value === null) {
		return '—'
	}
	const valid = /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value + 'T00:00:00Z'))
	return valid ? formatIsoDate(value) : value
}
