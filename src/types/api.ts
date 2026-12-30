/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

export interface ApiError {
	status: number
	message: string
	code?: string
	/** Grenze des freien Umfangs; die Oberflaeche bietet „Mit WerkPlus freischalten“ an. */
	werkplusLimit?: boolean
}

/** UN/ECE Rec. 20 unit codes used in EN16931. Labels are translated at render time. */
export const UNIT_CODES = ['C62', 'HUR', 'DAY', 'MON', 'KGM', 'LS', 'KWH', 'LTR', 'MTR', 'KMT', 'MTK', 'GRM', 'TNE'] as const
export type UnitCode = typeof UNIT_CODES[number]

export const UNIT_CODE_LABELS: Record<UnitCode, string> = {
	C62: 'Stück',
	HUR: 'Stunde',
	DAY: 'Tag',
	MON: 'Monat',
	KGM: 'kg',
	LS: 'Pauschal',
	KWH: 'kWh',
	LTR: 'Liter',
	MTR: 'Meter',
	KMT: 'Kilometer',
	MTK: 'm²',
	GRM: 'Gramm',
	TNE: 'Tonne',
}

/** Tax rates in basis points (19 % = 1900). */
export const TAX_RATES_BP = [1900, 700, 0] as const

/** One configured tax rate: basis points plus optional label for the tax row. */
export interface TaxRateOption {
	rateBp: number
	label: string | null
}

export interface Product {
	id: number
	name: string
	description: string | null
	defaultUnitCode: UnitCode
	/** Optional free-text unit name; XML uses C62 when set (#153). */
	defaultUnitLabel: string | null
	/** Default unit net price in ten-thousandths of a euro (1/10000 €, 4 decimals, #147). */
	defaultPriceE4: number
	defaultTaxRateBp: number
	createdAt: string | null
	updatedAt: string | null
}

/** Default §19 UStG hint; mirrors ZugferdService::SMALL_BUSINESS_NOTE_DEFAULT (#141). */
export const SMALL_BUSINESS_NOTE_DEFAULT = 'Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.'

/** Text snippet catalog (#126/#141): reusable opening / closing texts per doc type. */
export type SnippetDocType = 'invoice' | 'quote'
export type SnippetSlot = 'opening' | 'closing'

export const SNIPPET_DOC_TYPE_LABELS: Record<SnippetDocType, string> = {
	invoice: 'Rechnung',
	quote: 'Angebot',
}
export const SNIPPET_SLOT_LABELS: Record<SnippetSlot, string> = {
	opening: 'Anrede & Einleitung',
	closing: 'Schlusstext',
}

export interface TextSnippet {
	id: number
	docType: SnippetDocType
	slot: SnippetSlot
	label: string
	content: string | null
	isDefault: boolean
	sortOrder: number
	createdAt: string | null
	updatedAt: string | null
}

export interface Customer {
	id: number
	customerNumber: string
	name: string
	vatId: string | null
	supplierNumber: string | null
	/** Freie Zeile zwischen Firmenname und Straße, etwa „z. Hd. ..." (#304). */
	addressAddition: string | null
	address: string | null
	postalCode: string | null
	city: string | null
	country: string | null
	contactPerson: string | null
	phone: string | null
	email: string | null
	bankAccountHolder: string | null
	iban: string | null
	bic: string | null
	bankName: string | null
	defaultPaymentTermDays: number | null
	defaultTaxRateBp: number | null
	note: string | null
	createdAt: string | null
	updatedAt: string | null
}

export type InvoiceStatus = 'draft' | 'committed' | 'cancelled'
export type InvoiceType = 'invoice' | 'cancellation' | 'quote' | 'recurring_template' | 'order'
/** Derived payment status (#117); null for drafts and cancellation documents. */
export type PaymentStatus = 'unpaid' | 'overdue' | 'paid'
/** Derived quote status (#111); null for non-quote documents. */
export type QuoteStatus = 'draft' | 'open' | 'expired' | 'accepted' | 'rejected' | 'converted' | 'superseded'

export const INVOICE_STATUS_LABELS: Record<InvoiceStatus, string> = {
	draft: 'Entwurf',
	committed: 'Festgeschrieben',
	cancelled: 'Storniert',
}

export const INVOICE_TYPE_LABELS: Record<InvoiceType, string> = {
	invoice: 'Rechnung',
	cancellation: 'Storno',
	quote: 'Angebot',
	recurring_template: 'Serienvorlage',
	order: 'Auftrag',
}

export const QUOTE_STATUS_LABELS: Record<QuoteStatus, string> = {
	draft: 'Entwurf',
	open: 'Offen',
	expired: 'Abgelaufen',
	accepted: 'Angenommen',
	rejected: 'Abgelehnt',
	converted: 'Übernommen',
	superseded: 'Revidiert',
}

