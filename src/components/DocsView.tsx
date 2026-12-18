import { useEffect, useMemo, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { CATEGORIES, DOCS, EXAMPLE_HTML, headings, slugify, type DocCategory } from '../content/docs'
import { COUNTRIES, REGIONS } from '../data/geo'
import { DEAL_MODELS } from '../data/dealModels'
import { usePrefs } from '../prefs'
import { cx, TextInput } from './ui'

const REFERENCE = [
  { id: 'deals', category: 'Reference Data' as DocCategory, title: 'TheHog streamer deal models', source: 'Deal_Models.csv' },
  { id: 'geo', category: 'Reference Data' as DocCategory, title: 'GEO taxonomy', source: 'Tier → Region → Country' },
  { id: 'ask-html', category: 'Reference Data' as DocCategory, title: 'Example — askgamblers page', source: 'Examples / example.html' },
]

function flatten(node: React.ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(flatten).join('')
  if (typeof node === 'object' && 'props' in node) return flatten((node as { props: { children?: React.ReactNode } }).props.children)
  return ''
}

export function DocsView() {
  const { docId, docHash, openDoc, viewport } = usePrefs()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<DocCategory | 'All'>('All')
  const all = useMemo(() => [...DOCS.map((d) => ({ ...d, kind: 'md' as const })), ...REFERENCE.map((d) => ({ ...d, kind: 'ref' as const, body: '' }))], [])
  const active = all.find((d) => d.id === docId) ?? all[0]

  const filtered = all.filter((d) => {
    if (cat !== 'All' && d.category !== cat) return false
    if (!q.trim()) return true
    const hay = `${d.title} ${d.source} ${'body' in d ? d.body : ''} ${d.id === 'deals' ? DEAL_MODELS.map((m) => m.name).join(' ') : ''} ${d.id === 'geo' ? COUNTRIES.map((c) => c.name).join(' ') : ''}`.toLowerCase()
    return hay.includes(q.trim().toLowerCase())
  })

  useEffect(() => {
    const id = docHash || ''
    if (!id) return
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
    return () => window.clearTimeout(t)
  }, [docHash, docId])

  const shown = filtered.find((d) => d.id === active.id) ?? filtered[0] ?? active
  const toc = shown.kind === 'md' ? headings(shown.body).filter((h) => h.level === 2) : []

  return (
    <div className={cx('grid min-h-[70vh]', viewport === 'desktop' ? 'md:grid-cols-[280px_minmax(0,1fr)]' : 'grid-cols-1')}>
      <aside className="border-b border-[var(--line)] p-4 md:border-b-0 md:border-r">
        <TextInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search all docs" />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {(['All', ...CATEGORIES] as const).map((c) => (
            <button key={c} onClick={() => setCat(c)} className={cx('rounded-full border px-2 py-1 text-[11px]', cat === c ? 'border-[var(--accent)] bg-[var(--accent)]/10' : 'border-[var(--line)]')}>
              {c}
            </button>
          ))}
        </div>
        <div className="mt-4 max-h-[640px] space-y-4 overflow-y-auto app-scroll">
          {CATEGORIES.map((category) => {
            const items = filtered.filter((d) => d.category === category)
            if (!items.length) return null
            return (
              <div key={category}>
                <div className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">{category}</div>
                <div className="space-y-1">
                  {items.map((d) => (
                    <button key={d.id} onClick={() => openDoc(d.id)} className={cx('block w-full rounded-xl px-2 py-1.5 text-left text-sm', d.id === shown.id ? 'bg-[var(--accent)]/12 font-semibold' : 'hover:bg-black/5 dark:hover:bg-white/5')}>
                      {d.title.replace(/^#\s/, '')}
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
          {!filtered.length && <p className="text-sm text-[var(--muted)]">No documents match.</p>}
        </div>
      </aside>
      <article className="min-w-0 p-4 sm:p-6">
        <div className="mb-4 text-xs text-[var(--muted)]">{shown.source}</div>
        {q.trim() && shown.id !== active.id && (
          <p className="mb-3 text-sm text-[var(--muted)]">Showing the first document that matches “{q.trim()}”.</p>
        )}
        {toc.length > 0 && viewport === 'desktop' && (
          <div className="mb-5 flex flex-wrap gap-2">
            {toc.map((h) => (
              <button key={h.id} className="rounded-full border border-[var(--line)] px-2 py-1 text-[11px]" onClick={() => openDoc(shown.id, h.id)}>
                {h.text}
              </button>
            ))}
          </div>
        )}
        {shown.kind === 'md' ? (
          <div className="prose-docs">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => <h1 id={slugify(flatten(children))}>{children}</h1>,
                h2: ({ children }) => <h2 id={slugify(flatten(children))}>{children}</h2>,
                h3: ({ children }) => <h3 id={slugify(flatten(children))}>{children}</h3>,
                tr: ({ children }) => {
                  const text = flatten(children).trim()
                  const test = text.match(/^(\d{1,2})\b/)
                  const decision = text.match(/^D(\d+)\b/)
                  const id = test ? `test-${test[1]}` : decision ? `decision-d${decision[1]}` : undefined
                  return <tr id={id}>{children}</tr>
                },
              }}
            >
              {shown.body}
            </ReactMarkdown>
          </div>
        ) : shown.id === 'deals' ? (
          <DealReference />
        ) : shown.id === 'ask-html' ? (
          <iframe title="askgamblers example" className="h-[70vh] w-full rounded-2xl border border-[var(--line)] bg-white" sandbox="" srcDoc={EXAMPLE_HTML} />
        ) : (
          <GeoReference />
        )}
      </article>
    </div>
  )
}

function DealReference() {
  return (
    <div className="prose-docs">
      <h1>TheHog streamer deal models</h1>
      <p>Four models from the Streamer Agency Tracker. The fourth row is stored as “Wagering based modal” and has no balance type, commitment, earning method or KPIs, so it is undefined. The intake form asks for a free-text description instead of inventing terms.</p>
      <div className="not-prose overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              {['Model', 'Balance type', 'Minimum commitment', 'How the streamer earns', 'Notes'].map((h) => (
                <th key={h} className="border border-[var(--line)] bg-[var(--bg-elev)] px-2 py-1 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DEAL_MODELS.map((m) => (
              <tr key={m.id}>
                <td className="border border-[var(--line)] px-2 py-1">{m.undefinedModel ? `${m.name} (tracker: ${m.trackerName})` : m.name}</td>
                <td className="border border-[var(--line)] px-2 py-1">{m.balanceType || 'Undefined'}</td>
                <td className="border border-[var(--line)] px-2 py-1">{m.minimumCommitment || 'Undefined'}</td>
                <td className="border border-[var(--line)] px-2 py-1">{m.howEarned || 'Undefined — free text on the intake form'}</td>
                <td className="border border-[var(--line)] px-2 py-1">{m.notes || 'No KPIs recorded'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function GeoReference() {
  return (
    <div className="prose-docs">
      <h1 id="geo-taxonomy">GEO taxonomy</h1>
      <p>Tier, then region, then country. Worldwide skips regions and countries. Ontario (CA-ON) is tracked separately from Canada. Eastern Europe lists Romania, Hungary, Bulgaria, Croatia, Serbia, Estonia, Latvia and Lithuania on their own. A write-in of Baltics resolves to Estonia, Latvia and Lithuania only.</p>
      <div className="not-prose overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              {['Tier', 'Region', 'Countries'].map((h) => <th key={h} className="border border-[var(--line)] px-2 py-1 text-left">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {REGIONS.map((r) => (
              <tr key={`${r.tier}-${r.region}`}>
                <td className="whitespace-nowrap border border-[var(--line)] px-2 py-1">{r.tier}</td>
                <td className="border border-[var(--line)] px-2 py-1">{r.label}</td>
                <td className="border border-[var(--line)] px-2 py-1">{r.countries.map((c) => c.separate ? `${c.name} (separate)` : c.name).join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Lists names</h2>
      <ul>
        {COUNTRIES.filter((c) => c.listsName).map((c) => <li key={c.id}>{c.name} is stored as {c.listsName}</li>)}
      </ul>
    </div>
  )
}
