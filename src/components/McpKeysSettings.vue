<!--
	SPDX-FileCopyrightText: 2026 cpcMomentum
	SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div v-if="!hidden" class="mcp-keys">
		<p v-if="list ? list.allowed : !silent" class="mcp-keys__hint">
			{{ t('rechnungswerk', 'Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.') }}
		</p>

		<NcNoteCard v-if="loadError && !silent" type="error" :text="loadError" />

		<NcNoteCard v-if="list && !list.allowed" type="info" :text="t('rechnungswerk', 'Du hast keinen Zugriff mehr auf RechnungsWerk. Deine Schlüssel funktionieren deshalb nicht, würden aber wieder gelten, sobald du den Zugriff zurückbekommst. Hier kannst du sie widerrufen.')" />

		<template v-if="list?.allowed">
			<NcNoteCard v-if="!list.licensed" type="info">
				<p>{{ t('rechnungswerk', 'Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.') }}</p>
				<WerkPlusUnlockLink />
			</NcNoteCard>
			<NcNoteCard v-else-if="!list.enabled" type="info" :text="t('rechnungswerk', 'Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.')" />

			<div class="mcp-keys__block">
				<label class="mcp-keys__label" for="mcp-keys-url">{{ t('rechnungswerk', 'Server-Adresse') }}</label>
				<div class="mcp-keys__row">
					<NcTextField id="mcp-keys-url"
						:modelValue="list.url"
						:labelOutside="true"
						:label="t('rechnungswerk', 'Server-Adresse')"
						readonly />
					<NcButton :disabled="list.url === ''" @click="copyText(list.url)">
						{{ t('rechnungswerk', 'Kopieren') }}
					</NcButton>
				</div>
			</div>

			<h4 class="mcp-keys__subheading">
				{{ t('rechnungswerk', 'Neuen Schlüssel erzeugen') }}
			</h4>

			<NcNoteCard v-if="token !== ''" type="success">
				<p>{{ t('rechnungswerk', 'Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.') }}</p>
				<div class="mcp-keys__row">
					<NcTextField :modelValue="token"
						:labelOutside="true"
						:label="t('rechnungswerk', 'Neuer Schlüssel')"
						readonly />
					<NcButton @click="copyText(token)">
						{{ t('rechnungswerk', 'Kopieren') }}
					</NcButton>
					<NcButton @click="token = ''">
						{{ t('rechnungswerk', 'Schließen') }}
					</NcButton>
				</div>
			</NcNoteCard>

			<NcNoteCard v-if="createError" type="error" :text="createError" />

			<div class="mcp-keys__block">
				<label class="mcp-keys__label" for="mcp-keys-name">{{ t('rechnungswerk', 'Name des Schlüssels') }}</label>
				<NcTextField id="mcp-keys-name"
					v-model="name"
					class="mcp-keys__name"
					:labelOutside="true"
					:label="t('rechnungswerk', 'Name des Schlüssels')"
					:placeholder="t('rechnungswerk', 'z. B. Claude Code auf dem Laptop')"
					:maxlength="64"
					:disabled="busy"
					@keydown.enter="create" />
			</div>
			<NcCheckboxRadioSwitch v-model="readOnly" type="switch" :disabled="busy">
				{{ t('rechnungswerk', 'Nur lesen') }}
			</NcCheckboxRadioSwitch>
			<p class="mcp-keys__hint">
				{{ t('rechnungswerk', 'Das Werkzeug kann dann nichts ändern.') }}
			</p>
			<NcButton variant="primary" :disabled="busy || name.trim() === ''" @click="create">
				{{ t('rechnungswerk', 'Schlüssel erzeugen') }}
			</NcButton>
		</template>

		<template v-if="list">
			<h4 class="mcp-keys__subheading">
				{{ t('rechnungswerk', 'Deine Schlüssel') }}
			</h4>

			<p v-if="list.keys.length === 0 && list.allowed" class="mcp-keys__hint">
				{{ t('rechnungswerk', 'Du hast noch keinen Schlüssel.') }}
			</p>
			<div v-else-if="list.keys.length > 0" class="mcp-keys__scroll">
				<table class="mcp-keys__table">
					<thead>
						<tr>
							<th scope="col">
								{{ t('rechnungswerk', 'Name') }}
							</th>
							<th scope="col">
								{{ t('rechnungswerk', 'Läuft ab') }}
							</th>
							<th scope="col">
								{{ t('rechnungswerk', 'Zuletzt benutzt') }}
							</th>
							<th scope="col">
								<span class="hidden-visually">{{ t('rechnungswerk', 'Aktionen') }}</span>
							</th>
						</tr>
					</thead>
					<tbody>
						<tr v-for="key in list.keys" :key="key.id">
							<th scope="row">
								{{ key.name }}
								<span class="mcp-keys__sub">{{ key.readOnly ? t('rechnungswerk', 'Nur lesen') : t('rechnungswerk', 'Lesen und schreiben') }}</span>
								<span class="mcp-keys__sub">{{ t('rechnungswerk', 'Erstellt') }} {{ formatUnixDate(key.createdAt) }}</span>
							</th>
							<td>
								<span v-if="key.expired" class="mcp-keys__expired">{{ t('rechnungswerk', 'Abgelaufen') }}</span>
								<template v-else>
									{{ formatUnixDate(key.expiresAt) }}
								</template>
							</td>
							<td>{{ key.lastUsedAt === null ? t('rechnungswerk', 'Noch nie') : formatUnixDate(key.lastUsedAt) }}</td>
							<td>
								<NcButton :disabled="busy" @click="revoking = key">
									{{ t('rechnungswerk', 'Widerrufen') }}
								</NcButton>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</template>

		<template v-if="list?.allowed">
			<p class="mcp-keys__hint">
				{{ t('rechnungswerk', 'Höchstens {count} gültige Schlüssel gleichzeitig.', { count: String(list.maxKeys) }) }}
				{{ t('rechnungswerk', 'Gültigkeit eines neuen Schlüssels in Tagen: {days}', { days: String(list.keyDays) }) }}
			</p>

			<h4 class="mcp-keys__subheading">
				{{ t('rechnungswerk', 'Werkzeug einrichten') }}
			</h4>
			<p class="mcp-keys__hint">
				{{ t('rechnungswerk', 'Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.', { placeholder: placeholderText }) }}
			</p>
			<h5 class="mcp-keys__tool">
				Claude Code
			</h5>
			<pre class="mcp-keys__code">{{ claudeCode }}</pre>
			<h5 class="mcp-keys__tool">
				Cursor (~/.cursor/mcp.json)
			</h5>
			<pre class="mcp-keys__code">{{ cursorConfig }}</pre>
			<h5 class="mcp-keys__tool">
				claude.ai
			</h5>
			<p class="mcp-keys__hint">
				{{ t('rechnungswerk', 'claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.') }}
			</p>
		</template>

		<NcDialog :open="revoking !== null"
			:name="t('rechnungswerk', 'Schlüssel widerrufen?')"
			size="normal"
			@update:open="revoking = null">
			<p v-if="revoking !== null">
				{{ t('rechnungswerk', 'Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.', { name: revoking.name }) }}
			</p>
			<template #actions>
				<NcButton :disabled="busy" @click="revoking = null">
					{{ t('rechnungswerk', 'Abbrechen') }}
				</NcButton>
				<NcButton variant="error" :disabled="busy" @click="revoke">
					{{ t('rechnungswerk', 'Widerrufen') }}
				</NcButton>
			</template>
		</NcDialog>
	</div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import { showError } from '@nextcloud/dialogs'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcCheckboxRadioSwitch from '@nextcloud/vue/components/NcCheckboxRadioSwitch'
