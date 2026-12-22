<!--
SPDX-FileCopyrightText: 2026 cpcMomentum
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div class="rw-view">
		<div class="rw-view__head">
			<h2>{{ t('rechnungswerk', 'Lastschriften') }}</h2>
		</div>

		<NcNoteCard v-if="error" type="error" :text="error" />
		<NcNoteCard v-if="notice" type="success" :text="notice" />
		<NcNoteCard v-if="skipped.length > 0" type="warning"
			:text="t('rechnungswerk', 'Nicht in die Datei aufgenommen:')">
			<ul class="rw-skipped">
				<li v-for="s in skipped" :key="s.invoiceId">{{ s.number ?? `#${s.invoiceId}` }}: {{ s.message }}</li>
			</ul>
		</NcNoteCard>
		<NcNoteCard v-if="!enabled" type="warning"
			:text="t('rechnungswerk', 'Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.')" />

		<template v-if="enabled">
			<section class="rw-section">
				<h3>{{ t('rechnungswerk', 'Fällige Lastschriften') }}</h3>
				<NcNoteCard v-for="b in due?.blocking ?? []" :key="b" type="error" :text="b" />
				<div class="rw-toolbar">
					<div class="rw-seg" role="group" :aria-label="t('rechnungswerk', 'Lastschriftart')">
						<button v-for="s in SCHEMES" :key="s"
							type="button"
							:data-scheme="s"
							:class="['rw-seg__btn', { active: scheme === s }]"
							:aria-pressed="scheme === s"
							@click="scheme = s">
							{{ schemeLabel(s) }}
						</button>
					</div>
					<label class="rw-field rw-until-field"><span>{{ t('rechnungswerk', 'Fällig bis') }}</span>
						<input v-model="until" class="rw-input rw-until" type="date" @change="loadDue"></label>
				</div>
				<p class="rw-hint">
					{{ t('rechnungswerk', 'Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.', { date: formatDate(due?.earliestCollection ?? null) }) }}
				</p>

				<NcLoadingIcon v-if="loading && !due" :size="32" />
				<p v-else-if="visibleItems.length === 0" class="rw-hint">{{ t('rechnungswerk', 'Keine fälligen Lastschriften dieser Art.') }}</p>
				<div v-else class="rw-table-wrap">
					<table class="rw-table">
						<thead>
							<tr>
								<th class="rw-col-check"><span class="hidden-visually">{{ t('rechnungswerk', 'Auswahl') }}</span></th>
								<th>{{ t('rechnungswerk', 'Nummer') }}</th>
								<th>{{ t('rechnungswerk', 'Empfänger') }}</th>
								<th>{{ t('rechnungswerk', 'Mandat') }}</th>
								<th>{{ t('rechnungswerk', 'Fällig') }}</th>
								<th>{{ t('rechnungswerk', 'Einzug') }}</th>
								<th class="num">{{ t('rechnungswerk', 'Betrag') }}</th>
							</tr>
						</thead>
						<tbody class="rw-due">
							<tr v-for="item in visibleItems" :key="item.invoiceId">
								<td class="rw-col-check">
									<input type="checkbox"
										:checked="selected.has(item.invoiceId)"
										:disabled="!canEdit"
										:aria-label="t('rechnungswerk', 'Rechnung {number} einziehen', { number: item.number ?? '' })"
										@change="toggle(item.invoiceId, ($event.target as HTMLInputElement).checked)">
								</td>
								<td class="rw-nowrap">{{ item.number }}</td>
								<td>{{ item.recipientName ?? '—' }}</td>
								<td class="rw-nowrap">
									{{ item.mandateReference ?? '—' }}
									<div v-if="item.sequenceType && item.sequenceType !== 'RCUR'" class="rw-subline">{{ sequenceLabel(item.sequenceType) }}</div>
								</td>
								<td class="rw-nowrap">{{ formatDate(item.dueDate) }}</td>
								<td class="rw-nowrap">
									{{ formatDate(item.collectionDate) }}
									<template v-if="item.dueDate && item.collectionDate > item.dueDate">
										<span class="rw-later" aria-hidden="true" :title="t('rechnungswerk', 'Später als angekündigt, wegen des Einreichungsvorlaufs')">*</span>
										<span class="hidden-visually">{{ t('rechnungswerk', 'Später als angekündigt, wegen des Einreichungsvorlaufs') }}</span>
									</template>
								</td>
								<td class="num">{{ formatCents(item.totalCents) }}</td>
							</tr>
						</tbody>
					</table>
				</div>
				<div class="rw-due-actions">
					<span class="rw-chip rw-chip--sum rw-due-sum">
						{{ t('rechnungswerk', '{count} ausgewählt:', { count: selectedIds.length }) }} <strong>{{ formatCents(selectedCents) }}</strong>
					</span>
					<NcButton v-if="canEdit" class="rw-create" variant="primary"
						:disabled="selectedIds.length === 0 || (due?.blocking.length ?? 0) > 0 || busy"
						@click="dialog = { kind: 'create' }">
						{{ t('rechnungswerk', 'Sammeldatei erzeugen') }}
					</NcButton>
				</div>
			</section>

			<section v-if="problems.length > 0" class="rw-section">
				<h3>{{ t('rechnungswerk', 'Probleme') }}</h3>
				<p class="rw-hint">{{ t('rechnungswerk', 'Diese fälligen Lastschrift-Rechnungen können derzeit nicht eingezogen werden. Der Grund steht in der Zeile.') }}</p>
				<div class="rw-table-wrap">
					<table class="rw-table">
						<thead>
							<tr>
								<th>{{ t('rechnungswerk', 'Nummer') }}</th>
								<th>{{ t('rechnungswerk', 'Empfänger') }}</th>
								<th>{{ t('rechnungswerk', 'Mandat') }}</th>
								<th>{{ t('rechnungswerk', 'Fällig') }}</th>
								<th>{{ t('rechnungswerk', 'Grund') }}</th>
								<th class="num">{{ t('rechnungswerk', 'Betrag') }}</th>
							</tr>
						</thead>
						<tbody class="rw-problems">
							<tr v-for="item in problems" :key="item.invoiceId">
								<td class="rw-nowrap">
									<router-link class="rw-doc-link" :to="{ name: 'invoice-detail', params: { id: String(item.invoiceId) } }">{{ item.number }}</router-link>
								</td>
								<td>{{ item.recipientName ?? '—' }}</td>
								<td class="rw-nowrap">{{ item.mandateReference ?? '—' }}</td>
								<td class="rw-nowrap">{{ formatDate(item.dueDate) }}</td>
								<td class="rw-problem-reason">{{ item.problem?.message }}</td>
								<td class="num">{{ formatCents(item.totalCents) }}</td>
							</tr>
						</tbody>
					</table>
				</div>
			</section>
		</template>

		<section class="rw-section">
			<h3>{{ t('rechnungswerk', 'Sammeldateien') }}</h3>
			<p v-if="batches.length === 0" class="rw-hint">{{ t('rechnungswerk', 'Noch keine Sammeldatei erzeugt.') }}</p>
			<div v-else class="rw-table-wrap">
				<table class="rw-table">
					<thead>
						<tr>
							<th>{{ t('rechnungswerk', 'Erzeugt') }}</th>
							<th>{{ t('rechnungswerk', 'Art') }}</th>
							<th>{{ t('rechnungswerk', 'Einzug') }}</th>
							<th class="num">{{ t('rechnungswerk', 'Anzahl') }}</th>
							<th class="num">{{ t('rechnungswerk', 'Summe') }}</th>
							<th>{{ t('rechnungswerk', 'Status') }}</th>
							<th class="rw-col-actions"></th>
						</tr>
					</thead>
					<tbody class="rw-batches">
						<template v-for="b in batches" :key="b.id">
						<tr class="rw-batch">
							<td class="rw-nowrap">
								{{ formatTimestamp(b.createdAt) }}
								<div class="rw-subline">{{ b.msgId }}</div>
							</td>
							<td>{{ schemeLabel(b.scheme) }}</td>
							<td class="rw-nowrap">{{ dateRange(b) }}</td>
							<td class="num">{{ b.txCount }}</td>
							<td class="num">{{ formatCents(b.totalCents) }}</td>
							<td>
								{{ statusLabel(b.status) }}
								<div v-if="statusDetail(b)" class="rw-subline">{{ statusDetail(b) }}</div>
							</td>
							<td class="rw-col-actions">
								<div class="rw-actions">
									<NcButton class="rw-positions" variant="tertiary"
										:aria-expanded="expanded === b.id ? 'true' : 'false'"
										:aria-label="expanded === b.id ? t('rechnungswerk', 'Positionen ausblenden') : t('rechnungswerk', 'Positionen')"
										:title="expanded === b.id ? t('rechnungswerk', 'Positionen ausblenden') : t('rechnungswerk', 'Positionen')"
										@click="togglePositions(b)">
										<template #icon><ChevronUpIcon v-if="expanded === b.id" :size="20" /><ChevronDownIcon v-else :size="20" /></template>
									</NcButton>
									<NcButton v-if="b.status !== 'discarded'" class="rw-download" variant="tertiary"
										:aria-label="t('rechnungswerk', 'Herunterladen')"
										:title="t('rechnungswerk', 'Herunterladen')"
										@click="downloadSepaBatch(b.id)">
										<template #icon><DownloadIcon :size="20" /></template>
									</NcButton>
									<NcActions v-if="canEdit && b.status === 'created'" :disabled="busy"
										:aria-label="t('rechnungswerk', 'Aktionen')">
										<NcActionButton class="rw-submit" :closeAfterClick="true" @click="dialog = { kind: 'submit', batch: b }">
											<template #icon><BankCheckIcon :size="20" /></template>
											{{ t('rechnungswerk', 'Als eingereicht markieren') }}
										</NcActionButton>
										<NcActionButton class="rw-discard" :closeAfterClick="true" @click="dialog = { kind: 'discard', batch: b }">
											<template #icon><DeleteOutlineIcon :size="20" /></template>
											{{ t('rechnungswerk', 'Verwerfen') }}
										</NcActionButton>
									</NcActions>
								</div>
							</td>
						</tr>
						<tr v-if="expanded === b.id" class="rw-batch-items">
							<td colspan="7">
								<NcLoadingIcon v-if="positionsLoading" :size="24" />
								<table v-else class="rw-table rw-table--nested">
									<thead>
										<tr>
											<th>{{ t('rechnungswerk', 'Rechnung') }}</th>
											<th>{{ t('rechnungswerk', 'Zahler') }}</th>
											<th>{{ t('rechnungswerk', 'Mandat') }}</th>
											<th class="num">{{ t('rechnungswerk', 'Betrag') }}</th>
											<th>{{ t('rechnungswerk', 'Stand') }}</th>
											<th class="rw-col-actions"></th>
										</tr>
									</thead>
									<tbody>
										<tr v-for="item in positions" :key="item.id" class="rw-item">
											<td class="rw-nowrap">
												<router-link class="rw-doc-link" :to="{ name: 'invoice-detail', params: { id: String(item.invoiceId) } }">{{ item.invoiceNumber }}</router-link>
											</td>
											<td>{{ item.debtorName ?? '—' }}</td>
											<td class="rw-nowrap">{{ item.mandateReference }}</td>
											<td class="num">{{ formatCents(item.amountCents) }}</td>
											<td>
												<template v-if="item.status === 'returned'">
													{{ t('rechnungswerk', 'Zurückgegeben') }}
													<div class="rw-subline">{{ returnDetail(item) }}</div>
												</template>
												<template v-else>{{ b.status === 'submitted' ? t('rechnungswerk', 'Eingereicht') : t('rechnungswerk', 'In der Datei') }}</template>
											</td>
											<td class="rw-col-actions">
												<NcButton v-if="canEdit && b.status === 'submitted' && item.status === 'included'"
													class="rw-return" variant="tertiary" :disabled="busy"
													@click="returnTarget = { invoiceId: item.invoiceId, number: item.invoiceNumber, sequenceType: item.sequenceType }">
													{{ t('rechnungswerk', 'Als Rücklastschrift erfassen') }}
												</NcButton>
											</td>
										</tr>
									</tbody>
								</table>
							</td>
						</tr>
						</template>
					</tbody>
				</table>
			</div>
		</section>

		<ConfirmDialog :open="dialog !== null"
			:name="dialogTitle"
			:message="dialogMessage"
			:confirmLabel="dialogConfirm"
			:destructive="dialog?.kind === 'discard'"
			@close="dialog = null"
			@confirm="confirm" />
		<DebitReturnDialog :open="returnTarget !== null"
			:number="returnTarget?.number ?? null"
			:sequenceType="returnTarget?.sequenceType ?? null"
			@close="returnTarget = null"
			@confirm="confirmReturn" />
	</div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcLoadingIcon from '@nextcloud/vue/components/NcLoadingIcon'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import NcActions from '@nextcloud/vue/components/NcActions'
