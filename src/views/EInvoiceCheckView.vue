<template>
	<div class="rw-view">
		<div class="rw-view__head">
			<h2>{{ t('rechnungswerk', 'E-Rechnung prüfen') }}</h2>
		</div>

		<section class="rw-section">
			<h3>{{ t('rechnungswerk', 'Datei') }}</h3>
			<p class="rw-hint">
				{{ t('rechnungswerk', 'Prüfe eine erhaltene oder eigene E-Rechnung: ZUGFeRD- bzw. Factur-X-PDF oder XRechnung als XML (CII oder UBL). Die Datei wird nur geprüft und nicht gespeichert.') }}
			</p>
			<div :class="['rw-einv-drop', { 'rw-einv-drop--active': dragging }]"
				data-test="drop"
				@dragover.prevent="dragging = true"
				@dragleave.prevent="dragging = false"
				@drop.prevent="onDrop">
				<FileUploadOutlineIcon :size="20" />
				<span>{{ t('rechnungswerk', 'Datei hierher ziehen oder') }}</span>
				<NcButton :disabled="loading" @click="pickFile">
					{{ t('rechnungswerk', 'Datei auswählen') }}
				</NcButton>
				<input ref="fileInput"
					class="rw-einv-file"
					type="file"
					accept=".pdf,.xml,application/pdf,application/xml,text/xml"
					:aria-label="t('rechnungswerk', 'Datei auswählen')"
					@change="onFileChange">
			</div>
		</section>

		<NcLoadingIcon v-if="loading" :size="44" class="rw-einv-loading" />
		<NcNoteCard v-if="error" type="error" :text="error" />

		<template v-if="report && !loading">
			<NcNoteCard :type="report.valid ? 'success' : 'error'" :heading="verdictHeading" :text="verdictText" />

			<section class="rw-section" data-test="findings">
				<h3>{{ t('rechnungswerk', 'Prüfergebnis') }}</h3>
				<p v-if="report.errors.length === 0 && report.warnings.length === 0" class="rw-hint">
					{{ t('rechnungswerk', 'Keine Fehler und keine Hinweise.') }}
				</p>
				<ul class="rw-einv-findings">
					<li v-for="(f, i) in report.errors" :key="`e${i}`" class="rw-einv-finding rw-einv-finding--error">
						<AlertCircleOutlineIcon :size="18" />
						<span v-if="f.rule" class="rw-einv-rule">{{ f.rule }}</span>
						<span>{{ f.message }}</span>
					</li>
					<li v-for="(f, i) in report.warnings" :key="`w${i}`" class="rw-einv-finding rw-einv-finding--warning">
						<AlertOutlineIcon :size="18" />
						<span v-if="f.rule" class="rw-einv-rule">{{ f.rule }}</span>
						<span>{{ f.message }}</span>
					</li>
				</ul>
				<p class="rw-hint">
					{{ t('rechnungswerk', 'Vorprüfung nach EN 16931 und XRechnung (Pflichtangaben, Rechenregeln, Umsatzsteuer, Schema). Verbindlich ist die Prüfung mit dem KoSIT-Validator.') }}
				</p>
			</section>

			<section class="rw-section">
				<h3>{{ t('rechnungswerk', 'Dokument') }}</h3>
				<dl class="rw-einv-facts">
					<template v-for="row in documentRows" :key="row.label">
						<dt :class="{ 'rw-einv-flag': flagged(row.terms) }">
							{{ row.label }}<span v-if="row.terms" class="rw-einv-term">{{ row.terms }}</span>
						</dt>
						<dd>{{ row.value }}</dd>
					</template>
				</dl>
			</section>

			<div class="rw-einv-parties">
				<section v-for="party in parties" :key="party.title" class="rw-section">
					<h3>{{ party.title }}</h3>
					<dl class="rw-einv-facts">
						<template v-for="row in party.rows" :key="row.label">
							<dt :class="{ 'rw-einv-flag': flagged(row.terms) }">
								{{ row.label }}<span v-if="row.terms" class="rw-einv-term">{{ row.terms }}</span>
							</dt>
							<dd>{{ row.value }}</dd>
						</template>
					</dl>
				</section>
			</div>

			<section class="rw-section">
				<h3>{{ t('rechnungswerk', 'Zahlung') }}</h3>
				<dl class="rw-einv-facts">
					<template v-for="row in paymentRows" :key="row.label">
						<dt :class="{ 'rw-einv-flag': flagged(row.terms) }">
							{{ row.label }}<span v-if="row.terms" class="rw-einv-term">{{ row.terms }}</span>
						</dt>
						<dd>{{ row.value }}</dd>
					</template>
				</dl>
			</section>

			<section class="rw-section" data-test="lines">
				<h3>{{ t('rechnungswerk', 'Positionen') }}</h3>
				<p v-if="report.invoice.lines.length === 0" class="rw-hint">{{ t('rechnungswerk', 'Die E-Rechnung enthält keine Positionen.') }}</p>
				<div v-else class="rw-table-wrap">
					<table class="rw-table">
						<thead>
							<tr>
								<th>{{ t('rechnungswerk', 'Pos.') }}</th>
								<th>{{ t('rechnungswerk', 'Bezeichnung') }}</th>
								<th class="num">{{ t('rechnungswerk', 'Menge') }}</th>
								<th>{{ t('rechnungswerk', 'Einheit') }}</th>
								<th class="num">{{ t('rechnungswerk', 'Einzelpreis') }}</th>
								<th>{{ t('rechnungswerk', 'USt') }}</th>
								<th class="num">{{ t('rechnungswerk', 'Netto') }}</th>
							</tr>
						</thead>
						<tbody>
							<tr v-for="(line, i) in report.invoice.lines" :key="i">
								<td>{{ line.id ?? '—' }}</td>
								<td>
									{{ line.name ?? '—' }}
									<div v-if="line.note" class="rw-subline">{{ line.note }}</div>
								</td>
								<td class="num">{{ formatDecimal(line.quantity) }}</td>
								<td>{{ unitLabel(line.unitCode) }}</td>
								<td class="num">{{ formatDecimal(line.netPrice) }}</td>
								<td>{{ line.vatCategory ?? '—' }} {{ line.vatRateBp === null ? '' : formatRate(line.vatRateBp) }}</td>
								<td class="num">{{ money(line.netAmountCents) }}</td>
							</tr>
						</tbody>
					</table>
				</div>
			</section>

			<section v-if="report.invoice.allowancesCharges.length > 0" class="rw-section">
				<h3>{{ t('rechnungswerk', 'Nachlässe und Zuschläge') }}</h3>
				<div class="rw-table-wrap">
					<table class="rw-table">
						<thead>
							<tr>
								<th>{{ t('rechnungswerk', 'Art') }}</th>
								<th>{{ t('rechnungswerk', 'Grund') }}</th>
								<th>{{ t('rechnungswerk', 'USt') }}</th>
								<th class="num">{{ t('rechnungswerk', 'Betrag') }}</th>
							</tr>
						</thead>
						<tbody>
							<tr v-for="(ac, i) in report.invoice.allowancesCharges" :key="i">
								<td>{{ ac.charge ? t('rechnungswerk', 'Zuschlag') : t('rechnungswerk', 'Nachlass') }}</td>
								<td>{{ ac.reason ?? '—' }}</td>
								<td>{{ ac.vatCategory ?? '—' }} {{ ac.vatRateBp === null ? '' : formatRate(ac.vatRateBp) }}</td>
								<td class="num">{{ money(ac.amountCents) }}</td>
							</tr>
						</tbody>
					</table>
				</div>
			</section>

			<section class="rw-section">
				<h3>{{ t('rechnungswerk', 'Umsatzsteuer') }}</h3>
				<p v-if="report.invoice.vatBreakdown.length === 0" class="rw-hint">{{ t('rechnungswerk', 'Die E-Rechnung enthält keine Umsatzsteueraufschlüsselung.') }}</p>
				<div v-else class="rw-table-wrap">
					<table class="rw-table">
						<thead>
							<tr>
								<th>{{ t('rechnungswerk', 'Kategorie') }}</th>
								<th>{{ t('rechnungswerk', 'Satz') }}</th>
								<th class="num">{{ t('rechnungswerk', 'Bemessungsgrundlage') }}</th>
								<th class="num">{{ t('rechnungswerk', 'Steuer') }}</th>
								<th>{{ t('rechnungswerk', 'Befreiungsgrund') }}</th>
							</tr>
						</thead>
						<tbody>
							<tr v-for="(vat, i) in report.invoice.vatBreakdown" :key="i">
								<td>{{ vatCategoryLabel(vat.category) }}</td>
								<td>{{ formatRate(vat.rateBp) }}</td>
								<td class="num">{{ money(vat.basisCents) }}</td>
								<td class="num">{{ money(vat.taxCents) }}</td>
								<td>{{ [vat.exemptionCode, vat.exemptionReason].filter(Boolean).join(' · ') || '—' }}</td>
							</tr>
						</tbody>
					</table>
				</div>
			</section>

			<section class="rw-section" data-test="totals">
				<h3>{{ t('rechnungswerk', 'Summen') }}</h3>
				<dl class="rw-einv-facts">
					<template v-for="row in totalRows" :key="row.label">
						<dt :class="{ 'rw-einv-flag': flagged(row.terms) }">
							{{ row.label }}<span v-if="row.terms" class="rw-einv-term">{{ row.terms }}</span>
						</dt>
						<dd class="rw-einv-amount">{{ row.value }}</dd>
					</template>
				</dl>
			</section>
		</template>
	</div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { translate as t } from '@nextcloud/l10n'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcLoadingIcon from '@nextcloud/vue/components/NcLoadingIcon'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import AlertCircleOutlineIcon from 'vue-material-design-icons/AlertCircleOutline.vue'
