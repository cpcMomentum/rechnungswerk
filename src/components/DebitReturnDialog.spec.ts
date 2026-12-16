/**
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
		template: '<div v-if="open" class="stub-confirm"><p class="stub-message">{{ message }}</p><slot /><button class="stub-ok" @click="$emit(\'confirm\')" /><button class="stub-cancel" @click="$emit(\'close\')" /></div>',
	},
}))

import DebitReturnDialog from './DebitReturnDialog.vue'

describe('DebitReturnDialog', () => {
	it('sagt, dass das Mandat nicht verändert wird, und gibt den Grund weiter', async () => {
		const wrapper = mount(DebitReturnDialog, { props: { open: true, number: 'RE-7', sequenceType: 'RCUR' } })

		expect(wrapper.find('.stub-message').text()).toContain('Das Mandat wird nicht verändert.')
		expect(wrapper.find('.stub-message').text()).not.toContain('nicht möglich')
		await wrapper.find('input').setValue('AC04')
		await wrapper.find('.stub-ok').trigger('click')

		expect(wrapper.emitted('confirm')).toEqual([['AC04']])
	})

	it.each(['OOFF', 'FNAL'])('weist bei %s darauf hin, dass kein erneuter Einzug möglich ist', (sequenceType) => {
		const wrapper = mount(DebitReturnDialog, { props: { open: true, number: 'RE-7', sequenceType } })

		const message = wrapper.find('.stub-message').text()
		expect(message).toContain('nicht möglich')
		expect(message).toContain('Überweisung')
	})

	it('leert den Grund beim erneuten Öffnen', async () => {
		const wrapper = mount(DebitReturnDialog, { props: { open: true, number: 'RE-7', sequenceType: null } })
		await wrapper.find('input').setValue('alt')
		await wrapper.setProps({ open: false })
		await wrapper.setProps({ open: true })

		expect((wrapper.find('input').element as HTMLInputElement).value).toBe('')
		await wrapper.find('.stub-cancel').trigger('click')
		expect(wrapper.emitted('close')).toHaveLength(1)
	})
})
