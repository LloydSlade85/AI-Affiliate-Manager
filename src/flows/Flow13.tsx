import { useState } from 'react'
import { CardFace, StaffChannel } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Btn, Pill, SampleChip, TextArea } from '../components/ui'

const ROLES = ['Senior AM', 'Team Lead', 'Director', 'Operations', 'Finance', 'CEO'] as const
const PROMPTS = [
  { id: 'match', label: 'Which brands fit NorthSea Reviews?' },
  { id: 'case', label: 'Show the business case' },
  { id: 'numbers', label: 'Weekly numbers for SpinVault' },
  { id: 'gates', label: 'Which gates are still open?' },
]

export function Flow13() {
  const [role, setRole] = useState<(typeof ROLES)[number]>('Senior AM')
  const [prompt, setPrompt] = useState(PROMPTS[0].id)
  const blocked = role === 'Finance' && prompt !== 'gates'
  const readOnly = role === 'CEO'
  const [act, setAct] = useState('')
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState('')
  return (
    <Scenario id="13">
      <div className="space-y-3 p-3">
        <div className="flex flex-wrap gap-2">{ROLES.map((r) => <Btn key={r} tone="choice" selected={role === r} onClick={() => setRole(r)}>{r}</Btn>)}</div>
        <div className="grid gap-2">{PROMPTS.map((p) => <Btn key={p.id} tone="choice" selected={prompt === p.id} onClick={() => setPrompt(p.id)}>{p.label}</Btn>)}</div>
        <StaffChannel>
        <CardFace eyebrow={`Copilot · ${role} · Teams and Telegram`} title="Draft only · nothing is sent">
          <SampleChip />
          {role === 'CEO' && <Pill tone="warn">Read-only oversight. Approve is not available.</Pill>}
          {role === 'Finance' && prompt !== 'gates' && <p>Finance sees billing threads, not another brand’s deal book. Ask Holly’s scope about invoices instead.</p>}
          {role === 'Operations' && prompt === 'numbers' && <p>Operations sees tracking and sync, not the commercial book. Open gates for links and assets are in scope.</p>}
          {!blocked && prompt === 'match' && <p>SpinVault fits Germany and Sweden SEO and is checked. AuroraBet is gated (profile not checked). PulseWin is gated (assets pending). The AM chooses.</p>}
          {!blocked && prompt === 'case' && <p>Verdict: proceed as a test. EUR 150 CPA, 40% RevShare, EUR 4,000 listing fee, 20 FTDs → EUR 583 needed per player. Full case stays internal.</p>}
          {!blocked && prompt === 'numbers' && role !== 'Operations' && <p>8–14 Dec, data date 15 Dec. Clicks 12,400, FTDs 28, deposits Not reported. Own brand only.</p>}
          {prompt === 'gates' && (
            <ul className="list-disc pl-4">
              <li>SpinVault assets: received in the sample profile.</li>
              <li>Sweden country page not confirmed.</li>
              <li>Nordics SEO player value pending per deal.</li>
              <li>AuroraBet profile not checked by Draza.</li>
            </ul>
          )}
          <div className="flex gap-2">
            <Btn small tone="primary" disabled={readOnly || blocked} onClick={() => setAct(`Draft approved by the ${role}. Logged. It can be sent only because this role covers it.`)}>Approve draft</Btn>
            <Btn small disabled={readOnly || blocked} onClick={() => setEditing(true)}>Edit</Btn>
            <Btn small disabled={readOnly || blocked} onClick={() => setAct(`Draft skipped by the ${role}. Not sent.`)}>Skip</Btn>
          </div>
          {editing && !readOnly && !blocked && (
            <div className="space-y-2">
              <TextArea value={editText} onChange={(e) => setEditText(e.target.value)} placeholder="Replacement draft" />
              <Btn small tone="primary" onClick={() => { setAct(`Draft edited by the ${role}, then approved. Logged.`); setEditing(false) }}>Save edit and approve</Btn>
            </div>
          )}
          {act && <Pill tone="good">{act}</Pill>}
          {(readOnly || blocked) && <Pill>Controls stay off for this role.</Pill>}
        </CardFace>
        </StaffChannel>
      </div>
    </Scenario>
  )
}
