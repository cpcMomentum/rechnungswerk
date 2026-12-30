<!--
	SPDX-FileCopyrightText: 2026 cpcMomentum
	SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div>
		<p class="rw-muted">{{ t('rechnungswerk', 'Jede Firma hat eigene Daten, Rechnungsnummern, DATEV-Adresse und ein eigenes Mailkonto. Kunden, Produkte und Textbausteine gelten für alle Firmen gemeinsam.') }}</p>
		<NcNoteCard v-if="error" type="error" :text="error" />
		<ul class="rw-companies">
			<li v-for="company in companies" :key="company.id" class="rw-companies__row">
				<CompanyBadge :company="company" :detail="company.archived ? t('rechnungswerk', 'Archiviert') : company.first ? t('rechnungswerk', 'Erste Firma') : undefined" />
				<div class="rw-companies__actions">
					<NcButton :aria-label="t('rechnungswerk', '{name} bearbeiten', { name: company.name }, undefined, { escape: false })" @click="edit(company)">
						{{ t('rechnungswerk', 'Bearbeiten') }}
					</NcButton>
					<NcButton v-if="!company.first" variant="tertiary" :disabled="busy"
						:aria-label="company.archived
							? t('rechnungswerk', '{name} wieder öffnen', { name: company.name }, undefined, { escape: false })
							: t('rechnungswerk', '{name} archivieren', { name: company.name }, undefined, { escape: false })"
						@click="company.archived ? archive(company, false) : (target = company)">
						{{ company.archived ? t('rechnungswerk', 'Wieder öffnen') : t('rechnungswerk', 'Archivieren') }}
					</NcButton>
				</div>
			</li>
		</ul>
		<NcButton v-if="enabled" variant="primary" @click="openAdd">
			<template #icon><PlusIcon :size="20" /></template>
			{{ t('rechnungswerk', 'Firma hinzufügen') }}
		</NcButton>
		<NcNoteCard v-else type="info" :text="t('rechnungswerk', 'Weitere Firmen gehören zu WerkPlus. Die erste Firma bleibt kostenlos.')">
			<template #actions><WerkPlusUnlockLink /></template>
		</NcNoteCard>

		<ConfirmDialog :open="adding"
			:name="t('rechnungswerk', 'Firma hinzufügen')"
			:message="t('rechnungswerk', 'Bankverbindung, DATEV-Adresse und Mailkonto werden nicht von einer anderen Firma übernommen. Du trägst sie danach ein.')"
			:confirmLabel="t('rechnungswerk', 'Anlegen')"
			@close="adding = false" @confirm="add">
			<label class="rw-field rw-companies__name">
				<span>{{ t('rechnungswerk', 'Firmenname') }}</span>
				<input v-model="name" class="rw-input" type="text" maxlength="255" data-test="company-name" @keydown.enter.prevent="add">
			</label>
			<NcNoteCard v-if="addError" type="error" :text="addError" />
		</ConfirmDialog>
		<ConfirmDialog :open="target !== null"
			:name="t('rechnungswerk', 'Firma archivieren')"
			:message="t('rechnungswerk', 'Alle Belege bleiben lesbar. Neue Belege lassen sich für diese Firma nicht mehr anlegen. Du kannst sie jederzeit wieder öffnen.')"
			:confirmLabel="t('rechnungswerk', 'Archivieren')"
			@close="target = null" @confirm="target && archive(target, true)" />
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import PlusIcon from 'vue-material-design-icons/Plus.vue'
import CompanyBadge from '@/components/CompanyBadge.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import WerkPlusUnlockLink from '@/components/WerkPlusUnlockLink.vue'
import { archiveCompany, companies, createCompany, loadCompanies, type Company } from '@/company'
import { companiesEnabled } from '@/werkplusFeatures'

const emit = defineEmits<{ edit: [id: number] }>()

const enabled = companiesEnabled()
const adding = ref(false)
const name = ref('')
const addError = ref('')
const error = ref('')
const busy = ref(false)
const target = ref<Company | null>(null)

const messageOf = (e: unknown): string => (e as { message?: string }).message ?? t('rechnungswerk', 'Speichern fehlgeschlagen')

function edit(company: Company) {
	emit('edit', company.id)
}

function openAdd() {
	name.value = ''
	addError.value = ''
	adding.value = true
}

async function add() {
	if (busy.value) { return }
	busy.value = true
	addError.value = ''
	try {
		const created = await createCompany(name.value)
		await loadCompanies()
		adding.value = false
		edit(created)
	} catch (e) {
		addError.value = messageOf(e)
	} finally {
		busy.value = false
	}
}

async function archive(company: Company, archived: boolean) {
	if (busy.value) { return }
	busy.value = true
	error.value = ''
	target.value = null
	try {
		await archiveCompany(company.id, archived)
		await loadCompanies()
	} catch (e) {
		error.value = messageOf(e)
	} finally {
		busy.value = false
	}
}
</script>

<style scoped>
.rw-companies {
	margin: 12px 0;
	padding: 0;
	list-style: none;
}
.rw-companies__row {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 8px 16px;
	padding: 10px 0;
	border-bottom: 1px solid var(--color-border);
}
.rw-companies__actions {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
}
.rw-companies__name {
	margin-top: 12px;
}
</style>
