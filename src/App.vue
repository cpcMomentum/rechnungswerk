<template>
	<NcContent appName="rechnungswerk">
		<template v-if="!store.loaded || (hasAccess && !companiesReady && !companiesFailed)">
			<NcAppContent>
				<NcLoadingIcon class="rw-app-loading" :size="44" />
			</NcAppContent>
		</template>

		<template v-else-if="!hasAccess">
			<NcAppContent>
				<NcEmptyContent :name="t('rechnungswerk', 'Kein Zugriff')"
					:description="t('rechnungswerk', 'Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.')">
					<template #icon><LockIcon :size="20" /></template>
					<template #action>
						<div class="rw-no-access-keys">
							<McpKeysSettings silent />
						</div>
					</template>
				</NcEmptyContent>
			</NcAppContent>
		</template>

		<template v-else-if="companiesFailed">
			<NcAppContent>
				<NcEmptyContent :name="t('rechnungswerk', 'Laden fehlgeschlagen')">
					<template #icon><AlertCircleOutlineIcon :size="20" /></template>
					<template #action>
						<NcButton @click="fetchCompanies">{{ t('rechnungswerk', 'Erneut versuchen') }}</NcButton>
					</template>
				</NcEmptyContent>
			</NcAppContent>
		</template>

		<template v-else>
			<NcAppNavigation>
				<CompanySwitcher :isAdmin="isAdmin" />
				<NcAppNavigationItem :name="t('rechnungswerk', 'Rechnungen')" :to="{ name: 'invoices' }">
					<template #icon><FileDocumentIcon :size="20" /></template>
				</NcAppNavigationItem>
				<NcAppNavigationItem :name="t('rechnungswerk', 'Aufträge')" :to="{ name: 'orders' }">
					<template #icon><ClipboardTextOutlineIcon :size="20" /></template>
				</NcAppNavigationItem>
				<NcAppNavigationItem v-if="sepa || sepaOpenBatches()" :name="t('rechnungswerk', 'Lastschriften')" :to="{ name: 'sepa-batches' }">
					<template #icon><BankTransferInIcon :size="20" /></template>
				</NcAppNavigationItem>
				<NcAppNavigationItem :name="t('rechnungswerk', 'Serienrechnungen')" :to="{ name: 'recurring' }">
					<template #icon><CalendarClockOutlineIcon :size="20" /></template>
				</NcAppNavigationItem>
				<NcAppNavigationItem :name="t('rechnungswerk', 'Angebote')" :to="{ name: 'quotes' }">
					<template #icon><FileDocumentOutlineIcon :size="20" /></template>
				</NcAppNavigationItem>
				<NcAppNavigationItem :name="t('rechnungswerk', 'Kunden')" :to="{ name: 'customers' }">
					<template #icon><AccountGroupIcon :size="20" /></template>
				</NcAppNavigationItem>
				<NcAppNavigationItem :name="t('rechnungswerk', 'Produkte')" :to="{ name: 'products' }">
					<template #icon><PackageVariantIcon :size="20" /></template>
				</NcAppNavigationItem>
				<NcAppNavigationItem :name="t('rechnungswerk', 'Textbausteine')" :to="{ name: 'text-snippets' }">
					<template #icon><TextBoxIcon :size="20" /></template>
				</NcAppNavigationItem>
				<NcAppNavigationItem :name="t('rechnungswerk', 'Auswertung')" :to="{ name: 'reports' }">
					<template #icon><ChartBarIcon :size="20" /></template>
				</NcAppNavigationItem>
				<NcAppNavigationItem :name="t('rechnungswerk', 'E-Rechnung prüfen')" :to="{ name: 'einvoice-check' }">
					<template #icon><FileCheckOutlineIcon :size="20" /></template>
				</NcAppNavigationItem>
				<template #footer>
					<NcAppNavigationItem :name="t('rechnungswerk', 'Protokoll')" :to="{ name: 'audit' }">
						<template #icon><HistoryIcon :size="20" /></template>
					</NcAppNavigationItem>
					<NcAppNavigationItem :name="t('rechnungswerk', 'Neuerungen')" @click="openWhatsNew">
						<template #icon><BullhornOutlineIcon :size="20" /></template>
					</NcAppNavigationItem>
					<NcAppNavigationItem :name="t('rechnungswerk', 'Einstellungen')" :to="{ name: 'my-contact' }">
						<template #icon><CogIcon :size="20" /></template>
					</NcAppNavigationItem>
					<NcAppNavigationItem v-if="isAdmin" :name="t('rechnungswerk', 'Verwaltung')" :to="{ name: 'settings' }">
						<template #icon><ShieldAccountIcon :size="20" /></template>
					</NcAppNavigationItem>
					<SourceCodeLink />
				</template>
			</NcAppNavigation>
			<NcAppContent>
				<router-view :key="companyReload" />
			</NcAppContent>

			<!-- „Was ist neu?"-Fenster (#308): erst wenn der Zugriff feststeht. -->
			<WhatsNewDialog ref="whatsNew" />
		</template>
	</NcContent>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import NcContent from '@nextcloud/vue/components/NcContent'
