<!--
	SPDX-FileCopyrightText: 2026 cpcMomentum
	SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div class="mcp">
		<p class="mcp__hint">
			{{ t('rechnungswerk', 'Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.') }}
		</p>

		<NcNoteCard v-if="restricted" type="info" :text="t('rechnungswerk', 'Diesen Bereich verwalten Nextcloud-Server-Administratoren.')" />
		<NcNoteCard v-if="loadError" type="error" :text="loadError" />

		<template v-if="status">
			<NcNoteCard v-if="!status.licensed" type="info">
				<p>{{ t('rechnungswerk', 'Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.') }}</p>
				<WerkPlusUnlockLink />
			</NcNoteCard>

			<NcCheckboxRadioSwitch :modelValue="status.switchedOn"
				:disabled="busy || (!status.licensed && !status.switchedOn)"
				type="switch"
				@update:modelValue="toggle">
				{{ t('rechnungswerk', 'MCP-Endpunkt eingeschaltet') }}
			</NcCheckboxRadioSwitch>

			<NcNoteCard v-if="actionError" type="error" :text="actionError" />

			<NcNoteCard v-if="status.switchedOn && status.ready" type="success">
				<p>{{ t('rechnungswerk', 'Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:') }}</p>
				<p><code>{{ status.resourceUrl }}</code></p>
			</NcNoteCard>
			<NcNoteCard v-else-if="status.switchedOn && status.problems.length" type="warning">
				<p v-for="problem in status.problems" :key="problem" class="mcp__problem">
					{{ problem }}
				</p>
			</NcNoteCard>

			<p class="mcp__hint mcp__hint--small">
				{{ t('rechnungswerk', 'Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.') }}
				<a class="mcp__link"
					href="https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md"
					target="_blank"
					rel="noopener noreferrer">{{ t('rechnungswerk', 'Anleitung öffnen') }}</a>
			</p>

			<h4 class="mcp__subheading">
				{{ t('rechnungswerk', 'Gültigkeit neuer Schlüssel') }}
			</h4>
			<NcNoteCard v-if="daysError" type="error" :text="daysError" />
			<div class="mcp__row">
				<NcTextField id="mcp-key-days"
					v-model="days"
					class="mcp__days"
					type="number"
					:min="status.minKeyDays"
					:max="status.maxKeyDays"
					:labelOutside="true"
					:label="t('rechnungswerk', 'Gültigkeit neuer Schlüssel (Tage)')"
					:disabled="busy" />
				<NcButton :disabled="busy || days === String(status.keyDays)" @click="saveDays">
					{{ t('rechnungswerk', 'Speichern') }}
				</NcButton>
			</div>
			<p class="mcp__hint mcp__hint--small">
				{{ t('rechnungswerk', 'Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.', { min: String(status.minKeyDays), max: String(status.maxKeyDays) }) }}
			</p>

			<h4 class="mcp__subheading">
				{{ t('rechnungswerk', 'Zugänge') }}
			</h4>
			<p v-if="status.accesses.length === 0" class="mcp__hint">
				{{ t('rechnungswerk', 'Noch keine Verbindungen.') }}
			</p>
			<div v-else class="mcp__scroll">
				<table class="mcp__table">
					<thead>
						<tr>
							<th scope="col">
								{{ t('rechnungswerk', 'Person') }}
							</th>
							<th scope="col">
								{{ t('rechnungswerk', 'Seit') }}
							</th>
							<th scope="col">
								{{ t('rechnungswerk', 'Zuletzt benutzt') }}
							</th>
							<th scope="col">
								{{ t('rechnungswerk', 'Status') }}
							</th>
							<th scope="col">
								<span class="hidden-visually">{{ t('rechnungswerk', 'Aktionen') }}</span>
							</th>
						</tr>
					</thead>
					<tbody>
						<tr v-for="access in status.accesses" :key="access.id">
							<th scope="row">
								{{ access.displayName }}
								<span class="mcp__sub">{{ accessText(access) }}</span>
							</th>
							<td>{{ formatUnixDate(access.firstSeen) }}</td>
							<td>{{ formatUnixDate(access.lastUsed) }}</td>
							<td>
								<span v-if="access.blockedAt !== null" class="mcp__blocked">{{ t('rechnungswerk', 'Gesperrt') }}</span>
								<template v-else>
									{{ t('rechnungswerk', 'Aktiv') }}
								</template>
							</td>
							<td>
								<NcButton v-if="access.blockedAt !== null" :disabled="busy" @click="changeAccess(access, false)">
									{{ t('rechnungswerk', 'Person entsperren') }}
								</NcButton>
								<NcButton v-else :disabled="busy" @click="changeAccess(access, true)">
									{{ t('rechnungswerk', 'Person sperren') }}
								</NcButton>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<p class="mcp__hint mcp__hint--small">
				{{ t('rechnungswerk', 'Eine Sperre gilt für die ganze Person: für alle ihre Schlüssel und verbundenen Werkzeuge, auch für später angelegte.') }}
			</p>
			<p class="mcp__hint mcp__hint--small">
				{{ t('rechnungswerk', 'Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.') }}
			</p>
		</template>
	</div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import NcCheckboxRadioSwitch from '@nextcloud/vue/components/NcCheckboxRadioSwitch'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import NcTextField from '@nextcloud/vue/components/NcTextField'
