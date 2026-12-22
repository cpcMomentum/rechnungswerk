/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Prüfansicht: hochgeladene Datei oder eigene Rechnung prüfen und
 * Felder samt Prüfergebnis zeigen.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { reactive } from 'vue'
import type { EInvoiceParty, EInvoiceReport } from '@/types/api'

const checkEInvoiceFile = vi.fn<(file: File) => Promise<EInvoiceReport>>()
const checkOwnInvoice = vi.fn<(id: number) => Promise<EInvoiceReport>>()

vi.mock('@/api/einvoiceCheck', () => ({
	checkEInvoiceFile: (file: File) => checkEInvoiceFile(file),
	checkOwnInvoice: (id: number) => checkOwnInvoice(id),
}))

const route = reactive({ query: {} as Record<string, string> })
vi.mock('vue-router', () => ({ useRoute: () => route }))

vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: {
		name: 'NcButton',
		props: ['variant', 'disabled'],
		emits: ['click'],
		template: '<button class="stub-button" :disabled="disabled" @click="$emit(\'click\')"><slot /></button>',
	},
}))
vi.mock('@nextcloud/vue/components/NcLoadingIcon', () => ({
	default: { name: 'NcLoadingIcon', template: '<span class="stub-loading" />' },
}))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: { name: 'NcNoteCard', props: ['type', 'heading', 'text'], template: '<div :class="`stub-note stub-note--${type}`">{{ heading }} {{ text }}</div>' },
}))

import EInvoiceCheckView from './EInvoiceCheckView.vue'

const party = (name: string): EInvoiceParty => ({
	name,
	tradingName: null,
	id: null,
	legalId: null,
	vatId: 'DE123456789',
	taxNumber: null,
	electronicAddress: null,
	street: 'Hauptstraße 1',
	addressLine2: null,
	postalCode: '10115',
	city: 'Berlin',
	country: 'DE',
	contactName: null,
	contactPhone: null,
	contactEmail: null,
	hasAddress: true,
})

const report = (teil: Partial<EInvoiceReport> = {}): EInvoiceReport => ({
	valid: true,
	format: 'xml',
	syntax: 'UBL',
	profile: { id: 'urn:x', kind: 'xrechnung', label: 'XRechnung 3.0' },
	errors: [],
	warnings: [],
	fileName: 'rechnung.xml',
	invoice: {
		document: {
			specificationId: 'urn:x',
			number: 'LF-2026-117',
			typeCode: '380',
			issueDate: '2026-11-30',
			dueDate: null,
			currency: 'EUR',
			buyerReference: '04011000-12345-67',
			orderReference: null,
			contractReference: null,
			precedingInvoice: null,
			notes: [],
			paymentTerms: null,
			deliveryDate: null,
			periodStart: null,
			periodEnd: null,
		},
		seller: party('Lieferant GmbH'),
		buyer: party('Kunde AG'),
		payment: { meansCode: '58', remittanceInformation: null, iban: 'DE02120300000000202051', accountName: null, bic: null, mandateReference: null, creditorId: null, debitedAccount: null },
		totals: { lineTotalCents: 85000, allowanceTotalCents: null, chargeTotalCents: 1000, taxBasisTotalCents: 86000, taxTotalCents: 15740, grandTotalCents: 101740, prepaidCents: 1740, roundingCents: null, duePayableCents: 100000 },
		vatBreakdown: [{ category: 'S', rateBp: 1900, basisCents: 81000, taxCents: 15390, exemptionReason: null, exemptionCode: null }],
		allowancesCharges: [{ charge: true, amountCents: 1000, reason: 'Versand', vatCategory: 'S', vatRateBp: 1900 }],
		lines: [{ id: '1', note: null, lineStatus: null, name: 'Montage', quantity: '10', unitCode: 'HUR', netPrice: '80', netAmountCents: 80000, vatCategory: 'S', vatRateBp: 1900 }],
	},
	...teil,
})

async function choose(wrapper: ReturnType<typeof mount>, file: File) {
	const input = wrapper.find('input[type="file"]')
	Object.defineProperty(input.element, 'files', { value: [file], configurable: true })
	await input.trigger('change')
	await flushPromises()
}

