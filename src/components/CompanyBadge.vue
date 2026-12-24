<!--
	SPDX-FileCopyrightText: 2026 cpcMomentum
	SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div class="rw-company">
		<CompanyDot :company="company" />
		<div class="rw-company__text">
			<b>{{ company.name || t('rechnungswerk', 'Firma ohne Namen') }}</b>
			<small v-if="detail">{{ detail }}</small>
		</div>
	</div>
</template>

<script setup lang="ts">
import { translate as t } from '@nextcloud/l10n'
import CompanyDot from '@/components/CompanyDot.vue'
import type { Company } from '@/company'

defineProps<{ company: Company, detail?: string }>()
</script>

<style scoped>
.rw-company {
	display: flex;
	align-items: center;
	gap: 12px;
	min-width: 0;
}
.rw-company__text {
	min-width: 0;
	overflow-wrap: anywhere;
}
.rw-company__text small {
	display: block;
	color: var(--color-text-maxcontrast);
}
</style>