import NcActionButton from '@nextcloud/vue/components/NcActionButton'
import DownloadIcon from 'vue-material-design-icons/Download.vue'
import ChevronDownIcon from 'vue-material-design-icons/ChevronDown.vue'
import ChevronUpIcon from 'vue-material-design-icons/ChevronUp.vue'
import BankCheckIcon from 'vue-material-design-icons/BankCheck.vue'
import DeleteOutlineIcon from 'vue-material-design-icons/DeleteOutline.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import DebitReturnDialog from '@/components/DebitReturnDialog.vue'
import { submitDebitReturn } from '@/utils/debitReturn'
import {
	createSepaBatch,
discardSepaBatch,
downloadSepaBatch,
fetchDueDebits,
getSepaBatch,
listSepaBatches,
submitSepaBatch,
	type DebitScheme,
type DueDebits,
type SepaBatch,
type SepaBatchItem,
type SkippedDebit,
} from '@/api/sepaBatches'
import { usePermissionStore } from '@/stores/permissionStore'
import { formatIsoDate, formatTimestamp } from '@/utils/dateFormat'
import { formatCents } from '@/utils/money'
import { sepaEnabled } from '@/werkplusFeatures'

type Dialog = { kind: 'create' } | { kind: 'submit' | 'discard', batch: SepaBatch }

