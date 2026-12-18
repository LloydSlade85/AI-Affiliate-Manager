import { useState } from 'react'
import { usePrefs } from '../prefs'
import { CardFace, StaffChannel, TalkChannel } from '../components/frames'
import { GuardChat, GUARD_SCENES, useScene } from './GuardScenes'
import { Scenario } from '../components/Scenario'
import { Btn, Pill, SampleChip, TextArea } from '../components/ui'

const DRAFTS = [
  {
    id: 'nordic',
    who: 'NordicBonus',
    state: 'Known partner',
    text: 'Hey Lena, it’s been a busy quarter. We have a casino brand that fits your Nordics SEO traffic and that we may name: SpinVault Casino (sample). If you want to look at it, the intake form is pre-filled with your stored source and GEOs.',
  },
  {
    id: 'reel',
    who: 'ReelDaily',
    state: 'Dormant · 96 days',
    text: 'Hey Omar, it’s been a while. We have casino brands that fit your DACH comparison traffic. I won’t name one here, because that profile does not allow it yet. Fancy picking this up? The intake form has your stored source ready to confirm.',
  },
]

export function Flow3() {
  const [rows, setRows] = useState(DRAFTS.map((d) => ({ ...d, decision: '' as '' | 'approved' | 'skipped', edit: false, text: d.text })))
  const [reply, setReply] = useState<string | null>(null)
  const { openFlow } = usePrefs()
  const [scene, setScene] = useScene([15])
  return (
    <Scenario id="3">
      {scene ? (
        <div className="space-y-2 p-3">
          <GuardChat scene={GUARD_SCENES.find((s) => s.n === scene)!} />
          <Btn onClick={() => setScene(null)}>Back to outreach</Btn>
        </div>
      ) : (
      <div className="space-y-3 p-3">
        <Btn onClick={() => setScene(15)}>Test 15 · brand cannot be named</Btn>
        <StaffChannel>
        <CardFace eyebrow="Internal · Teams and Telegram" title="Warm outreach to known and dormant partners">
          <SampleChip />
          <p>No cold pitches. No rates. GEOs shown as stored.</p>
          {rows.map((row) => (
            <div key={row.id} className="rounded-xl border border-black/10 p-2 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-2 text-xs"><span className="font-semibold">{row.who}</span><Pill>{row.state}</Pill>{row.decision && <Pill tone={row.decision === 'approved' ? 'good' : 'warn'}>{row.decision}</Pill>}</div>
              {row.edit ? <TextArea className="mt-2" value={row.text} onChange={(e) => setRows(rows.map((r) => r.id === row.id ? { ...r, text: e.target.value } : r))} /> : <p className="mt-1">{row.text}</p>}
              <div className="mt-2 flex flex-wrap gap-2">
                <Btn small tone="primary" onClick={() => setRows(rows.map((r) => r.id === row.id ? { ...r, decision: 'approved', edit: false } : r))}>Approve</Btn>
                <Btn small onClick={() => setRows(rows.map((r) => r.id === row.id ? { ...r, edit: !r.edit } : r))}>Edit</Btn>
                <Btn small onClick={() => setRows(rows.map((r) => r.id === row.id ? { ...r, decision: 'skipped' } : r))}>Skip</Btn>
                <Btn small onClick={() => setReply(row.who)}>Simulate reply</Btn>
              </div>
            </div>
          ))}
        </CardFace>
        </StaffChannel>
        {reply && (
          <TalkChannel name={reply} kind="Reply routes into pre-filled intake">
            <div className="rounded-2xl bg-white p-3 text-sm text-[#1d2a32] dark:bg-[#172026] dark:text-[#e7eef2]">
              <div className="font-semibold">Affiliate Intake Form · pre-filled</div>
              <p className="mt-1">Source, GEOs and traffic type are the stored values. {reply} confirms or edits them, then continues as a new qualification. Sample record.</p>
              <div className="mt-2 flex gap-2">
                <Btn small tone="primary" onClick={() => { sessionStorage.setItem('aam-prefill', reply); openFlow('2') }}>Confirm</Btn>
                <Btn small onClick={() => { const name = reply; setReply(null); setRows(rows.map((r) => r.who === name ? { ...r, edit: true } : r)) }}>Edit</Btn>
              </div>
            </div>
          </TalkChannel>
        )}
      </div>
      )}
    </Scenario>
  )
}
