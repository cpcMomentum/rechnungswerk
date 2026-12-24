<!--
SPDX-FileCopyrightText: 2026 cpcMomentum
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div class="rw-view rw-view--narrow">
		<NcBreadcrumbs>
			<NcBreadcrumb :name="t('rechnungswerk', 'Aufträge')" :to="{ name: 'orders' }" />
			<NcBreadcrumb :name="order?.orderTitle ?? t('rechnungswerk', 'Auftrag')" />
		</NcBreadcrumbs>

		<NcNoteCard v-if="error" type="error" :text="error" />
		<NcNoteCard v-if="notice" type="success" :text="notice" />
		<NcLoadingIcon v-if="!order && !error" :size="32" />

		<template v-if="order">
			<div class="rw-order-head">
				<h2>{{ order.orderTitle }}</h2>
				<p class="rw-hint">
					{{ order.recipientName ?? t('rechnungswerk', 'Ohne Empfänger') }}
					<template v-if="order.relatedQuoteId && order.relatedQuoteNumber">
						·
						<router-link class="rw-doc-link" :to="{ name: 'quote-detail', params: { id: String(order.relatedQuoteId) } }">
							{{ t('rechnungswerk', 'aus Angebot {number}', { number: order.relatedQuoteNumber }) }}
						</router-link>
					</template>
				</p>
			</div>

			<NcNoteCard v-if="locked" type="info"
				:text="t('rechnungswerk', 'Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.')">
				<template #actions>
					<WerkPlusUnlockLink />
				</template>
			</NcNoteCard>

			<div class="rw-kpis">
				<div v-for="figure in figures" :key="figure.label" class="rw-kpi">
					<div class="rw-kpi__lab">{{ figure.label }}</div>
					<div class="rw-kpi__num">{{ formatCents(figure.cents) }}</div>
				</div>
			</div>

			<section class="rw-section">
				<h3>{{ t('rechnungswerk', 'Rechnungen zum Auftrag') }}</h3>
				<p v-if="order.invoices.length === 0" class="rw-hint">{{ t('rechnungswerk', 'Zu diesem Auftrag gibt es noch keine Rechnung.') }}</p>
				<div v-else class="rw-table-wrap">
					<table class="rw-table">
						<thead>
							<tr>
								<th>{{ t('rechnungswerk', 'Nummer') }}</th>
								<th>{{ t('rechnungswerk', 'Art') }}</th>
								<th>{{ t('rechnungswerk', 'Status') }}</th>
								<th class="num">{{ t('rechnungswerk', 'Brutto') }}</th>
								<th class="rw-col-actions" />
							</tr>
						</thead>
						<tbody>
							<tr v-for="inv in order.invoices" :key="inv.id" class="rw-row-clickable" @click="openInvoice(inv.id)">
								<td class="rw-nowrap">
									<router-link :to="{ name: 'invoice-detail', params: { id: String(inv.id) } }" @click.stop>{{ inv.number ?? t('rechnungswerk', '(Entwurf)') }}</router-link>
									<div v-if="inv.issueDate" class="rw-subline">{{ formatIsoDate(inv.issueDate) }}</div>
								</td>
								<td>{{ inv.billingKind === 'final' ? t('rechnungswerk', 'Schlussrechnung') : t('rechnungswerk', 'Abschlag') }}</td>
								<td>
									{{ statusText(inv) }}
									<div v-if="inv.paymentStatus === 'paid' && inv.paidAt" class="rw-subline">{{ t('rechnungswerk', 'am {date}', { date: formatIsoDate(inv.paidAt.slice(0, 10)) }) }}</div>
								</td>
								<td class="num">
									{{ formatCents(inv.totalCents) }}
									<div v-if="inv.receivedCents !== null" class="rw-subline">{{ t('rechnungswerk', 'erhalten {amount}', { amount: formatCents(inv.receivedCents) }) }}</div>
								</td>
								<td class="rw-col-actions">
									<div v-if="canEdit && inv.status === 'committed' && (running || inv.billingKind === 'final')" class="rw-actions">
										<template v-if="inv.paymentStatus !== 'paid' || nothingLeft(inv)">
											<NcButton v-if="!nothingLeft(inv)" variant="tertiary" data-test="pay" :disabled="busy" @click.stop="askPayment(inv)">
												{{ t('rechnungswerk', 'Zahlung erfassen') }}
											</NcButton>
											<NcButton variant="tertiary" data-test="cancel" :disabled="busy" @click.stop="target = inv; dialog = 'cancel'">
												{{ t('rechnungswerk', 'Stornieren') }}
											</NcButton>
										</template>
										<NcButton v-else variant="tertiary" data-test="unpay" :disabled="busy" @click.stop="target = inv; dialog = 'unpay'">
											{{ t('rechnungswerk', 'Zahlung zurücknehmen') }}
										</NcButton>
									</div>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</section>

			<section class="rw-section">
				<h3>{{ t('rechnungswerk', 'Vereinbarte Leistungen') }}</h3>
				<div class="rw-table-wrap">
					<table class="rw-table">
						<thead>
							<tr>
								<th>{{ t('rechnungswerk', 'Bezeichnung') }}</th>
								<th class="num">{{ t('rechnungswerk', 'Menge') }}</th>
								<th class="num">{{ t('rechnungswerk', 'USt') }}</th>
								<th class="num">{{ t('rechnungswerk', 'Summe netto') }}</th>
							</tr>
						</thead>
						<tbody>
							<tr v-for="item in order.items" :key="item.id">
								<td>{{ item.name }}</td>
								<td class="num">{{ decimalToInput(item.quantity) }} {{ item.unitLabel ?? t('rechnungswerk', UNIT_CODE_LABELS[item.unitCode]) }}</td>
								<td class="num">{{ formatTaxRate(item.taxRateBp) }}</td>
								<td class="num">{{ formatCents(item.lineTotalCents) }}</td>
							</tr>
						</tbody>
					</table>
				</div>
			</section>

			<section class="rw-section">
				<h3>{{ t('rechnungswerk', 'Verlauf') }}</h3>
				<AuditTrail :documentId="order.id" documentType="order" :refreshKey="refresh" />
			</section>

			<div v-if="canEdit" class="rw-action-bar">
				<NcButton v-if="order.invoices.length === 0" variant="error" data-test="delete" :disabled="busy" @click="dialog = 'delete'">
					{{ t('rechnungswerk', 'Löschen') }}
				</NcButton>
				<NcButton v-if="running" data-test="edit" :disabled="busy" @click="router.push({ name: 'order-edit', params: { id: String(order.id) } })">
					<template #icon><PencilOutlineIcon :size="20" /></template>
					{{ t('rechnungswerk', 'Bearbeiten') }}
				</NcButton>
				<NcButton v-if="running && !hasFinal && !locked && order.remainingNetCents > 0" data-test="advance" :disabled="busy" @click="dialogError = ''; dialog = 'advance'">
					<template #icon><PlusIcon :size="20" /></template>
					{{ t('rechnungswerk', 'Abschlagsrechnung erstellen') }}
				</NcButton>
				<NcButton v-if="running && !hasFinal && (order.started || !locked)" variant="primary" data-test="final" :disabled="busy" @click="doFinal">
					<template #icon><FileCheckOutlineIcon :size="20" /></template>
					{{ t('rechnungswerk', 'Schlussrechnung erstellen') }}
				</NcButton>
			</div>

			<AdvanceDialog :open="dialog === 'advance'"
				:orderNetCents="order.subtotalCents"
				:remainingCents="order.remainingNetCents"
				:error="dialogError"
				@close="dialog = null" @confirm="doAdvance" />
			<AdvancePaymentDialog :invoice="dialog === 'payment' ? target : null"
				:today="settingsStore.settings?.today ?? ''"
				:error="dialogError"
				@close="dialog = null" @confirm="doPay" />
			<ConfirmDialog :open="dialog === 'unpay'"
				:name="t('rechnungswerk', 'Zahlung zurücknehmen')"
				:message="t('rechnungswerk', 'Die Rechnung gilt danach wieder als offen, der erfasste Betrag wird entfernt.')"
				:confirmLabel="t('rechnungswerk', 'Zurücknehmen')"
				@close="dialog = null" @confirm="doUnpay" />
			<ConfirmDialog :open="dialog === 'cancel'"
				:name="t('rechnungswerk', 'Rechnung stornieren')"
				:message="target?.billingKind === 'final'
					? t('rechnungswerk', 'Es wird ein Stornobeleg erstellt. Danach kannst du die Abschläge wieder ändern und eine neue Schlussrechnung schreiben.')
					: t('rechnungswerk', 'Es wird ein Stornobeleg erstellt. Der Betrag gilt danach als nicht berechnet.')"
				:confirmLabel="t('rechnungswerk', 'Stornorechnung erstellen')" destructive
				@close="dialog = null" @confirm="doCancel" />
			<ConfirmDialog :open="dialog === 'delete'"
				:name="t('rechnungswerk', 'Auftrag löschen')"
				:message="t('rechnungswerk', 'Diesen Auftrag wirklich löschen?')"
				:confirmLabel="t('rechnungswerk', 'Löschen')" destructive
				@close="dialog = null" @confirm="doDelete" />
		</template>
	</div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { translate as t } from '@nextcloud/l10n'