const SCHEMES: DebitScheme[] = ['CORE', 'B2B']

const enabled = sepaEnabled()
const permissions = usePermissionStore()
const canEdit = computed(() => permissions.info?.canEdit === true)

const due = ref<DueDebits | null>(null)
const batches = ref<SepaBatch[]>([])
const scheme = ref<DebitScheme>('CORE')
const until = ref('')
const selected = ref(new Set<number>())
const loading = ref(false)
const busy = ref(false)
const error = ref('')
const notice = ref('')
const skipped = ref<SkippedDebit[]>([])
const dialog = ref<Dialog | null>(null)

const visibleItems = computed(() => (due.value?.items ?? []).filter((i) => i.problem === null && i.scheme === scheme.value))
const problems = computed(() => (due.value?.items ?? []).filter((i) => i.problem !== null))
const expanded = ref<number | null>(null)
const positions = ref<SepaBatchItem[]>([])
const positionsLoading = ref(false)
const returnTarget = ref<{ invoiceId: number, number: string | null, sequenceType: string | null } | null>(null)
const selectedIds = computed(() => visibleItems.value.filter((i) => selected.value.has(i.invoiceId)).map((i) => i.invoiceId))
const selectedCents = computed(() => visibleItems.value
	.filter((i) => selected.value.has(i.invoiceId))
	.reduce((sum, i) => sum + i.totalCents, 0))