import AlertOutlineIcon from 'vue-material-design-icons/AlertOutline.vue'
import FileUploadOutlineIcon from 'vue-material-design-icons/FileUploadOutline.vue'
import { checkEInvoiceFile, checkOwnInvoice } from '@/api/einvoiceCheck'
import type { EInvoiceParty, EInvoiceReport } from '@/types/api'
import { documentTypeLabel, formatDecimal, formatEInvoiceDate, formatRate, paymentMeansLabel, unitLabel, vatCategoryLabel } from '@/utils/einvoiceLabels'

interface Row {
	label: string
	/** Begriffe der EN 16931, die diese Zeile zeigt. */
	terms: string
	value: string
}

const route = useRoute()
const fileInput = ref<HTMLInputElement | null>(null)
const report = ref<EInvoiceReport | null>(null)
const loading = ref(false)
const error = ref('')
const dragging = ref(false)

const dash = (value: string | null | undefined): string => (value === null || value === undefined || value === '') ? '—' : value

function money(cents: number | null): string {
	if (cents === null) {
		return '—'
	}
	const currency = report.value?.invoice.document.currency ?? ''
	const format: Intl.NumberFormatOptions = /^[A-Z]{3}$/.test(currency)
		? { style: 'currency', currency }
		: { minimumFractionDigits: 2 }
	return new Intl.NumberFormat(undefined, format).format(cents / 100)
}