export interface TaxBreakdownRow {
	rateBp: number
	netCents: number
	taxCents: number
}

export interface InvoiceItem {
	id: number
	invoiceId: number
	productId: number | null
	name: string
	description: string | null
	quantity: string
	unitCode: UnitCode
	/** Optional free-text unit name; XML uses C62 when set (#153). */
	unitLabel: string | null
	/** Unit net price in ten-thousandths of a euro (1/10000 €, 4 decimals, #147). */
	unitPriceE4: number
	taxRateBp: number
	lineTotalCents: number
	sortOrder: number
	/** Set on the lines of a final invoice that deduct an advance. */
	advanceInvoiceId?: number | null
}

export interface Invoice {
	id: number
	companyId?: number | null
	number: string | null
	status: InvoiceStatus
	invoiceType: InvoiceType
	smallBusiness?: boolean
	recipientName: string | null
	recipientContactId: string | null
	customerId: number | null
	/** Beim Festschreiben eingefrorener Adresszusatz (#304). */
	recipientAddressAddition: string | null
	recipientAddress: string | null
	recipientPostalCode: string | null
	recipientCity: string | null
	recipientCountry: string | null
	recipientEmail: string | null
	recipientVatId: string | null
	supplierNumber: string | null
	recipientCustomerNumber: string | null
	recipientContactPerson: string | null
	recipientPhone: string | null
	sellerContactPerson: string | null
	sellerContactPhone: string | null
	sellerContactEmail: string | null
	issueDate: string | null
	performanceDate: string | null
	performancePeriodStart: string | null
	performancePeriodEnd: string | null
	referenceNumber: string | null
	orderNumber: string | null
	buyerReference: string | null
	contractNumber: string | null
	projectReference: string | null
	relatedInvoiceId: number | null
	/** Number of the original invoice a storno/credit note refers to. */
	relatedNumber: string | null
	subtotalCents: number
	totalCents: number
	roundingAdjustmentCents: number
	taxBreakdown: TaxBreakdownRow[]
	specialTaxCase: string | null
	taxExemptionReason: string | null
	greeting: string | null
	extraText: string | null
	/** Plain-text notes shown on the invoice and exported as BT-22. */
	notes: string[]
	paymentTermDays: number | null
	dueDate: string | null
	discountTerms: string | null
	/** Zahlungsart; Altbestand ohne Angabe kommt als 'transfer'. */
	paymentMethod: PaymentMethod
	mandateId: number | null
	/** Nur bei Lastschrift: eingefrorene Angaben, IBAN nur gekürzt. */
	directDebit: DirectDebitInfo | null
	datevStatus: string | null
	datevStatusAt: string | null
	committedAt: string | null
	/** When the document was frozen (#181); null = it is still rendered on every access. */
	documentFrozenAt: string | null
	/** True if the frozen document was regenerated later, not created at commit time (#181). */
	documentBackfilled: boolean
	/** Payment date (#117); set = paid, null = open. */
	paidAt: string | null
	/** Derived payment status; null for drafts and cancellation documents. */
	paymentStatus: PaymentStatus | null
	/** Quote validity date ("gültig bis", #111); quotes only. */
	validUntil: string | null
	/** Freibleibend/unverbindlich flag (§145 BGB, #111); quotes only. */
	offerFreeform: boolean
	/** Link from a converted invoice or a revision back to its source quote (#111). */
	relatedQuoteId: number | null
	/** Number of the source quote (revision source / convert source); detail responses only. */
	relatedQuoteNumber?: string | null
	/** Derived quote status (#111); null for non-quote documents. */
	quoteStatus: QuoteStatus | null
	/** Series whose run produced this invoice; null for standalone documents. */
	recurringId: number | null
	/** Order this advance or final invoice belongs to. */
	orderId: number | null
	orderTitle: string | null
	billingKind: 'partial' | 'final' | null
	/** Money received for a paid advance; null when it was paid in full. */
	receivedCents: number | null
	createdAt: string | null
	updatedAt: string | null
}

/** Detail response from GET /invoices/{id}: header fields plus line items. */
export interface InvoiceDetail extends Invoice {
	items: InvoiceItem[]
	/** Nur in Antworten auf Anlegen, Ändern und Duplizieren, z. B. PAYMENT_TERM_BELOW_PRENOTICE. */
	warnings?: string[]
}

/** An agreed job; the figures cover its advance invoices, net. */
export interface Order extends Invoice {
	orderStatus: 'running' | 'settled'
	invoicedNetCents: number
	draftNetCents: number
	receivedNetCents: number
	remainingNetCents: number
	/** Whole job net once the final invoice is committed, otherwise null. */
	finalNetCents: number | null
	/** An advance was committed at some time, so the order can be finished without WerkPlus. */
	started: boolean
}

