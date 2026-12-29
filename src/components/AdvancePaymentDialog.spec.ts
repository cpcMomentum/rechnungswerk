/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import type { Invoice } from '@/types/api'

vi.mock('@/components/ConfirmDialog.vue', () => ({
	default: {
		name: 'ConfirmDialog',
		props: ['open', 'name', 'message', 'confirmLabel'],
		emits: ['close', 'confirm'],
		template: '<div v-if="open" class="stub-confirm"><h3>{{ name }}</h3><slot /><button class="stub-ok" @click="$emit(\'confirm\')" /></div>',
	},
}))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: { name: 'NcNoteCard', props: ['text', 'type'], template: '<div class="stub-note"><slot />{{ text }}<slot name="actions" /></div>' },
}))

import AdvancePaymentDialog from './AdvancePaymentDialog.vue'

const invoice = { id: 4, number: 'RE-4', totalCents: 357000, receivedCents: null } as Invoice
const open = (over = {}) => mount(AdvancePaymentDialog, { props: { invoice: { ...invoice, billingKind: 'partial', ...over } as Invoice, today: '2026-12-23', error: '' } })

describe('AdvancePaymentDialog', () => {
	it('fragt bei der Schlussrechnung nur nach dem Datum', async () => {
		const w = open({ billingKind: 'final' })
		expect(w.find('[data-test="payment-received"]').exists()).toBe(false)
		await w.find('.stub-ok').trigger('click')
		expect(w.emitted('confirm')).toEqual([[{ date: '2026-12-23' }]])
	})

	it('schlägt den vollen Betrag und heute vor', async () => {
		const w = open()
		await w.find('.stub-ok').trigger('click')
		expect(w.emitted('confirm')).toEqual([[{ date: '2026-12-23', received: '3.570,00' }]])
	})

	it.each(['0', '3.570,01', 'x'])('weist %s zurück', async (received) => {
		const w = open()
		await w.find('[data-test="payment-received"]').setValue(received)
		await w.find('.stub-ok').trigger('click')
		expect(w.emitted('confirm')).toBeUndefined()
		expect(w.find('.stub-note').exists()).toBe(true)
	})

	it('verlangt ein Datum', async () => {
		const w = open()
		await w.find('[data-test="payment-date"]').setValue('')
		await w.find('.stub-ok').trigger('click')
		expect(w.emitted('confirm')).toBeUndefined()
		expect(w.find('.stub-note').text()).toContain('Datum')
	})
})
