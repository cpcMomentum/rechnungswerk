/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Auswertung: Die Seite muss den gewählten Zeitraum abfragen, die Summen
 * zeigen und genau diesen Zeitraum exportieren.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import type { Report, ReportRow } from '@/types/api'
import type { ReportQuery } from '@/api/reports'
import { periodContaining } from '@/utils/reportPeriod'

const getReport = vi.fn<(q: ReportQuery) => Promise<Report>>()
const downloadReport = vi.fn<(format: string, q: ReportQuery) => void>()

vi.mock('@/api/reports', () => ({
	getReport: (q: ReportQuery) => getReport(q),
	downloadReport: (format: string, q: ReportQuery) => downloadReport(format, q),
}))
vi.mock('vue-router', () => ({ useRouter: () => ({ push: vi.fn() }) }))

const settingsStore = { settings: null as { today?: string } | null, fetch: vi.fn(async () => {}) }
vi.mock('@/stores/settingsStore', () => ({ useSettingsStore: () => settingsStore }))

// Die echten Komponenten ziehen ihr CSS mit, das der Test-Runner nicht laedt.
vi.mock('@nextcloud/vue/components/NcButton', () => ({
	default: {
		name: 'NcButton',
		props: ['variant', 'disabled'],
		emits: ['click'],
		template: '<button class="stub-button" :disabled="disabled" @click="$emit(\'click\')"><slot /></button>',
	},
}))
vi.mock('@nextcloud/vue/components/NcActions', () => ({
	default: {
		name: 'NcActions',
		props: ['menuName', 'disabled'],
		template: '<div class="stub-actions" :data-disabled="disabled ? \'true\' : \'false\'"><slot /></div>',
	},
}))
vi.mock('@nextcloud/vue/components/NcActionButton', () => ({
	default: {
		name: 'NcActionButton',
		props: ['closeAfterClick'],
		emits: ['click'],
		template: '<button class="stub-action" @click="$emit(\'click\')"><slot /></button>',
	},
}))
vi.mock('@nextcloud/vue/components/NcEmptyContent', () => ({
	default: { name: 'NcEmptyContent', props: ['name', 'description'], template: '<div class="stub-empty">{{ name }}</div>' },
}))
vi.mock('@nextcloud/vue/components/NcLoadingIcon', () => ({
	default: { name: 'NcLoadingIcon', template: '<span class="stub-loading" />' },
}))
vi.mock('@nextcloud/vue/components/NcNoteCard', () => ({
	default: { name: 'NcNoteCard', props: ['text'], template: '<div class="stub-note">{{ text }}</div>' },
}))

import ReportsView from './ReportsView.vue'

const report = (teil: Partial<Report> = {}): Report => ({
	from: '2026-01-01',
	to: '2026-12-31',
	basis: 'issue',
	rows: [{
		id: 7,
		number: 'RE-2026-0007',
		invoiceType: 'invoice',
		billingKind: null,
		status: 'committed',
		recipientName: 'Muster GmbH',
		date: '2026-03-02',
		issueDate: '2026-03-02',
		paidAt: null,
		taxCategory: 'standard',
		taxLabel: '',
		netCents: 10000,
		taxCents: 1900,
		grossCents: 11900,
	}],
	totals: { count: 1, netCents: 10000, taxCents: 1900, grossCents: 11900 },
	taxGroups: [{ category: 'standard', rateBp: 1900, label: 'Umsätze zu 19 %', netCents: 10000, taxCents: 1900 }],
	months: [{ month: '2026-03', count: 1, netCents: 10000, taxCents: 1900, grossCents: 11900 }],
	...teil,
})

const row = (teil: Partial<ReportRow> = {}): ReportRow => ({ ...report().rows[0], ...teil })

const chip = (wrapper: ReturnType<typeof mount>, label: string) =>
	wrapper.findAll('.rw-seg__btn').find(c => c.text() === label)!
const action = (wrapper: ReturnType<typeof mount>, label: string) =>
	wrapper.findAll('.stub-action').find(b => b.text() === label)!