export interface OrderDetail extends Order {
	items: InvoiceItem[]
	invoices: Invoice[]
	warnings?: string[]
}

/** Seller-contact defaults for the current user (from their Nextcloud account). */
export interface MeContactDefaults {
	person: string
	phone: string
	email: string
}

/** Eintrag der Laenderauswahl (#167): ISO-3166-1-alpha-2-Code plus Anzeigename. */
export interface Country {
	code: string
	label: string
}

export interface ContactMatch {
	name: string
	email: string
	phone: string
	address: string
	postalCode: string
	city: string
	country: string
}

export type LogoPosition = 'left' | 'center' | 'right'

export const INFO_FIELDS = ['customerNumber', 'contactPerson', 'orderNumber', 'referenceNumber', 'buyerReference', 'contractNumber', 'projectReference', 'supplierNumber'] as const
export type InfoField = typeof INFO_FIELDS[number]

export type PaymentMethod = 'transfer' | 'sepa_dd' | 'cash'

export interface DirectDebitInfo {
	mandateReference: string | null
	ibanMasked: string | null
	creditorId: string | null
	scheme: 'CORE' | 'B2B' | null
	/** Stand des Einzugs; null heißt: noch in keiner Sammeldatei. */
	status?: 'scheduled' | 'submitted' | 'returned' | null
}

export interface Settings {
	id: number
	companyName: string | null
	companyAddress: string | null
	vatId: string | null
	taxNumber: string | null
	registerNumber: string | null
	timezone: string | null
	iban: string | null
	bic: string | null
	bankName: string | null
	accountHolder: string | null
	contactPerson: string | null
	contactPhone: string | null
	contactEmail: string | null
	logoFileId: number | null
	accentColor: string | null
	/** Pflichtangaben für den Fuß der Rechnung (§ 35a GmbHG, § 80 AktG). */
	management: string | null
	registeredOffice: string | null
	registerCourt: string | null
	website: string | null
	footerText: string | null
	logoPosition: LogoPosition
	/** Infoblock-Felder, die nicht auf der Rechnung erscheinen. */
	infoHidden: InfoField[]
	numberFormat: string
	numberCounter: number
	numberCounterYear: number | null
	numberResetMode: 'yearly' | 'continuous'
	/** Independent quote number circle (#111). */
	quoteNumberFormat: string
	quoteNumberCounter: number
	quoteNumberCounterYear: number | null
	quoteNumberResetMode: 'yearly' | 'continuous'
	fileNameFormat: string
	archiveEnabled: boolean
	archiveFolderId: number | null
	archiveSubfolder: string | null
	archiveFolderPath?: string | null
	timezones?: string[]
	/** Heutiger Kalendertag (Y-m-d) in der Zeitzone der Firma. */
	today?: string
	girocodeEnabled: boolean
	smallBusiness: boolean
	/** Configurable §19 UStG hint printed on invoices; null = use default wording (#141). */
	smallBusinessNote: string | null
	exemptDomesticReasonDefault: string | null
	taxRates: TaxRateOption[]
	defaultTaxRateBp: number
	/** Global default payment term in days, pre-fills new invoices (#117). */
	defaultPaymentTermDays: number | null
	datevUploadMail: string | null
	datevAutoSend: boolean
	smtpFromName: string | null
	smtpFromEmail: string | null
	smtpHost: string | null
	smtpPort: number | null
	smtpSecurity: string
	smtpUser: string | null
	smtpPasswordSet: boolean
	imapHost: string | null
	imapPort: number | null
	imapSecurity: string
	imapUser: string | null
	imapPasswordSet: boolean
	imapCleanup: boolean
	greetingDefault: string | null
	introDefault: string | null
	closingDefault: string | null
	/** Nur mit der WerkPlus-Freischaltung sepa_export vorhanden. */
	sepaCreditorId?: string | null
	sepaPrenoticeDays?: number
	sepaLeadDays?: number
}

/** „Was ist neu?"-Fenster (#308) — ein Eintrag, bereits in Nutzersprache. */
export interface WhatsNewEntry {
	title: string
	text: string
	/** Name aus der Symbolliste des Dialogs; unbekannt oder leer = Stern. */
	icon: string
	/** Wo die Neuerung sitzt, etwa „Kunden". Leer = keine Fundort-Zeile. */
	where: string
	/** Stelle ist adminpflichtig; der Dialog schreibt es dazu. */
	adminOnly: boolean
	/** WerkPlus-Feature: Badge und Link auf die Funktionen-Seite. */
	plus: boolean
}

/** Antwort von `GET /whatsnew`. Leere Liste heisst: kein Fenster. */
export interface WhatsNewPayload {
	version: string
	entries: WhatsNewEntry[]
}