import NcAppNavigation from '@nextcloud/vue/components/NcAppNavigation'
import NcAppNavigationItem from '@nextcloud/vue/components/NcAppNavigationItem'
import NcAppContent from '@nextcloud/vue/components/NcAppContent'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcEmptyContent from '@nextcloud/vue/components/NcEmptyContent'
import NcLoadingIcon from '@nextcloud/vue/components/NcLoadingIcon'
import FileDocumentIcon from 'vue-material-design-icons/FileDocument.vue'
import FileDocumentOutlineIcon from 'vue-material-design-icons/FileDocumentOutline.vue'
import AccountGroupIcon from 'vue-material-design-icons/AccountGroup.vue'
import PackageVariantIcon from 'vue-material-design-icons/PackageVariant.vue'
import TextBoxIcon from 'vue-material-design-icons/TextBox.vue'
import BullhornOutlineIcon from 'vue-material-design-icons/BullhornOutline.vue'
import ChartBarIcon from 'vue-material-design-icons/ChartBar.vue'
import FileCheckOutlineIcon from 'vue-material-design-icons/FileCheckOutline.vue'
import CogIcon from 'vue-material-design-icons/Cog.vue'
import ShieldAccountIcon from 'vue-material-design-icons/ShieldAccount.vue'
import HistoryIcon from 'vue-material-design-icons/History.vue'
import AlertCircleOutlineIcon from 'vue-material-design-icons/AlertCircleOutline.vue'
import LockIcon from 'vue-material-design-icons/Lock.vue'
import BankTransferInIcon from 'vue-material-design-icons/BankTransferIn.vue'
import ClipboardTextOutlineIcon from 'vue-material-design-icons/ClipboardTextOutline.vue'
import CalendarClockOutlineIcon from 'vue-material-design-icons/CalendarClockOutline.vue'
import CompanySwitcher from '@/components/CompanySwitcher.vue'
import WhatsNewDialog from '@/components/WhatsNewDialog.vue'
import SourceCodeLink from '@/components/SourceCodeLink.vue'
import McpKeysSettings from '@/components/McpKeysSettings.vue'
import { usePermissionStore } from '@/stores/permissionStore'
import { companyReload, loadCompanies } from '@/company'
import { sepaEnabled, sepaOpenBatches } from '@/werkplusFeatures'

const store = usePermissionStore()
const hasAccess = computed(() => store.info?.hasAccess ?? false)
const sepa = sepaEnabled()
const isAdmin = computed(() => store.info?.isAdmin ?? false)
const whatsNew = ref<InstanceType<typeof WhatsNewDialog> | null>(null)

// Der Punkt hat kein Router-Ziel; ohne preventDefault springt href="#" auf die Startseite.
function openWhatsNew(event?: Event) {
	event?.preventDefault()
	whatsNew.value?.openArchive()
}

const companiesReady = ref(false)
const companiesFailed = ref(false)

// The first list must already know the company it belongs to.
async function fetchCompanies() {
	companiesFailed.value = false
	try {
		await loadCompanies()
		companiesReady.value = true
	} catch {
		companiesFailed.value = true
	}
}

onMounted(async () => {
	await store.fetch()
	if (hasAccess.value) {
		await fetchCompanies()
	}
})
</script>

<style scoped>
.rw-app-loading {
	margin: 25vh auto 0;
}

.rw-no-access-keys {
	width: min(640px, 100%);
	margin-inline: auto;
	text-align: start;
}
</style>
