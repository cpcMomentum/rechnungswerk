/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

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
	product: { products: [], fetchAll: vi.fn(async () => {}) },
	settings: { settings: { today: '2026-12-21', smallBusiness: false, datevUploadMail: null as string | null }, fetch: vi.fn(async () => {}) },
	snippets: {
		ensureLoaded: vi.fn(async () => {}),
forSlot: vi.fn<(type: string, slot: string) => Array<{ id: number, label: string, content: string }>>().mockReturnValue([]),
defaultContent: vi.fn(() => ''),
	},
	permission: { info: { canEdit: true } },
	recurringEnabled: { value: true },
	progressEnabled: { value: true },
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
vi.mock('@/werkplusFeatures', () => ({ recurringEnabled: () => mocks.recurringEnabled.value, progressInvoicesEnabled: () => mocks.progressEnabled.value }))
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
	default: { name: 'SendInvoiceDialog', props: ['open', 'snippets'], emits: ['send', 'close'], template: '<div class="stub-send-dialog" />' },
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

import InvoiceEditorView from './InvoiceEditorView.vue'
import { downloadInvoicePdf, invoicePreviewUrl, sendInvoice, sendInvoiceToDatev } from '@/api/invoices'
import { downloadQuotePdf, quotePreviewUrl, sendQuote } from '@/api/quotes'
import { getMyContact } from '@/api/me'
import { submitDebitReturn } from '@/utils/debitReturn'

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

const series = () => ({
	id: 1,
	name: 'Miete',
	templateId: 101,
	customerId: 7,
	intervalMonths: 1,
	anchorDay: 1,
	startDate: '2027-01-01',
	billingMode: 'advance',
	periodType: 'calendar',
	endType: 'none',
	endCount: null,
	endDate: null,
	nextIndex: 0,
	nextRunDate: '2027-01-01',
	mode: 'draft',
	mailSubject: null,
	mailBody: null,
	status: 'active',
	pauseReason: null,
	lastErrorCode: null,
	lastErrorAt: null,
	createdAt: null,
	updatedAt: null,
	template: template(),
	unknownPlaceholders: [] as string[],
})