/** Begriffe, zu denen es einen Fehler gibt; ihre Zeilen werden markiert. */
const flaggedTerms = computed(() => new Set((report.value?.errors ?? []).flatMap(f => f.fields)))
const flagged = (terms: string): boolean => terms.split(', ').some(term => flaggedTerms.value.has(term))

const verdictHeading = computed(() => {
	if (!report.value) {
		return ''
	}
	return report.value.valid
		? t('rechnungswerk', 'Keine Fehler gefunden')
		: t('rechnungswerk', '{count} Fehler gefunden', { count: String(report.value.errors.length) })
})

const verdictText = computed(() => {
	const r = report.value
	if (!r) {
		return ''
	}
	const format = r.format === 'pdf' ? t('rechnungswerk', 'PDF mit eingebetteter E-Rechnung') : t('rechnungswerk', 'XML-Datei')
	const parts = [`${r.fileName} · ${format} · ${r.syntax} · ${r.profile.label}`]
	if (r.warnings.length > 0) {
		parts.push(t('rechnungswerk', 'Hinweise: {count}', { count: String(r.warnings.length) }))
	}
	return parts.join(' · ')
})

const documentRows = computed<Row[]>(() => {
	const d = report.value?.invoice.document
	if (!d) {
		return []
	}
	const period = d.periodStart || d.periodEnd ? `${formatEInvoiceDate(d.periodStart)} – ${formatEInvoiceDate(d.periodEnd)}` : '—'
	return [
		{ label: t('rechnungswerk', 'Rechnungsnummer'), terms: 'BT-1', value: dash(d.number) },
		{ label: t('rechnungswerk', 'Rechnungsdatum'), terms: 'BT-2', value: formatEInvoiceDate(d.issueDate) },
		{ label: t('rechnungswerk', 'Rechnungstyp'), terms: 'BT-3', value: documentTypeLabel(d.typeCode) },
		{ label: t('rechnungswerk', 'Währung'), terms: 'BT-5', value: dash(d.currency) },
		{ label: t('rechnungswerk', 'Fälligkeitsdatum'), terms: 'BT-9', value: formatEInvoiceDate(d.dueDate) },
		{ label: t('rechnungswerk', 'Käuferreferenz (Leitweg-ID)'), terms: 'BT-10', value: dash(d.buyerReference) },
		{ label: t('rechnungswerk', 'Vertragsnummer'), terms: 'BT-12', value: dash(d.contractReference) },
		{ label: t('rechnungswerk', 'Bestellnummer'), terms: 'BT-13', value: dash(d.orderReference) },
		{ label: t('rechnungswerk', 'Zahlungsbedingungen'), terms: 'BT-20', value: dash(d.paymentTerms) },
		{ label: t('rechnungswerk', 'Bemerkungen'), terms: 'BT-22', value: d.notes.length > 0 ? d.notes.join(' / ') : '—' },
		{ label: t('rechnungswerk', 'Spezifikation'), terms: 'BT-24', value: dash(d.specificationId) },
		{ label: t('rechnungswerk', 'Vorausgehende Rechnung'), terms: 'BT-25', value: dash(d.precedingInvoice) },
		{ label: t('rechnungswerk', 'Lieferdatum'), terms: 'BT-72', value: formatEInvoiceDate(d.deliveryDate) },
		{ label: t('rechnungswerk', 'Leistungszeitraum'), terms: 'BT-73, BT-74', value: period },
	]
})

