/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import SendInvoiceDialog from '@/components/SendInvoiceDialog.vue'
import { customerMailFallbackBody, customerMailSubject } from '@/utils/customerMail'
import type { InvoiceDetail, InvoiceType, TextSnippet } from '@/types/api'

// Simulates a user with an English UI: every t() call comes back translated.
vi.mock('@nextcloud/l10n', () => ({
	translate: (_app: string, text: string, vars?: Record<string, string>) => {
		const en: Record<string, string> = {
			'Rechnung {number}': 'Invoice {number}',
			'Angebot {number}': 'Quote {number}',
			'Ihre Rechnung': 'Your invoice',
			'Ihr Angebot': 'Your quote',
		}
		let out = en[text] ?? `EN:${text}`
		for (const [k, v] of Object.entries(vars ?? {})) {
			out = out.replace(`{${k}}`, v)
		}
		return out
	},
}))

vi.mock('@nextcloud/vue/components/NcModal', () => ({
	default: { name: 'NcModal', template: '<div><slot /></div>' },
}))
vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: {
		name: 'NcButton',
		props: ['variant', 'ariaLabel', 'disabled'],
		emits: ['click'],
		template: '<button :disabled="disabled" @click="$emit(\'click\')"><slot name="icon" /><slot /></button>',
	},
}))

// Anhang-Bereich im Sende-Dialog — Store und Kind-Komponente isoliert.
const attachmentMocks = vi.hoisted(() => ({
	isUploading: vi.fn(() => false),
	attachmentsFor: vi.fn(() => [] as unknown[]),
}))
vi.mock('@/stores/attachmentStore', () => ({ useAttachmentStore: () => attachmentMocks }))
vi.mock('@/components/DocumentAttachments.vue', () => ({
	default: {
		name: 'DocumentAttachments',
		props: ['kind', 'documentId'],
		template: '<div class="stub-attachments" />',
	},
}))

function beleg(invoiceType: InvoiceType, number: string | null): InvoiceDetail {
	return { invoiceType, number, recipientEmail: 'kunde@example.org' } as unknown as InvoiceDetail
}

function subjectFor(invoice: InvoiceDetail | null, kind?: 'invoice' | 'quote'): string {
	const w = mount(SendInvoiceDialog, { props: { open: true, invoice, defaultBody: 'x', kind } })
	return (w.findAll('input')[1].element as HTMLInputElement).value
}

describe('SendInvoiceDialog: Betreff unabhängig von der Oberflächensprache', () => {
	it.each([
		['invoice', 'RE-2026-0012', 'Rechnung RE-2026-0012'],
		['quote', 'AN-2026-0003', 'Angebot AN-2026-0003'],
		['cancellation', 'RE-2026-0013', 'Stornorechnung RE-2026-0013'],
	] as const)('%s mit Nummer → deutscher Betreff', (type, nr, expected) => {
		expect(subjectFor(beleg(type, nr), type === 'quote' ? 'quote' : 'invoice')).toBe(expected)
	})

	it('ohne Nummer → deutsche Anrede', () => {
		expect(subjectFor(beleg('invoice', null))).toBe('Ihre Rechnung')
		expect(subjectFor(beleg('quote', null), 'quote')).toBe('Ihr Angebot')
	})

	it('ohne Beleg richtet sich der Betreff nach kind', () => {
		expect(subjectFor(null, 'quote')).toBe('Ihr Angebot')
		expect(subjectFor(null)).toBe('Ihre Rechnung')
	})
})

describe('customerMail', () => {
	it('leere oder fehlende Nummer zählt als keine Nummer', () => {
		expect(customerMailSubject('cancellation', '  ')).toBe('Ihre Stornorechnung')
		expect(customerMailSubject('invoice', undefined)).toBe('Ihre Rechnung')
	})

	it('Ersatztext ist fest deutsch', () => {
		expect(customerMailFallbackBody(true)).toBe('Guten Tag,\n\nanbei erhalten Sie unser Angebot als PDF.')
		expect(customerMailFallbackBody(false)).toBe('Guten Tag,\n\nanbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).')
	})
})

