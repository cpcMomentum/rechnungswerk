/*!
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import Ajv2020 from 'ajv/dist/2020'
import { describe, expect, it } from 'vitest'

interface Entry {
	id: string
	version: string
	image?: { file: string }
}

const websiteDir = resolve(__dirname, '../../website')
const readJson = (file: string) => JSON.parse(readFileSync(resolve(websiteDir, file), 'utf8'))
const matchesSchema = new Ajv2020().compile(readJson('website-news-v1.schema.json'))

// Von Meldungen belegt, die das Backend zum Start mitgebracht hat
const TAKEN_IDS = ['umsatz-auswertung', 'neues-layout', 'eigene-steuersaetze', 'ki-zugriff']

function problems(news: unknown, imageExists: (file: string) => boolean): string[] {
	if (!matchesSchema(news)) {
		return (matchesSchema.errors ?? []).map((error) => `${error.instancePath} ${error.message}`)
	}
	const found: string[] = []
	const ids = new Set(TAKEN_IDS)
	const perVersion = new Map<string, { entries: number, images: number }>()
	for (const { id, version, image } of (news as { entries: Entry[] }).entries) {
		if (ids.has(id)) {
			found.push(`${id}: id already taken`)
		}
		ids.add(id)
		if (image && !imageExists(image.file)) {
			found.push(`${id}: website/news/${image.file} is missing`)
		}
		const count = perVersion.get(version) ?? { entries: 0, images: 0 }
		count.entries++
		count.images += image ? 1 : 0
		perVersion.set(version, count)
	}
	for (const [version, { entries, images }] of perVersion) {
		if (entries > 3) {
			found.push(`${version}: more than three entries`)
		}
		if (images > 1) {
			found.push(`${version}: more than one image`)
		}
	}
	return found
}

function entry(overrides: Record<string, unknown> = {}) {
	return {
		id: 'beispiel',
		version: '1.2.3',
		plus: false,
		title: { de: 'Ein Beispiel', en: 'An example' },
		text: { de: 'Ein Absatz mit genug Zeichen.', en: 'A paragraph with enough characters.' },
		...overrides,
	}
}

const image = { file: 'beispiel.png', alt: { de: 'Ein Beispielbild', en: 'An example image' } }
const news = (...entries: unknown[]) => ({ contract: 'website-news-v1', entries })

describe('website/news.json', () => {
	it('is ready to be published', () => {
		expect(problems(readJson('news.json'), (file) => existsSync(resolve(websiteDir, 'news', file)))).toEqual([])
	})
})

describe('website news check', () => {
	it('accepts valid entries', () => {
		expect(problems(news(entry({ image }), entry({ id: 'zweites' })), () => true)).toEqual([])
	})

	it.each([
		['wrong contract', { contract: 'website-news-v2', entries: [] }],
		['missing WerkPlus flag', news(entry({ plus: undefined }))],
		['version with v', news(entry({ version: 'v1.2.3' }))],
		['line break in the text', news(entry({ text: { de: 'Erste Zeile hier\nzweite Zeile', en: 'A paragraph with enough characters.' } }))],
		['image path outside the folder', news(entry({ image: { ...image, file: '../beispiel.png' } }))],
		['taken id', news(entry({ id: 'ki-zugriff' }))],
		['duplicate id', news(entry(), entry({ version: '1.3.0' }))],
		['four entries in one release', news(...['a', 'b', 'c', 'd'].map((id) => entry({ id })))],
		['two images in one release', news(entry({ image }), entry({ id: 'zweites', image }))],
	])('rejects: %s', (_name, input) => {
		expect(problems(input, () => true)).not.toEqual([])
	})

	it('rejects a missing image', () => {
		expect(problems(news(entry({ image })), () => false)).toEqual(['beispiel: website/news/beispiel.png is missing'])
	})
})