import { showWarning } from '@nextcloud/dialogs'
import NcBreadcrumb from '@nextcloud/vue/components/NcBreadcrumb'
import NcBreadcrumbs from '@nextcloud/vue/components/NcBreadcrumbs'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcLoadingIcon from '@nextcloud/vue/components/NcLoadingIcon'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import FileCheckOutlineIcon from 'vue-material-design-icons/FileCheckOutline.vue'
import PencilOutlineIcon from 'vue-material-design-icons/PencilOutline.vue'
import PlusIcon from 'vue-material-design-icons/Plus.vue'
import AdvanceDialog from '@/components/AdvanceDialog.vue'
import AdvancePaymentDialog from '@/components/AdvancePaymentDialog.vue'
import AuditTrail from '@/components/AuditTrail.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import WerkPlusUnlockLink from '@/components/WerkPlusUnlockLink.vue'
import { cancelInvoice, markInvoicePaid, markInvoiceUnpaid } from '@/api/invoices'
import { createAdvance, createFinal, deleteOrder, getOrder, type AdvanceInput } from '@/api/orders'
import { usePermissionStore } from '@/stores/permissionStore'
import { useSettingsStore } from '@/stores/settingsStore'
import { INVOICE_STATUS_LABELS, UNIT_CODE_LABELS, type Invoice, type OrderDetail } from '@/types/api'
import { formatIsoDate } from '@/utils/dateFormat'
import { formatCents, formatTaxRate } from '@/utils/money'
import { decimalToInput } from '@/utils/numberInput'
import { adoptCompany } from '@/company'
import { progressInvoicesEnabled } from '@/werkplusFeatures'

