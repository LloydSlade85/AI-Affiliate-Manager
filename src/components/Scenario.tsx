import { NOTES } from '../content/notes'
import { FLOWS } from '../flows/meta'
import { usePrefs } from '../prefs'
import { ViewportFrame } from './frames'
import { cx } from './ui'

export function Scenario({ id, children }: { id: string; children: React.ReactNode }) {
  const flow = FLOWS.find((f) => f.id === id)!
  const notes = NOTES[id]
  const { showNotes, viewport, openDoc } = usePrefs()
  return (
    <div>
      <header className="mb-4">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Flow {flow.id} · {flow.code}</div>
        <h1 className="font-serif text-3xl leading-tight">{flow.title}</h1>
        <p className="mt-1 max-w-3xl text-sm text-[var(--muted)]">{flow.summary}</p>
        <p className="mt-2 text-xs text-[var(--brass)]">Sample data. SpinVault Casino, the affiliates and the figures in this flow are sample records for the walkthrough.</p>
        {SAVED[id] && (
          <p className="mt-2 max-w-3xl rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 py-2 text-xs text-[var(--muted)]">
            <span className="font-semibold text-[var(--ink)]">Launch database, until Aff-Starter OS. </span>
            {SAVED[id]} Field mapping at the switch is [TBC] (D26).
          </p>
        )}
      </header>
      <div className={cx('items-start gap-6', showNotes && viewport === 'desktop' && 'xl:grid xl:grid-cols-[minmax(0,1fr)_300px]')}>
        <ViewportFrame>{children}</ViewportFrame>
        {showNotes && (
          <aside className="mt-4 space-y-3 xl:mt-0">
            <Note title="Trigger & surface" points={notes.trigger} />
            <Note title="Who sees what" points={notes.audience} />
            <Note title="Guardrails & gates" points={notes.gates} />
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Linked knowledge</div>
              <div className="mt-2 flex flex-col gap-1.5">
                {notes.links.map((l) => (
                  <button key={l.label} className="text-left text-sm text-[var(--accent)] underline-offset-2 hover:underline" onClick={() => openDoc(l.docId, l.hash)}>
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}

const SAVED: Record<string, string> = {
  '1': 'Writes brands, brand_contacts, player_values, cpa_maximums, offer_ranges and pending_gates.',
  '2': 'Writes affiliates, sources and affiliate_intake_submissions. Semrush figures are sample in this walkthrough; a lookup that cannot be run is marked not checked.',
  '3': 'Writes messages_log. A reply continues as an affiliate_intake_submissions row.',
  '4': 'Reads brands and sources. It does not create a deal.',
  '5': 'Writes messages_log. A number stays a draft until the AM approves it.',
  '6': 'Writes deals, deal_checks and messages_log. The business case is internal.',
  '7': 'Updates deals and approvals.',
  '8': 'Reads the real tracking link on the deal. Writes messages_log.',
  '9': 'Reads performance. Renew, Renegotiate, Pause and End record a recommendation only.',
  '10': 'Writes messages_log. A late payment is an escalation.',
  '11': 'Call notes are saved only after the AM approves the draft.',
  '12': 'Writes messages_log. Never routed to the CEO.',
  '13': 'Reads within the role. It prepares drafts and does not send them.',
  '14': 'Unanswered questions. An approved answer is added to the knowledge base.',
  '15': 'Writes brand_feedback and, for a changed field, brands and pending_gates. Only that field is re-checked.',
}

function Note({ title, points }: { title: string; points: string[] }) {
  return (
    <details open className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
      <summary className="cursor-pointer text-sm font-semibold">{title}</summary>
      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-[var(--muted)]">
        {points.map((p) => <li key={p}>{p}</li>)}
      </ul>
    </details>
  )
}