function schemeLabel(s: DebitScheme): string {
	return s === 'B2B' ? t('rechnungswerk', 'Firmenlastschrift') : t('rechnungswerk', 'Basislastschrift')
}

function sequenceLabel(s: string): string {
	return s === 'FNAL' ? t('rechnungswerk', 'Letztmalig, beendet das Mandat') : t('rechnungswerk', 'Einmalig, beendet das Mandat')
}

function statusLabel(s: SepaBatch['status']): string {
	if (s === 'submitted') {
		return t('rechnungswerk', 'Eingereicht')
	}
	if (s === 'discarded') {
		return t('rechnungswerk', 'Verworfen')
	}
	return t('rechnungswerk', 'Offen')
}

const formatDate = formatIsoDate

function statusDetail(b: SepaBatch): string {
	if (b.status === 'submitted' && b.submittedAt !== null) {
		return t('rechnungswerk', 'am {date} von {user}', { date: formatTimestamp(b.submittedAt), user: b.submittedByName ?? b.submittedBy ?? '—' })
	}
	if (b.status === 'discarded' && b.discardedAt !== null) {
		return t('rechnungswerk', 'am {date} von {user}', { date: formatTimestamp(b.discardedAt), user: b.discardedByName ?? b.discardedBy ?? '—' })
	}
	return ''
}

