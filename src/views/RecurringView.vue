<template>
	<div class="rw-view">
		<div class="rw-view__head">
			<h2>{{ t('rechnungswerk', 'Serienrechnungen') }}</h2>
			<NcButton v-if="canEdit" variant="primary" @click="newSeries">
				{{ t('rechnungswerk', 'Serie anlegen') }}
			</NcButton>
		</div>

		<NcNoteCard v-if="errorMessage" type="error" :text="errorMessage">
			<template v-if="werkplusLimit" #actions>
				<WerkPlusUnlockLink />
			</template>
		</NcNoteCard>
		<NcNoteCard v-if="recurringLocked" type="info"
			:text="t('rechnungswerk', 'Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.')">
			<template #actions>
				<WerkPlusUnlockLink />
			</template>
		</NcNoteCard>
		<NcNoteCard v-if="notice" type="success" :text="notice" />

		<NcLoadingIcon v-if="store.loading && store.series.length === 0" :size="32" />
		<NcEmptyContent v-else-if="!store.loading && store.series.length === 0"
			:name="t('rechnungswerk', 'Noch keine Serienrechnungen')"
			:description="t('rechnungswerk', 'Lege eine Serie aus einer Rechnungsvorlage an. Zu jedem Termin entsteht automatisch eine Rechnung, als Entwurf zur Prüfung oder gleich festgeschrieben.')">
			<template #icon><CalendarClockOutlineIcon :size="20" /></template>
		</NcEmptyContent>

		<div v-else-if="store.series.length > 0" class="rw-table-wrap">
			<table class="rw-table">
				<thead>
					<tr>
						<th>{{ t('rechnungswerk', 'Status') }}</th>
						<th>{{ t('rechnungswerk', 'Name') }}</th>
						<th>{{ t('rechnungswerk', 'Empfänger') }}</th>
						<th>{{ t('rechnungswerk', 'Intervall') }}</th>
						<th>{{ t('rechnungswerk', 'Nächster Termin') }}</th>
						<th>{{ t('rechnungswerk', 'Modus') }}</th>
						<th class="num">{{ t('rechnungswerk', 'Brutto') }}</th>
						<th class="rw-col-actions"></th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="item in store.series" :key="item.id"
						class="rw-row-clickable rw-recurring-row" @click="openSeries(item.id)">
						<td>
							{{ statusLabel(item.status) }}
							<span v-if="item.status === 'paused' && item.pauseReason === 'owner_no_access'" class="rw-status-note">
								{{ t('rechnungswerk', 'Zuständige Person ohne Zugriff') }}
							</span>
							<span v-if="item.lastErrorCode" class="rw-status-note">
								{{ t('rechnungswerk', 'Letzter Lauf fehlgeschlagen') }}
							</span>
							<span v-if="item.openFailure" class="rw-status-note">
								{{ item.openFailure === 'commit_failed' ? t('rechnungswerk', 'Festschreiben gescheitert') : t('rechnungswerk', 'Versand gescheitert') }}
							</span>
						</td>
						<td>{{ item.name }}</td>
						<td>{{ item.template.recipientName ?? t('rechnungswerk', 'Ohne Empfänger') }}</td>
						<td>{{ intervalLabel(item.intervalMonths) }}</td>
						<td>{{ formatIsoDate(item.nextRunDate) }}</td>
						<td>{{ modeLabel(item.mode) }}</td>
						<td class="num">{{ formatCents(item.template.totalCents) }}</td>
						<td class="rw-col-actions">
							<div v-if="canManage" class="rw-actions">
								<NcButton v-if="item.status === 'active'" variant="tertiary" @click.stop="askPause(item)">
									{{ t('rechnungswerk', 'Anhalten') }}
								</NcButton>
								<NcButton v-else-if="item.status === 'paused' && canEdit" variant="tertiary" @click.stop="askResume(item)">
									{{ t('rechnungswerk', 'Fortsetzen') }}
								</NcButton>
								<NcButton v-if="item.status !== 'ended' && canEdit" variant="tertiary" @click.stop="askEnd(item)">
									{{ t('rechnungswerk', 'Beenden') }}
								</NcButton>
								<NcButton variant="tertiary" @click.stop="askDelete(item)">
									{{ t('rechnungswerk', 'Löschen') }}
								</NcButton>
							</div>
						</td>
					</tr>
				</tbody>
			</table>
		</div>

		<ConfirmDialog :open="dialog === 'pause'" :name="t('rechnungswerk', 'Serie anhalten')"
			:message="t('rechnungswerk', 'Solange die Serie angehalten ist, werden für sie keine Termine vorgemerkt.')"
			:confirmLabel="t('rechnungswerk', 'Anhalten')" @close="closeDialog" @confirm="doPause" />
		<ConfirmDialog :open="dialog === 'resume'" :name="t('rechnungswerk', 'Serie fortsetzen')"
			:message="t('rechnungswerk', 'Wie sollen verpasste Termine behandelt werden?')"
			:confirmLabel="t('rechnungswerk', 'Fortsetzen')" @close="closeDialog" @confirm="doResume">
			<label class="rw-resume-choice">
				<input v-model="catchUp" type="checkbox" />
				{{ t('rechnungswerk', 'Verpasste Termine als Entwürfe nachholen') }}
			</label>
		</ConfirmDialog>
		<ConfirmDialog :open="dialog === 'end'" :name="t('rechnungswerk', 'Serie beenden')"
			:message="t('rechnungswerk', 'Die Serie wird endgültig beendet. Bereits erzeugte Rechnungen bleiben unverändert.')"
			:confirmLabel="t('rechnungswerk', 'Beenden')" destructive @close="closeDialog" @confirm="doEnd" />
		<ConfirmDialog :open="dialog === 'delete'" :name="t('rechnungswerk', 'Serie löschen')"
			:message="t('rechnungswerk', 'Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden.')"
			:confirmLabel="t('rechnungswerk', 'Löschen')" destructive @close="closeDialog" @confirm="doDelete" />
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
import CalendarClockOutlineIcon from 'vue-material-design-icons/CalendarClockOutline.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import WerkPlusUnlockLink from '@/components/WerkPlusUnlockLink.vue'
import { useRecurringStore } from '@/stores/recurringStore'
import { usePermissionStore } from '@/stores/permissionStore'
import { recurringEnabled } from '@/werkplusFeatures'
import type { RecurringMode, RecurringStatus, RecurringSeries } from '@/types/recurring'
import { formatCents } from '@/utils/money'
import { formatIsoDate } from '@/utils/dateFormat'