describe('EInvoiceCheckView', () => {
	beforeEach(() => {
		checkEInvoiceFile.mockReset()
		checkOwnInvoice.mockReset()
		route.query = {}
	})

	it('checks a chosen file and shows verdict, fields, lines and totals', async () => {
		checkEInvoiceFile.mockResolvedValue(report())
		const wrapper = mount(EInvoiceCheckView)
		const file = new File(['<x/>'], 'rechnung.xml', { type: 'application/xml' })

		await choose(wrapper, file)

		expect(checkEInvoiceFile).toHaveBeenCalledWith(file)
		expect(wrapper.find('.stub-note--success').text()).toContain('Keine Fehler gefunden')
		expect(wrapper.find('.stub-note--success').text()).toContain('XRechnung 3.0')
		expect(wrapper.text()).toContain('LF-2026-117')
		expect(wrapper.text()).toContain('Rechnung (380)')
		expect(wrapper.text()).toContain('04011000-12345-67')
		expect(wrapper.text()).toContain('Lieferant GmbH')
		expect(wrapper.text()).toContain('SEPA-Überweisung (58)')
		expect(wrapper.text()).toContain('Versand')
		expect(wrapper.find('[data-test="lines"]').text()).toContain('Montage')
		expect(wrapper.find('[data-test="lines"]').text()).toContain('Stunde (HUR)')
		expect(wrapper.find('[data-test="totals"]').text()).toMatch(/1[.,\s]?000[.,]00/)
		expect(wrapper.find('[data-test="findings"]').text()).toContain('Keine Fehler und keine Hinweise.')
	})

	it('lists errors with their rule and flags the affected field', async () => {
		checkEInvoiceFile.mockResolvedValue(report({
			valid: false,
			errors: [{ rule: 'BR-02', message: 'Die Rechnungsnummer (BT-1) fehlt.', fields: ['BT-1'] }],
			warnings: [{ rule: null, message: 'Hinweis ohne Regel.', fields: [] }],
		}))
		const wrapper = mount(EInvoiceCheckView)

		await choose(wrapper, new File(['x'], 'a.xml'))

		expect(wrapper.find('.stub-note--error').text()).toContain('1 Fehler gefunden')
		expect(wrapper.find('.stub-note--error').text()).toContain('Hinweise: 1')
		const findings = wrapper.find('[data-test="findings"]').text()
		expect(findings).toContain('BR-02')
		expect(findings).toContain('Die Rechnungsnummer (BT-1) fehlt.')
		expect(findings).toContain('Hinweis ohne Regel.')
		expect(wrapper.find('dt.rw-einv-flag').text()).toContain('Rechnungsnummer')
	})

	it('shows the server message when the file is not an e-invoice', async () => {
		checkEInvoiceFile.mockRejectedValue({ status: 422, message: 'Die Datei enthält keine E-Rechnung.' })
		const wrapper = mount(EInvoiceCheckView)

		await choose(wrapper, new File(['x'], 'bild.png'))

		expect(wrapper.find('.stub-note--error').text()).toContain('Die Datei enthält keine E-Rechnung.')
		expect(wrapper.find('[data-test="findings"]').exists()).toBe(false)
	})

	it('checks a dropped file', async () => {
		checkEInvoiceFile.mockResolvedValue(report())
		const wrapper = mount(EInvoiceCheckView)
		const file = new File(['x'], 'b.pdf')

		await wrapper.find('[data-test="drop"]').trigger('drop', { dataTransfer: { files: [file] } })
		await flushPromises()

		expect(checkEInvoiceFile).toHaveBeenCalledWith(file)
	})

	it('checks the own invoice named in the address', async () => {
		route.query = { invoice: '5' }
		checkOwnInvoice.mockResolvedValue(report({ format: 'pdf', syntax: 'CII', fileName: 'RE-2026-0005.pdf' }))

		const wrapper = mount(EInvoiceCheckView)
		await flushPromises()

		expect(checkOwnInvoice).toHaveBeenCalledWith(5)
		expect(wrapper.find('.stub-note--success').text()).toContain('RE-2026-0005.pdf')
		expect(wrapper.find('.stub-note--success').text()).toContain('PDF mit eingebetteter E-Rechnung')
	})

	it('does not invent a currency when the invoice names none', async () => {
		const withoutCurrency = report()
		withoutCurrency.invoice.document.currency = null
		checkEInvoiceFile.mockResolvedValue(withoutCurrency)
		const wrapper = mount(EInvoiceCheckView)

		await choose(wrapper, new File(['x'], 'a.xml'))

		expect(wrapper.find('[data-test="totals"]').text()).not.toMatch(/€|EUR/)
	})

	it('keeps the result of the last chosen file when an earlier check answers later', async () => {
		let answerFirst: (r: EInvoiceReport) => void = () => {}
		checkEInvoiceFile.mockReturnValueOnce(new Promise(resolve => { answerFirst = resolve }))
		checkEInvoiceFile.mockResolvedValueOnce(report({ fileName: 'zweite.xml' }))
		const wrapper = mount(EInvoiceCheckView)
		const drop = (name: string) => wrapper.find('[data-test="drop"]').trigger('drop', { dataTransfer: { files: [new File(['x'], name)] } })

		await drop('erste.xml')
		await drop('zweite.xml')
		await flushPromises()
		answerFirst(report({ fileName: 'erste.xml' }))
		await flushPromises()

		expect(wrapper.find('.stub-note--success').text()).toContain('zweite.xml')
	})

	it('ignores an invalid invoice id', async () => {
		route.query = { invoice: 'abc' }
		mount(EInvoiceCheckView)
		await flushPromises()

		expect(checkOwnInvoice).not.toHaveBeenCalled()
	})
})
