/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Positionstabelle: zwei Bedienfehler rund ums Einfügen von Produkten.
 *
 * #346 — Ohne angelegte Produkte fehlte das Auswahlfeld ganz, weil es an
 * `products.length > 0` hing. Ein neuer Nutzer erfuhr nie, dass es die
 * Funktion gibt.
 *
 * #347 — Ein eingefügtes Produkt wurde ANGEHÄNGT, sodass die leere Startzeile
 * des Entwurfs als erste Position mit 0,00 € stehen blieb.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import InvoiceItemsTable from '@/components/InvoiceItemsTable.vue'
import { useSettingsStore } from '@/stores/settingsStore'
import { emptyItem } from '@/types/editor'
import type { EditorItem } from '@/types/editor'
import type { Product, Settings } from '@/types/api'

setActivePinia(createPinia())

const push = vi.fn()
vi.mock('vue-router', () => ({ useRouter: () => ({ push }) }))

// Die echten Komponenten ziehen ihr CSS mit, das der Test-Runner nicht laedt
// (gleiches Muster wie in WhatsNewDialog.spec.ts).
vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: {
		name: 'NcButton',
		props: ['variant', 'ariaLabel'],
		emits: ['click'],
		template: '<button @click="$emit(\'click\')"><slot name="icon" /><slot /></button>',
	},
}))

vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: {
		name: 'NcNoteCard',
		props: ['type', 'text'],
		template: '<div class="stub-note">{{ text }}</div>',
	},
}))

function produkt(name: string): Product {
	return {
		id: 7,
		name,
		description: '',
		defaultPriceE4: 950000,
		defaultUnitCode: 'HUR',
		defaultUnitLabel: '',
		defaultTaxRateBp: 1900,
	} as Product
}

function benutzteZeile(name: string): EditorItem {
	return { ...emptyItem(), name, priceInput: '42,00' }
}

function mounten(items: EditorItem[], products: Product[]) {
	return mount(InvoiceItemsTable, {
		props: { items, products },
		global: {
			stubs: {
				ProductPicker: { name: 'ProductPicker', template: '<div class="stub-picker" />' },
			},
		},
	})
}

describe('Positionstabelle — Auswahl im Leerzustand (#346)', () => {
	it('zeigt das Auswahlfeld, sobald Produkte da sind', () => {
		const w = mounten([emptyItem()], [produkt('Beratungsstunde')])

		expect(w.findComponent({ name: 'ProductPicker' }).exists()).toBe(true)
	})

	it('zeigt ohne Produkte stattdessen einen Weg zum Produktbereich', () => {
		const w = mounten([emptyItem()], [])

		expect(w.findComponent({ name: 'ProductPicker' }).exists()).toBe(false)
		// Der Kern von #346: Es steht dort ETWAS. Vorher war die Stelle leer.
		expect(w.find('.rw-toolbar').text()).toContain('Produkte')
	})
})

describe('Positionstabelle — Produkt füllt die leere Zeile (#347)', () => {
	it('ersetzt die unberührte Startzeile, statt anzuhängen', async () => {
		const items: EditorItem[] = [emptyItem()]
		const w = mounten(items, [produkt('Beratungsstunde')])

		w.findComponent({ name: 'ProductPicker' }).vm.$emit('select', produkt('Beratungsstunde'))
		await w.vm.$nextTick()

		const nachher = w.props('items') as EditorItem[]
		expect(nachher).toHaveLength(1)
		expect(nachher[0].name).toBe('Beratungsstunde')
	})

	it('hängt an, wenn die letzte Zeile schon benutzt ist', async () => {
		const items: EditorItem[] = [benutzteZeile('Eigene Leistung')]
		const w = mounten(items, [produkt('Beratungsstunde')])

		w.findComponent({ name: 'ProductPicker' }).vm.$emit('select', produkt('Beratungsstunde'))
		await w.vm.$nextTick()

		const nachher = w.props('items') as EditorItem[]
		expect(nachher).toHaveLength(2)
		expect(nachher[0].name).toBe('Eigene Leistung')
		expect(nachher[1].name).toBe('Beratungsstunde')
	})

	it('legt keine zweite Leerzeile an, wenn schon eine dasteht', async () => {
		const items: EditorItem[] = [emptyItem()]
		const w = mounten(items, [])

		await w.find('.rw-toolbar button').trigger('click')

		expect((w.props('items') as EditorItem[])).toHaveLength(1)
	})
})

describe('Positionstabelle — konfigurierbare Steuersätze', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	it('zeigt die konfigurierten Saetze inklusive Nachkommastelle', () => {
		useSettingsStore().settings = { taxRates: [
			{ rateBp: 780, label: 'Durchschnittssatz nach § 24 Abs. 1 UStG' },
			{ rateBp: 1900, label: null },
		] } as Settings

		const w = mounten([benutzteZeile('Holz')], [])
		const taxSelect = w.findAll('select').find((s) => s.text().includes('%'))

		expect(taxSelect?.text()).toContain('7,8 %')
		expect(taxSelect?.text()).toContain('19 %')
	})

	it('haelt einen Satz fest, der nicht mehr in der Liste steht', () => {
		useSettingsStore().settings = { taxRates: [{ rateBp: 1900, label: null }] } as Settings

		const items: EditorItem[] = [{ ...emptyItem(), name: 'Alt', priceInput: '42,00', taxRateBp: 500 }]
		const w = mounten(items, [])
		const taxSelect = w.findAll('select').find((s) => s.text().includes('%'))

		expect(taxSelect?.text()).toContain('5 %')
	})
})

describe('Positionstabelle — 0 % als Nullsteuersatz (#380)', () => {
	function zeileMitNullsteuersatz(): EditorItem {
		return { ...emptyItem(), name: 'PV-Anlage', priceInput: '1.000,00', taxRateBp: 0 }
	}

	function mountieren(items: EditorItem[], props: Record<string, unknown> = {}) {
		return mount(InvoiceItemsTable, {
			props: { items, products: [], ...props },
			global: {
				stubs: {
					ProductPicker: { name: 'ProductPicker', template: '<div class="stub-picker" />' },
				},
			},
		})
	}

	it('nennt den 0-%-Satz als Nullsteuersatz', () => {
		const w = mountieren([zeileMitNullsteuersatz()])

		expect(w.text()).toContain('0 % (Nullsteuersatz)')
	})

	it('weist auf den Unterschied zum steuerfreien Umsatz hin', () => {
		const w = mountieren([zeileMitNullsteuersatz()])

		expect(w.find('.stub-note').exists()).toBe(true)
	})

	it('lässt den Hinweis weg, sobald ein Steuerfall gewählt ist', () => {
		const w = mountieren([zeileMitNullsteuersatz()], { specialTaxCase: 'exempt_domestic' })

		expect(w.find('.stub-note').exists()).toBe(false)
	})

	it('lässt den Hinweis beim Kleinunternehmer weg', () => {
		const w = mountieren([zeileMitNullsteuersatz()], { smallBusiness: true })

		expect(w.find('.stub-note').exists()).toBe(false)
	})

	it('lässt den Hinweis bei festgeschriebenen Belegen weg', () => {
		const w = mountieren([zeileMitNullsteuersatz()], { readonly: true })

		expect(w.find('.stub-note').exists()).toBe(false)
	})

	it('zeigt den Hinweis nicht, wenn kein Satz 0 % ist', () => {
		const w = mountieren([{ ...emptyItem(), name: 'Beratung', priceInput: '42,00' }])

		expect(w.find('.stub-note').exists()).toBe(false)
	})
})