const props = defineProps<{ id: string }>()
const router = useRouter()
const permissionStore = usePermissionStore()
const settingsStore = useSettingsStore()
const canEdit = computed(() => permissionStore.info?.canEdit === true)
const locked = !progressInvoicesEnabled()

const order = ref<OrderDetail | null>(null)
const running = computed(() => order.value?.orderStatus === 'running')
const hasFinal = computed(() => order.value?.invoices.some(inv => inv.billingKind === 'final' && inv.status !== 'cancelled') === true)
const target = ref<Invoice | null>(null)
const dialog = ref<'advance' | 'payment' | 'unpay' | 'cancel' | 'delete' | null>(null)
const dialogError = ref('')
const error = ref('')
const notice = ref('')
const busy = ref(false)
const refresh = ref(0)

const nothingLeft = (inv: Invoice): boolean => inv.billingKind === 'final' && inv.totalCents === 0

const figures = computed(() => {
	const o = order.value
	if (o === null) { return [] }
	if (o.finalNetCents !== null) {
		return [
			{ label: t('rechnungswerk', 'Auftragssumme netto'), cents: o.subtotalCents },
			{ label: t('rechnungswerk', 'Endsumme netto'), cents: o.finalNetCents },
			{ label: t('rechnungswerk', 'Erhaltene Abschläge netto'), cents: o.receivedNetCents },
			{ label: t('rechnungswerk', 'Rest netto'), cents: o.finalNetCents - o.receivedNetCents },
		]
	}
	return [
		{ label: t('rechnungswerk', 'Auftragssumme netto'), cents: o.subtotalCents },
		{ label: t('rechnungswerk', 'Berechnet netto'), cents: o.invoicedNetCents },
		{ label: t('rechnungswerk', 'Erhalten netto'), cents: o.receivedNetCents },
		{ label: t('rechnungswerk', 'Noch zu berechnen netto'), cents: o.subtotalCents - o.invoicedNetCents },
	]
})

function statusText(inv: Invoice): string {
	if (inv.paymentStatus === 'paid') { return t('rechnungswerk', 'Bezahlt') }
	if (inv.paymentStatus === 'overdue') { return t('rechnungswerk', 'Überfällig') }
	if (inv.paymentStatus === 'unpaid') { return t('rechnungswerk', 'Offen') }
	return t('rechnungswerk', INVOICE_STATUS_LABELS[inv.status])
}

function messageOf(e: unknown, fallback: string): string {
	return (e as { message?: string }).message ?? fallback
}

let left = false
onUnmounted(() => { left = true })

