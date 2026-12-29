<!--
SPDX-FileCopyrightText: 2026 cpcMomentum
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div class="rw-view">
		<div class="rw-view__head">
			<h2>{{ t('rechnungswerk', 'Aufträge') }}</h2>
			<NcButton v-if="canEdit && !locked" variant="primary" @click="router.push({ name: 'order-new' })">
				<template #icon><PlusIcon :size="20" /></template>
				{{ t('rechnungswerk', 'Neuer Auftrag') }}
			</NcButton>
		</div>

		<NcNoteCard v-if="error" type="error" :text="error" />
		<NcNoteCard v-if="locked" type="info"
			:text="t('rechnungswerk', 'Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.')">
			<template #actions>
				<WerkPlusUnlockLink />
			</template>
		</NcNoteCard>

		<NcLoadingIcon v-if="store.loading && store.orders.length === 0" :size="32" />
		<NcEmptyContent v-else-if="store.orders.length === 0 && !error"
			:name="t('rechnungswerk', 'Noch keine Aufträge')"
			:description="t('rechnungswerk', 'Lege einen Auftrag an, um ihn in Abschlägen abzurechnen. Aus einem Angebot geht das auch direkt.')">
			<template #icon><ClipboardTextOutlineIcon :size="20" /></template>
		</NcEmptyContent>

		<div v-else-if="store.orders.length > 0" class="rw-table-wrap">
			<table class="rw-table">
				<thead>
					<tr>
						<th>{{ t('rechnungswerk', 'Status') }}</th>
						<th>{{ t('rechnungswerk', 'Auftrag') }}</th>
						<th>{{ t('rechnungswerk', 'Kunde') }}</th>
						<th class="num">{{ t('rechnungswerk', 'Auftragssumme netto') }}</th>
						<th class="num">{{ t('rechnungswerk', 'Berechnet netto') }}</th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="order in store.orders" :key="order.id" class="rw-row-clickable" @click="open(order.id)">
						<td>{{ order.orderStatus === 'settled' ? t('rechnungswerk', 'Abgerechnet') : t('rechnungswerk', 'Läuft') }}</td>
						<td>
							<router-link :to="{ name: 'order-detail', params: { id: String(order.id) } }" @click.stop>{{ order.orderTitle }}</router-link>
						</td>
						<td>{{ order.recipientName ?? '—' }}</td>
						<td class="num">{{ formatCents(order.subtotalCents) }}</td>
						<td class="num">{{ formatCents(order.finalNetCents ?? order.invoicedNetCents) }}</td>
					</tr>
				</tbody>
			</table>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { translate as t } from '@nextcloud/l10n'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcEmptyContent from '@nextcloud/vue/components/NcEmptyContent'
import NcLoadingIcon from '@nextcloud/vue/components/NcLoadingIcon'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import ClipboardTextOutlineIcon from 'vue-material-design-icons/ClipboardTextOutline.vue'
import PlusIcon from 'vue-material-design-icons/Plus.vue'
import WerkPlusUnlockLink from '@/components/WerkPlusUnlockLink.vue'
import { useOrderStore } from '@/stores/orderStore'
import { usePermissionStore } from '@/stores/permissionStore'
import { formatCents } from '@/utils/money'
import { progressInvoicesEnabled } from '@/werkplusFeatures'

const router = useRouter()
const store = useOrderStore()
const permissionStore = usePermissionStore()
const canEdit = computed(() => permissionStore.info?.canEdit === true)
const locked = !progressInvoicesEnabled()
const error = ref('')

function open(id: number) {
	router.push({ name: 'order-detail', params: { id: String(id) } })
}

onMounted(() => {
	store.fetchAll().catch((e: { message?: string }) => {
		error.value = e.message ?? t('rechnungswerk', 'Laden fehlgeschlagen')
	})
})
</script>
