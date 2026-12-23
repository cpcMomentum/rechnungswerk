/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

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

import AdvanceDialog from './AdvanceDialog.vue'

const open = () => mount(AdvanceDialog, { props: { open: true, orderNetCents: 1000000, remainingCents: 700000, error: '' } })
const value = (w: ReturnType<typeof open>, name: string) => (w.find(`[data-test="${name}"]`).element as HTMLInputElement).value

describe('AdvanceDialog', () => {
	it('hält Prozent und Betrag im Gleichschritt und gibt die Eingabe weiter', async () => {
		const w = open()
		await w.find('[data-test="advance-label"]').setValue(' 1. Abschlag ')
		await w.find('[data-test="advance-percent"]').setValue('30')
		expect(value(w, 'advance-net')).toBe('3.000,00')
		await w.find('[data-test="advance-net"]').setValue('2.500,00')
		expect(value(w, 'advance-percent')).toBe('25')

		await w.find('.stub-ok').trigger('click')
		expect(w.emitted('confirm')).toEqual([[{ label: '1. Abschlag', netInput: '2.500,00' }]])
	})

	it.each([
		['', '100', 'wofür'],
		['x', '', 'über 0'],
		['x', '0', 'über 0'],
		['x', '12.5', 'über 0'],
		['x', '7.000,01', 'höher'],
	])('weist „%s“ mit Betrag „%s“ im Dialog zurück', async (label, net, message) => {
		const w = open()
		await w.find('[data-test="advance-label"]').setValue(label)
		await w.find('[data-test="advance-net"]').setValue(net)
		await w.find('.stub-ok').trigger('click')

		expect(w.emitted('confirm')).toBeUndefined()
		expect(w.find('.stub-note').text()).toContain(message)
		await w.find('[data-test="advance-net"]').setValue('1,00')
		expect(w.find('.stub-note').exists()).toBe(false)
	})

	it('nimmt genau den Rest an und zeigt eine Ablehnung des Servers', async () => {
		const w = open()
		await w.find('[data-test="advance-label"]').setValue('x')
		await w.find('[data-test="advance-net"]').setValue('7.000,00')
		await w.find('.stub-ok').trigger('click')
		expect(w.emitted('confirm')).toHaveLength(1)

		await w.setProps({ error: 'Der Rest ist kleiner.' })
		expect(w.find('.stub-note').text()).toBe('Der Rest ist kleiner.')
		await w.setProps({ open: false })
		await w.setProps({ open: true, error: '' })
		expect(value(w, 'advance-label')).toBe('')
	})
})
