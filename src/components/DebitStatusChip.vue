<!--
SPDX-FileCopyrightText: 2026 cpcMomentum
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<span v-if="status && !cancelled" :class="['rw-pill', 'rw-debit-chip', status === 'returned' && paid ? 'rw-debit-chip--settled' : `rw-debit-chip--${status}`]">{{ label }}</span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { translate as t } from '@nextcloud/l10n'

const props = defineProps<{
	status: 'scheduled' | 'submitted' | 'returned' | null | undefined
	paid?: boolean
	cancelled?: boolean
}>()

const label = computed(() => {
	if (props.status === 'scheduled') {
		return t('rechnungswerk', 'Lastschrift eingeplant')
	}
	if (props.status === 'submitted') {
		return t('rechnungswerk', 'Lastschrift eingereicht')
	}
	return t('rechnungswerk', 'Rücklastschrift')
})
</script>

<style scoped>
.rw-debit-chip--returned {
	color: var(--color-error-text);
	border-color: var(--color-error);
}
</style>
