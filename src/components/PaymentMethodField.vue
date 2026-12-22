<!--
SPDX-FileCopyrightText: 2026 cpcMomentum
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div class="rw-payment-method">
		<template v-if="readonly">
			<p class="rw-payment-method__frozen">
				<span>{{ t('rechnungswerk', 'Zahlungsart') }}: {{ methodLabel(method) }}</span>
				<template v-if="method === 'sepa_dd' && disableDirectDebit !== true && directDebit">
					<br>
					{{ t('rechnungswerk', 'Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}', {
						reference: directDebit.mandateReference ?? '—',
						iban: directDebit.ibanMasked ?? '—',
						creditor: directDebit.creditorId ?? '—',
					}) }}
				</template>
				<template v-if="method === 'sepa_dd' && disableDirectDebit !== true && directDebit?.status">
					<br>
					<span class="rw-payment-method__status">{{ debitStatusLabel(directDebit.status) }}</span>
					<NcButton v-if="canRecordReturn && disableDirectDebit !== true && directDebit.status === 'submitted'" class="rw-return" variant="tertiary"
						@click="emit('recordReturn')">
						{{ t('rechnungswerk', 'Als Rücklastschrift erfassen') }}
					</NcButton>
				</template>
			</p>
		</template>
		<template v-else>
			<div class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Zahlungsart') }}</span>
					<select class="rw-input" :value="method" @change="onMethod(($event.target as HTMLSelectElement).value as PaymentMethod)">
						<option v-for="m in methods" :key="m" :value="m">{{ methodLabel(m) }}</option>
					</select></label>
				<label v-if="method === 'sepa_dd' && disableDirectDebit !== true" class="rw-field"><span>{{ t('rechnungswerk', 'Mandat') }}</span>
					<select class="rw-input" :value="mandateId ?? ''" @change="onMandate(($event.target as HTMLSelectElement).value)">
						<option value="">{{ t('rechnungswerk', '— Mandat wählen —') }}</option>
						<option v-for="m in mandates" :key="m.id" :value="m.id">{{ mandateLabel(m) }}</option>
					</select></label>
			</div>
			<label v-if="method === 'sepa_dd' && disableDirectDebit !== true && (customerId === null || searchActive || mandates.length >= USABLE_MANDATES_LIMIT)" class="rw-field rw-payment-method__search">
				<span>{{ t('rechnungswerk', 'Mandat suchen (Referenz oder Kontoinhaber)') }}</span>
				<input v-model="search" class="rw-input" type="search" maxlength="70"></label>
			<p v-if="method === 'sepa_dd' && disableDirectDebit !== true && loadFailed" class="rw-hint rw-payment-method__warn">
				{{ t('rechnungswerk', 'Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.') }}
			</p>
			<p v-else-if="method === 'sepa_dd' && disableDirectDebit !== true && loaded && mandates.length === 0" class="rw-hint rw-payment-method__warn">
				{{ t('rechnungswerk', 'Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.') }}
			</p>
			<p v-if="method === 'sepa_dd' && disableDirectDebit !== true" class="rw-hint">
				{{ t('rechnungswerk', 'Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.', { days: prenoticeDays }) }}
			</p>
		</template>
	</div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import NcButton from '@nextcloud/vue/components/NcButton'
import { listUsableMandates, USABLE_MANDATES_LIMIT, type Mandate } from '@/api/mandates'
import type { DirectDebitInfo, PaymentMethod } from '@/types/api'
import { sepaEnabled } from '@/werkplusFeatures'

const props = defineProps<{
	method: PaymentMethod
	mandateId: number | null
	customerId: number | null
	paymentTermDays: string | number
	prenoticeDays: number
	readonly: boolean
	directDebit: DirectDebitInfo | null
	canRecordReturn?: boolean
	disableDirectDebit?: boolean
}>()

const emit = defineEmits<{
	'update:method': [value: PaymentMethod]
	'update:mandateId': [value: number | null]
	'update:paymentTermDays': [value: number]
	'update:discountTerms': [value: string]
	recordReturn: []
}>()

const mandates = ref<Mandate[]>([])
const loaded = ref(false)
const loadFailed = ref(false)
const search = ref('')
// Stays visible once used, so clearing the search does not hide the field.
const searchActive = ref(false)
// Only a user action (method or customer change) may pick the single mandate; opening a draft never does.
let preselect = false
let loadToken = 0
let searchTimer: ReturnType<typeof setTimeout> | undefined

