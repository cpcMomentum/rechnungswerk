/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi, beforeEach } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import type { Mandate } from '@/api/mandates'

const listUsableMandates = vi.fn<(customerId: number | null, search: string) => Promise<Mandate[]>>()
vi.mock('@/api/mandates', () => ({
	USABLE_MANDATES_LIMIT: 500,
	listUsableMandates: (customerId: number | null, search: string) => listUsableMandates(customerId, search),
}))
const sepa = vi.fn<() => boolean>()
vi.mock('@/werkplusFeatures', () => ({
	sepaEnabled: () => sepa(),
}))

vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: { name: 'NcButton', props: ['variant'], emits: ['click'], template: '<button class="stub-button" @click="$emit(\'click\')"><slot /></button>' },
}))

import PaymentMethodField from './PaymentMethodField.vue'

const MANDATE: Mandate = {
	id: 5,
	reference: 'M-2026-0001',
	scheme: 'CORE',
	recurring: true,
	signedAt: '2026-12-01',
	accountHolder: 'Erika Mustermann',
	ibanMasked: 'DE89 •••• 3000',
	bic: null,
	customerId: 7,
	status: 'active',
	sequenceType: 'RCUR',
	firstCollectedAt: null,
	lastCollectedAt: null,
	revokedAt: null,
	createdAt: 1,
}

const base = { method: 'transfer', mandateId: null, customerId: 7, paymentTermDays: '', prenoticeDays: 14, readonly: false, directDebit: null }