describe('SendInvoiceDialog: Anhänge für den Kundenversand (#489)', () => {
	beforeEach(() => {
		attachmentMocks.isUploading.mockReturnValue(false)
		attachmentMocks.attachmentsFor.mockReturnValue([])
	})

	function dialog(invoice: InvoiceDetail | null = null, kind?: 'invoice' | 'quote') {
		return mount(SendInvoiceDialog, { props: { open: true, invoice, defaultBody: 'x', kind } })
	}

	function sendButton(w: ReturnType<typeof mount>): HTMLButtonElement {
		return w.findAll('button')[1].element as HTMLButtonElement
	}

	async function fillForm(w: ReturnType<typeof mount>): Promise<void> {
		const [toInput, subjectInput] = w.findAll('input')
		await toInput.setValue('kunde@example.org')
		await subjectInput.setValue('Betreff')
	}

	it('zeigt den Anhangbereich nur für gespeicherte Belege', () => {
		expect(dialog({ id: 7 } as unknown as InvoiceDetail).find('.stub-attachments').exists()).toBe(true)
		expect(dialog(null).find('.stub-attachments').exists()).toBe(false)
	})

	it('nennt zusätzliche Anhänge im Hinweistext', () => {
		attachmentMocks.attachmentsFor.mockReturnValue([{ name: 'a.pdf' }, { name: 'b.pdf' }])
		const w = dialog({ id: 7 } as unknown as InvoiceDetail, 'invoice')

		expect(w.find('.send-modal__hint').text()).toContain('dazu 2 weitere Anhänge')
	})

	it('nennt einen einzelnen Anhang im Singular', () => {
		attachmentMocks.attachmentsFor.mockReturnValue([{ name: 'a.pdf' }])
		const w = dialog({ id: 7 } as unknown as InvoiceDetail, 'invoice')

		expect(w.find('.send-modal__hint').text()).toContain('dazu 1 weiterer Anhang')
	})

	it('lässt den Hinweistext ohne Anhänge unverändert', () => {
		const w = dialog({ id: 7 } as unknown as InvoiceDetail, 'invoice')

		expect(w.find('.send-modal__hint').text()).toBe('EN:Die E-Rechnung wird als ZUGFeRD-PDF angehängt.')
	})

	it('sperrt Senden, solange ein Upload läuft', async () => {
		attachmentMocks.isUploading.mockReturnValue(true)
		const w = dialog({ id: 7 } as unknown as InvoiceDetail, 'invoice')
		await fillForm(w)

		expect(sendButton(w).disabled).toBe(true)
	})

	it('läuft Senden mit gültigem Formular und ohne Upload frei', async () => {
		const w = dialog({ id: 7 } as unknown as InvoiceDetail, 'invoice')
		await fillForm(w)

		expect(sendButton(w).disabled).toBe(false)
	})
})

describe('SendInvoiceDialog: Mailtext aus Textbaustein (#566)', () => {
	const snippets = [
		{ id: 1, docType: 'invoice', slot: 'opening', label: 'Stammkunde', content: 'Hallo,\nanbei die Rechnung.' },
		{ id: 2, docType: 'invoice', slot: 'closing', label: 'Gruß', content: 'Viele Grüße' },
		{ id: 3, docType: 'invoice', slot: 'closing', label: 'Leer', content: null },
		{ id: 4, docType: 'invoice', slot: 'closing', label: 'Nur Leerzeichen', content: ' \n' },
	] as unknown as TextSnippet[]

	function dialog(list?: TextSnippet[]) {
		return mount(SendInvoiceDialog, {
			props: { open: true, invoice: beleg('invoice', 'RE-1'), defaultBody: 'Standard', snippets: list },
		})
	}

	const body = (w: ReturnType<typeof dialog>) => (w.find('textarea').element as HTMLTextAreaElement).value

	it('bietet die Bausteine an und startet mit dem Standardtext', () => {
		const w = dialog(snippets)

		expect(w.findAll('option').map(o => o.text())).toEqual(['EN:— Standardtext —', 'Stammkunde', 'Gruß'])
		expect(w.findAll('optgroup')).toHaveLength(2)
		expect(body(w)).toBe('Standard')
	})

	it('überschreibt die Nachricht und sendet den Baustein', async () => {
		const w = dialog(snippets)
		await w.find('textarea').setValue('Von Hand')
		await w.find('select').setValue('1')

		expect(body(w)).toBe('Hallo,\nanbei die Rechnung.')
		await w.findAll('button')[1].trigger('click')
		expect(w.emitted('send')?.[0]).toEqual([
			{ to: 'kunde@example.org', subject: 'Rechnung RE-1', body: 'Hallo,\nanbei die Rechnung.' },
		])
	})

	it('zeigt das Feld nicht, wenn alle Bausteine leer sind', () => {
		expect(dialog(snippets.slice(2)).find('select').exists()).toBe(false)
	})

	it('fällt beim Abwählen auf den Standardtext zurück', async () => {
		const w = dialog(snippets)
		await w.find('select').setValue('2')
		expect(body(w)).toBe('Viele Grüße')
		await w.findAll('option')[0].setValue()

		expect(body(w)).toBe('Standard')
	})

	it('setzt Auswahl und Text beim erneuten Öffnen zurück', async () => {
		const w = dialog(snippets)
		await w.find('select').setValue('1')
		await w.setProps({ open: false })
		await w.setProps({ open: true })

		expect((w.find('select').element as HTMLSelectElement).selectedIndex).toBe(0)
		expect(body(w)).toBe('Standard')
	})

	it('zeigt das Feld ohne Bausteine nicht', () => {
		expect(dialog([]).find('select').exists()).toBe(false)
		expect(dialog().find('select').exists()).toBe(false)
	})
})
