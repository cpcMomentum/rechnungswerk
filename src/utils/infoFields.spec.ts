import { describe, expect, it } from 'vitest'
import { withInfoField } from './infoFields'

describe('withInfoField', () => {
	it('hides a shown field', () => {
		expect(withInfoField(['orderNumber'], 'customerNumber', false)).toEqual(['orderNumber', 'customerNumber'])
	})

	it('shows a hidden field again', () => {
		expect(withInfoField(['orderNumber', 'customerNumber'], 'customerNumber', true)).toEqual(['orderNumber'])
	})

	it('never lists a field twice', () => {
		expect(withInfoField(['customerNumber'], 'customerNumber', false)).toEqual(['customerNumber'])
	})

	it('leaves the input untouched', () => {
		const hidden = ['orderNumber'] as const
		withInfoField(hidden, 'customerNumber', false)
		expect(hidden).toEqual(['orderNumber'])
	})
})
