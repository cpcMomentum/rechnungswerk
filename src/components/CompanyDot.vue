<!--
	SPDX-FileCopyrightText: 2026 cpcMomentum
	SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<span class="rw-company-dot" :class="{ 'rw-company-dot--menu': menu }" :style="{ background: companyColor(company.id) }" aria-hidden="true">{{ companyInitials(company.name) }}</span>
</template>

<script setup lang="ts">
import { companyColor, companyInitials, type Company } from '@/company'

defineProps<{ company: Company, menu?: boolean }>()
</script>

<style scoped>
.rw-company-dot {
	flex: none;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 28px;
	height: 28px;
	border-radius: var(--border-radius-small, 6px);
	color: #fff;
	font-size: 12px;
	font-weight: 700;
}
/* Fills the icon slot of a menu entry like the icons beside it. */
.rw-company-dot--menu {
	width: 24px;
	height: 24px;
	margin: 5px;
	font-size: 11px;
}
</style>
