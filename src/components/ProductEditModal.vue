<template>
	<NcModal v-if="open" :name="title" @keydown.esc="e => escCloses(e, () => $emit('close'))" @close="$emit('close')">
		<div class="product-modal">
			<h2>{{ title }}</h2>

			<label class="field">
				<span>{{ t('rechnungswerk', 'Name') }} *</span>
				<input ref="nameInput" v-model="form.name" class="input" type="text" />
			</label>

			<label class="field">
				<span>{{ t('rechnungswerk', 'Beschreibung') }}</span>
				<textarea v-model="form.description" class="input" rows="2" />
			</label>

			<div class="field-row">
				<label class="field">
					<span>{{ t('rechnungswerk', 'Einheit') }}</span>
					<select v-model="form.defaultUnitCode" class="input">
						<option v-for="code in UNIT_CODES" :key="code" :value="code">
							{{ t('rechnungswerk', UNIT_CODE_LABELS[code]) }}
						</option>
					</select>
				</label>

				<label class="field">
					<span>{{ t('rechnungswerk', 'Standard-Preis (€)') }}</span>
					<!-- Textfeld wie in der Positionstabelle (#223): der Inhalt wird deutsch
					     gelesen, also muss er deutsch dastehen. -->
					<input v-model="priceInput" class="input" type="text" inputmode="decimal"
						@blur="normalizePrice" />
				</label>

				<label class="field">
					<span>{{ t('rechnungswerk', 'USt-Satz') }}</span>
					<select v-model.number="form.defaultTaxRateBp" class="input">
						<option v-for="opt in store.rateOptions(form.defaultTaxRateBp)" :key="opt.rateBp" :value="opt.rateBp">{{ formatTaxRate(opt.rateBp) }}</option>
					</select>
				</label>
			</div>

			<label class="field">
				<span>{{ t('rechnungswerk', 'Eigene Einheit (optional)') }}</span>
				<input v-model="form.defaultUnitLabel" class="input" type="text" maxlength="64"
					:placeholder="t('rechnungswerk', 'z. B. Personen, Sitzung')" />
				<span class="hint">{{ t('rechnungswerk', 'Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.') }}</span>
			</label>

			<div class="actions">
				<NcButton @click="$emit('close')">{{ t('rechnungswerk', 'Abbrechen') }}</NcButton>
				<NcButton variant="primary" :disabled="saving || !isValid" @click="onSave">
					{{ t('rechnungswerk', 'Speichern') }}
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
import { UNIT_CODE_LABELS, UNIT_CODES, type Product, type UnitCode } from '@/types/api'
import { useSettingsStore } from '@/stores/settingsStore'
import type { ProductCreate } from '@/api/products'
import { escCloses } from '@/utils/modalEsc'
import { e4ToEuroInput, euroInputToE4, formatTaxRate } from '@/utils/money'
import { parsePrice } from '@/utils/numberInput'

const store = useSettingsStore()

const props = defineProps<{
	open: boolean
	product: Product | null
	saving?: boolean
}>()

const emit = defineEmits<{
	close: []
	save: [data: ProductCreate]
}>()

const nameInput = ref<HTMLInputElement | null>(null)

const form = reactive<{ name: string, description: string, defaultUnitCode: UnitCode, defaultUnitLabel: string, defaultTaxRateBp: number }>({
	name: '',
	description: '',
	defaultUnitCode: 'C62',
	defaultUnitLabel: '',
	defaultTaxRateBp: 1900,
})
const priceInput = ref('0,00')

/** Angezeigt wird, was gespeichert wird; Unlesbares bleibt stehen (#223). */
function normalizePrice(): void {
	if (parsePrice(priceInput.value) !== null) {
		priceInput.value = e4ToEuroInput(euroInputToE4(priceInput.value))
	}
}

const title = computed(() => props.product
	? t('rechnungswerk', 'Produkt bearbeiten')
	: t('rechnungswerk', 'Produkt anlegen'))

const isValid = computed(() => form.name.trim() !== '')

watch(() => props.open, (open) => {
	if (!open) {
		return
	}
	const p = props.product
	form.name = p?.name ?? ''
	form.description = p?.description ?? ''
	form.defaultUnitCode = (p?.defaultUnitCode ?? 'C62') as UnitCode
	form.defaultUnitLabel = p?.defaultUnitLabel ?? ''
	form.defaultTaxRateBp = p?.defaultTaxRateBp ?? 1900
	priceInput.value = e4ToEuroInput(p?.defaultPriceE4 ?? 0)
	nextTick(() => nameInput.value?.focus())
}, { immediate: true })

function onSave() {
	if (!isValid.value) {
		return
	}
	emit('save', {
		name: form.name.trim(),
		description: form.description.trim() === '' ? null : form.description.trim(),
		defaultUnitCode: form.defaultUnitCode,
		defaultUnitLabel: form.defaultUnitLabel.trim() === '' ? null : form.defaultUnitLabel.trim(),
		// Rohtext statt vorberechneter Zahl: der Server rechnet um und prueft (#180).
		defaultPriceInput: priceInput.value,
		defaultTaxRateBp: form.defaultTaxRateBp,
	})
}
</script>

<style scoped>
.product-modal {
	padding: 24px;
	display: flex;
	flex-direction: column;
	gap: 12px;
	min-width: 0;
}
.product-modal h2 {
	margin: 0 0 8px;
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
.field-row {
	display: flex;
	gap: 12px;
	flex-wrap: wrap;
}
.field-row .field {
	flex: 1 1 120px;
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
</style>