describe('ReportsView', () => {
	beforeEach(() => {
		getReport.mockReset()
		downloadReport.mockReset()
		getReport.mockResolvedValue(report())
		settingsStore.settings = null
	})

	it('nimmt den heutigen Tag der Firma vom Server statt aus dem Browser', async () => {
		settingsStore.settings = { today: '2025-12-31' }
		const wrapper = mount(ReportsView)
		await flushPromises()

		expect(getReport).toHaveBeenCalledTimes(1)
		expect(getReport).toHaveBeenCalledWith({ from: '2025-01-01', to: '2025-12-31', basis: 'issue' })

		await chip(wrapper, 'Monat').trigger('click')
		await flushPromises()
		expect(getReport).toHaveBeenLastCalledWith({ from: '2025-12-01', to: '2025-12-31', basis: 'issue' })
	})

	it('lädt beim Öffnen das laufende Jahr nach Rechnungsdatum', async () => {
		const wrapper = mount(ReportsView)
		await flushPromises()

		expect(getReport).toHaveBeenCalledWith({ ...periodContaining('year', new Date()), basis: 'issue' })
		expect(wrapper.text()).toContain('RE-2026-0007')
		expect(wrapper.text()).toContain('Umsätze zu 19 %')
		expect(wrapper.findAll('.rw-kpi__num')).toHaveLength(4)
	})

	it('fragt nach einem Wechsel den neuen Zeitraum und die neue Sicht ab', async () => {
		const wrapper = mount(ReportsView)
		await flushPromises()

		await chip(wrapper, 'Monat').trigger('click')
		await chip(wrapper, 'Nach Zahlungseingang').trigger('click')
		await flushPromises()

		expect(getReport).toHaveBeenLastCalledWith({ ...periodContaining('month', new Date()), basis: 'payment' })
	})

	it('exportiert genau den angezeigten Zeitraum', async () => {
		const wrapper = mount(ReportsView)
		await flushPromises()

		await chip(wrapper, 'Woche').trigger('click')
		await flushPromises()
		await action(wrapper, 'Als CSV').trigger('click')

		expect(downloadReport).toHaveBeenCalledWith('csv', { ...periodContaining('week', new Date()), basis: 'issue' })
	})

	it('bietet ohne Belege keinen Export an', async () => {
		getReport.mockResolvedValue(report({
			rows: [],
taxGroups: [],
months: [],
totals: { count: 0, netCents: 0, taxCents: 0, grossCents: 0 },
		}))
		const wrapper = mount(ReportsView)
		await flushPromises()

		expect(wrapper.find('.stub-empty').exists()).toBe(true)
		expect(wrapper.find('.stub-actions').attributes('data-disabled')).toBe('true')
	})

	it('markiert die gewählte Ansicht für Screenreader', async () => {
		const wrapper = mount(ReportsView)
		await flushPromises()

		expect(chip(wrapper, 'Jahr').attributes('aria-pressed')).toBe('true')
		expect(chip(wrapper, 'Monat').attributes('aria-pressed')).toBe('false')
	})

	it('weist nach Zahlungseingang darauf hin, dass nur bezahlt markierte Rechnungen zählen', async () => {
		const wrapper = mount(ReportsView)
		await flushPromises()
		expect(wrapper.find('.stub-note').exists()).toBe(false)

		await chip(wrapper, 'Nach Zahlungseingang').trigger('click')
		await flushPromises()

		expect(wrapper.find('.stub-note').text()).toContain('als bezahlt markiert')
	})

	it('warnt bei freiem Zeitraum mit Ende vor Beginn und fragt nichts ab', async () => {
		const wrapper = mount(ReportsView)
		await flushPromises()
		await chip(wrapper, 'Zeitraum').trigger('click')
		const [from, to] = wrapper.findAll('input[type=date]')
		await from.setValue('2026-05-01')
		await to.setValue('2026-04-01')
		await flushPromises()
		const calls = getReport.mock.calls.length

		expect(wrapper.find('.stub-note').text()).toContain('liegt nach seinem Ende')
		expect(wrapper.find('.rw-kpis').classes()).toContain('rw-report--stale')
		expect(wrapper.find('.stub-actions').attributes('data-disabled')).toBe('true')
		expect(getReport.mock.calls.length).toBe(calls)
	})

	it('zeigt die Fehlermeldung des Servers', async () => {
		getReport.mockRejectedValue({ status: 400, message: 'Bitte einen gültigen Zeitraum angeben.' })
		const wrapper = mount(ReportsView)
		await flushPromises()

		expect(wrapper.find('.stub-note').text()).toBe('Bitte einen gültigen Zeitraum angeben.')
	})

	it('kennzeichnet Abschlag und Schlussrechnung in der Belegliste', async () => {
		getReport.mockResolvedValue(report({ rows: [row({ billingKind: 'partial' })] }))
		const abschlag = mount(ReportsView)
		await flushPromises()
		expect(abschlag.text()).toContain('Abschlag')
		expect(abschlag.text()).not.toContain('Schlussrechnung')
		abschlag.unmount()

		getReport.mockResolvedValue(report({ rows: [row({ billingKind: 'final' })] }))
		const schluss = mount(ReportsView)
		await flushPromises()
		expect(schluss.text()).toContain('Schlussrechnung')
		expect(schluss.text()).not.toContain('Abschlag')
		schluss.unmount()

		getReport.mockResolvedValue(report({ rows: [row({ billingKind: null })] }))
		const regulaer = mount(ReportsView)
		await flushPromises()
		expect(regulaer.text()).not.toContain('Abschlag')
		expect(regulaer.text()).not.toContain('Schlussrechnung')
		regulaer.unmount()
	})

	it('nennt einen Abschlag in der Sicht nach Rechnungsdatum als Zahlungstag-Beleg, in der Zahlungssicht nicht', async () => {
		getReport.mockResolvedValue(report({ rows: [row({ billingKind: 'partial' })] }))
		const wrapper = mount(ReportsView)
		await flushPromises()
		expect(wrapper.text()).toContain('zählt am Zahlungstag')

		await chip(wrapper, 'Nach Zahlungseingang').trigger('click')
		await flushPromises()
		expect(wrapper.text()).not.toContain('zählt am Zahlungstag')
	})

	it('zeigt eine stornierte Schlussrechnung mit Schlussrechnung und Storniert', async () => {
		getReport.mockResolvedValue(report({ rows: [row({ billingKind: 'final', status: 'cancelled' })] }))
		const wrapper = mount(ReportsView)
		await flushPromises()
		expect(wrapper.text()).toContain('Schlussrechnung')
		expect(wrapper.text()).toContain('Storniert')
	})
})