describe('PaymentMethodField', () => {
	beforeEach(() => {
		listUsableMandates.mockReset()
		listUsableMandates.mockResolvedValue([MANDATE])
		sepa.mockReset()
		sepa.mockReturnValue(true)
	})

	it('bietet ohne WerkPlus-Freischaltung nur Überweisung und Bargeld an', () => {
		sepa.mockReturnValue(false)
		const wrapper = mount(PaymentMethodField, { props: base })

		expect(wrapper.findAll('option').map((o) => o.attributes('value'))).toEqual(['transfer', 'cash'])
	})

	it('zeigt eine gespeicherte Lastschrift auch ohne Freischaltung, damit sie sich ändern lässt', () => {
		sepa.mockReturnValue(false)
		const wrapper = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd' } })

		expect(wrapper.findAll('option').map((o) => o.attributes('value'))).toContain('sepa_dd')
	})

	it('blendet Lastschrift und Mandate bei Serien aus', () => {
		const wrapper = mount(PaymentMethodField, {
			props: { ...base, method: 'sepa_dd', mandateId: 5, disableDirectDebit: true },
		})

		expect(wrapper.findAll('option').map((option) => option.attributes('value'))).toEqual(['transfer', 'cash'])
		expect(wrapper.text()).not.toContain('Mandat')
		expect(listUsableMandates).not.toHaveBeenCalled()
	})

	it('bezeichnet eine vorhandene Lastschrift bei Serien weiterhin korrekt', () => {
		const wrapper = mount(PaymentMethodField, {
			props: { ...base, method: 'sepa_dd', readonly: true, disableDirectDebit: true },
		})

		expect(wrapper.text()).toContain('SEPA-Lastschrift')
		expect(wrapper.text()).not.toContain('Mandat')
	})

	it('lädt bei Lastschrift die verwendbaren Mandate des Kunden, wählt beim ersten Laden aber nichts vor', async () => {
		const wrapper = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd' } })
		await flushPromises()

		expect(listUsableMandates).toHaveBeenCalledWith(7, '')
		expect(wrapper.text()).toContain('M-2026-0001')
		expect(wrapper.text()).toContain('DE89 •••• 3000')
		expect(wrapper.emitted('update:mandateId')).toBeUndefined()
	})

	it('wählt das einzige Mandat vor, wenn der Nutzer auf Lastschrift umstellt', async () => {
		const wrapper = mount(PaymentMethodField, { props: base })
		await wrapper.find('select').setValue('sepa_dd')
		await wrapper.setProps({ method: 'sepa_dd' })
		await flushPromises()

		expect(wrapper.emitted('update:mandateId')?.at(-1)).toEqual([5])
	})

	it('wählt nach einem Kundenwechsel das einzige Mandat des neuen Kunden vor', async () => {
		const wrapper = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd' } })
		await flushPromises()
		listUsableMandates.mockResolvedValue([{ ...MANDATE, id: 8, customerId: 9 }])

		await wrapper.setProps({ customerId: 9 })
		await flushPromises()

		expect(listUsableMandates).toHaveBeenLastCalledWith(9, '')
		expect(wrapper.emitted('update:mandateId')?.at(-1)).toEqual([8])
	})

	it('ersetzt nach einem Kundenwechsel ein unpassendes Mandat durch das einzige des neuen Kunden', async () => {
		const wrapper = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd', mandateId: 5 } })
		await flushPromises()
		listUsableMandates.mockResolvedValue([{ ...MANDATE, id: 8, customerId: 9 }])

		await wrapper.setProps({ customerId: 9 })
		await flushPromises()

		expect(wrapper.emitted('update:mandateId')).toEqual([[8]])
	})

	it('wählt ein firmenweites Mandat ohne Kunde nie von selbst für einen Kunden', async () => {
		listUsableMandates.mockResolvedValue([{ ...MANDATE, customerId: null }])
		const wrapper = mount(PaymentMethodField, { props: base })

		await wrapper.find('select').setValue('sepa_dd')
		await wrapper.setProps({ method: 'sepa_dd' })
		await flushPromises()

		expect(wrapper.emitted('update:mandateId')).toBeUndefined()
	})

	it('Ein Fehler beim Laden behält mandateId', async () => {
		listUsableMandates.mockRejectedValue(new Error('offline'))
		const wrapper = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd', mandateId: 5 } })
		await flushPromises()

		expect(wrapper.emitted('update:mandateId')).toBeUndefined()
		expect(wrapper.text()).toContain('nicht geladen werden')
	})

	it('behält das Mandat, wenn die Liste an der Grenze abgeschnitten sein kann', async () => {
		listUsableMandates.mockResolvedValue(Array.from({ length: 500 }, (_, i) => ({ ...MANDATE, id: 1000 + i })))
		const wrapper = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd', mandateId: 5 } })
		await flushPromises()

		expect(wrapper.emitted('update:mandateId')).toBeUndefined()
	})

	it('meldet ein unpassendes Mandat als leer zurück', async () => {
		const wrapper = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd', mandateId: 99 } })
		await flushPromises()

		expect(wrapper.emitted('update:mandateId')?.[0]).toEqual([null])
	})

	it('lädt ohne Kunden nur Mandate ohne Kunden und bietet eine Suche an', async () => {
		const wrapper = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd', customerId: null } })
		await flushPromises()
		expect(listUsableMandates).toHaveBeenCalledWith(null, '')

		await wrapper.find('input[type="search"]').setValue('Muster')
		await new Promise((resolve) => setTimeout(resolve, 350))
		await flushPromises()

		expect(listUsableMandates).toHaveBeenLastCalledWith(null, 'Muster')
	})

	it('verwirft eine veraltete Antwort, wenn schon neu geladen wurde', async () => {
		let resolveFirst: (m: Mandate[]) => void = () => {}
		listUsableMandates.mockImplementationOnce(() => new Promise((resolve) => { resolveFirst = resolve }))
		listUsableMandates.mockResolvedValueOnce([{ ...MANDATE, id: 8, reference: 'NEU-1', customerId: 9 }])
		const wrapper = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd' } })
		await wrapper.setProps({ customerId: 9 })
		await flushPromises()

		resolveFirst([{ ...MANDATE, reference: 'ALT-1' }])
		await flushPromises()

		expect(wrapper.text()).toContain('NEU-1')
		expect(wrapper.text()).not.toContain('ALT-1')
	})

	it('leert beim Wechsel auf Lastschrift das Skonto', async () => {
		const wrapper = mount(PaymentMethodField, { props: base })

		await wrapper.find('select').setValue('sepa_dd')

		expect(wrapper.emitted('update:discountTerms')?.[0]).toEqual([''])
	})

	it('verlängert beim Wechsel auf Lastschrift ein zu kurzes Zahlungsziel auf die Vorabankündigungsfrist', async () => {
		const wrapper = mount(PaymentMethodField, { props: { ...base, paymentTermDays: 7 } })

		await wrapper.find('select').setValue('sepa_dd')

		expect(wrapper.emitted('update:method')?.[0]).toEqual(['sepa_dd'])
		expect(wrapper.emitted('update:paymentTermDays')?.[0]).toEqual([14])
	})

	it('lässt ein längeres Zahlungsziel stehen', async () => {
		const wrapper = mount(PaymentMethodField, { props: { ...base, paymentTermDays: 30 } })

		await wrapper.find('select').setValue('sepa_dd')

		expect(wrapper.emitted('update:paymentTermDays')).toBeUndefined()
	})

	it('nimmt beim Wechsel weg von der Lastschrift das Mandat heraus', async () => {
		const wrapper = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd', mandateId: 5 } })
		await flushPromises()

		await wrapper.findAll('select')[0].setValue('cash')
		expect(wrapper.emitted('update:discountTerms')).toBeUndefined()

		expect(wrapper.emitted('update:mandateId')?.at(-1)).toEqual([null])
	})

	it('meldet, wenn der Kunde kein verwendbares Mandat hat', async () => {
		listUsableMandates.mockResolvedValue([])
		const wrapper = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd' } })
		await flushPromises()

		expect(wrapper.text()).toContain('Kein verwendbares Mandat')
	})

	it('zeigt an einer festgeschriebenen Lastschrift die eingefrorenen Angaben statt einer Auswahl', () => {
		const wrapper = mount(PaymentMethodField, {
			props: { ...base, method: 'sepa_dd', readonly: true, directDebit: { mandateReference: 'M-2026-0001', ibanMasked: 'DE89 •••• 3000', creditorId: 'DE98ZZZ09999999999', scheme: 'CORE' } },
		})

		expect(wrapper.findAll('select')).toHaveLength(0)
		expect(wrapper.text()).toContain('SEPA-Lastschrift')
		expect(wrapper.text()).toContain('M-2026-0001')
		expect(wrapper.text()).toContain('DE98ZZZ09999999999')
		expect(listUsableMandates).not.toHaveBeenCalled()
	})

	it('zeigt an einer festgeschriebenen Lastschrift, ob sie eingeplant oder eingereicht ist', () => {
		const info = { mandateReference: 'M-1', ibanMasked: 'DE89 •••• 3000', creditorId: 'DE98ZZZ09999999999', scheme: 'CORE' as const }
		const status = (s: 'scheduled' | 'submitted' | 'returned' | null) => mount(PaymentMethodField, {
			props: { ...base, method: 'sepa_dd', readonly: true, directDebit: { ...info, status: s } },
		}).text()

		expect(status('scheduled')).toContain('In einer offenen Sammeldatei')
		expect(status('submitted')).toContain('Bei der Bank eingereicht')
		expect(status('returned')).toContain('Zurückgegeben')
		expect(status(null)).not.toContain('Sammeldatei')
	})

	it('bietet an einer eingereichten Lastschrift das Erfassen einer Rücklastschrift an', async () => {
		const info = { mandateReference: 'M-1', ibanMasked: 'DE89 •••• 3000', creditorId: 'DE98ZZZ09999999999', scheme: 'CORE' as const }
		const submitted = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd', readonly: true, canRecordReturn: true, directDebit: { ...info, status: 'submitted' } } })

		await submitted.find('button.rw-return').trigger('click')
		expect(submitted.emitted('recordReturn')).toHaveLength(1)

		const scheduled = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd', readonly: true, canRecordReturn: true, directDebit: { ...info, status: 'scheduled' } } })
		expect(scheduled.find('button.rw-return').exists()).toBe(false)
		const reader = mount(PaymentMethodField, { props: { ...base, method: 'sepa_dd', readonly: true, canRecordReturn: false, directDebit: { ...info, status: 'submitted' } } })
		expect(reader.find('button.rw-return').exists()).toBe(false)
	})
})