function partyRows(p: EInvoiceParty, seller: boolean): Row[] {
	const term = (sellerTerm: string, buyerTerm: string) => seller ? sellerTerm : buyerTerm
	const address = [p.street, p.addressLine2, [p.postalCode, p.city].filter(Boolean).join(' '), p.country].filter(Boolean).join(', ')
	const contact = [p.contactName, p.contactPhone, p.contactEmail].filter(Boolean).join(' · ')
	return [
		{ label: t('rechnungswerk', 'Name'), terms: term('BT-27', 'BT-44'), value: dash(p.name) },
		{ label: t('rechnungswerk', 'Handelsname'), terms: term('BT-28', 'BT-45'), value: dash(p.tradingName) },
		{ label: t('rechnungswerk', 'Anschrift'), terms: term('BG-5', 'BG-8'), value: dash(address) },
		{ label: t('rechnungswerk', 'USt-IdNr.'), terms: term('BT-31', 'BT-48'), value: dash(p.vatId) },
		...(seller ? [{ label: t('rechnungswerk', 'Steuernummer'), terms: 'BT-32', value: dash(p.taxNumber) }] : []),
		{ label: t('rechnungswerk', 'Kennung'), terms: term('BT-29', 'BT-46'), value: dash(p.id) },
		{ label: t('rechnungswerk', 'Registernummer'), terms: term('BT-30', 'BT-47'), value: dash(p.legalId) },
		{ label: t('rechnungswerk', 'Elektronische Adresse'), terms: term('BT-34', 'BT-49'), value: dash(p.electronicAddress) },
		{ label: t('rechnungswerk', 'Kontakt'), terms: term('BG-6', 'BG-9'), value: dash(contact) },
	]
}

const parties = computed(() => {
	const inv = report.value?.invoice
	if (!inv) {
		return []
	}
	return [
		{ title: t('rechnungswerk', 'Verkäufer'), rows: partyRows(inv.seller, true) },
		{ title: t('rechnungswerk', 'Käufer'), rows: partyRows(inv.buyer, false) },
	]
})

const paymentRows = computed<Row[]>(() => {
	const p = report.value?.invoice.payment
	if (!p) {
		return []
	}
	return [
		{ label: t('rechnungswerk', 'Zahlungsart'), terms: 'BT-81', value: paymentMeansLabel(p.meansCode) },
		{ label: t('rechnungswerk', 'Verwendungszweck'), terms: 'BT-83', value: dash(p.remittanceInformation) },
		{ label: t('rechnungswerk', 'IBAN'), terms: 'BT-84', value: dash(p.iban) },
		{ label: t('rechnungswerk', 'Kontoinhaber'), terms: 'BT-85', value: dash(p.accountName) },
		{ label: t('rechnungswerk', 'BIC'), terms: 'BT-86', value: dash(p.bic) },
		{ label: t('rechnungswerk', 'Mandatsreferenz'), terms: 'BT-89', value: dash(p.mandateReference) },
		{ label: t('rechnungswerk', 'Gläubiger-ID'), terms: 'BT-90', value: dash(p.creditorId) },
		{ label: t('rechnungswerk', 'Belastetes Konto'), terms: 'BT-91', value: dash(p.debitedAccount) },
	]
})

