import type { InvoiceType } from '@/types/api'

// Deliberately German and outside t(): subject and body must match the German-only PDF, not the sender's UI language.
const SUBJECT_TITLE: Record<InvoiceType, string> = {
	invoice: 'Rechnung',
	quote: 'Angebot',
	cancellation: 'Stornorechnung',
	recurring_template: 'Serienvorlage',
	order: 'Auftrag',
}

const SUBJECT_WITHOUT_NUMBER: Record<InvoiceType, string> = {
	invoice: 'Ihre Rechnung',
	quote: 'Ihr Angebot',
	cancellation: 'Ihre Stornorechnung',
	recurring_template: 'Ihre Serienvorlage',
	order: 'Ihr Auftrag',
}

export function customerMailSubject(type: InvoiceType, number: string | null | undefined): string {
	const nr = (number ?? '').trim()
	return nr !== '' ? `${SUBJECT_TITLE[type]} ${nr}` : SUBJECT_WITHOUT_NUMBER[type]
}

/** Placeholder instead of a number: a series fills it in once the invoice is committed. */
export const RECURRING_MAIL_SUBJECT = customerMailSubject('invoice', '{rechnungsnummer}')

export function customerMailFallbackBody(isQuote: boolean): string {
	return isQuote
		? 'Guten Tag,\n\nanbei erhalten Sie unser Angebot als PDF.'
		: 'Guten Tag,\n\nanbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).'
}
