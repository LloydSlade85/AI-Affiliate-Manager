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
