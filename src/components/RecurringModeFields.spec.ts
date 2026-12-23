/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

vi.mock('@nextcloud/l10n', () => ({
	translate: (_app: string, text: string, vars?: Record<string, string>) =>
		Object.entries(vars ?? {}).reduce((out, [key, value]) => out.replace(`{${key}}`, value), text),
}))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: { name: 'NcNoteCard', props: ['type', 'text'], template: '<div :class="`note-${type}`">{{ text }}</div>' },
}))

import RecurringModeFields from '@/components/RecurringModeFields.vue'

const base = {
	mode: 'draft' as const,
	mailSubject: null,
	mailBody: null,
	defaultSubject: 'Rechnung {rechnungsnummer}',
	defaultBody: 'Hallo',
	recipientEmail: 'kunde@example.test',
	datev: false,
	readonly: false,
}

describe('RecurringModeFields', () => {
	it('warnt vor dem Festschreiben, dass es endgültig ist', () => {
		expect(mount(RecurringModeFields, { props: base }).find('.note-warning').exists()).toBe(false)

		const text = mount(RecurringModeFields, { props: { ...base, mode: 'commit', datev: true } }).find('.note-warning').text()
		expect(text).toContain('nur noch storniert')
		expect(text).toContain('DATEV')
		expect(text).toContain('Nachgeholte Termine bleiben Entwürfe')
	})

	it('füllt beim Umstellen auf Senden nur leere Mailfelder', async () => {
		const wrapper = mount(RecurringModeFields, { props: { ...base, mailSubject: 'Eigener Betreff' } })
		await wrapper.find('select').setValue('commit_send')

		expect(wrapper.emitted('update:mode')).toEqual([['commit_send']])
		expect(wrapper.emitted('update:mailSubject')).toBeUndefined()
		expect(wrapper.emitted('update:mailBody')).toEqual([['Hallo']])
	})

	it('zeigt die Mailfelder nur beim Senden und meldet eine fehlende Adresse', async () => {
		const wrapper = mount(RecurringModeFields, { props: { ...base, mode: 'commit' } })
		expect(wrapper.find('textarea').exists()).toBe(false)

		await wrapper.setProps({ mode: 'commit_send', recipientEmail: ' ' })
		expect(wrapper.find('.note-error').text()).toContain('E-Mail-Adresse')
		await wrapper.find('textarea').setValue('Neuer Text')
		expect(wrapper.emitted('update:mailBody')?.at(-1)).toEqual(['Neuer Text'])
	})
})
