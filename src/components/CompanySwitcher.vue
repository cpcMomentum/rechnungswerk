<!--
	SPDX-FileCopyrightText: 2026 cpcMomentum
	SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div v-if="multipleCompanies && currentCompany" class="rw-company-switcher">
		<NcActions class="rw-company-switcher__menu"
			:forceMenu="true"
			:menuName="nameOf(currentCompany)"
			:aria-label="t('rechnungswerk', 'Firma wechseln, aktuell {name}', { name: nameOf(currentCompany) }, undefined, { escape: false })"
			variant="secondary">
			<template #icon><CompanyDot :company="currentCompany" /></template>
			<NcActionButton v-for="company in sorted" :key="company.id"
				type="radio"
				:modelValue="company.id === currentCompany.id"
				:closeAfterClick="true"
				@click="choose(company)">
				<template #icon><CompanyDot :company="company" menu /></template>
				{{ company.archived ? t('rechnungswerk', '{name} (archiviert)', { name: nameOf(company) }, undefined, { escape: false }) : nameOf(company) }}
			</NcActionButton>
			<NcActionSeparator v-if="isAdmin" />
			<NcActionButton v-if="isAdmin" :closeAfterClick="true" @click="router.push({ name: 'settings', query: { section: 'firmen' } })">
				<template #icon><CogIcon :size="20" /></template>
				{{ t('rechnungswerk', 'Firmen verwalten') }}
			</NcActionButton>
		</NcActions>
		<ConfirmDialog :open="target !== null"
			:name="inSettings ? t('rechnungswerk', 'Ungespeicherte Änderungen') : t('rechnungswerk', 'Firma wechseln?')"
			:message="inSettings
				? t('rechnungswerk', 'Deine Änderungen sind noch nicht gespeichert. Wenn du die Firma wechselst, gehen sie verloren.')
				: t('rechnungswerk', 'Der Entwurf wird dann ein Beleg von „{name}“, mit Briefkopf, Bankverbindung und Nummer dieser Firma.', { name: target ? nameOf(target) : '' }, undefined, { escape: false })"
			:confirmLabel="t('rechnungswerk', 'Wechseln')"
			@close="target = null" @confirm="confirmed" />
	</div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { translate as t } from '@nextcloud/l10n'
import NcActions from '@nextcloud/vue/components/NcActions'
import NcActionButton from '@nextcloud/vue/components/NcActionButton'
import NcActionSeparator from '@nextcloud/vue/components/NcActionSeparator'
import CogIcon from 'vue-material-design-icons/Cog.vue'
import CompanyDot from '@/components/CompanyDot.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import { adoptCompany, companies, currentCompany, draftStarted, multipleCompanies, selectCompany, type Company } from '@/company'

defineProps<{ isAdmin: boolean }>()

/** An opened document belongs to its company, so switching leads back to the list. */
const LIST_OF: Record<string, string> = {
	'invoice-detail': 'invoices',
	'quote-detail': 'quotes',
	'order-detail': 'orders',
	'order-edit': 'orders',
	'recurring-detail': 'recurring',
}

const route = useRoute()
const router = useRouter()
const target = ref<Company | null>(null)
const inSettings = computed(() => route.name === 'settings')
const sorted = computed(() => [...companies.value].sort((a, b) => Number(a.archived) - Number(b.archived)))

const nameOf = (company: Company): string => company.name || t('rechnungswerk', 'Firma ohne Namen')

function choose(company: Company) {
	if (company.id === currentCompany.value?.id) {
		return
	}
	// A series built from an invoice and the check of an own invoice stay with the company of that invoice.
	const list = route.query.fromInvoiceId ? 'recurring' : route.query.invoice ? 'invoices' : LIST_OF[String(route.name)]
	if (list !== undefined) {
		router.push({ name: list, query: { company: String(company.id) } })
	} else if (draftStarted()) {
		target.value = company
	} else {
		selectCompany(company.id)
	}
}

function confirmed() {
	if (target.value !== null) {
		(inSettings.value ? selectCompany : adoptCompany)(target.value.id)
	}
	target.value = null
}
</script>

<style scoped>
.rw-company-switcher {
	padding: 8px;
}
.rw-company-switcher__menu,
.rw-company-switcher__menu :deep(.action-item__menutoggle) {
	width: 100%;
}
.rw-company-switcher__menu :deep(.button-vue__wrapper) {
	justify-content: flex-start;
	gap: 8px;
}
</style>
