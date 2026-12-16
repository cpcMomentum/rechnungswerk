/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import DebitStatusChip from './DebitStatusChip.vue'

describe('DebitStatusChip', () => {
	it.each([
		['scheduled', 'Lastschrift eingeplant'],
		['submitted', 'Lastschrift eingereicht'],
		['returned', 'Rücklastschrift'],
	] as const)('benennt %s', (status, label) => {
		const wrapper = mount(DebitStatusChip, { props: { status } })

		expect(wrapper.text()).toBe(label)
		expect(wrapper.classes()).toContain(`rw-debit-chip--${status}`)
	})

	it('zeigt ohne Status nichts', () => {
		expect(mount(DebitStatusChip, { props: { status: null } }).html()).not.toContain('rw-debit-chip')
	})

	it('zeigt eine Rücklastschrift nach späterer Zahlung ohne Fehlerstil', () => {
		const wrapper = mount(DebitStatusChip, { props: { status: 'returned', paid: true } })

		expect(wrapper.text()).toBe('Rücklastschrift')
		expect(wrapper.classes()).not.toContain('rw-debit-chip--returned')
		expect(wrapper.classes()).toContain('rw-debit-chip--settled')
	})

	it('zeigt an stornierten Rechnungen nichts', () => {
		expect(mount(DebitStatusChip, { props: { status: 'returned', cancelled: true } }).html()).not.toContain('rw-debit-chip')
	})
})
