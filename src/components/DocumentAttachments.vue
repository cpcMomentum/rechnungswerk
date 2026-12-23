<!--
SPDX-FileCopyrightText: 2026 cpcMomentum
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div class="attachments">
		<NcLoadingIcon v-if="isLoading" :size="22" />

		<ul v-else-if="attachments.length > 0" class="attachments__list">
			<li v-for="attachment in attachments" :key="attachment.name" class="attachments__item">
				<span class="attachments__name">{{ attachment.name }}</span>
				<span class="attachments__size">{{ formatFileSize(attachment.size) }}</span>
				<NcButton v-if="!readonly" variant="tertiary"
					:aria-label="t('rechnungswerk', 'Anhang {name} entfernen', { name: attachment.name })"
					@click="removeAttachment(attachment.name)">
					<template #icon><DeleteIcon :size="20" /></template>
				</NcButton>
			</li>
		</ul>

		<p v-else-if="!error" class="attachments__hint">
			{{ t('rechnungswerk', 'Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.') }}
		</p>

		<div v-if="pending.length > 0" class="attachments__pending">
			<div v-for="upload in pending" :key="upload.fileName" class="attachments__pending-row">
				<span class="attachments__name">{{ upload.fileName }}</span>
				<NcProgressBar :value="upload.progress" :size="8" />
			</div>
		</div>

		<NcNoteCard v-if="error" type="error" :text="error" />

		<p v-if="!readonly && store.limits !== null" class="attachments__limits">
			{{ t('rechnungswerk', 'Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.', {
				count: store.limits.maxCount,
				total: formatFileSize(store.limits.maxTotalSize),
				size: formatFileSize(store.limits.maxFileSize),
			}) }}
		</p>

		<NcButton v-if="!readonly" variant="secondary" @click="pick">
			<template #icon><PaperclipIcon :size="20" /></template>
			{{ t('rechnungswerk', 'Datei hinzufügen') }}
		</NcButton>
		<input ref="fileInput" type="file" multiple class="attachments__file-input" :accept="accept" @change="onFiles" />
	</div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcLoadingIcon from '@nextcloud/vue/components/NcLoadingIcon'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import NcProgressBar from '@nextcloud/vue/components/NcProgressBar'
import DeleteIcon from 'vue-material-design-icons/Delete.vue'
import PaperclipIcon from 'vue-material-design-icons/Paperclip.vue'
import type { AttachmentKind } from '@/api/attachments'
import { useAttachmentStore } from '@/stores/attachmentStore'
import { formatFileSize } from '@/utils/fileSize'

const props = defineProps<{
	kind: AttachmentKind
	documentId: number
	readonly?: boolean
}>()

const store = useAttachmentStore()
const fileInput = ref<HTMLInputElement | null>(null)

const attachments = computed(() => store.attachmentsFor(props.kind, props.documentId))
const pending = computed(() => store.pendingUploadsFor(props.kind, props.documentId))
const error = computed(() => store.errorsFor(props.kind, props.documentId))
const isLoading = computed(() => store.isLoading(props.kind, props.documentId))
const accept = computed(() => (store.limits?.extensions ?? []).map((ext) => `.${ext}`).join(','))

watch(() => props.documentId, () => {
	void store.load(props.kind, props.documentId)
}, { immediate: true })

function pick(): void {
	fileInput.value?.click()
}

function onFiles(event: Event): void {
	const input = event.target as HTMLInputElement
	const files = Array.from(input.files ?? [])
	// Leeren, damit dieselbe Datei erneut gewählt werden kann.
	input.value = ''
	if (files.length > 0) {
		void store.upload(props.kind, props.documentId, files)
	}
}

function removeAttachment(name: string): void {
	void store.remove(props.kind, props.documentId, name)
}
</script>

<style scoped>
.attachments {
	display: flex;
	flex-direction: column;
	gap: 8px;
}
.attachments__list {
	list-style: none;
	margin: 0;
	padding: 0;
	display: flex;
	flex-direction: column;
	gap: 4px;
}
.attachments__item {
	display: flex;
	align-items: center;
	gap: 8px;
}
.attachments__name {
	flex: 1;
	min-width: 0;
	overflow-wrap: anywhere;
}
.attachments__size {
	color: var(--color-text-maxcontrast);
	font-size: 0.9em;
	white-space: nowrap;
}
.attachments__hint,
.attachments__limits {
	margin: 0;
	color: var(--color-text-maxcontrast);
	font-size: 0.9em;
}
.attachments__pending {
	display: flex;
	flex-direction: column;
	gap: 6px;
}
.attachments__pending-row {
	display: flex;
	flex-direction: column;
	gap: 2px;
}
.attachments__file-input {
	display: none;
}
</style>
