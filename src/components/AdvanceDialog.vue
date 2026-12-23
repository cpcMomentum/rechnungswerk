<!--
SPDX-FileCopyrightText: 2026 cpcMomentum
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<ConfirmDialog :open="open"
		:name="t('rechnungswerk', 'Abschlagsrechnung erstellen')"
		:message="t('rechnungswerk', 'Es entsteht ein Entwurf, den du vor dem Festschreiben noch prüfen kannst.')"
		:confirmLabel="t('rechnungswerk', 'Entwurf erstellen')"
		@close="emit('close')"
		@confirm="submit">
		<div class="rw-advance-fields">
			<label class="rw-field">
				<span>{{ t('rechnungswerk', 'Wofür ist der Abschlag?') }}</span>
				<input v-model="label" class="rw-input" type="text" maxlength="255" data-test="advance-label"
					:placeholder="t('rechnungswerk', 'z. B. 1. Abschlag nach Baubeginn')">
			</label>
			<div class="rw-form-row">
				<label class="rw-field">
					<span>{{ t('rechnungswerk', 'Prozent der Auftragssumme') }}</span>
					<input v-model="percent" class="rw-input num" type="text" inputmode="decimal" data-test="advance-percent"
						@input="net = netFromPercent(percent, orderNetCents)">
				</label>
				<label class="rw-field">
					<span>{{ t('rechnungswerk', 'Betrag netto in Euro') }}</span>
					<input v-model="net" class="rw-input num" type="text" inputmode="decimal" data-test="advance-net"
						@input="percent = percentFromNet(net, orderNetCents)">
				</label>
			</div>
			<p class="rw-hint">{{ t('rechnungswerk', 'Noch nicht berechnet: {amount} netto', { amount: formatCents(remainingCents) }) }}</p>
			<NcNoteCard v-if="problem || error" type="error" :text="problem || error" />
		</div>
	</ConfirmDialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import type { AdvanceInput } from '@/api/orders'
import { euroInputToCents, netFromPercent, percentFromNet } from '@/utils/advance'
import { formatCents } from '@/utils/money'

const props = defineProps<{
	open: boolean
	orderNetCents: number
	remainingCents: number
	/** Refusal of the server, shown inside the dialog so the input stays. */
	error: string
}>()
const emit = defineEmits<{
	close: []
	confirm: [data: AdvanceInput]
}>()

const label = ref('')
const percent = ref('')
const net = ref('')
const problem = ref('')

watch([label, net], () => { problem.value = '' })
watch(() => props.open, (open) => {
	if (open) {
		label.value = ''
		percent.value = ''
		net.value = ''
		problem.value = ''
	}
})

function submit() {
	const cents = euroInputToCents(net.value)
	if (label.value.trim() === '') {
		problem.value = t('rechnungswerk', 'Bitte angeben, wofür der Abschlag ist.')
	} else if (cents === null || cents <= 0) {
		problem.value = t('rechnungswerk', 'Bitte einen Betrag über 0 € eingeben, zum Beispiel 1.250,00.')
	} else if (cents > props.remainingCents) {
		problem.value = t('rechnungswerk', 'Der Betrag ist höher als der noch nicht berechnete Rest.')
	} else {
		problem.value = ''
		emit('confirm', { label: label.value.trim(), netInput: net.value })
	}
}
</script>

<style scoped>
.rw-advance-fields {
	display: flex;
	flex-direction: column;
	gap: 12px;
	margin-top: 12px;
}
.rw-advance-fields > .rw-field {
	flex: none;
}
</style>
