/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent } from 'vue'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'

const mocks = vi.hoisted(() => ({
	route: { name: 'recurring-detail', query: {} as Record<string, string> },
	push: vi.fn(),
	replace: vi.fn(),
	routeLeave: null as ((to: { fullPath: string }) => boolean) | null,
	routeUpdate: null as ((to: { fullPath: string }) => boolean) | null,
	recurring: {
		get: vi.fn(),
create: vi.fn(),
update: vi.fn(),
remove: vi.fn(),
		pause: vi.fn(),
resume: vi.fn(),
end: vi.fn(),
preview: vi.fn(),
runs: vi.fn(),
	},
	invoice: {
		get: vi.fn(),
create: vi.fn(),
update: vi.fn(),
remove: vi.fn(),
commit: vi.fn(),
cancel: vi.fn(),
	},
	quote: {
		get: vi.fn(),
create: vi.fn(),
update: vi.fn(),
remove: vi.fn(),
commit: vi.fn(),
accept: vi.fn(),
reject: vi.fn(),
convert: vi.fn(),
revise: vi.fn(),
	},
	product: { products: [] as Array<{ id: number, defaultTaxRateBp: number }>, fetchAll: vi.fn(async () => {}) },
	settings: { settings: { today: '2026-12-21', smallBusiness: false, datevUploadMail: null as string | null } as Record<string, unknown>, fetch: vi.fn(async () => {}) },
	snippets: {
		ensureLoaded: vi.fn(async () => {}),
forSlot: vi.fn<(type: string, slot: string) => Array<{ id: number, label: string, content: string }>>().mockReturnValue([]),
defaultContent: vi.fn(() => ''),
	},
	permission: { info: { canEdit: true } },
	recurringEnabled: { value: true },
	progressEnabled: { value: true },
	companiesEnabled: { value: true },
	orders: { get: vi.fn(), create: vi.fn(), update: vi.fn() },
}))
vi.mock('@/api/orders', () => ({ getOrder: mocks.orders.get, createOrder: mocks.orders.create, updateOrder: mocks.orders.update }))

vi.mock('vue-router', () => ({
	useRoute: () => mocks.route,
	useRouter: () => ({ push: mocks.push, replace: mocks.replace }),
	onBeforeRouteLeave: (fn: (to: { fullPath: string }) => boolean) => { mocks.routeLeave = fn },
	onBeforeRouteUpdate: (fn: (to: { fullPath: string }) => boolean) => { mocks.routeUpdate = fn },
}))
vi.mock('@/stores/recurringStore', () => ({ useRecurringStore: () => mocks.recurring }))
vi.mock('@/stores/invoiceStore', () => ({ useInvoiceStore: () => mocks.invoice }))
vi.mock('@/stores/quoteStore', () => ({ useQuoteStore: () => mocks.quote }))
vi.mock('@/stores/productStore', () => ({ useProductStore: () => mocks.product }))
vi.mock('@/stores/settingsStore', () => ({ useSettingsStore: () => mocks.settings }))
vi.mock('@/stores/textSnippetStore', () => ({ useTextSnippetStore: () => mocks.snippets }))
vi.mock('@/stores/permissionStore', () => ({ usePermissionStore: () => mocks.permission }))
vi.mock('@/werkplusFeatures', () => ({ recurringEnabled: () => mocks.recurringEnabled.value, progressInvoicesEnabled: () => mocks.progressEnabled.value, companiesEnabled: () => mocks.companiesEnabled.value }))
vi.mock('@/components/WerkPlusUnlockLink.vue', () => ({
	default: { template: '<a class="stub-unlock" href="https://werkwolke.de/preis?app=rechnungswerk">Mit WerkPlus freischalten</a>' },
}))
vi.mock('@/api/me', () => ({ getMyContact: vi.fn(async () => ({ person: '', phone: '', email: '' })) }))
vi.mock('@/api/invoices', () => ({
	downloadInvoicePdf: vi.fn(),
invoicePreviewUrl: vi.fn(() => ''),
sendInvoice: vi.fn(),
sendInvoiceToDatev: vi.fn(),
}))
vi.mock('@/api/quotes', () => ({
	downloadQuotePdf: vi.fn(),
quotePreviewUrl: vi.fn(() => ''),
sendQuote: vi.fn(),
}))
vi.mock('@nextcloud/l10n', () => ({
	translate: (_app: string, text: string, vars?: Record<string, string | number>) => {
		let out = text
		for (const [key, value] of Object.entries(vars ?? {})) { out = out.replace(`{${key}}`, String(value)) }
		return out
	},
	getCanonicalLocale: () => 'de-DE',
}))

vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: {
		name: 'NcButton',
props: ['variant', 'disabled'],
emits: ['click'],
		template: '<button class="stub-button" :disabled="disabled" @click="$emit(\'click\', $event)"><slot /></button>',
	},
}))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: {
		name: 'NcNoteCard',
		props: ['text'],
		template: '<div class="stub-note"><slot v-if="$slots.default" /><p v-else>{{ text }}</p><slot name="actions" /></div>',
	},
}))
vi.mock('@nextcloud/vue/components/NcBreadcrumbs', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('@nextcloud/vue/components/NcBreadcrumb', () => ({ default: { props: ['name'], template: '<span>{{ name }}<slot /></span>' } }))
vi.mock('@nextcloud/vue/components/NcDialog', () => ({
	default: { name: 'NcDialog', props: ['open'], emits: ['update:open'], template: '<div class="stub-dialog"><slot /><slot name="actions" /></div>' },
}))
vi.mock('@nextcloud/vue/components/NcActions', () => ({
	default: {
		name: 'NcActions',
		props: { forceMenu: Boolean, menuName: String },
		template: '<div><slot /></div>',
	},
}))
vi.mock('@nextcloud/vue/components/NcActionButton', () => ({
	default: { name: 'NcActionButton', emits: ['click'], template: '<button class="stub-action" @click="$emit(\'click\', $event)"><slot /></button>' },
}))

vi.mock('@/components/ContactPicker.vue', () => ({
	default: { name: 'ContactPicker', props: ['modelValue'], emits: ['select'], template: '<div class="stub-contact">{{ modelValue }}</div>' },
}))
vi.mock('@/components/CountrySelect.vue', () => ({ default: { name: 'CountrySelect', props: { disabled: Boolean }, template: '<div />' } }))
vi.mock('@/components/CustomerPicker.vue', () => ({
	default: { name: 'CustomerPicker', emits: ['select'], template: '<div class="stub-customer" />' },
}))
vi.mock('@/components/InvoiceItemsTable.vue', () => ({ default: { name: 'InvoiceItemsTable', props: { items: Array, readonly: Boolean, smallBusiness: Boolean }, template: '<div class="stub-items">{{ items.length }}</div>' } }))
vi.mock('@/components/ConfirmDialog.vue', () => ({
	default: {
		name: 'ConfirmDialog',
		props: ['open', 'name', 'message'],
		emits: ['close', 'confirm'],
		template: '<div v-if="open" class="stub-confirm"><h3>{{ name }}</h3><p>{{ message }}</p><slot /><button class="stub-confirm-action" @click="$emit(\'confirm\')">Bestätigen</button></div>',
	},
}))
vi.mock('@/components/SendInvoiceDialog.vue', () => ({
	default: { name: 'SendInvoiceDialog', props: ['open'], emits: ['send', 'close'], template: '<div class="stub-send-dialog" />' },
}))
vi.mock('@/components/DocumentAttachments.vue', () => ({ default: { name: 'DocumentAttachments', props: ['kind', 'documentId', 'readonly'], template: '<div />' } }))
vi.mock('@/components/PaymentMethodField.vue', () => ({
	default: {
		name: 'PaymentMethodField',
		props: ['method', 'mandateId'],
		template: '<div class="stub-payment">{{ method === \'sepa_dd\' ? \'SEPA-Lastschrift\' : \'Überweisung\' }}<span v-if="method === \'sepa_dd\'">Mandat {{ mandateId }}</span></div>',
	},
}))
vi.mock('@/components/DebitReturnDialog.vue', () => ({
	default: { name: 'DebitReturnDialog', props: ['open'], emits: ['confirm', 'close'], template: '<div class="stub-debit-dialog" />' },
}))
vi.mock('@/components/AuditTrail.vue', () => ({ default: { template: '<div />' } }))
vi.mock('@/utils/debitReturn', () => ({ submitDebitReturn: vi.fn() }))

import { companies, companyId, draftStarted } from '@/company'
import InvoiceEditorView from './InvoiceEditorView.vue'

const template = () => ({
	id: 101,
	number: null,
	status: 'draft',
	invoiceType: 'recurring_template',
	recipientName: 'Muster GmbH',
	customerId: 7,
	recipientCountry: 'DE',
	paymentMethod: 'transfer',
	paymentTermDays: 14,
	items: [{
		id: 1,
invoiceId: 101,
productId: null,
name: 'Miete',
description: null,
		quantity: '1.000',
unitCode: 'MON',
unitLabel: null,
unitPriceE4: 1200000,
		taxRateBp: 1900,
lineTotalCents: 120000,
sortOrder: 0,
	}],
	notes: [],
	totalCents: 120000,
})

const sourceInvoice = () => ({
	...template(),
	id: 3,
	invoiceType: 'invoice',
	status: 'committed',
	number: 'RE-2026-0003',
})

const invoiceDraft = () => ({
	...template(),
	id: 3,
	invoiceType: 'invoice',
	status: 'draft',
	number: null,
	issueDate: '2026-12-21',
	dueDate: '2027-01-04',
	datevStatus: null,
	quoteStatus: null,
	validUntil: null,
	offerFreeform: false,
	documentBackfilled: false,
})

const mountEditor = async (props: { id?: string } = { id: '1' }) => {
	const wrapper = mount(InvoiceEditorView, {
		props,
		global: { stubs: { RouterLink: { props: ['to'], template: '<a class="stub-link" :data-to="JSON.stringify(to)"><slot /></a>' } } },
	})
	await flushPromises()
	await flushPromises()
	return wrapper
}

const A = { id: 3, name: 'Muster Bau GmbH', archived: false, first: true }
const B = { id: 8, name: 'Muster Immobilien GmbH', archived: false, first: false }
const settingsOf = (id: number) => ({
	id,
	today: '2026-12-21',
	smallBusiness: false,
	datevUploadMail: null as string | null,
	defaultPaymentTermDays: id === 8 ? 30 : 14,
	contactPerson: id === 8 ? 'Büro Potsdam' : 'Büro Berlin',
	contactPhone: null,
	contactEmail: null,
	exemptDomesticReasonDefault: id === 8 ? 'Steuerfrei § 4 Nr. 12' : 'Steuerfrei § 4 Nr. 9',
})
type Editor = Awaited<ReturnType<typeof mountEditor>>
enableAutoUnmount(afterEach)

interface Row { productId?: number | null, name: string, description: string, taxRateBp: number }
const rowsOf = (wrapper: Editor) => (wrapper.vm as unknown as { items: Row[] }).items
const saveButton = (wrapper: Editor) => wrapper.findAll('.stub-button').find(b => b.text() === 'Speichern')!
const formOf = (wrapper: Editor) => (wrapper.vm as unknown as { form: Record<string, unknown> }).form

describe('InvoiceEditorView with several companies', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		companies.value = [A, B]
		companyId.value = 3
		mocks.companiesEnabled.value = true
		mocks.route.name = 'invoice-new'
		mocks.route.query = {}
		mocks.settings.settings = settingsOf(3)
		mocks.settings.fetch.mockImplementation(async () => { mocks.settings.settings = settingsOf(companyId.value!) })
	})

	it('keeps a started document and exchanges only what came from the other company', async () => {
		const wrapper = await mountEditor({})
		const form = formOf(wrapper)
		form.recipientName = 'Familie Sommer'
		form.specialTaxCase = 'exempt_domestic'
		form.mandateId = 5
		await flushPromises()
		expect(form.taxExemptionReason).toBe('Steuerfrei § 4 Nr. 9')

		companyId.value = 8
		await flushPromises()

		expect(form).toMatchObject({
			recipientName: 'Familie Sommer',
			mandateId: null,
			paymentTermDays: 30,
			sellerContactPerson: 'Büro Potsdam',
			taxExemptionReason: 'Steuerfrei § 4 Nr. 12',
		})
	})

	it('does not overwrite what was typed', async () => {
		const wrapper = await mountEditor({})
		const form = formOf(wrapper)
		Object.assign(form, { paymentTermDays: 7, sellerContactPerson: 'Kim Muster' })

		companyId.value = 8
		await flushPromises()

		expect(form).toMatchObject({ paymentTermDays: 7, sellerContactPerson: 'Kim Muster' })
	})

	it('keeps the term agreed with the customer even if it equals the default of the old company', async () => {
		const wrapper = await mountEditor({})
		wrapper.findComponent({ name: 'CustomerPicker' }).vm.$emit('select', { id: 7, name: 'Familie Sommer', defaultPaymentTermDays: 14 })

		companyId.value = 8
		await flushPromises()

		expect(formOf(wrapper).paymentTermDays).toBe(14)
	})

	it('fills in the contact the old company did not have, but not one that was removed', async () => {
		mocks.settings.settings = { ...settingsOf(3), contactPerson: null, contactPhone: '030 1' }
		mocks.settings.fetch.mockImplementation(async () => {
			mocks.settings.settings = companyId.value === 8
				? { ...settingsOf(8), contactPhone: '0331 2' }
				: { ...settingsOf(3), contactPerson: null, contactPhone: '030 1' }
		})
		const wrapper = await mountEditor({})
		formOf(wrapper).sellerContactPhone = ''

		companyId.value = 8
		await flushPromises()

		expect(formOf(wrapper)).toMatchObject({ sellerContactPerson: 'Büro Potsdam', sellerContactPhone: '' })
	})

	it('brings the tax rates back after a company without VAT', async () => {
		const small = (id: number) => ({ ...settingsOf(id), smallBusiness: id === 8, defaultTaxRateBp: 1900 })
		mocks.settings.settings = small(3)
		mocks.settings.fetch.mockImplementation(async () => { mocks.settings.settings = small(companyId.value!) })
		const wrapper = await mountEditor({})
		mocks.product.products = [{ id: 4, defaultTaxRateBp: 700 }]
		const row = rowsOf(wrapper)[0]
		Object.assign(row, { name: 'Buch', taxRateBp: 700 })

		companyId.value = 8
		await flushPromises()
		row.taxRateBp = 0
		rowsOf(wrapper).push({ ...row, name: 'Neu bei der anderen Firma' }, { ...row, name: 'Produkt', productId: 4 })
		companyId.value = 3
		await flushPromises()

		expect(rowsOf(wrapper).map(r => r.taxRateBp)).toEqual([700, 1900, 700])
	})

	it('gives an unused line the default rate of the new company', async () => {
		const rate = (id: number) => ({ ...settingsOf(id), defaultTaxRateBp: id === 8 ? 700 : 1900 })
		mocks.settings.settings = rate(3)
		mocks.settings.fetch.mockImplementation(async () => { mocks.settings.settings = rate(companyId.value!) })
		const wrapper = await mountEditor({})
		rowsOf(wrapper).splice(0, 1, { ...rowsOf(wrapper)[0], name: 'Beratung', taxRateBp: 1900 }, { ...rowsOf(wrapper)[0], name: '', description: '', taxRateBp: 1900 })

		companyId.value = 8
		await flushPromises()

		expect(rowsOf(wrapper).map(r => r.taxRateBp)).toEqual([1900, 700])
	})

	it('cannot be saved for the new company while the data of the old one is still in it', async () => {
		const wrapper = await mountEditor({})
		mocks.settings.fetch.mockRejectedValueOnce(new Error('offline'))

		companyId.value = 8
		await flushPromises()
		expect(saveButton(wrapper).attributes('disabled')).toBeDefined()

		companyId.value = 3
		await flushPromises()
		expect(saveButton(wrapper).attributes('disabled')).toBeUndefined()
	})

	it.each([
		['archived', { ...B, archived: true }, true, 'Diese Firma ist archiviert. Neue Belege sind nicht möglich.'],
		['locked', B, false, 'Weitere Firmen gehören zu WerkPlus. Die erste Firma bleibt kostenlos.'],
	])('says at once that a company is %s', async (_case, company, enabled, text) => {
		companies.value = [A, company]
		companyId.value = 8
		mocks.companiesEnabled.value = enabled
		const wrapper = await mountEditor({})

		expect(wrapper.text()).toContain(text)
		expect(saveButton(wrapper).attributes('disabled')).toBeDefined()

		companyId.value = 3
		await flushPromises()
		expect(wrapper.text()).not.toContain(text)
	})

	it('names no sender when the company of the document is not in the list', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue({ ...invoiceDraft(), companyId: 99 })
		const wrapper = await mountEditor({ id: '3' })

		expect(wrapper.find('[data-test="sender"]').exists()).toBe(false)
	})

	it('still protects the draft after the view was replaced by a new one', async () => {
		const Host = defineComponent({
			components: { InvoiceEditorView },
			props: { round: { type: Number, required: true } },
			template: '<InvoiceEditorView :key="round" />',
		})
		const host = mount(Host, { props: { round: 1 }, global: { stubs: { RouterLink: true } } })
		await flushPromises()
		await host.setProps({ round: 2 })
		await flushPromises()
		expect(draftStarted()).toBe(false)

		formOf(host.findComponent(InvoiceEditorView) as unknown as Editor).recipientName = 'Familie Sommer'
		expect(draftStarted()).toBe(true)

		host.unmount()
		expect(draftStarted()).toBe(false)
	})

	it('shows the company of the document as sender', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue({ ...invoiceDraft(), companyId: 8 })
		const wrapper = await mountEditor({ id: '3' })

		expect(companyId.value).toBe(8)
		expect(wrapper.text()).toContain('Muster Immobilien GmbH')
	})

	it('builds a series for the company of its invoice', async () => {
		mocks.route.name = 'recurring-new'
		mocks.route.query = { fromInvoiceId: '3' }
		mocks.invoice.get.mockResolvedValue({ ...sourceInvoice(), companyId: 8 })
		await mountEditor({})

		expect(companyId.value).toBe(8)
	})

	it('leaves the company alone when the document arrives after the view was left', async () => {
		mocks.route.name = 'invoice-detail'
		let answer: (value: unknown) => void = () => {}
		mocks.invoice.get.mockReturnValue(new Promise(resolve => { answer = resolve }))
		const wrapper = await mountEditor({ id: '3' })
		wrapper.unmount()
		answer({ ...invoiceDraft(), companyId: 8 })
		await flushPromises()

		expect(companyId.value).toBe(3)
	})

	it('leaves the company alone when a cancellation finishes after the view was left', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue({ ...invoiceDraft(), status: 'committed', number: 'RE-1', companyId: 8 })
		let answer: (value: unknown) => void = () => {}
		mocks.invoice.cancel.mockReturnValue(new Promise(resolve => { answer = resolve }))
		const wrapper = await mountEditor({ id: '3' })
		const cancelled = (wrapper.vm as unknown as { doCancel: () => Promise<void> }).doCancel()
		wrapper.unmount()
		companyId.value = 3
		answer({ ...invoiceDraft(), id: 9, companyId: 8 })
		await cancelled
		await flushPromises()

		expect(companyId.value).toBe(3)
	})
})