const methods = computed<PaymentMethod[]>(() => {
	if (props.disableDirectDebit === true) {
		return ['transfer', 'cash']
	}
	return sepaEnabled() || props.method === 'sepa_dd' ? ['transfer', 'cash', 'sepa_dd'] : ['transfer', 'cash']
})

function methodLabel(m: PaymentMethod): string {
	if (m === 'sepa_dd') {
		return t('rechnungswerk', 'SEPA-Lastschrift')
	}
	if (m === 'cash') {
		return t('rechnungswerk', 'Bargeld')
	}
	return t('rechnungswerk', 'Überweisung')
}

function debitStatusLabel(status: NonNullable<DirectDebitInfo['status']>): string {
	if (status === 'scheduled') {
		return t('rechnungswerk', 'In einer offenen Sammeldatei eingeplant')
	}
	if (status === 'submitted') {
		return t('rechnungswerk', 'Bei der Bank eingereicht')
	}
	return t('rechnungswerk', 'Zurückgegeben (Rücklastschrift)')
}

function mandateLabel(m: Mandate): string {
	const scheme = m.scheme === 'B2B' ? t('rechnungswerk', 'Firmenlastschrift') : t('rechnungswerk', 'Basislastschrift')
	return `${m.reference} · ${m.accountHolder} · ${m.ibanMasked} · ${scheme}`
}

function onMethod(value: PaymentMethod) {
	emit('update:method', value)
	if (value !== 'sepa_dd') {
		emit('update:mandateId', null)
		return
	}
	preselect = true
	// A direct debit collects the full amount on the due date, so there is no early-payment discount.
	emit('update:discountTerms', '')
	const days = Number.parseInt(String(props.paymentTermDays), 10)
	if (Number.isNaN(days) || days < props.prenoticeDays) {
		emit('update:paymentTermDays', props.prenoticeDays)
	}
}

function onMandate(value: string) {
	emit('update:mandateId', value === '' ? null : Number(value))
}

async function load() {
	if (props.readonly || props.method !== 'sepa_dd' || props.disableDirectDebit === true) {
		return
	}
	const token = ++loadToken
	loaded.value = false
	let list: Mandate[]
	try {
		list = await listUsableMandates(props.customerId, search.value)
	} catch {
		if (token === loadToken) {
			// Keep the choice: a failed request says nothing about whether the mandate still fits.
			loadFailed.value = true
			loaded.value = true
		}
		return
	}
	if (token !== loadToken) {
		return
	}
	loadFailed.value = false
	mandates.value = list
	loaded.value = true
	const pick = preselect
	preselect = false
	// Only a complete, unfiltered list can tell that the chosen mandate no longer fits; a part at the limit may be cut off.
	const complete = search.value.trim() === '' && list.length < USABLE_MANDATES_LIMIT
	const stale = complete && props.mandateId !== null && !list.some((m) => m.id === props.mandateId)
	// Picked only when the recipient's own mandate is the single choice, never a company-wide one for a customer.
	const single = list.length === 1 && list[0].customerId === props.customerId ? list[0].id : null
	if (pick && (props.mandateId === null || stale) && single !== null) {
		emit('update:mandateId', single)
	} else if (stale) {
		emit('update:mandateId', null)
	}
}

watch(() => [props.method, props.customerId] as const, (now, before) => {
	if (before !== undefined && now[1] !== before[1]) {
		preselect = true
	}
	load()
}, { immediate: true })

watch(search, (value) => {
	if (value.trim() !== '') {
		searchActive.value = true
	}
	clearTimeout(searchTimer)
	searchTimer = setTimeout(load, 300)
})

onUnmounted(() => clearTimeout(searchTimer))
</script>

<style scoped>
.rw-payment-method {
	margin-bottom: 12px;
}

.rw-payment-method__search {
	max-width: 420px;
}

.rw-payment-method__warn {
	color: var(--color-warning-text, var(--color-text-maxcontrast));
}

.rw-payment-method__status {
	font-weight: bold;
}

.rw-payment-method__frozen {
	margin: 0 0 8px;
}
</style>
