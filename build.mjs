/** Writes glossary.csv and the tables in README.md from glossary.json. Run `npm run build`. */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const at = (name) => new URL(name, import.meta.url)
export const read = (name) => readFileSync(at(name), 'utf8')
export const terms = JSON.parse(read('glossary.json'))

export const CATEGORIES = {
  'plc-basics': ['أساسيات PLC', 'PLC basics'],
  'structured-text': ['لغات البرمجة وأنواع البيانات', 'Languages and data types'],
  'control-logic': ['منطق التحكم', 'Control logic'],
  'signals-and-alarms': ['الإشارات والتحكم والإنذارات', 'Signals, control and alarms'],
  'hazardous-areas': ['المناطق الخطرة', 'Hazardous areas'],
  'networks-and-monitoring': ['الشبكات والمراقبة', 'Networks and monitoring'],
}

/** The byte order mark lets Excel open the Arabic text correctly. */
export function csv() {
  const cell = (v) => (/[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v)
  const rows = terms.map((t) => [t.id, t.abbr ?? '', t.category, t.ar.term, t.en.term, t.ar.definition, t.en.definition])
  return '\uFEFF' + [['id', 'abbr', 'category', 'term_ar', 'term_en', 'definition_ar', 'definition_en'], ...rows].map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n'
}

export function readme() {
  const page = (lang, t) => `https://husseinfadhel.com/${lang}/glossary/${t.id}`
  const tables = Object.entries(CATEGORIES).map(([id, [ar, en]]) => {
    const rows = terms.filter((t) => t.category === id).map((t) => `| [${t.en.term}](${page('en', t)}) | [${t.ar.term}](${page('ar', t)}) | ${t.en.definition} |`)
    return `### ${en} | ${ar}\n\n| English | العربية | Definition |\n|---|---|---|\n${rows.join('\n')}`
  })
  return read('README.md').replace(/(<!-- terms -->\n)[\s\S]*(<!-- \/terms -->)/, (_, start, end) => `${start}\n${tables.join('\n\n')}\n\n${end}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(at('glossary.csv'), csv())
  writeFileSync(at('README.md'), readme())
  console.log(`${terms.length} terms written`)
}