function returnDetail(item: SepaBatchItem): string {
	const when = item.returnedAt !== null ? formatTimestamp(item.returnedAt) : '—'
	return item.returnReason
		? t('rechnungswerk', '{reason}, erfasst am {date}', { reason: item.returnReason, date: when })
		: t('rechnungswerk', 'erfasst am {date}', { date: when })
}

async function loadPositions(id: number) {
	positionsLoading.value = true
	try {
		const items = (await getSepaBatch(id)).items
		// Another file may have been opened meanwhile; its answer wins.
		if (expanded.value === id) {
			positions.value = items
		}
	} catch (e) {
		if (expanded.value === id) {
			failed(e, t('rechnungswerk', 'Laden fehlgeschlagen'))
			positions.value = []
		}
	} finally {
		if (expanded.value === id) {
			positionsLoading.value = false
		}
	}
}

async function togglePositions(b: SepaBatch) {
	if (expanded.value === b.id) {
		expanded.value = null
		return
	}
	expanded.value = b.id
	await loadPositions(b.id)
}

async function confirmReturn(reason: string) {
	const target = returnTarget.value
	returnTarget.value = null
	if (target === null) {
		return
	}
	busy.value = true
	error.value = ''
	notice.value = ''
	try {
		notice.value = await submitDebitReturn(target.invoiceId, target.number, reason)
	} catch (e) {
		failed(e, t('rechnungswerk', 'Aktion fehlgeschlagen'))
	} finally {
		busy.value = false
	}
	await reloadAll()
}

function dateRange(b: SepaBatch): string {
	const from = formatDate(b.collectionDateMin)
	return b.collectionDateMax && b.collectionDateMax !== b.collectionDateMin ? `${from} – ${formatDate(b.collectionDateMax)}` : from
}

function toggle(id: number, on: boolean) {
	const next = new Set(selected.value)
	if (on) {
		next.add(id)
	} else {
		next.delete(id)
	}
	selected.value = next
}

function failed(e: unknown, fallback: string) {
	error.value = (e as { message?: string }).message ?? fallback
}

async function loadDue() {
	loading.value = true
	try {
		const result = await fetchDueDebits(until.value)
		due.value = result
		until.value = result.until
		selected.value = new Set(result.items.filter((i) => i.problem === null).map((i) => i.invoiceId))
	} catch (e) {
		failed(e, t('rechnungswerk', 'Laden fehlgeschlagen'))
	} finally {
		loading.value = false
	}
}

async function loadBatches() {
	try {
		batches.value = await listSepaBatches()
	} catch (e) {
		failed(e, t('rechnungswerk', 'Laden fehlgeschlagen'))
	}
}