const totalRows = computed<Row[]>(() => {
	const s = report.value?.invoice.totals
	if (!s) {
		return []
	}
	return [
		{ label: t('rechnungswerk', 'Summe der Positionen'), terms: 'BT-106', value: money(s.lineTotalCents) },
		{ label: t('rechnungswerk', 'Nachlässe'), terms: 'BT-107', value: money(s.allowanceTotalCents) },
		{ label: t('rechnungswerk', 'Zuschläge'), terms: 'BT-108', value: money(s.chargeTotalCents) },
		{ label: t('rechnungswerk', 'Gesamt netto'), terms: 'BT-109', value: money(s.taxBasisTotalCents) },
		{ label: t('rechnungswerk', 'Umsatzsteuer'), terms: 'BT-110', value: money(s.taxTotalCents) },
		{ label: t('rechnungswerk', 'Gesamt brutto'), terms: 'BT-112', value: money(s.grandTotalCents) },
		{ label: t('rechnungswerk', 'Vorauszahlungen'), terms: 'BT-113', value: money(s.prepaidCents) },
		{ label: t('rechnungswerk', 'Rundung'), terms: 'BT-114', value: money(s.roundingCents) },
		{ label: t('rechnungswerk', 'Fälliger Betrag'), terms: 'BT-115', value: money(s.duePayableCents) },
	]
})

function pickFile() {
	fileInput.value?.click()
}

function onFileChange(event: Event) {
	const input = event.target as HTMLInputElement
	const file = input.files?.[0]
	input.value = ''
	if (file) {
		run(() => checkEInvoiceFile(file))
	}
}

function onDrop(event: DragEvent) {
	dragging.value = false
	const file = event.dataTransfer?.files?.[0]
	if (file) {
		run(() => checkEInvoiceFile(file))
	}
}

let latestRun = 0

async function run(request: () => Promise<EInvoiceReport>) {
	const current = ++latestRun
	loading.value = true
	error.value = ''
	report.value = null
	try {
		const result = await request()
		if (current === latestRun) {
			report.value = result
		}
	} catch (e) {
		if (current === latestRun) {
			error.value = (e as { message?: string }).message ?? t('rechnungswerk', 'Die Prüfung ist fehlgeschlagen.')
		}
	} finally {
		if (current === latestRun) {
			loading.value = false
		}
	}
}

function checkFromRoute() {
	const id = Number(route.query.invoice)
	if (Number.isInteger(id) && id > 0) {
		run(() => checkOwnInvoice(id))
	}
}

onMounted(checkFromRoute)
watch(() => route.query.invoice, checkFromRoute)
</script>

<style scoped>
.rw-einv-drop {
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 12px;
	padding: 20px;
	border: 2px dashed var(--color-border-dark);
	border-radius: var(--border-radius-large);
	color: var(--color-text-maxcontrast);
}

.rw-einv-drop--active {
	border-color: var(--color-primary-element);
	background: var(--color-primary-element-light);
}

.rw-einv-file {
	display: none;
}

.rw-einv-loading {
	margin: 24px auto;
}

.rw-einv-findings {
	list-style: none;
	margin: 0 0 12px;
	padding: 0;
}

.rw-einv-finding {
	display: flex;
	align-items: flex-start;
	gap: 8px;
	padding: 6px 0;
	border-bottom: 1px solid var(--color-border);
}

.rw-einv-finding--error .material-design-icon {
	color: var(--color-error-text);
}

.rw-einv-finding--warning .material-design-icon {
	color: var(--color-warning-text);
}

.rw-einv-rule {
	flex-shrink: 0;
	font-family: var(--font-face-monospace, monospace);
	font-size: 12px;
	padding: 1px 6px;
	border-radius: var(--border-radius-element);
	background: var(--color-background-dark);
}

.rw-einv-facts {
	display: grid;
	grid-template-columns: max-content 1fr;
	gap: 4px 16px;
	margin: 0;
}

/* Nextcloud gibt dt/dd global feste Breite, Rechtsbündigkeit und Innenabstand. */
.rw-einv-facts dt,
.rw-einv-facts dd {
	width: auto;
	margin: 0;
	padding: 0;
	text-align: start;
	overflow-wrap: anywhere;
}

.rw-einv-facts dt {
	color: var(--color-text-maxcontrast);
}

.rw-einv-facts dt.rw-einv-flag {
	color: var(--color-error-text);
	font-weight: 600;
}

.rw-einv-term {
	margin-left: 6px;
	font-size: 11px;
	opacity: 0.8;
}

.rw-einv-amount {
	font-variant-numeric: tabular-nums;
}

.rw-einv-parties {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
	gap: 0 16px;
}
</style>