async function load() {
	const id = Number(props.id)
	const loaded = await getOrder(id)
	if (id === Number(props.id) && !left) {
		if (adoptCompany(loaded.companyId)) {
			settingsStore.fetch().catch(() => { /* only the default payment date depends on it */ })
		}
		order.value = loaded
		refresh.value++
	}
}

watch(() => props.id, () => {
	order.value = null
	error.value = ''
	notice.value = ''
	dialog.value = null
	settingsStore.fetch().catch(() => { /* only the default payment date depends on it */ })
	load().catch((e: unknown) => { error.value = messageOf(e, t('rechnungswerk', 'Laden fehlgeschlagen')) })
}, { immediate: true })

function openInvoice(id: number) {
	router.push({ name: 'invoice-detail', params: { id: String(id) } })
}

function askPayment(inv: Invoice) {
	target.value = inv
	dialogError.value = ''
	dialog.value = 'payment'
}

async function doAdvance(data: AdvanceInput) {
	if (busy.value) { return }
	busy.value = true
	try {
		const draft = await createAdvance(Number(props.id), data)
		if (draft.warnings?.includes('DIRECT_DEBIT_RESET_TO_TRANSFER')) {
			showWarning(t('rechnungswerk', 'Der Abschlag wird per Überweisung bezahlt: Das Mandat des Auftrags ist nicht mehr verwendbar.'))
		}
		openInvoice(draft.id)
	} catch (e) {
		dialogError.value = messageOf(e, t('rechnungswerk', 'Anlegen fehlgeschlagen'))
	} finally {
		busy.value = false
	}
}

async function doFinal() {
	if (busy.value) { return }
	busy.value = true
	error.value = ''
	notice.value = ''
	try {
		const draft = await createFinal(Number(props.id))
		if (draft.warnings?.includes('DIRECT_DEBIT_RESET_TO_TRANSFER')) {
			showWarning(t('rechnungswerk', 'Die Schlussrechnung wird per Überweisung bezahlt: Das Mandat des Auftrags ist nicht mehr verwendbar.'))
		}
		openInvoice(draft.id)
	} catch (e) {
		error.value = messageOf(e, t('rechnungswerk', 'Anlegen fehlgeschlagen'))
	} finally {
		busy.value = false
	}
}

async function doPay(data: { date: string, received?: string }) {
	if (busy.value || !target.value) { return }
	busy.value = true
	try {
		await markInvoicePaid(target.value.id, data.date, data.received)
		dialog.value = null
		await reload(t('rechnungswerk', 'Zahlung erfasst.'))
	} catch (e) {
		dialogError.value = messageOf(e, t('rechnungswerk', 'Zahlungsstatus konnte nicht geändert werden'))
	} finally {
		busy.value = false
	}
}

const doUnpay = () => change(
	async (id) => { await markInvoiceUnpaid(id) },
	t('rechnungswerk', 'Zahlung zurückgenommen.'),
	t('rechnungswerk', 'Zahlungsstatus konnte nicht geändert werden'),
)

const doCancel = () => change(
	async (id) => {
		const storno = await cancelInvoice(id) as { datevMailSent?: boolean | null }
		if (storno.datevMailSent === null) {
			showWarning(t('rechnungswerk', 'Der Stornobeleg konnte nicht an DATEV gesendet werden. Du kannst ihn in der Rechnungsliste öffnen und nachsenden.'))
		}
	},
	t('rechnungswerk', 'Rechnung storniert.'),
	t('rechnungswerk', 'Stornieren fehlgeschlagen'),
)

async function change(action: (id: number) => Promise<void>, done: string, failed: string) {
	dialog.value = null
	if (busy.value || !target.value) { return }
	busy.value = true
	try {
		await action(target.value.id)
		await reload(done)
	} catch (e) {
		notice.value = ''
		error.value = messageOf(e, failed)
	} finally {
		busy.value = false
	}
}

async function reload(message: string) {
	error.value = ''
	notice.value = message
	try {
		await load()
	} catch (e) {
		error.value = messageOf(e, t('rechnungswerk', 'Laden fehlgeschlagen'))
	}
}

async function doDelete() {
	dialog.value = null
	busy.value = true
	try {
		await deleteOrder(Number(props.id))
		router.push({ name: 'orders' })
	} catch (e) {
		error.value = messageOf(e, t('rechnungswerk', 'Löschen fehlgeschlagen'))
	} finally {
		busy.value = false
	}
}
</script>

<style scoped>
.rw-order-head {
	margin: 16px 0;
}
.rw-order-head h2 {
	margin: 0;
}
</style>