const dialogTitle = computed(() => {
	switch (dialog.value?.kind) {
	case 'submit': return t('rechnungswerk', 'Als eingereicht markieren')
	case 'discard': return t('rechnungswerk', 'Sammeldatei verwerfen')
	default: return t('rechnungswerk', 'Sammeldatei erzeugen')
	}
})

const dialogMessage = computed(() => {
	const d = dialog.value
	if (d === null) {
		return ''
	}
	if (d.kind === 'create') {
		return t('rechnungswerk', 'In eine Sammeldatei übernehmen? Anzahl: {count}, Summe: {sum}, {scheme}. Die Rechnungen sind danach eingeplant und lassen sich erst wieder stornieren, wenn die Datei verworfen ist.', { count: selectedIds.value.length, sum: formatCents(selectedCents.value), scheme: schemeLabel(scheme.value) })
	}
	if (d.kind === 'submit') {
		return t('rechnungswerk', 'Erst markieren, wenn die Datei bei der Bank hochgeladen ist. Danach zählt der Einzug am Mandat, letztmalige und einmalige Mandate enden, und die Datei lässt sich nicht mehr verwerfen.')
	}
	return t('rechnungswerk', 'Nur verwerfen, wenn die Datei nicht bei der Bank eingereicht wurde. Die Rechnungen sind danach wieder fällig; ein erneutes Einreichen der alten Datei würde doppelt einziehen.')
})

const dialogConfirm = computed(() => {
	switch (dialog.value?.kind) {
	case 'submit': return t('rechnungswerk', 'Eingereicht')
	case 'discard': return t('rechnungswerk', 'Verwerfen')
	default: return t('rechnungswerk', 'Erzeugen')
	}
})

async function confirm() {
	const d = dialog.value
	dialog.value = null
	if (d === null) {
		return
	}
	busy.value = true
	error.value = ''
	notice.value = ''
	skipped.value = []
	try {
		if (d.kind === 'create') {
			const result = await createSepaBatch(selectedIds.value, scheme.value)
			skipped.value = result.skipped
			notice.value = t('rechnungswerk', 'Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.', { count: result.batch.txCount })
		} else if (d.kind === 'submit') {
			const result = await submitSepaBatch(d.batch.id)
			const revoked = Array.isArray(result.warnings) ? [] : (result.warnings.revokedMandates ?? [])
			notice.value = revoked.length > 0
				? t('rechnungswerk', 'Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.', { mandates: revoked.join(', ') })
				: t('rechnungswerk', 'Als eingereicht markiert.')
		} else {
			await discardSepaBatch(d.batch.id)
			notice.value = t('rechnungswerk', 'Sammeldatei verworfen. Die Rechnungen sind wieder fällig.')
		}
	} catch (e) {
		failed(e, t('rechnungswerk', 'Aktion fehlgeschlagen'))
	} finally {
		busy.value = false
	}
	await reloadAll()
}

async function reloadAll() {
	await Promise.all(enabled ? [loadDue(), loadBatches()] : [loadBatches()])
	if (expanded.value !== null) {
		await loadPositions(expanded.value)
	}
}

onMounted(async () => {
	await Promise.all(enabled ? [loadDue(), loadBatches()] : [loadBatches()])
})
</script>

<style scoped>
.rw-until-field {
	max-width: 200px;
}

.rw-col-check {
	width: 36px;
}

.rw-row--muted td {
	color: var(--color-text-maxcontrast);
}

.rw-later {
	margin-inline-start: 2px;
	font-weight: bold;
}

.rw-due-actions {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	margin-top: 12px;
	flex-wrap: wrap;
}

.rw-doc-link {
	text-decoration: underline dotted;
	text-underline-offset: 3px;
}

.rw-doc-link:hover,
.rw-doc-link:focus-visible {
	color: var(--color-primary-element);
	text-decoration-style: solid;
}

.rw-table--nested {
	width: 100%;
	margin: 4px 0 8px;
}

.rw-table--nested .rw-subline {
	white-space: normal;
}

.rw-return-field {
	margin-top: 12px;
}

.rw-skipped {
	margin: 4px 0 0;
	padding-inline-start: 18px;
}
</style>