import NcDialog from '@nextcloud/vue/components/NcDialog'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import NcTextField from '@nextcloud/vue/components/NcTextField'
import McpKeyService, { type McpKey, type McpKeyList } from '@/api/mcpKeys'
import { PasswordConfirmationCancelled } from '@/utils/passwordConfirmation'
import { copyText, formatUnixDate } from '@/utils/mcpUi'
import WerkPlusUnlockLink from '@/components/WerkPlusUnlockLink.vue'

const props = defineProps<{
	/** Auf der Seite ohne Zugriff: kein Fehlerkasten, nichts vor dem Laden. */
	silent?: boolean
}>()

const list = ref<McpKeyList | null>(null)
const busy = ref(false)
const loadError = ref('')
const createError = ref('')
const name = ref('')
const readOnly = ref(false)
// Der Klartext lebt nur hier, bis er geschlossen wird.
const token = ref('')
const revoking = ref<McpKey | null>(null)

const hidden = computed(() => list.value === null
	? props.silent === true
	: !list.value.allowed && list.value.keys.length === 0)
const placeholderText = computed(() => t('rechnungswerk', 'DEIN_SCHLÜSSEL'))
const claudeCode = computed(() => `claude mcp add --transport http rechnungswerk ${list.value?.url ?? ''} --header "Authorization: Bearer ${placeholderText.value}"`)
const cursorConfig = computed(() => JSON.stringify({
	mcpServers: {
		rechnungswerk: { url: list.value?.url ?? '', headers: { Authorization: `Bearer ${placeholderText.value}` } },
	},
}, null, 2))

