import kb01 from './docs/kb-01.md?raw'
import kb02 from './docs/kb-02.md?raw'
import kb03 from './docs/kb-03.md?raw'
import kb04 from './docs/kb-04.md?raw'
import kb05 from './docs/kb-05.md?raw'
import kb06 from './docs/kb-06.md?raw'
import kb07 from './docs/kb-07.md?raw'
import kb08 from './docs/kb-08.md?raw'
import kb09 from './docs/kb-09.md?raw'
import kb10 from './docs/kb-10.md?raw'
import kb11 from './docs/kb-11.md?raw'
import kb12 from './docs/kb-12.md?raw'
import kb13 from './docs/kb-13.md?raw'
import kb14 from './docs/kb-14.md?raw'
import kb15 from './docs/kb-15.md?raw'
import kb16 from './docs/kb-16.md?raw'
import kb17 from './docs/kb-17.md?raw'
import kb18 from './docs/kb-18.md?raw'
import kb19 from './docs/kb-19.md?raw'
import launch from './docs/launch.md?raw'
import spec from './docs/spec.md?raw'
import readmeIndex from './docs/readme-index.md?raw'
import askMd from './docs/example-askgamblers.md?raw'
import askTg from './docs/example-askgamblers-telegram.md?raw'
import buildGuide from './docs/build-guide.md?raw'
import askHtml from './docs/example-askgamblers.html?raw'

export type DocCategory = 'Knowledge Base' | 'Spec & Architecture' | 'Launch Plan' | 'Reference Data'

export type DocEntry = {
  id: string
  category: DocCategory
  title: string
  source: string
  body: string
}

export function cleanDoc(raw: string) {
  return raw
    .replace(/^# DRAFT - /m, '# ')
    .replace(/^# Launch plan - pre-OS \(DRAFT\)/m, '# Launch plan — pre-OS')
}

function titleOf(body: string, fallback: string) {
  const h = body.match(/^#\s+(.+)$/m)
  return h?.[1]?.trim() || fallback
}

const markdownDocs: Omit<DocEntry, 'title'>[] = [
  { id: 'kb-01', category: 'Knowledge Base', source: 'Knowledge Base / 01 Company and services', body: cleanDoc(kb01) },
  { id: 'kb-02', category: 'Knowledge Base', source: 'Knowledge Base / 02 Tiers, pricing and billing', body: cleanDoc(kb02) },
  { id: 'kb-03', category: 'Knowledge Base', source: 'Knowledge Base / 03 Deal types, rules and approval limits', body: cleanDoc(kb03) },
  { id: 'kb-04', category: 'Knowledge Base', source: 'Knowledge Base / 04 Deal vetting and rate benchmarks', body: cleanDoc(kb04) },
  { id: 'kb-05', category: 'Knowledge Base', source: 'Knowledge Base / 05 Affiliate types and how to work each', body: cleanDoc(kb05) },
  { id: 'kb-06', category: 'Knowledge Base', source: 'Knowledge Base / 06 Affiliate lifecycle playbooks', body: cleanDoc(kb06) },
  { id: 'kb-07', category: 'Knowledge Base', source: 'Knowledge Base / 07 Message scripts and templates', body: cleanDoc(kb07) },
  { id: 'kb-08', category: 'Knowledge Base', source: 'Knowledge Base / 08 Objection handling', body: cleanDoc(kb08) },
  { id: 'kb-09', category: 'Knowledge Base', source: 'Knowledge Base / 09 Affiliate FAQs', body: cleanDoc(kb09) },
  { id: 'kb-10', category: 'Knowledge Base', source: 'Knowledge Base / 10 Tone of voice', body: cleanDoc(kb10) },
  { id: 'kb-11', category: 'Knowledge Base', source: 'Knowledge Base / 11 Escalation and handoff', body: cleanDoc(kb11) },
  { id: 'kb-12', category: 'Knowledge Base', source: 'Knowledge Base / 12 Guardrails', body: cleanDoc(kb12) },
  { id: 'kb-13', category: 'Knowledge Base', source: 'Knowledge Base / 13 Roles, people and contacts', body: cleanDoc(kb13) },
  { id: 'kb-14', category: 'Knowledge Base', source: 'Knowledge Base / 14 Glossary', body: cleanDoc(kb14) },
  { id: 'kb-15', category: 'Knowledge Base', source: 'Knowledge Base / 15 Platform and compliance notes', body: cleanDoc(kb15) },
  { id: 'kb-16', category: 'Knowledge Base', source: 'Knowledge Base / 16 Open questions the AI must not answer yet', body: cleanDoc(kb16) },
  { id: 'kb-17', category: 'Knowledge Base', source: 'Knowledge Base / 17 Working with client brands', body: cleanDoc(kb17) },
  { id: 'kb-18', category: 'Knowledge Base', source: 'Knowledge Base / 18 Working with the internal team', body: cleanDoc(kb18) },
  { id: 'kb-19', category: 'Knowledge Base', source: 'Knowledge Base / 19 Business case for the AM', body: cleanDoc(kb19) },
  { id: 'spec', category: 'Spec & Architecture', source: 'AI Affiliate Manager specification', body: cleanDoc(spec) },
  { id: 'build', category: 'Spec & Architecture', source: 'Build guide for the launch', body: buildGuide },
  { id: 'launch', category: 'Launch Plan', source: 'Launch plan — pre-OS', body: cleanDoc(launch) },
  { id: 'readme-index', category: 'Knowledge Base', source: 'README — AI Affiliate Manager', body: cleanDoc(readmeIndex) },
  { id: 'ask-md', category: 'Reference Data', source: 'Example — askgamblers business case', body: askMd },
  { id: 'ask-tg', category: 'Reference Data', source: 'Example — askgamblers Telegram summary', body: askTg },
]

export const DOCS: DocEntry[] = markdownDocs.map((d) => ({ ...d, title: titleOf(d.body, d.id) }))

export const EXAMPLE_HTML = askHtml

export const CATEGORIES: DocCategory[] = ['Knowledge Base', 'Spec & Architecture', 'Launch Plan', 'Reference Data']

export function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export function headings(body: string) {
  return [...body.matchAll(/^(#{1,3})\s+(.+)$/gm)].map((m) => ({
    level: m[1].length,
    text: m[2].trim(),
    id: slugify(m[2].trim()),
  }))
}
