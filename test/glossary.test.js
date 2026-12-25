import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CATEGORIES, csv, read, readme, terms } from '../build.mjs'

test('every term is complete in both languages', () => {
  for (const t of terms) {
    assert.match(t.id, /^[a-z0-9-]+$/)
    assert.ok(t.category in CATEGORIES, `${t.id}: category`)
    for (const lang of ['ar', 'en']) for (const key of ['term', 'definition']) assert.ok(t[lang][key]?.trim(), `${t.id}: ${lang}.${key}`)
    assert.match(t.ar.definition, /[\u0600-\u06FF]/, `${t.id}: Arabic definition`)
    assert.doesNotMatch(t.en.definition, /[\u0600-\u06FF]/, `${t.id}: English definition`)
  }
})

test('ids are unique and related ids exist', () => {
  const ids = new Set(terms.map((t) => t.id))
  assert.equal(ids.size, terms.length)
  for (const t of terms) for (const r of t.related) assert.ok(ids.has(r) && r !== t.id, `${t.id}: related ${r}`)
})

test('glossary.csv and README.md match glossary.json', () => {
  assert.equal(read('glossary.csv'), csv(), 'run npm run build')
  assert.equal(read('README.md'), readme(), 'run npm run build')
})