const run = (over: Record<string, unknown> = {}) => ({
	id: 1,
	recurringId: 1,
	runDate: '2027-01-01',
	occurrenceIndex: 1,
	catchUp: false,
	invoiceId: 5,
	status: 'created',
	statusAt: null,
	errorCode: null,
	invoice: { id: 5, number: null, status: 'draft', totalCents: 120000 },
	...over,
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

const committedInvoice = () => ({
	...invoiceDraft(),
	status: 'committed',
	number: 'RE-2026-0003',
	datevStatus: 'pending',
})

const quoteDraft = () => ({
	...invoiceDraft(),
	id: 4,
	invoiceType: 'quote',
	status: 'draft',
	number: null,
	quoteStatus: 'draft',
	validUntil: '2027-01-31',
	offerFreeform: true,
})

const committedQuote = () => ({
	...quoteDraft(),
	status: 'committed',
	number: 'AN-2026-0004',
	quoteStatus: 'open',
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

const button = (wrapper: Awaited<ReturnType<typeof mountEditor>>, label: string) =>
	wrapper.findAll('.stub-button').find(item => item.text() === label)!

describe('InvoiceEditorView Serienmodus', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		mocks.permission.info.canEdit = true
		mocks.recurringEnabled.value = true
		mocks.progressEnabled.value = true
		mocks.route.name = 'recurring-detail'
		mocks.route.query = {}
		mocks.recurring.get.mockResolvedValue(series())
		mocks.recurring.preview.mockResolvedValue({
			dates: ['2027-01-01', '2027-02-01', '2027-03-01'],
			periods: [
				{ date: '2027-01-01', start: '2027-01-01', end: '2027-01-31' },
				{ date: '2027-02-01', start: '2027-02-01', end: '2027-02-28' },
				{ date: '2027-03-01', start: '2027-03-01', end: '2027-03-31' },
			],
		})
		mocks.recurring.runs.mockResolvedValue([])
		mocks.recurring.update.mockResolvedValue(series())
		mocks.recurring.create.mockResolvedValue(series())
		mocks.invoice.get.mockResolvedValue(sourceInvoice())
		mocks.invoice.create.mockResolvedValue(invoiceDraft())
		mocks.invoice.update.mockResolvedValue(invoiceDraft())
		mocks.invoice.commit.mockResolvedValue(committedInvoice())
		mocks.invoice.remove.mockResolvedValue(undefined)
		mocks.invoice.cancel.mockResolvedValue(committedInvoice())
		mocks.quote.get.mockResolvedValue(quoteDraft())
		mocks.quote.create.mockResolvedValue(quoteDraft())
		mocks.quote.update.mockResolvedValue(quoteDraft())
		mocks.quote.commit.mockResolvedValue(committedQuote())
		mocks.quote.remove.mockResolvedValue(undefined)
		mocks.quote.accept.mockResolvedValue({ ...committedQuote(), quoteStatus: 'accepted' })
		mocks.quote.reject.mockResolvedValue({ ...committedQuote(), quoteStatus: 'rejected' })
		mocks.quote.convert.mockResolvedValue(invoiceDraft())
		mocks.quote.revise.mockResolvedValue(quoteDraft())
		vi.mocked(downloadInvoicePdf).mockReset()
		vi.mocked(invoicePreviewUrl).mockReset().mockReturnValue('/preview/invoice')
		vi.mocked(sendInvoice).mockReset().mockResolvedValue({ sent: true, attachments: [] })
		vi.mocked(sendInvoiceToDatev).mockReset().mockResolvedValue({ sent: true })
		vi.mocked(downloadQuotePdf).mockReset()
		vi.mocked(quotePreviewUrl).mockReset().mockReturnValue('/preview/quote')
		vi.mocked(sendQuote).mockReset().mockResolvedValue({ sent: true, attachments: [] })
		vi.mocked(getMyContact).mockReset().mockResolvedValue({ person: '', phone: '', email: '' })
		vi.mocked(submitDebitReturn).mockReset().mockResolvedValue('Rücklastschrift erfasst')
	})

	it('lädt Vorlage und Zeitplan über recurring statt über invoices', async () => {
		const wrapper = await mountEditor()

		expect(mocks.recurring.get).toHaveBeenCalledWith(1)
		expect(mocks.recurring.preview).toHaveBeenCalledWith(1)
		expect(mocks.invoice.get).not.toHaveBeenCalled()
		expect(wrapper.text()).toContain('Muster GmbH')
		expect(wrapper.text()).toContain('01.01.2027')
		expect(button(wrapper, 'Festschreiben')).toBeUndefined()
		expect(button(wrapper, 'PDF herunterladen')).toBeUndefined()
	})

	it('speichert Vorlage und Zeitplan über recurring', async () => {
		const wrapper = await mountEditor()
		const name = wrapper.find('[data-test="recurring-name"]')
		await name.setValue('Neue Miete')

		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(mocks.recurring.update).toHaveBeenCalledWith(1, expect.objectContaining({
			name: 'Neue Miete',
intervalMonths: 1,
anchorDay: 1,
startDate: '2027-01-01',
			items: [expect.objectContaining({ name: 'Miete' })],
		}))
		expect(mocks.invoice.update).not.toHaveBeenCalled()
	})

	it('passt den Ankertag an einen neuen Starttermin an', async () => {
		const wrapper = await mountEditor()
		const start = wrapper.find('[data-test="recurring-start"]')

		await start.setValue('2027-02-15')
		await start.trigger('change')

		expect((wrapper.find('[data-test="recurring-anchor"]').element as HTMLInputElement).value).toBe('15')
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()
		expect(mocks.recurring.update).toHaveBeenCalledWith(1, expect.objectContaining({
			anchorDay: 15,
			startDate: '2027-02-15',
		}))
	})

	it('zeigt nach dem Speichern die Preview des Servers', async () => {
		const updated = {
			...series(),
			name: 'Neue Miete',
			preview: {
				dates: ['2027-02-01', '2027-03-01'],
				periods: [
					{ date: '2027-02-01', start: '2027-02-01', end: '2027-02-28' },
					{ date: '2027-03-01', start: '2027-03-01', end: '2027-03-31' },
				],
			},
		}
		mocks.recurring.update.mockResolvedValue(updated)
		const wrapper = await mountEditor()

		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(wrapper.text()).toContain('01.02.2027')
		expect(wrapper.text()).toContain('01.03.2027')
		expect(wrapper.text()).not.toContain('01.01.2027')
	})

	it('vorbelegt eine neue Serie aus einer festgeschriebenen Rechnung', async () => {
		mocks.route.name = 'recurring-new'
		mocks.route.query = { fromInvoiceId: '3' }
		const wrapper = await mountEditor({})

		expect(mocks.invoice.get).toHaveBeenCalledWith(3)
		expect(wrapper.find('[data-test="recurring-name"]').exists()).toBe(true)
		await wrapper.find('[data-test="recurring-name"]').setValue('Aus Rechnung')
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(mocks.recurring.create).toHaveBeenCalledWith(expect.objectContaining({
			name: 'Aus Rechnung',
fromInvoiceId: 3,
		}))
		expect(mocks.invoice.create).not.toHaveBeenCalled()
	})

	it('zeigt bei einem leeren Serientitel den Fallback im Titel', async () => {
		const unnamed = { ...series(), name: '' }
		mocks.recurring.get.mockResolvedValue(unnamed)

		const wrapper = await mountEditor()

		expect(wrapper.text()).toContain('Neue Serie')
	})

	it('speichert eine Serie mit Lastschrift samt Mandat und zeigt den Hinweis zur Vorabankündigung', async () => {
		const sepaSeries = { ...series(), template: { ...template(), paymentMethod: 'sepa_dd', mandateId: 7 } }
		mocks.recurring.get.mockResolvedValue(sepaSeries)
		mocks.recurring.update.mockResolvedValue({ ...sepaSeries, warnings: ['PAYMENT_TERM_BELOW_PRENOTICE'] })
		const wrapper = await mountEditor()
		const before = wrapper.html()
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(mocks.recurring.update).toHaveBeenCalledWith(1, expect.objectContaining({ paymentMethod: 'sepa_dd', mandateId: 7 }))
		expect(before).not.toContain('Vorabankündigung')
		expect(wrapper.html()).toContain('Vorabankündigung')
	})

	it('erhält Bargeld als Zahlungsart bei Serien', async () => {
		const cashSeries = {
			...series(),
			template: { ...template(), paymentMethod: 'cash' },
		}
		mocks.recurring.get.mockResolvedValue(cashSeries)
		mocks.recurring.update.mockResolvedValue(cashSeries)
		const wrapper = await mountEditor()

		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(mocks.recurring.update).toHaveBeenCalledWith(1, expect.objectContaining({
			paymentMethod: 'cash',
			mandateId: null,
		}))
	})

	it('bietet ohne Bearbeitungsrecht nur Lesezugriff', async () => {
		mocks.permission.info.canEdit = false
		const wrapper = await mountEditor()

		expect(button(wrapper, 'Speichern')).toBeUndefined()
		expect(button(wrapper, 'Löschen')).toBeUndefined()
		expect(wrapper.text()).toContain('keine Berechtigung')
	})

	it('bietet das Löschen auch bei beendeter Serie mit Bearbeitungsrecht an', async () => {
		mocks.recurring.get.mockResolvedValue({ ...series(), status: 'ended', nextRunDate: null })
		const wrapper = await mountEditor()

		expect(button(wrapper, 'Löschen')).toBeDefined()
	})

	it('bestätigt das Nachholen verpasster Termine ausdrücklich', async () => {
		mocks.route.name = 'recurring-new'
		mocks.route.query = {}
		mocks.settings.settings.today = '2026-12-21'
		const wrapper = await mountEditor({})
		await wrapper.find('[data-test="recurring-name"]').setValue('Alte Miete')
		await wrapper.find('[data-test="recurring-start"]').setValue('2026-01-01')

		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(mocks.recurring.create).not.toHaveBeenCalled()
		expect(wrapper.find('.stub-confirm').text()).toContain('Verpasste Termine als Entwürfe nachholen')
		await wrapper.find('.stub-confirm input[type=checkbox]').setValue(true)
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()

		expect(mocks.recurring.create).toHaveBeenCalledWith(expect.objectContaining({ catchUp: true }))
	})

	it('bietet ohne Bearbeitungsrecht auch nicht Serie aus Rechnung anlegen', async () => {
		mocks.permission.info.canEdit = false
		mocks.route.name = 'invoice-detail'
		const wrapper = await mountEditor({ id: '3' })

		expect(button(wrapper, 'Als Serie anlegen')).toBeUndefined()
	})

	it('sperrt Serieneditor und Serie-anlegen ohne Flag mit WerkPlus-Hinweis', async () => {
		mocks.recurringEnabled.value = false
		const lockedEditor = await mountEditor()

		expect(button(lockedEditor, 'Speichern')).toBeUndefined()
		expect(lockedEditor.text()).toContain('Serienrechnungen sind Teil von WerkPlus')
		expect(lockedEditor.text()).toContain('Der geplante Lauf ist pausiert')
		expect(lockedEditor.find('.stub-unlock').exists()).toBe(true)

		mocks.route.name = 'invoice-detail'
		const invoiceEditor = await mountEditor({ id: '3' })
		expect(button(invoiceEditor, 'Als Serie anlegen')).toBeUndefined()
	})

	it('opens a prefilled series editor from a committed invoice', async () => {
		mocks.route.name = 'invoice-detail'
		const wrapper = await mountEditor({ id: '3' })
		const action = button(wrapper, 'Als Serie anlegen')

		expect(action).toBeDefined()
		await action.trigger('click')

		expect(mocks.push).toHaveBeenCalledWith({
			name: 'recurring-new',
			query: { fromInvoiceId: '3' },
		})
	})

	it('speichert einen Rechnungsentwurf über den Rechnungs-Store', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(invoiceDraft())
		mocks.invoice.update.mockResolvedValue({ ...invoiceDraft(), recipientName: 'Aktualisiert' })
		const wrapper = await mountEditor({ id: '3' })

		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(mocks.invoice.update).toHaveBeenCalledWith(3, expect.objectContaining({
			paymentTermDays: 14,
			paymentMethod: 'transfer',
		}))
		expect(mocks.recurring.update).not.toHaveBeenCalled()
	})

	it('legt eine neue Rechnung an und wechselt zur Detailansicht', async () => {
		mocks.route.name = 'invoice-new'
		const wrapper = await mountEditor({})

		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(mocks.invoice.create).toHaveBeenCalledOnce()
		expect(mocks.replace).toHaveBeenCalledWith({ name: 'invoice-detail', params: { id: '3' } })
	})

	it('speichert vor der Vorschau und zeigt die PDF-Vorschau', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(invoiceDraft())
		const wrapper = await mountEditor({ id: '3' })

		await button(wrapper, 'Vorschau').trigger('click')
		await flushPromises()

		expect(mocks.invoice.update).toHaveBeenCalledOnce()
		expect(invoicePreviewUrl).toHaveBeenCalledWith(3)
		expect(wrapper.find('iframe').attributes('src')).toBe('/preview/invoice')

		wrapper.findComponent({ name: 'NcDialog' }).vm.$emit('update:open', false)
		await flushPromises()
		expect(wrapper.find('iframe').exists()).toBe(false)
	})

	it('schreibt einen Rechnungsentwurf nach Bestätigung fest', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(invoiceDraft())
		const wrapper = await mountEditor({ id: '3' })

		await button(wrapper, 'Festschreiben').trigger('click')
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()

		expect(mocks.invoice.commit).toHaveBeenCalledWith(3)
	})

	it('löscht einen Rechnungsentwurf nach Bestätigung', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(invoiceDraft())
		const wrapper = await mountEditor({ id: '3' })

		await button(wrapper, 'Löschen').trigger('click')
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()

		expect(mocks.invoice.remove).toHaveBeenCalledWith(3)
		expect(mocks.push).toHaveBeenCalledWith({ name: 'invoices' })
	})

	it('lädt das PDF einer festgeschriebenen Rechnung herunter', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(committedInvoice())
		const wrapper = await mountEditor({ id: '3' })

		await button(wrapper, 'PDF herunterladen').trigger('click')

		expect(downloadInvoicePdf).toHaveBeenCalledWith(3)
	})

	it('sendet eine festgeschriebene Rechnung an DATEV', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.settings.settings.datevUploadMail = 'datev@example.com'
		mocks.invoice.get.mockResolvedValue({ ...committedInvoice(), datevStatus: 'send_failed' })
		const wrapper = await mountEditor({ id: '3' })

		await button(wrapper, 'An DATEV senden').trigger('click')
		await flushPromises()

		expect(sendInvoiceToDatev).toHaveBeenCalledWith(3)
		expect(wrapper.text()).toContain('Rechnung wurde an DATEV gesendet')
	})

	it('speichert einen Angebotsentwurf mit Angebotsspezifischen Feldern', async () => {
		mocks.route.name = 'quote-detail'
		mocks.quote.get.mockResolvedValue(quoteDraft())
		const wrapper = await mountEditor({ id: '4' })

		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(mocks.quote.update).toHaveBeenCalledWith(4, expect.objectContaining({
			validUntil: '2027-01-31',
			offerFreeform: true,
			paymentTermDays: null,
			discountTerms: null,
		}))
	})

	it('legt ein neues Angebot an und wechselt zur Detailansicht', async () => {
		mocks.route.name = 'quote-new'
		const wrapper = await mountEditor({})

		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(mocks.quote.create).toHaveBeenCalledOnce()
		expect(mocks.replace).toHaveBeenCalledWith({ name: 'quote-detail', params: { id: '4' } })
	})

	it('bestätigt und lehnt ein offenes Angebot ab', async () => {
		mocks.route.name = 'quote-detail'
		mocks.quote.get.mockResolvedValue(committedQuote())
		const wrapper = await mountEditor({ id: '4' })

		await button(wrapper, 'Annehmen').trigger('click')
		await flushPromises()
		expect(mocks.quote.accept).toHaveBeenCalledWith(4)

		mocks.quote.get.mockResolvedValue(committedQuote())
		const rejected = await mountEditor({ id: '4' })
		await button(rejected, 'Ablehnen').trigger('click')
		await flushPromises()
		expect(mocks.quote.reject).toHaveBeenCalledWith(4)
	})

	it('übernimmt und revidiert ein abgeschlossenes Angebot', async () => {
		mocks.route.name = 'quote-detail'
		mocks.quote.get.mockResolvedValue(committedQuote())
		const wrapper = await mountEditor({ id: '4' })

		await button(wrapper, 'In Rechnung übernehmen').trigger('click')
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()
		expect(mocks.quote.convert).toHaveBeenCalledWith(4)
		expect(mocks.push).toHaveBeenCalledWith({ name: 'invoice-detail', params: { id: '3' } })

		mocks.quote.get.mockResolvedValue(committedQuote())
		const revised = await mountEditor({ id: '4' })
		await button(revised, 'Revidieren').trigger('click')
		await revised.find('.stub-confirm-action').trigger('click')
		await flushPromises()
		expect(mocks.quote.revise).toHaveBeenCalledWith(4)
		expect(mocks.push).toHaveBeenCalledWith({ name: 'quote-detail', params: { id: '4' } })
	})

	it('übernimmt Kundendaten und einen ad-hoc Kontakt ins Formular', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(invoiceDraft())
		const wrapper = await mountEditor({ id: '3' })
		const customer = {
			id: 9,
			name: 'Neuer Kunde',
			email: 'kunde@example.com',
			address: 'Hauptstrasse 1',
			postalCode: '12345',
			city: 'Berlin',
			country: 'DE',
			defaultPaymentTermDays: 30,
		}
		wrapper.findComponent({ name: 'CustomerPicker' }).vm.$emit('select', customer)
		await flushPromises()
		wrapper.findComponent({ name: 'ContactPicker' }).vm.$emit('select', {
			name: 'Ad-hoc Kontakt',
			email: 'kontakt@example.com',
			phone: '123',
			address: 'Nebenstrasse 2',
			postalCode: '54321',
			city: 'Hamburg',
			country: 'DE',
		})
		await flushPromises()

		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()
		expect(mocks.invoice.update).toHaveBeenCalledWith(3, expect.objectContaining({
			customerId: null,
			recipientName: 'Ad-hoc Kontakt',
			recipientEmail: 'kontakt@example.com',
			recipientAddress: 'Nebenstrasse 2',
			paymentTermDays: 30,
		}))
	})

	it('zeigt das Einfüge-Menü auch bei nur einem Baustein', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(invoiceDraft())
		mocks.snippets.forSlot.mockReturnValue([{ id: 1, label: 'Baustein', content: 'Text' }])
		const wrapper = await mountEditor({ id: '3' })

		const actions = wrapper.findAllComponents({ name: 'NcActions' })
		expect(actions).toHaveLength(2)
		for (const action of actions) {
			expect(action.props('forceMenu')).toBe(true)
			expect(action.props('menuName')).toBe('Vorlage einfügen')
		}
	})

	it('fügt Textbausteine ein und verwaltet Notizen', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(invoiceDraft())
		mocks.snippets.forSlot.mockImplementation((_type: string, slot: string) => slot === 'opening'
			? [{ id: 1, label: 'Eröffnung', content: 'Guten Tag' }]
			: [{ id: 2, label: 'Schluss', content: 'Mit freundlichen Grüssen' }])
		const wrapper = await mountEditor({ id: '3' })

		await wrapper.findAll('.stub-action')[0].trigger('click')
		await wrapper.findAll('.stub-action')[1].trigger('click')
		expect((wrapper.find('textarea').element as HTMLTextAreaElement).value).toBe('Guten Tag')
		expect((wrapper.findAll('textarea')[1].element as HTMLTextAreaElement).value).toBe('Mit freundlichen Grüssen')

		await button(wrapper, 'Notiz hinzufügen').trigger('click')
		expect(wrapper.findAll('input[aria-label^="Notiz"]')).toHaveLength(1)
		await wrapper.find('button[aria-label="Notiz entfernen"]').trigger('click')
		expect(wrapper.findAll('input[aria-label^="Notiz"]')).toHaveLength(0)
	})

	it('versendet eine Rechnung über den Versanddialog', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(committedInvoice())
		const wrapper = await mountEditor({ id: '3' })

		await button(wrapper, 'An Kunde senden').trigger('click')
		wrapper.findComponent({ name: 'SendInvoiceDialog' }).vm.$emit('send', {
			to: 'kunde@example.com',
			subject: 'Rechnung',
			body: 'Anhang',
		})
		await flushPromises()

		expect(sendInvoice).toHaveBeenCalledWith(3, expect.objectContaining({ to: 'kunde@example.com' }))
		expect(wrapper.text()).toContain('Rechnung an kunde@example.com gesendet')
	})

	it('versendet ein Angebot über den Versanddialog', async () => {
		mocks.route.name = 'quote-detail'
		mocks.quote.get.mockResolvedValue(committedQuote())
		const wrapper = await mountEditor({ id: '4' })

		await button(wrapper, 'An Kunde senden').trigger('click')
		wrapper.findComponent({ name: 'SendInvoiceDialog' }).vm.$emit('send', {
			to: 'kunde@example.com',
			subject: 'Angebot',
			body: 'Anhang',
		})
		await flushPromises()

		expect(sendQuote).toHaveBeenCalledWith(4, expect.objectContaining({ to: 'kunde@example.com' }))
	})

	it.each(['invoice', 'quote'])('bietet im Versanddialog die Textbausteine der Belegart an (%s)', async (type) => {
		mocks.route.name = `${type}-detail`
		mocks.invoice.get.mockResolvedValue(committedInvoice())
		mocks.quote.get.mockResolvedValue(committedQuote())
		mocks.snippets.forSlot.mockImplementation((docType, slot) => [{ id: 1, label: `${docType}-${slot}`, content: 'Text' }])
		const wrapper = await mountEditor({ id: '3' })
		mocks.snippets.forSlot.mockReset().mockReturnValue([])

		const offered = wrapper.findComponent({ name: 'SendInvoiceDialog' }).props('snippets') as Array<{ label: string }>
		expect(offered.map(s => s.label)).toEqual([`${type}-opening`, `${type}-closing`])
	})

	it('löscht eine Serie nach Bestätigung und kehrt zur Liste zurück', async () => {
		const wrapper = await mountEditor()

		await button(wrapper, 'Löschen').trigger('click')
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()

		expect(mocks.recurring.remove).toHaveBeenCalledWith(1)
		expect(mocks.push).toHaveBeenCalledWith({ name: 'recurring' })
	})

	it('zeigt einen Speicherfehler statt den Dialog zu schliessen', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(invoiceDraft())
		mocks.invoice.update.mockRejectedValue(new Error('Speicherfehler'))
		const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
		const wrapper = await mountEditor({ id: '3' })

		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(wrapper.text()).toContain('Speicherfehler')
		consoleError.mockRestore()
	})

	it('erstellt einen Storno und meldet den automatischen DATEV-Versand', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(committedInvoice())
		mocks.invoice.cancel.mockResolvedValue({ ...committedInvoice(), datevMailSent: true })
		const wrapper = await mountEditor({ id: '3' })

		await button(wrapper, 'Stornieren').trigger('click')
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()

		expect(mocks.invoice.cancel).toHaveBeenCalledWith(3)
		expect(wrapper.text()).toContain('automatisch an DATEV gesendet')
	})

	it('erfasst eine Rücklastschrift über den Dialog', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue({
			...committedInvoice(),
			paymentMethod: 'sepa_dd',
			directDebit: { mandateReference: 'M-1', ibanMasked: 'DE89', creditorId: 'C-1', scheme: 'CORE' },
		})
		const wrapper = await mountEditor({ id: '3' })

		wrapper.findComponent({ name: 'PaymentMethodField' }).vm.$emit('recordReturn')
		wrapper.findComponent({ name: 'DebitReturnDialog' }).vm.$emit('confirm', 'Kunde hat nicht gezahlt')
		await flushPromises()

		expect(submitDebitReturn).toHaveBeenCalledWith(3, 'RE-2026-0003', 'Kunde hat nicht gezahlt')
		expect(wrapper.text()).toContain('Rücklastschrift erfasst')
	})

	it('lädt das PDF eines Angebots herunter', async () => {
		mocks.route.name = 'quote-detail'
		mocks.quote.get.mockResolvedValue(committedQuote())
		const wrapper = await mountEditor({ id: '4' })

		await button(wrapper, 'PDF herunterladen').trigger('click')

		expect(downloadQuotePdf).toHaveBeenCalledWith(4)
	})

	it.each([
		[true, 'Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.'],
		[null, 'Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen'],
	])('zeigt das DATEV-Ergebnis beim Festschreiben: %s', async (datevMailSent, message) => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(invoiceDraft())
		mocks.invoice.commit.mockResolvedValue({ ...committedInvoice(), datevMailSent })
		const wrapper = await mountEditor({ id: '3' })

		await button(wrapper, 'Festschreiben').trigger('click')
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()

		expect(wrapper.text()).toContain(message)
	})

	it('meldet einen fehlgeschlagenen DATEV-Versand', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.settings.settings.datevUploadMail = 'datev@example.com'
		mocks.invoice.get.mockResolvedValue({ ...committedInvoice(), datevStatus: 'send_failed' })
		vi.mocked(sendInvoiceToDatev).mockResolvedValue({ sent: false })
		const wrapper = await mountEditor({ id: '3' })

		await button(wrapper, 'An DATEV senden').trigger('click')
		await flushPromises()

		expect(wrapper.text()).toContain('Der DATEV-Versand ist fehlgeschlagen')
	})

	it('bestätigt das Verlassen bei ungespeicherten Änderungen', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue(invoiceDraft())
		const wrapper = await mountEditor({ id: '3' })
		const guard = mocks.routeLeave
		expect(guard).toBeTypeOf('function')
		expect(guard!({ fullPath: '/next' })).toBe(true)

		await wrapper.find('input[type="email"]').setValue('geaendert@example.com')
		expect(guard!({ fullPath: '/next' })).toBe(false)
		await flushPromises()
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()

		expect(mocks.push).toHaveBeenCalledWith('/next')
	})

	it('ordnet die Steuerfelder und das Summenfeld in zwei Spalten an', async () => {
		mocks.route.name = 'invoice-new'
		const wrapper = await mountEditor({})

		const taxsums = wrapper.find('.rw-taxsums')
		expect(taxsums.exists()).toBe(true)
		expect(taxsums.element.children).toHaveLength(2)
		expect(taxsums.element.children[0]?.classList.contains('rw-taxsums__fields')).toBe(true)
		expect(taxsums.element.children[1]?.classList.contains('rw-totals')).toBe(true)
		expect(taxsums.find('.rw-taxsums__fields span.rw-field[aria-hidden="true"]').exists()).toBe(false)
	})

	it('zeigt je Termin den Leistungszeitraum in der Vorschau', async () => {
		mocks.recurring.preview.mockResolvedValue({
			dates: ['2027-01-05'],
			periods: [{ date: '2027-01-05', start: '2027-01-01', end: '2027-01-31' }],
		})
		const wrapper = await mountEditor()

		expect(wrapper.text()).toContain('05.01.2027: Leistungszeitraum 01.01.2027 bis 31.01.2027')
	})

	it('legt volle Kalendermonate als Vorgabe fest und sendet den Leistungszeitraum-Typ mit', async () => {
		mocks.route.name = 'recurring-new'
		const wrapper = await mountEditor({})

		expect((wrapper.find('[data-test="recurring-period-type"]').element as HTMLSelectElement).value).toBe('calendar')
		await wrapper.find('[data-test="recurring-name"]').setValue('Miete')
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()
		expect(mocks.recurring.create).toHaveBeenCalledWith(expect.objectContaining({ periodType: 'calendar' }))

		await wrapper.find('[data-test="recurring-period-type"]').setValue('from_run')
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()
		expect(mocks.recurring.update).toHaveBeenLastCalledWith(1, expect.objectContaining({ periodType: 'from_run' }))
	})

	it('zeigt die verfügbaren Platzhalter unter dem Zeitplan', async () => {
		const wrapper = await mountEditor()

		expect(wrapper.text()).toContain('{leistungsmonat}')
		expect(wrapper.text()).toContain('{quartal}')
		expect(wrapper.text()).toContain('{jahr}')
		expect(wrapper.text()).toContain('{zeitraum_von}')
		expect(wrapper.text()).toContain('{zeitraum_bis}')
	})

	it('warnt nach dem Speichern über unbekannte Platzhalter mit ihren Namen', async () => {
		mocks.recurring.update.mockResolvedValue({ ...series(), unknownPlaceholders: ['farbton', 'gremium'] })
		const wrapper = await mountEditor()

		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(wrapper.text()).toContain('Unbekannte Platzhalter in der Vorlage: farbton, gremium')
		expect(wrapper.text()).toContain('Prüfe bitte die Vorlage der Serie')
	})

	it('warnt schon beim Öffnen einer Serie über unbekannte Platzhalter', async () => {
		mocks.recurring.get.mockResolvedValue({ ...series(), unknownPlaceholders: ['farbton'] })
		const wrapper = await mountEditor()

		expect(wrapper.text()).toContain('Unbekannte Platzhalter in der Vorlage: farbton')
	})

	it('sperrt nach dem ersten Lauf nur Intervall, Ankertag und ersten Termin', async () => {
		mocks.recurring.runs.mockResolvedValue([run()])
		const wrapper = await mountEditor()

		expect((wrapper.find('[data-test="recurring-interval"]').element as HTMLSelectElement).disabled).toBe(true)
		expect((wrapper.find('[data-test="recurring-anchor"]').element as HTMLInputElement).disabled).toBe(true)
		expect((wrapper.find('[data-test="recurring-start"]').element as HTMLInputElement).disabled).toBe(true)
		expect((wrapper.find('[data-test="recurring-period-type"]').element as HTMLSelectElement).disabled).toBe(false)
		expect((wrapper.find('[data-test="recurring-billing"]').element as HTMLSelectElement).disabled).toBe(false)
		expect((wrapper.find('[data-test="recurring-end-type"]').element as HTMLSelectElement).disabled).toBe(false)
	})

	it('fragt beim Speichern nur bei Änderung von Intervall, Ankertag oder Starttermin nach verpassten Terminen', async () => {
		const oldSeries = { ...series(), startDate: '2026-01-01', nextRunDate: '2027-01-01' }
		mocks.recurring.get.mockResolvedValue(oldSeries)
		mocks.recurring.update.mockResolvedValue(oldSeries)
		mocks.settings.settings.today = '2026-12-21'
		const wrapper = await mountEditor()

		await wrapper.find('[data-test="recurring-billing"]').setValue('arrears')
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()
		expect(mocks.recurring.update).toHaveBeenCalledWith(1, expect.objectContaining({ billingMode: 'arrears' }))
		expect(wrapper.find('.stub-confirm').exists()).toBe(false)

		await wrapper.find('[data-test="recurring-interval"]').setValue(3)
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()
		expect(wrapper.find('.stub-confirm').text()).toContain('Verpasste Termine als Entwürfe nachholen')
		expect(mocks.recurring.update).toHaveBeenCalledTimes(1)
	})

	it.each([
		['recurring-anchor', 15],
		['recurring-start', '2026-02-01'],
	])('fragt auch nach einer Änderung von %s nach verpassten Terminen', async (field, value) => {
		mocks.recurring.get.mockResolvedValue({ ...series(), startDate: '2026-01-01' })
		mocks.settings.settings.today = '2026-12-21'
		const wrapper = await mountEditor()

		await wrapper.find(`[data-test="${field}"]`).setValue(value)
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(wrapper.find('.stub-confirm').exists()).toBe(true)
		expect(mocks.recurring.update).not.toHaveBeenCalled()
	})

	it('zeigt beim Wechsel der Serie weder alte Läufe noch die alte Warnung', async () => {
		mocks.recurring.runs.mockResolvedValue([run({ invoice: { id: 9, number: 'RE-ALT', status: 'committed', totalCents: 1 } })])
		mocks.recurring.update.mockResolvedValue({ ...series(), unknownPlaceholders: ['farbton'] })
		const wrapper = await mountEditor()
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()
		expect(wrapper.text()).toContain('farbton')
		expect(wrapper.text()).toContain('RE-ALT')

		mocks.recurring.get.mockReturnValue(new Promise(() => {}))
		await wrapper.setProps({ id: '2' })
		await flushPromises()

		expect(wrapper.text()).not.toContain('farbton')
		expect(wrapper.text()).not.toContain('RE-ALT')
	})

	it('sperrt beim Anlegen einer neuen Serie nichts, auch wenn vorher eine laufende offen war', async () => {
		mocks.recurring.runs.mockResolvedValue([run()])
		const wrapper = await mountEditor()
		expect((wrapper.find('[data-test="recurring-interval"]').element as HTMLSelectElement).disabled).toBe(true)

		await wrapper.setProps({ id: undefined })
		await flushPromises()

		expect((wrapper.find('[data-test="recurring-interval"]').element as HTMLSelectElement).disabled).toBe(false)
	})

	it('sperrt den Rhythmus, wenn beim Speichern inzwischen ein Lauf dazugekommen ist', async () => {
		const wrapper = await mountEditor()
		expect((wrapper.find('[data-test="recurring-interval"]').element as HTMLSelectElement).disabled).toBe(false)

		mocks.recurring.runs.mockResolvedValue([run()])
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect((wrapper.find('[data-test="recurring-interval"]').element as HTMLSelectElement).disabled).toBe(true)
	})

	it('verwirft Läufe, die erst nach dem Wechsel zu einer anderen Serie eintreffen', async () => {
		const wrapper = await mountEditor()
		let answer: (runs: unknown[]) => void = () => {}
		mocks.recurring.runs.mockReturnValueOnce(new Promise(resolve => { answer = resolve }))
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		mocks.recurring.get.mockResolvedValue({ ...series(), id: 2 })
		await wrapper.setProps({ id: '2' })
		await flushPromises()
		answer([run({ invoice: { id: 9, number: 'RE-ALT', status: 'committed', totalCents: 1 } })])
		await flushPromises()

		expect(wrapper.text()).not.toContain('RE-ALT')
	})

	it('öffnet die Serie auch, wenn die Läufe nicht geladen werden können', async () => {
		mocks.recurring.runs.mockRejectedValue(new Error('500'))
		const wrapper = await mountEditor()

		expect((wrapper.find('[data-test="recurring-start"]').element as HTMLInputElement).value).toBe('2027-01-01')
		expect(wrapper.text()).toContain('Die erzeugten Rechnungen konnten nicht geladen werden.')
		expect(wrapper.text()).not.toContain('noch keine Rechnung erzeugt')

		mocks.recurring.runs.mockResolvedValue([])
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()
		expect(wrapper.text()).not.toContain('konnten nicht geladen werden')
	})

	it('zeigt den Hinweis auf die Herkunft nicht in der Serie selbst', async () => {
		mocks.recurring.get.mockResolvedValue({ ...series(), template: { ...template(), recurringId: 1 } })
		const wrapper = await mountEditor()

		expect(wrapper.text()).not.toContain('Diese Rechnung wurde aus einer Serie erzeugt.')
	})

	it('zeigt erzeugte Rechnungen mit Termin, Status, Verweis und Nachhol-Hinweis', async () => {
		mocks.recurring.runs.mockResolvedValue([
			run({ id: 3, occurrenceIndex: 3, runDate: '2027-03-01', status: 'created', catchUp: true, invoice: { id: 9, number: 'RE-2027-0003', status: 'committed', totalCents: 120000 } }),
			run({ id: 2, occurrenceIndex: 2, runDate: '2027-02-01', status: 'created', invoiceId: 8, invoice: { id: 8, number: null, status: 'draft', totalCents: 120000 } }),
			run({ id: 1, occurrenceIndex: 1, runDate: '2027-01-01', invoiceId: null, invoice: null }),
		])
		const wrapper = await mountEditor()

		expect(wrapper.text()).toContain('Erzeugte Rechnungen')
		expect(wrapper.text()).toContain('01.03.2027')
		expect(wrapper.text()).toContain('RE-2027-0003')
		expect(wrapper.text()).toContain('gelöscht')
		const statuses = wrapper.findAll('[data-test="recurring-run-status"]').map(cell => cell.text())
		expect(statuses).toEqual(['Festgeschrieben', 'Entwurf', '—'])
		expect(wrapper.text()).toContain('nachgeholt')
		const links = wrapper.findAll('.stub-link')
		expect(links.some(l => l.text() === 'Entwurf')).toBe(true)
		const draftLink = links.find(l => l.text() === 'Entwurf')!
		expect(draftLink.attributes('data-to')).toContain('invoice-detail')
		expect(draftLink.attributes('data-to')).toContain('"id":"8"')
	})

	it('zeigt einen leeren Satz, solange die Serie noch keine Rechnungen erzeugt hat', async () => {
		const wrapper = await mountEditor()

		expect(wrapper.text()).toContain('Erzeugte Rechnungen')
		expect(wrapper.text()).toContain('Für diese Serie wurde noch keine Rechnung erzeugt.')
	})

	it('zeigt bei einer Rechnung aus einer Serie den Hinweis mit Serien-Link', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue({ ...committedInvoice(), recurringId: 5 })
		const wrapper = await mountEditor({ id: '3' })

		expect(wrapper.text()).toContain('Diese Rechnung wurde aus einer Serie erzeugt.')
		const link = wrapper.find('.stub-link')
		expect(link.attributes('data-to')).toContain('recurring-detail')
		expect(link.attributes('data-to')).toContain('"id":"5"')
	})

	it('zeigt gescheiterte Läufe, solange niemand sie erledigt hat, und versendete Rechnungen', async () => {
		mocks.recurring.runs.mockResolvedValue([
			run({ id: 1, status: 'commit_failed', openFailure: 'commit_failed' }),
			run({ id: 2, status: 'send_failed', openFailure: 'send_failed' }),
			run({ id: 3, status: 'send_failed', openFailure: null, invoice: { id: 7, number: 'RE-1', status: 'committed', totalCents: 1 } }),
			run({ id: 4, status: 'sent', openFailure: null, invoice: { id: 8, number: 'RE-2', status: 'committed', totalCents: 1 } }),
		])
		const wrapper = await mountEditor()

		expect(wrapper.findAll('[data-test="recurring-run-status"]').map(cell => cell.text()))
			.toEqual(['Festschreiben gescheitert', 'Versand gescheitert', 'Festgeschrieben', 'Festgeschrieben'])
		expect(wrapper.text().match(/an den Kunden gesendet/g)).toHaveLength(1)
	})

	it.each([
		['commit_failed', 'VALIDATION_FAILED', 'Schreibe die Rechnung von Hand fest'],
		['send_failed', 'MAIL_SEND_FAILED', 'nicht automatisch an den Kunden gesendet'],
		['send_failed', 'RECURRING_SEND_UNCLEAR', 'ist unklar'],
	])('nennt an der Rechnung den offenen Fehler (%s, %s)', async (status, errorCode, text) => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue({ ...committedInvoice(), recurringId: 1 })
		mocks.recurring.runs.mockResolvedValue([run({ invoiceId: 3, status, errorCode, openFailure: status }), run({ id: 2, invoiceId: 4, status: 'sent' })])
		const wrapper = await mountEditor({ id: '3' })

		expect(mocks.recurring.runs).toHaveBeenCalledWith(1)
		expect(wrapper.find('[data-test="automation-failure"]').html()).toContain(text)
	})

	it('erinnert nach dem Festschreiben von Hand an den Versand', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue({ ...invoiceDraft(), recurringId: 1 })
		mocks.recurring.runs.mockResolvedValueOnce([run({ invoiceId: 3, status: 'commit_failed', openFailure: 'commit_failed' })])
			.mockResolvedValue([run({ invoiceId: 3, status: 'commit_failed', openFailure: 'send_failed' })])
		mocks.invoice.update.mockResolvedValue({ ...invoiceDraft(), recurringId: 1 })
		mocks.invoice.commit.mockResolvedValue({ ...committedInvoice(), recurringId: 1 })
		const wrapper = await mountEditor({ id: '3' })
		expect(wrapper.find('[data-test="automation-failure"]').html()).toContain('Schreibe die Rechnung von Hand fest')

		await button(wrapper, 'Festschreiben').trigger('click')
		await flushPromises()
		await wrapper.find('.stub-confirm-action').trigger('click')
		await flushPromises()

		expect(wrapper.find('[data-test="automation-failure"]').html()).toContain('Bitte sende sie von Hand')
	})

	it('zeigt nach dem Versand von Hand keinen Fehler mehr', async () => {
		mocks.route.name = 'invoice-detail'
		mocks.invoice.get.mockResolvedValue({ ...committedInvoice(), recurringId: 1 })
		mocks.recurring.runs.mockResolvedValue([run({ invoiceId: 3, status: 'send_failed', openFailure: 'send_failed' })])
		const wrapper = await mountEditor({ id: '3' })

		wrapper.findComponent({ name: 'SendInvoiceDialog' }).vm.$emit('send', { to: 'a@example.test', subject: 'x', body: 'y' })
		await flushPromises()

		expect(wrapper.find('[data-test="automation-failure"]').exists()).toBe(false)
	})

	it('speichert Modus und Mailtext und belegt sie wie im Versanddialog vor', async () => {
		mocks.recurring.get.mockResolvedValue({ ...series(), template: { ...template(), greeting: 'Guten Tag,', extraText: 'Viele Grüße' } })
		const wrapper = await mountEditor()

		await wrapper.find('[data-test="recurring-mode"]').setValue('commit_send')
		await button(wrapper, 'Speichern').trigger('click')
		await flushPromises()

		expect(mocks.recurring.update).toHaveBeenCalledWith(1, expect.objectContaining({
			mode: 'commit_send',
mailSubject: 'Rechnung {rechnungsnummer}',
mailBody: 'Guten Tag,\n\nViele Grüße',
		}))
	})

	it('verwaltet die Anhänge der Serie unter ihrer eigenen ID, bei beendeten nur lesend', async () => {
		const wrapper = await mountEditor()
		expect(wrapper.findComponent({ name: 'DocumentAttachments' }).props()).toMatchObject({ kind: 'recurring', documentId: 1, readonly: false })

		mocks.recurring.get.mockResolvedValue({ ...series(), status: 'ended' })
		expect((await mountEditor()).findComponent({ name: 'DocumentAttachments' }).props('readonly')).toBe(true)
	})

	describe('Aufträge und Abschläge', () => {
		const orderDetail = () => ({ ...invoiceDraft(), id: 7, invoiceType: 'order', orderTitle: 'Dachausbau', discountTerms: '2 %', roundingAdjustmentCents: 5 })
		const advance = () => ({ ...invoiceDraft(), billingKind: 'partial', orderId: 7, orderTitle: 'Dachausbau', discountTerms: null })

		it('legt einen Auftrag mit Bezeichnung an und öffnet ihn ohne Rückfrage', async () => {
			mocks.route.name = 'order-new'
			mocks.orders.create.mockResolvedValue(orderDetail())
			const wrapper = await mountEditor({})
			expect(wrapper.text()).not.toContain('Skonto')
			expect(wrapper.text()).not.toContain('Rundungsausgleich')
			expect(button(wrapper, 'Festschreiben')).toBeUndefined()

			await wrapper.find('[data-test="order-title"]').setValue(' Dachausbau ')
			await button(wrapper, 'Speichern').trigger('click')
			await flushPromises()

			const input = mocks.orders.create.mock.calls[0][0]
			expect(input.orderTitle).toBe('Dachausbau')
			expect(input).not.toHaveProperty('discountTerms')
			expect(input).not.toHaveProperty('roundingAdjustmentCents')
			expect(mocks.invoice.create).not.toHaveBeenCalled()
			expect(mocks.push).toHaveBeenCalledWith({ name: 'order-detail', params: { id: '7' } })
			expect(mocks.routeLeave?.({ fullPath: '/orders/7' })).toBe(true)
		})

		it('bearbeitet einen Auftrag auch ohne WerkPlus, legt aber keinen neuen an', async () => {
			mocks.progressEnabled.value = false
			mocks.route.name = 'order-edit'
			mocks.orders.get.mockResolvedValue(orderDetail())
			mocks.orders.update.mockResolvedValue(orderDetail())
			const wrapper = await mountEditor({ id: '7' })
			await button(wrapper, 'Speichern').trigger('click')
			await flushPromises()
			expect(mocks.orders.update).toHaveBeenCalledWith(7, expect.objectContaining({ orderTitle: 'Dachausbau' }))

			mocks.route.name = 'order-new'
			const blank = await mountEditor({})
			expect(blank.find('.stub-unlock').exists()).toBe(true)
			expect(button(blank, 'Speichern')).toBeUndefined()
		})

		it('sperrt bei einem Abschlag, was der Auftrag vorgibt, und sendet es nicht mit', async () => {
			mocks.route.name = 'invoice-detail'
			mocks.invoice.get.mockResolvedValue(advance())
			mocks.invoice.update.mockResolvedValue(advance())
			const wrapper = await mountEditor({ id: '3' })

			expect(wrapper.findComponent({ name: 'InvoiceItemsTable' }).props('readonly')).toBe(true)
			expect(wrapper.find('.stub-customer').exists()).toBe(false)
			expect(wrapper.text()).not.toContain('Skonto')
			expect(wrapper.text()).toContain('Auftrag „Dachausbau“')
			await button(wrapper, 'Speichern').trigger('click')
			await flushPromises()

			const input = mocks.invoice.update.mock.calls[0][1]
			for (const field of ['items', 'customerId', 'specialTaxCase', 'taxExemptionReason', 'roundingAdjustmentCents', 'discountTerms']) {
				expect(input).not.toHaveProperty(field)
			}
			expect(input).toHaveProperty('greeting')
			expect(mocks.routeLeave?.({ fullPath: '/invoices' })).toBe(true)
		})

		it.each([
			['gefüllt', { recipientName: 'Muster GmbH', recipientVatId: 'DE123456789', recipientCountry: 'DE' }, true],
			['leer', { recipientName: null, recipientVatId: null, recipientCountry: null }, false],
		])('sperrt am Abschlag den Empfänger des Auftrags, wenn er %s ist: %s', async (_name, recipient, locked) => {
			mocks.route.name = 'invoice-detail'
			mocks.invoice.get.mockResolvedValue({ ...advance(), ...recipient })
			const wrapper = await mountEditor({ id: '3' })
			const field = (label: string) => wrapper.findAll('label.rw-field').find(l => l.text().startsWith(label))!.find('input').element
			expect(field('Name').readOnly).toBe(locked)
			expect(field('USt-IdNr.').readOnly).toBe(locked)
			expect(wrapper.findComponent({ name: 'CountrySelect' }).props('disabled')).toBe(locked)
		})

		it('behält die Besteuerung eines Auftrags, zu dem es Rechnungen gibt', async () => {
			mocks.route.name = 'order-edit'
			const small = async (order: object) => {
				mocks.orders.get.mockResolvedValue({ ...orderDetail(), smallBusiness: true, ...order })
				return (await mountEditor({ id: '7' })).findComponent({ name: 'InvoiceItemsTable' }).props('smallBusiness')
			}
			expect(await small({ invoices: [{ status: 'committed' }] })).toBe(true)
			expect(await small({ invoices: [{ status: 'cancelled' }] })).toBe(false)

			mocks.route.name = 'invoice-detail'
			mocks.invoice.get.mockResolvedValue({ ...advance(), smallBusiness: true })
			const draft = await mountEditor({ id: '3' })
			expect(draft.findComponent({ name: 'InvoiceItemsTable' }).props('smallBusiness')).toBe(true)
		})

		it.each([
			['Abschlag', 'invoice-detail', { billingKind: 'partial', orderId: 7 }],
			['Auftrag mit Rechnungen', 'order-edit', { invoiceType: 'order', orderTitle: 'Dachausbau', invoices: [{ status: 'draft' }] }],
			['festgeschriebene Rechnung', 'invoice-detail', { status: 'committed' }],
			['stornierte Rechnung', 'invoice-detail', { status: 'cancelled' }],
		])('rechnet mit der gespeicherten Besteuerung statt mit der heutigen Einstellung: %s', async (_name, route, doc) => {
			const item = { ...invoiceDraft().items[0], unitPriceE4: 10000000, quantity: '1.000', taxRateBp: 1900 }
			mocks.route.name = route
			mocks.settings.settings.smallBusiness = true
			const detail = { ...invoiceDraft(), items: [item], ...doc, smallBusiness: false }
			mocks.invoice.get.mockResolvedValue(detail)
			mocks.orders.get.mockResolvedValue(detail)
			try {
				const wrapper = await mountEditor({ id: '3' })
				expect(wrapper.findComponent({ name: 'InvoiceItemsTable' }).props('smallBusiness')).toBe(false)
				expect(wrapper.find('.rw-totals').text()).toMatch(/1[.,]190[.,]00/)
			} finally {
				mocks.settings.settings.smallBusiness = false
			}
		})

		it('nimmt für einen gewöhnlichen Entwurf die heutige Einstellung', async () => {
			mocks.route.name = 'invoice-detail'
			mocks.settings.settings.smallBusiness = true
			mocks.invoice.get.mockResolvedValue({ ...invoiceDraft(), smallBusiness: false })
			try {
				const wrapper = await mountEditor({ id: '3' })
				expect(wrapper.findComponent({ name: 'InvoiceItemsTable' }).props('smallBusiness')).toBe(true)
			} finally {
				mocks.settings.settings.smallBusiness = false
			}
		})

		it('lässt einen gewöhnlichen Entwurf auch ohne WerkPlus festschreiben', async () => {
			mocks.progressEnabled.value = false
			mocks.route.name = 'invoice-detail'
			mocks.invoice.get.mockResolvedValue(invoiceDraft())
			const wrapper = await mountEditor({ id: '3' })
			expect(button(wrapper, 'Festschreiben').attributes('disabled')).toBeUndefined()
		})

		it.each([[true, 'draft', false], [false, 'draft', true], [false, 'committed', false]])('sperrt das Festschreiben eines Abschlags nur ohne WerkPlus (%s, %s)', async (enabled, status, locked) => {
			mocks.progressEnabled.value = enabled
			mocks.route.name = 'invoice-detail'
			mocks.invoice.get.mockResolvedValue({ ...advance(), status })
			const wrapper = await mountEditor({ id: '3' })
			expect(wrapper.find('.stub-unlock').exists()).toBe(locked)
			if (status === 'draft') {
				expect(button(wrapper, 'Festschreiben').attributes('disabled') !== undefined).toBe(locked)
			}
		})

		describe('Schlussrechnung', () => {
			const line = (over = {}) => ({ ...invoiceDraft().items[0], name: 'Dachausbau', quantity: '1.000', unitPriceE4: 100000000, taxRateBp: 1900, lineTotalCents: 1000000, advanceInvoiceId: null, ...over })
			const deduction = line({ id: 99, name: 'Abzüglich Abschlagsrechnung RE-41', quantity: '-1.000', unitPriceE4: 30000000, lineTotalCents: -300000, advanceInvoiceId: 4 })
			const final = (over = {}) => ({ ...advance(), billingKind: 'final', items: [line(), deduction], ...over })
			const order = (invoices: object[]) => ({ ...orderDetail(), invoices })
			const paid = { id: 4, billingKind: 'partial', status: 'committed', paymentStatus: 'paid', number: 'RE-41' }

			async function open(doc: object, invoices: object[] = [paid]) {
				mocks.route.name = 'invoice-detail'
				mocks.invoice.get.mockResolvedValue(doc)
				mocks.orders.get.mockResolvedValue(order(invoices))
				return mountEditor({ id: '3' })
			}

			it('zeigt die Abzüge gesperrt, rechnet sie ein und sendet sie nicht mit', async () => {
				const wrapper = await open(final())
				expect(wrapper.findComponent({ name: 'InvoiceItemsTable' }).props('items') as object[]).toHaveLength(1)
				expect(wrapper.find('[data-test="deductions"]').text()).toContain('RE-41')
				expect(wrapper.find('.rw-totals').text()).toMatch(/8[.,]330[.,]00/)

				await wrapper.find('textarea').setValue('Hallo')
				await button(wrapper, 'Speichern').trigger('click')
				await flushPromises()
				const input = mocks.invoice.update.mock.calls[0][1]
				expect(input.items).toHaveLength(1)
				expect(input).not.toHaveProperty('customerId')
				expect(input).not.toHaveProperty('specialTaxCase')
				expect(input).not.toHaveProperty('taxExemptionReason')
				expect(input).toHaveProperty('discountTerms')
			})

			it.each([
				['bezahlt', [paid], false, ''],
				['storniert', [{ ...paid, status: 'cancelled', paymentStatus: null }], false, ''],
				['offen', [{ ...paid, paymentStatus: 'overdue' }], true, 'RE-41'],
				['im Entwurf', [{ ...paid, status: 'draft', paymentStatus: null, number: null }], true, 'Entwurf'],
			])('sperrt das Festschreiben, solange ein Abschlag offen ist: %s', async (_name, invoices, blocked, hint) => {
				const wrapper = await open(final(), invoices)
				expect(button(wrapper, 'Festschreiben').attributes('disabled') !== undefined).toBe(blocked)
				expect(wrapper.find('[data-test="open-advances"]').exists()).toBe(blocked)
				if (blocked) {
					expect(wrapper.find('[data-test="open-advances"]').text()).toContain(hint)
				}
			})

			it('sperrt das Festschreiben, wenn die Abschläge höher sind als die Endsumme', async () => {
				const wrapper = await open(final({ items: [line({ unitPriceE4: 10000000 }), deduction] }))
				expect(button(wrapper, 'Festschreiben').attributes('disabled')).toBeDefined()
				expect(wrapper.text()).toContain('höher als die Endsumme')
			})

			it('trägt den Hinweis auf offene Abschläge nicht in eine neue Rechnung', async () => {
				const wrapper = await open(final(), [{ ...paid, paymentStatus: 'unpaid' }])
				expect(wrapper.find('[data-test="open-advances"]').exists()).toBe(true)
				mocks.route.name = 'invoice-new'
				await wrapper.setProps({ id: undefined })
				await flushPromises()
				expect(wrapper.find('[data-test="open-advances"]').exists()).toBe(false)
			})

			it('nennt den Rundungsausgleich, wenn nur er den Rest unter null zieht', async () => {
				const wrapper = await open(final({ roundingAdjustmentCents: -5, items: [line({ unitPriceE4: 30000000 }), deduction] }))
				expect(button(wrapper, 'Festschreiben').attributes('disabled')).toBeDefined()
				expect(wrapper.text()).toContain('Der Rundungsausgleich ist höher als der Rest')
			})

			it('lässt sich auch bearbeiten, wenn der Auftrag nicht geladen werden kann', async () => {
				mocks.route.name = 'invoice-detail'
				mocks.invoice.get.mockResolvedValue(final())
				mocks.orders.get.mockRejectedValue(new Error('offline'))
				const wrapper = await mountEditor({ id: '3' })
				expect(button(wrapper, 'Festschreiben').attributes('disabled')).toBeUndefined()
			})

			it('zeigt am Storno die Abzüge als gewöhnliche Zeilen', async () => {
				const wrapper = await open(final({ billingKind: null, orderId: null, invoiceType: 'cancellation', status: 'committed' }))
				expect(wrapper.findComponent({ name: 'InvoiceItemsTable' }).props('items') as object[]).toHaveLength(2)
				expect(wrapper.find('[data-test="deductions"]').exists()).toBe(false)
			})
		})

		it('macht aus einem Angebot einen Auftrag', async () => {
			mocks.route.name = 'quote-detail'
			mocks.quote.get.mockResolvedValue(committedQuote())
			mocks.orders.create.mockResolvedValue(orderDetail())
			const wrapper = await mountEditor({ id: '4' })
			await wrapper.find('[data-test="quote-order"]').trigger('click')
			await wrapper.find('[data-test="quote-order-title"]').setValue('Dachausbau')
			await wrapper.find('.stub-confirm-action').trigger('click')
			await flushPromises()

			expect(mocks.orders.create).toHaveBeenCalledWith({ quoteId: 4, orderTitle: 'Dachausbau' })
			expect(mocks.push).toHaveBeenCalledWith({ name: 'order-detail', params: { id: '7' } })
		})

		it('bietet den Auftrag am Angebot ohne WerkPlus nicht an', async () => {
			mocks.progressEnabled.value = false
			mocks.route.name = 'quote-detail'
			mocks.quote.get.mockResolvedValue(committedQuote())
			expect((await mountEditor({ id: '4' })).find('[data-test="quote-order"]').exists()).toBe(false)
		})
	})
})
