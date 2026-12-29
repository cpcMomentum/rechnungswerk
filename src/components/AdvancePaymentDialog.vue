<!--
SPDX-FileCopyrightText: 2026 cpcMomentum
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<ConfirmDialog :open="invoice !== null"
		:name="t('rechnungswerk', 'Zahlung erfassen')"
		:message="t('rechnungswerk', 'Zahlung zu Rechnung {number}', { number: invoice?.number ?? '' })"
		:confirmLabel="t('rechnungswerk', 'Speichern')"
		@close="emit('close')"
		@confirm="submit">
		<div class="rw-form-row rw-payment-fields">
			<label v-if="isAdvance" class="rw-field">
				<span>{{ t('rechnungswerk', 'Erhaltener Betrag in Euro') }}</span>
				<input v-model="received" class="rw-input num" type="text" inputmode="decimal" data-test="payment-received">
			</label>
			<label class="rw-field">
				<span>{{ t('rechnungswerk', 'Eingegangen am') }}</span>
				<input v-model="date" class="rw-input" type="date" data-test="payment-date">
			</label>
		</div>
		<p v-if="isAdvance" class="rw-hint">{{ t('rechnungswerk', 'Berechnet: {amount}. Kam weniger an, wird in der Schlussrechnung nur dieser Betrag abgezogen.', { amount: formatCents(invoice?.totalCents) }) }}</p>
		<NcNoteCard v-if="problem || error" type="error" :text="problem || error" />
	</ConfirmDialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import type { Invoice } from '@/types/api'
import { centsToEuroInput, euroInputToCents } from '@/utils/advance'
import { formatCents } from '@/utils/money'

const props = defineProps<{
	/** The invoice being paid; only an advance asks for the amount. null keeps the dialog closed. */
	invoice: Invoice | null
	/** Today in the company time zone (Y-m-d). */
	today: string
	error: string
}>()
const emit = defineEmits<{
	close: []
	confirm: [data: { date: string, received?: string }]
}>()

const isAdvance = computed(() => props.invoice?.billingKind === 'partial')
const received = ref('')
const date = ref('')
const problem = ref('')

watch([received, date], () => { problem.value = '' })
watch(() => props.invoice, (invoice) => {
	if (invoice) {
		received.value = centsToEuroInput(invoice.receivedCents ?? invoice.totalCents)
		date.value = props.today
		problem.value = ''
	}
}, { immediate: true })

function submit() {
	const cents = euroInputToCents(received.value)
	if (isAdvance.value && (cents === null || cents < 1 || cents > (props.invoice?.totalCents ?? 0))) {
		problem.value = t('rechnungswerk', 'Der Betrag muss über 0 € liegen und darf nicht höher sein als die Rechnung.')
	} else if (date.value === '') {
		problem.value = t('rechnungswerk', 'Bitte das Datum des Zahlungseingangs angeben.')
	} else {
		problem.value = ''
		emit('confirm', isAdvance.value ? { date: date.value, received: received.value } : { date: date.value })
	}
}
</script>

<style scoped>
.rw-payment-fields {
	margin-top: 12px;
}
</style>
