/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'

const links = vi.hoisted(() => ({ source: 'https://werkwolke.de/quellcode?app=rechnungswerk&version=0.10.0' }))
vi.mock('@/werkplusLinks', () => ({ werkplusLinks: () => links }))

vi.mock('@nextcloud/vue/components/NcAppNavigationItem', () => ({
	default: {
		name: 'NcAppNavigationItem',
		props: ['name', 'href'],
		template: '<li><a :href="href" target="_blank">{{ name }}</a></li>',
	},
}))

const { default: SourceCodeLink } = await import('./SourceCodeLink.vue')

describe('SourceCodeLink', () => {
	beforeEach(() => {
		links.source = 'https://werkwolke.de/quellcode?app=rechnungswerk&version=0.10.0'
	})

	it('zeigt den Quellcode-Link der installierten Version in einem neuen Tab', async () => {
		const wrapper = mount(SourceCodeLink, { attachTo: document.body })
		await wrapper.vm.$nextTick()

		const link = wrapper.find('a')
		expect(link.attributes('href')).toBe(links.source)
		expect(link.attributes('target')).toBe('_blank')
		expect(link.attributes('rel')).toBe('noopener noreferrer')
		expect(link.text()).toContain('Quellcode (AGPL)')
		wrapper.unmount()
	})

	it('bleibt ohne Adresse unsichtbar', () => {
		links.source = ''
		const wrapper = mount(SourceCodeLink)
		expect(wrapper.find('a').exists()).toBe(false)
	})
})
