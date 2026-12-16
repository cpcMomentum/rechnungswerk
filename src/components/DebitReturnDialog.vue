<!--
SPDX-FileCopyrightText: 2026 cpcMomentum
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<ConfirmDialog :open="open"
		:name="t('rechnungswerk', 'Rücklastschrift erfassen')"
		:message="message"
		:confirmLabel="t('rechnungswerk', 'Erfassen')"
		@close="emit('close')"
		@confirm="emit('confirm', reason)">
		<label class="rw-field rw-return-field">
			<span>{{ t('rechnungswerk', 'Grund (optional, z. B. Rückgabecode der Bank)') }}</span>
			<input v-model="reason" class="rw-input rw-return-reason" type="text" maxlength="140">
		</label>
	</ConfirmDialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import ConfirmDialog from '@/components/ConfirmDialog.vue'

const props = defineProps<{
	open: boolean
	number: string | null
	sequenceType: string | null
}>()

const emit = defineEmits<{
	close: []
	confirm: [reason: string]
}>()

const reason = ref('')

watch(() => props.open, (open) => {
	if (open) {
		reason.value = ''
	}
})

const message = computed(() => {
	const base = t('rechnungswerk', 'Die Lastschrift für Rechnung {number} ist zurückgekommen? Die Rechnung wird wieder fällig, ein erfasster Zahlungseingang wird zurückgenommen. Das Mandat wird nicht verändert.', { number: props.number ?? '' })
	if (props.sequenceType === 'OOFF' || props.sequenceType === 'FNAL') {
		return base + ' ' + t('rechnungswerk', 'Es war ein einmaliger oder letztmaliger Einzug: Ein erneuter Einzug ist nicht möglich, es bleiben eine Überweisung durch den Kunden oder der Storno.')
	}
	return base
})
</script>

<style scoped>
.rw-return-field {
	margin-top: 12px;
}
</style>
