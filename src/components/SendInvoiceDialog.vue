<template>
	<NcModal v-if="open" :name="title" @keydown.esc="e => escCloses(e, () => $emit('close'))" @close="$emit('close')">
		<div class="send-modal">
			<h2>{{ title }}</h2>
			<p class="send-modal__hint">{{ hint }}</p>

			<label class="field">
				<span>{{ t('rechnungswerk', 'Empfänger-E-Mail') }} *</span>
				<input ref="toInput" v-model="form.to" class="input" type="email" />
			</label>

			<label class="field">
				<span>{{ t('rechnungswerk', 'Betreff') }} *</span>
				<input v-model="form.subject" class="input" type="text" />
			</label>

			<label v-if="snippetGroups.length > 0" class="field">
				<span>{{ t('rechnungswerk', 'Aus Textbaustein einfügen') }}</span>
				<select v-model="snippetId" class="input" @change="applySnippet">
					<option :value="null">{{ t('rechnungswerk', '— Standardtext —') }}</option>
					<optgroup v-for="g in snippetGroups" :key="g.slot" :label="t('rechnungswerk', SNIPPET_SLOT_LABELS[g.slot])">
						<option v-for="s in g.items" :key="s.id" :value="s.id">{{ s.label }}</option>
					</optgroup>
				</select>
			</label>

			<label class="field">
				<span>{{ t('rechnungswerk', 'Nachricht') }}</span>
				<textarea v-model="form.body" class="input" rows="6" />
			</label>

			<div v-if="documentId !== null" class="attachments-block">
				<span class="attachments-block__label">{{ t('rechnungswerk', 'Anhänge für den Kundenversand') }}</span>
				<DocumentAttachments :kind="attachmentKind" :documentId="documentId" />
			</div>

			<div class="actions">
				<NcButton @click="$emit('close')">{{ t('rechnungswerk', 'Abbrechen') }}</NcButton>
				<NcButton variant="primary" :disabled="saving || !isValid || uploading" @click="onSend">
					<template #icon><SendIcon :size="20" /></template>
					{{ t('rechnungswerk', 'Senden') }}
				</NcButton>
			</div>
		</div>
	</NcModal>
</template>

<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import NcModal from '@nextcloud/vue/components/NcModal'
import NcButton from '@nextcloud/vue/components/NcButton'
import SendIcon from 'vue-material-design-icons/Send.vue'
import DocumentAttachments from '@/components/DocumentAttachments.vue'
import { SNIPPET_SLOT_LABELS, type InvoiceDetail, type SnippetSlot, type TextSnippet } from '@/types/api'
import type { AttachmentKind } from '@/api/attachments'
import { useAttachmentStore } from '@/stores/attachmentStore'
import { escCloses } from '@/utils/modalEsc'
import { customerMailSubject } from '@/utils/customerMail'

const props = defineProps<{
	open: boolean
	invoice: InvoiceDetail | null
	defaultBody: string
	/** Text snippets offered as mail text. */
	snippets?: TextSnippet[]
	saving?: boolean
	/** Wording of the dialog: an invoice (default) or a quote (#111). */
	kind?: 'invoice' | 'quote'
}>()

const store = useAttachmentStore()

const isQuote = computed(() => props.kind === 'quote')
const attachmentKind = computed<AttachmentKind>(() => (isQuote.value ? 'quote' : 'invoice'))
const documentId = computed(() => props.invoice?.id ?? null)
const attachmentCount = computed(() =>
	documentId.value === null ? 0 : store.attachmentsFor(attachmentKind.value, documentId.value).length)
const uploading = computed(() =>
	documentId.value !== null && store.isUploading(attachmentKind.value, documentId.value))

const title = computed(() => isQuote.value
	? t('rechnungswerk', 'Angebot an Kunde senden')
	: t('rechnungswerk', 'Rechnung an Kunde senden'))
const hint = computed(() => {
	if (attachmentCount.value === 1) {
		return isQuote.value
			? t('rechnungswerk', 'Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.')
			: t('rechnungswerk', 'Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.')
	}
	if (attachmentCount.value > 1) {
		return isQuote.value
			? t('rechnungswerk', 'Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.', { count: attachmentCount.value })
			: t('rechnungswerk', 'Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.', { count: attachmentCount.value })
	}
	return isQuote.value
		? t('rechnungswerk', 'Das Angebot wird als PDF angehängt.')
		: t('rechnungswerk', 'Die E-Rechnung wird als ZUGFeRD-PDF angehängt.')
})

const emit = defineEmits<{
	close: []
	send: [data: { to: string, subject: string, body: string }]
}>()

const toInput = ref<HTMLInputElement | null>(null)

const form = reactive<{ to: string, subject: string, body: string }>({
	to: '',
	subject: '',
	body: '',
})

const snippetId = ref<number | null>(null)

const SNIPPET_SLOTS: SnippetSlot[] = ['opening', 'closing']
const snippetGroups = computed(() => SNIPPET_SLOTS
	.map(slot => ({ slot, items: (props.snippets ?? []).filter(s => s.slot === slot && (s.content ?? '').trim() !== '') }))
	.filter(g => g.items.length > 0))

/** Replaces the message with the chosen snippet; without one, back to the default text. */
function applySnippet() {
	const snippet = props.snippets?.find(s => s.id === snippetId.value)
	form.body = snippet ? (snippet.content ?? '') : props.defaultBody
}

const isValid = computed(() => /\S+@\S+\.\S+/.test(form.to.trim()) && form.subject.trim() !== '')

watch(() => props.open, (open) => {
	if (!open) {
		return
	}
	const inv = props.invoice
	form.to = inv?.recipientEmail ?? ''
	form.subject = customerMailSubject(inv?.invoiceType ?? (isQuote.value ? 'quote' : 'invoice'), inv?.number)
	snippetId.value = null
	form.body = props.defaultBody
	nextTick(() => toInput.value?.focus())
}, { immediate: true })

function onSend() {
	if (!isValid.value) {
		return
	}
	emit('send', {
		to: form.to.trim(),
		subject: form.subject.trim(),
		body: form.body,
	})
}
</script>

<style scoped>
.send-modal {
	padding: 24px;
	display: flex;
	flex-direction: column;
	gap: 12px;
	min-width: 0;
}
.send-modal h2 {
	margin: 0;
}
.send-modal__hint {
	margin: 0 0 4px;
	color: var(--color-text-maxcontrast);
	font-size: 0.9em;
}
.field {
	display: flex;
	flex-direction: column;
	gap: 4px;
}
.field > span {
	font-weight: 600;
	font-size: 0.9em;
}
.input {
	width: 100%;
	box-sizing: border-box;
}
.actions {
	display: flex;
	justify-content: flex-end;
	gap: 8px;
	margin-top: 12px;
}
.attachments-block {
	display: flex;
	flex-direction: column;
	gap: 4px;
}
.attachments-block__label {
	font-weight: 600;
	font-size: 0.9em;
}
</style>