import McpService, { type McpAccess, type McpStatus } from '@/api/mcp'
import { formatUnixDate } from '@/utils/mcpUi'
import WerkPlusUnlockLink from '@/components/WerkPlusUnlockLink.vue'

const status = ref<McpStatus | null>(null)
const busy = ref(false)
const loadError = ref('')
const restricted = ref(false)
const actionError = ref('')
const days = ref('')
const daysError = ref('')

async function load(): Promise<void> {
	try {
		status.value = await McpService.get()
		days.value = String(status.value.keyDays)
	} catch (e: unknown) {
		// 403 ist hier kein Fehler: der Endpunkt lässt bewusst nur Nextcloud-Server-Admins zu.
		if ((e as { response?: { status?: number } }).response?.status === 403) {
			restricted.value = true
		} else {
			loadError.value = t('rechnungswerk', 'Der Stand des KI-Zugriffs konnte nicht geladen werden.')
		}
	}
}

async function toggle(on: boolean): Promise<void> {
	busy.value = true
	actionError.value = ''
	try {
		status.value = await McpService.setSwitchedOn(on)
	} catch (e: unknown) {
		actionError.value = errorMessage(e)
	} finally {
		busy.value = false
	}
}

function errorMessage(e: unknown): string {
	const data = (e as { response?: { data?: { error?: string } } }).response?.data
	return data?.error ?? t('rechnungswerk', 'Die Einstellung konnte nicht gespeichert werden.')
}

async function saveDays(): Promise<void> {
	daysError.value = ''
	const value = Number(days.value)
	if (days.value.trim() === '' || !Number.isInteger(value)) {
		daysError.value = t('rechnungswerk', 'Bitte eine ganze Zahl eingeben.')
		return
	}

	busy.value = true
	try {
		status.value = await McpService.setKeyDays(value)
		days.value = String(status.value.keyDays)
	} catch (e: unknown) {
		daysError.value = errorMessage(e)
	} finally {
		busy.value = false
	}
}

function accessText(access: McpAccess): string {
	if (access.via === 'key') {
		return access.keyName === null
			? t('rechnungswerk', 'Schlüssel (gelöscht)')
			: t('rechnungswerk', 'Schlüssel „{name}“', { name: access.keyName })
	}
	const short = access.credential.length > 16 ? `${access.credential.slice(0, 16)}…` : access.credential
	return t('rechnungswerk', 'OAuth-Client {id}', { id: short })
}

async function changeAccess(access: McpAccess, block: boolean): Promise<void> {
	busy.value = true
	actionError.value = ''
	try {
		status.value = block ? await McpService.blockAccess(access.id) : await McpService.unblockAccess(access.id)
	} catch (e: unknown) {
		actionError.value = errorMessage(e)
	} finally {
		busy.value = false
	}
}

onMounted(load)
</script>

<style scoped>
.mcp__hint {
	color: var(--color-text-maxcontrast);
	margin: 0 0 12px;
}

.mcp__hint--small {
	margin-top: 12px;
	font-size: 0.9em;
}

.mcp__problem + .mcp__problem {
	margin-top: 8px;
}

.mcp__link {
	display: inline-block;
	font-weight: 600;
}

.mcp__subheading {
	margin: 24px 0 8px;
	font-size: 14px;
}

.mcp__row {
	display: flex;
	align-items: center;
	gap: 8px;
}

.mcp__days {
	max-width: 160px;
}

.mcp__scroll {
	overflow-x: auto;
}

.mcp__table {
	width: 100%;
	border-collapse: collapse;
}

.mcp__table th,
.mcp__table td {
	padding: 6px 8px;
	text-align: start;
	vertical-align: middle;
}

.mcp__table th {
	white-space: normal;
}

.mcp__sub {
	display: block;
	font-size: 13px;
	font-weight: normal;
	color: var(--color-text-maxcontrast);
}

.mcp__blocked {
	color: var(--color-error-text, var(--color-error));
}

.mcp :deep(code) {
	word-break: break-all;
}
</style>