const router = useRouter()
const store = useRecurringStore()
const permissionStore = usePermissionStore()
const recurringLocked = computed(() => !recurringEnabled())
const canManage = computed(() => permissionStore.info?.canEdit === true)
const canEdit = computed(() => canManage.value && !recurringLocked.value)
const errorMessage = ref('')
const werkplusLimit = ref(false)
const notice = ref('')
const dialog = ref<'pause' | 'resume' | 'end' | 'delete' | null>(null)
const target = ref<RecurringSeries | null>(null)
const catchUp = ref(false)

const statusLabel = (status: RecurringStatus): string => ({
	active: t('rechnungswerk', 'Aktiv'),
	paused: t('rechnungswerk', 'Angehalten'),
	ended: t('rechnungswerk', 'Beendet'),
}[status])
const intervalLabel = (months: number): string => {
	if (months === 1) { return t('rechnungswerk', 'monatlich') }
	if (months === 3) { return t('rechnungswerk', 'vierteljährlich') }
	if (months === 6) { return t('rechnungswerk', 'halbjährlich') }
	return t('rechnungswerk', 'jährlich')
}
const modeLabel = (mode: RecurringMode): string => ({
	draft: t('rechnungswerk', 'Nur Entwürfe'),
	commit: t('rechnungswerk', 'Festschreiben'),
	commit_send: t('rechnungswerk', 'Festschreiben und senden'),
}[mode])

function newSeries() {
	if (canEdit.value) {
		router.push({ name: 'recurring-new' })
	}
}
function openSeries(id: number) {
	router.push({ name: 'recurring-detail', params: { id: String(id) } })
}
function askPause(item: RecurringSeries) {
	target.value = item
	dialog.value = 'pause'
}
function askResume(item: RecurringSeries) {
	if (!canEdit.value) { return }
	target.value = item
	catchUp.value = false
	dialog.value = 'resume'
}
function askEnd(item: RecurringSeries) {
	if (!canEdit.value) { return }
	target.value = item
	dialog.value = 'end'
}
function askDelete(item: RecurringSeries) {
	target.value = item
	dialog.value = 'delete'
}
function closeDialog() {
	dialog.value = null
	target.value = null
}
function showError(error: unknown, fallback: string) {
	const apiError = error as { message?: string, werkplusLimit?: boolean }
	errorMessage.value = apiError.message ?? fallback
	werkplusLimit.value = apiError.werkplusLimit === true
}

async function doPause() {
	if (!target.value) { return }
	try {
		await store.pause(target.value.id)
		notice.value = t('rechnungswerk', 'Serie angehalten.')
		closeDialog()
	} catch (error) {
		showError(error, t('rechnungswerk', 'Anhalten fehlgeschlagen'))
	}
}
async function doResume() {
	if (!target.value) { return }
	try {
		await store.resume(target.value.id, catchUp.value)
		notice.value = t('rechnungswerk', 'Serie fortgesetzt.')
		closeDialog()
	} catch (error) {
		showError(error, t('rechnungswerk', 'Fortsetzen fehlgeschlagen'))
	}
}
async function doEnd() {
	if (!target.value) { return }
	try {
		await store.end(target.value.id)
		notice.value = t('rechnungswerk', 'Serie beendet.')
		closeDialog()
	} catch (error) {
		showError(error, t('rechnungswerk', 'Beenden fehlgeschlagen'))
	}
}
async function doDelete() {
	if (!target.value) { return }
	try {
		await store.remove(target.value.id)
		notice.value = t('rechnungswerk', 'Serie gelöscht.')
		closeDialog()
	} catch (error) {
		showError(error, t('rechnungswerk', 'Löschen fehlgeschlagen'))
	}
}

onMounted(() => {
	store.fetchAll().catch((error: unknown) => showError(error, t('rechnungswerk', 'Laden fehlgeschlagen')))
})
</script>

<style scoped>
.rw-resume-choice {
	display: flex;
	align-items: flex-start;
	gap: 8px;
	margin-top: 12px;
}
.rw-resume-choice input {
	margin-top: 3px;
}
.rw-status-note {
	display: block;
	font-size: 11px;
	color: var(--color-text-maxcontrast);
}
</style>