/** Eine Version mit ihren Neuerungen. */
export type WhatsNewGroup = WhatsNewPayload

/** Antwort von `GET /whatsnew/all`, neueste Version zuerst. */
export interface WhatsNewArchive {
	versions: WhatsNewGroup[]
}

// --- Umsatzbericht -------------------------------------------------------

/** Nach Rechnungsdatum (Soll) oder nach Zahlungseingang (Ist / EÜR). */
export type ReportBasis = 'issue' | 'payment'

export interface ReportRow {
	id: number
	number: string | null
	invoiceType: InvoiceType
	billingKind: 'partial' | 'final' | null
	status: InvoiceStatus
	recipientName: string | null
	/** Das Datum, nach dem der Beleg in den Zeitraum fällt (Y-m-d). */
	date: string
	issueDate: string | null
	paidAt: string | null
	taxCategory: string
	/** Steuerfreier Fall im Klartext, leer bei Regelbesteuerung. */
	taxLabel: string
	netCents: number
	taxCents: number
	grossCents: number
}

export interface ReportSums {
	count: number
	netCents: number
	taxCents: number
	grossCents: number
}

export interface ReportTaxGroup {
	category: string
	rateBp: number | null
	label: string
	netCents: number
	taxCents: number
}

/** Antwort von `GET /reports`. */
export interface Report {
	from: string
	to: string
	basis: ReportBasis
	rows: ReportRow[]
	totals: ReportSums
	taxGroups: ReportTaxGroup[]
	/** Zwischensummen je Kalendermonat ("2026-03"), aufsteigend. */
	months: (ReportSums & { month: string })[]
}

/** Ergebnis der Vorprüfung einer E-Rechnung. */
export interface EInvoiceFinding {
	rule: string | null
	message: string
	/** Betroffene Geschäftsbegriffe der EN 16931, z. B. BT-1 oder BG-23. */
	fields: string[]
}

export interface EInvoiceParty {
	name: string | null
	tradingName: string | null
	id: string | null
	legalId: string | null
	vatId: string | null
	taxNumber: string | null
	electronicAddress: string | null
	street: string | null
	addressLine2: string | null
	postalCode: string | null
	city: string | null
	country: string | null
	contactName: string | null
	contactPhone: string | null
	contactEmail: string | null
	hasAddress: boolean
}

export interface EInvoiceLine {
	id: string | null
	note: string | null
	/** EXTENDED: DETAIL oder INFORMATION zählen nicht zur Summe. */
	lineStatus: string | null
	name: string | null
	/** Dezimalzahl als Text, wie in der E-Rechnung. */
	quantity: string | null
	unitCode: string | null
	netPrice: string | null
	netAmountCents: number | null
	vatCategory: string | null
	vatRateBp: number | null
}

export interface EInvoiceVatEntry {
	category: string | null
	rateBp: number | null
	basisCents: number | null
	taxCents: number | null
	exemptionReason: string | null
	exemptionCode: string | null
}

export interface EInvoiceAllowanceCharge {
	charge: boolean
	amountCents: number | null
	reason: string | null
	vatCategory: string | null
	vatRateBp: number | null
}

export interface EInvoiceData {
	document: {
		specificationId: string | null
		number: string | null
		typeCode: string | null
		issueDate: string | null
		dueDate: string | null
		currency: string | null
		buyerReference: string | null
		orderReference: string | null
		contractReference: string | null
		precedingInvoice: string | null
		notes: string[]
		paymentTerms: string | null
		deliveryDate: string | null
		periodStart: string | null
		periodEnd: string | null
	}
	seller: EInvoiceParty
	buyer: EInvoiceParty
	payment: {
		meansCode: string | null
		remittanceInformation: string | null
		iban: string | null
		accountName: string | null
		bic: string | null
		mandateReference: string | null
		creditorId: string | null
		debitedAccount: string | null
	}
	totals: {
		lineTotalCents: number | null
		allowanceTotalCents: number | null
		chargeTotalCents: number | null
		taxBasisTotalCents: number | null
		taxTotalCents: number | null
		grandTotalCents: number | null
		prepaidCents: number | null
		roundingCents: number | null
		duePayableCents: number | null
	}
	vatBreakdown: EInvoiceVatEntry[]
	allowancesCharges: EInvoiceAllowanceCharge[]
	lines: EInvoiceLine[]
}

export interface EInvoiceReport {
	valid: boolean
	format: 'pdf' | 'xml'
	syntax: 'CII' | 'UBL'
	profile: { id: string | null, kind: string, label: string }
	errors: EInvoiceFinding[]
	warnings: EInvoiceFinding[]
	invoice: EInvoiceData
	fileName: string
}