function errorOf(e: unknown): { status?: number, message?: string } {
	const response = (e as { response?: { status?: number, data?: { error?: string } } }).response
	return { status: response?.status, message: response?.data?.error ?? (e as Error).message }
}

async function load(): Promise<void> {
	try {
		list.value = await McpKeyService.list()
	} catch (e: unknown) {
		const { status, message } = errorOf(e)
		loadError.value = status === 403 && message
			? message
			: t('rechnungswerk', 'Der Stand des KI-Zugriffs konnte nicht geladen werden.')
	}
}

async function reload(): Promise<void> {
	try {
		list.value = await McpKeyService.list()
	} catch {
		showError(t('rechnungswerk', 'Die Liste konnte nicht aktualisiert werden.'))
	}
}

async function create(): Promise<void> {
	if (busy.value || name.value.trim() === '') {
		return
	}

	busy.value = true
	createError.value = ''
	try {
		const created = await McpKeyService.create(name.value.trim(), readOnly.value)
		token.value = created.token
		name.value = ''
		readOnly.value = false
		await reload()
	} catch (e: unknown) {
		const { status, message } = errorOf(e)
		if (e instanceof PasswordConfirmationCancelled) {
			createError.value = e.message
		} else if (status !== undefined && [400, 402, 403, 409].includes(status) && message) {
			createError.value = message
		} else {
			showError(t('rechnungswerk', 'Schlüssel konnte nicht erzeugt werden'))
		}
	} finally {
		busy.value = false
	}
}

async function revoke(): Promise<void> {
	const key = revoking.value
	if (busy.value || key === null) {
		return
	}

	busy.value = true
	try {
		await McpKeyService.revoke(key.id)
		revoking.value = null
		await reload()
	} catch {
		showError(t('rechnungswerk', 'Schlüssel konnte nicht widerrufen werden'))
	} finally {
		busy.value = false
	}
}

onMounted(load)
onBeforeUnmount(() => {
	token.value = ''
})
</script>

<style scoped>
.mcp-keys {
	min-width: 0;
	max-width: 100%;
}

.mcp-keys__tool {
	margin: 16px 0 4px;
	font-size: 13px;
	font-weight: 600;
}

.mcp-keys__hint {
	color: var(--color-text-maxcontrast);
	margin: 4px 0 12px;
	font-size: 13px;
}

.mcp-keys__block {
	margin-bottom: 12px;
}

.mcp-keys__label {
	display: block;
	font-weight: 600;
	margin-bottom: 4px;
}

.mcp-keys__row {
	display: flex;
	align-items: center;
	gap: 8px;
	max-width: 620px;
}

.mcp-keys__row > :last-child {
	flex-shrink: 0;
}

.mcp-keys__name {
	max-width: 400px;
}

.mcp-keys__subheading {
	margin: 24px 0 8px;
	font-size: 14px;
}

.mcp-keys__scroll {
	overflow-x: auto;
}

.mcp-keys__table {
	width: 100%;
	border-collapse: collapse;
}

.mcp-keys__table th,
.mcp-keys__table td {
	padding: 6px 8px;
	text-align: start;
	vertical-align: middle;
}

.mcp-keys__sub {
	display: block;
	font-size: 13px;
	font-weight: normal;
	color: var(--color-text-maxcontrast);
}

.mcp-keys__expired {
	color: var(--color-error-text, var(--color-error));
}

.mcp-keys__code {
	padding: 8px 12px;
	white-space: pre-wrap;
	overflow-wrap: anywhere;
	border: 1px solid var(--color-border);
	border-radius: var(--border-radius-element, 8px);
	background: var(--color-background-dark);
	font-size: 13px;
}
</style>
