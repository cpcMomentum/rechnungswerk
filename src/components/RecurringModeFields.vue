<!--
SPDX-FileCopyrightText: 2026 cpcMomentum
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div>
		<div class="rw-form-row">
			<label class="rw-field"><span>{{ t('rechnungswerk', 'Zum Termin') }}</span>
				<select class="rw-input" data-test="recurring-mode" :value="mode" :disabled="readonly"
					@change="onMode(($event.target as HTMLSelectElement).value as RecurringMode)">
					<option value="draft">{{ t('rechnungswerk', 'Nur Entwurf anlegen') }}</option>
					<option value="commit">{{ t('rechnungswerk', 'Rechnung festschreiben') }}</option>
					<option value="commit_send">{{ t('rechnungswerk', 'Rechnung festschreiben und an den Kunden senden') }}</option>
				</select></label>
		</div>
		<NcNoteCard v-if="mode === 'draft'" type="info"
			:text="t('rechnungswerk', 'Zu jedem Termin entsteht automatisch ein Rechnungsentwurf. Eine Person prüft ihn und schreibt ihn fest.')" />
		<NcNoteCard v-else type="warning" :text="automaticText" />
		<template v-if="mode === 'commit_send'">
			<NcNoteCard v-if="recipientEmail.trim() === ''" type="error"
				:text="t('rechnungswerk', 'Zum automatischen Senden fehlt die E-Mail-Adresse des Empfängers.')" />
			<div class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Betreff der E-Mail') }}</span>
					<input class="rw-input" type="text" maxlength="255" data-test="recurring-mail-subject" :value="mailSubject ?? ''" :readonly="readonly"
						@input="emit('update:mailSubject', ($event.target as HTMLInputElement).value)"></label>
			</div>
			<div class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Nachricht') }}</span>
					<textarea class="rw-input" rows="6" maxlength="10000" data-test="recurring-mail-body" :value="mailBody ?? ''" :readonly="readonly"
						@input="emit('update:mailBody', ($event.target as HTMLTextAreaElement).value)" /></label>
			</div>
			<p class="rw-hint">{{ t('rechnungswerk', 'Bei einem verknüpften Kunden geht die E-Mail an die Adresse, die am Termin im Kundenstamm steht.') }}</p>
			<p class="rw-hint">{{ t('rechnungswerk', 'Platzhalter wie im Zeitplan, dazu {placeholder}. Bleibt ein Feld leer, gilt der Wortlaut des Versanddialogs.', { placeholder: '{rechnungsnummer}' }) }}</p>
		</template>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import type { RecurringMode } from '@/types/recurring'

const props = defineProps<{
	mode: RecurringMode
	mailSubject: string | null | undefined
	mailBody: string | null | undefined
	defaultSubject: string
	defaultBody: string
	recipientEmail: string
	datev: boolean
	readonly: boolean
}>()

const emit = defineEmits<{
	'update:mode': [value: RecurringMode]
	'update:mailSubject': [value: string]
	'update:mailBody': [value: string]
}>()

const automaticText = computed(() => [
	props.mode === 'commit_send'
		? t('rechnungswerk', 'Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben und an den Kunden gesendet.')
		: t('rechnungswerk', 'Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben.'),
	t('rechnungswerk', 'Sie erhält ihre endgültige Nummer und kann danach nur noch storniert werden.'),
	...(props.datev ? [t('rechnungswerk', 'Sie wird automatisch an DATEV übergeben.')] : []),
	t('rechnungswerk', 'Nachgeholte Termine bleiben Entwürfe.'),
].join(' '))

function onMode(mode: RecurringMode) {
	emit('update:mode', mode)
	if (mode !== 'commit_send') {
		return
	}
	if (!props.mailSubject?.trim()) {
		emit('update:mailSubject', props.defaultSubject)
	}
	if (!props.mailBody?.trim()) {
		emit('update:mailBody', props.defaultBody)
	}
}
</script>
