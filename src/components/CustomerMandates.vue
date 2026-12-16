<!--
SPDX-FileCopyrightText: 2026 cpcMomentum
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div class="rw-mandates">
		<NcNoteCard v-if="error" type="error" :text="error" />

		<div v-if="mandates.length > 0" class="rw-mandates__wrap">
			<table class="rw-mandates__table">
				<thead>
					<tr>
						<th>{{ t('rechnungswerk', 'Referenz') }}</th>
						<th>{{ t('rechnungswerk', 'Art') }}</th>
						<th>{{ t('rechnungswerk', 'Konto') }}</th>
						<th>{{ t('rechnungswerk', 'Unterschrift') }}</th>
						<th>{{ t('rechnungswerk', 'Status') }}</th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="m in mandates" :key="m.id" :class="{ 'rw-mandates__row--inactive': m.status !== 'active' }">
						<td>{{ m.reference }}</td>
						<td>
							{{ schemeLabel(m.scheme) }}
							<div class="rw-mandates__muted">{{ m.recurring ? t('rechnungswerk', 'wiederkehrend') : t('rechnungswerk', 'einmalig') }}</div>
						</td>
						<td>
							{{ m.accountHolder }}
							<div class="rw-mandates__iban">{{ m.ibanMasked }}</div>
						</td>
						<td>{{ formatDay(m.signedAt) }}</td>
						<td>
							{{ statusLabel(m.status) }}
							<NcButton v-if="m.status !== 'revoked' && m.status !== 'completed'" variant="tertiary" :disabled="busy" @click="revokeTarget = m">
								{{ t('rechnungswerk', 'Widerrufen') }}
							</NcButton>
						</td>
					</tr>
				</tbody>
			</table>
		</div>

		<p v-else-if="loaded" class="rw-mandates__muted">
			{{ t('rechnungswerk', 'Für diesen Kunden sind keine SEPA-Mandate hinterlegt.') }}
		</p>

		<ConfirmDialog
			:open="revokeTarget !== null"
			:name="t('rechnungswerk', 'Mandat widerrufen')"
			:message="revokeTarget ? t('rechnungswerk', 'Mandat {reference} widerrufen? Danach wird darüber nichts mehr eingezogen. Ein Widerruf lässt sich nicht rückgängig machen.', { reference: revokeTarget.reference }) : ''"
			:confirmLabel="t('rechnungswerk', 'Widerrufen')"
			destructive
			@close="revokeTarget = null"
			@confirm="onRevoke" />
	</div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import { listMandates, revokeMandate, type Mandate } from '@/api/mandates'

const props = defineProps<{
	customerId: number
}>()

const mandates = ref<Mandate[]>([])
const loaded = ref(false)
const busy = ref(false)
const error = ref('')
const revokeTarget = ref<Mandate | null>(null)

function schemeLabel(scheme: Mandate['scheme']): string {
	return scheme === 'B2B' ? t('rechnungswerk', 'Firmenlastschrift') : t('rechnungswerk', 'Basislastschrift')
}

function statusLabel(status: Mandate['status']): string {
	if (status === 'revoked') {
		return t('rechnungswerk', 'Widerrufen')
	}
	if (status === 'expired') {
		return t('rechnungswerk', 'Abgelaufen')
	}
	if (status === 'completed') {
		return t('rechnungswerk', 'Beendet')
	}
	return t('rechnungswerk', 'Aktiv')
}

function formatDay(day: string): string {
	const [y, m, d] = day.split('-').map(Number)
	return new Date(y, m - 1, d).toLocaleDateString()
}

async function load(): Promise<void> {
	try {
		mandates.value = await listMandates(props.customerId)
		error.value = ''
	} catch (e) {
		error.value = (e as { message?: string }).message ?? t('rechnungswerk', 'Mandate konnten nicht geladen werden.')
	} finally {
		loaded.value = true
	}
}

async function onRevoke(): Promise<void> {
	const target = revokeTarget.value
	revokeTarget.value = null
	if (target === null) {
		return
	}
	busy.value = true
	try {
		await revokeMandate(target.id)
		await load()
	} catch (e) {
		error.value = (e as { message?: string }).message ?? t('rechnungswerk', 'Widerrufen fehlgeschlagen.')
	} finally {
		busy.value = false
	}
}

watch(() => props.customerId, load)
onMounted(load)
</script>

<style scoped>
.rw-mandates__wrap {
	overflow-x: auto;
}

.rw-mandates__table {
	width: 100%;
	border-collapse: collapse;
	font-size: 0.95em;
}

.rw-mandates__iban {
	font-family: var(--font-face-monospace, monospace);
	white-space: nowrap;
	color: var(--color-text-maxcontrast);
}

.rw-mandates__table th,
.rw-mandates__table td {
	text-align: start;
	padding: 6px 4px;
	border-bottom: 1px solid var(--color-border);
	vertical-align: top;
}

.rw-mandates__row--inactive td {
	color: var(--color-text-maxcontrast);
}

.rw-mandates__muted {
	color: var(--color-text-maxcontrast);
	font-size: 0.9em;
	margin: 0;
}

</style>
