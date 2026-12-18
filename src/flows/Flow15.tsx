import { useState } from 'react'
import { CardFace, StaffChannel } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Btn, PendingBlock, Pill, SampleChip, TextArea, TextInput } from '../components/ui'

export function Flow15() {
  const [tab, setTab] = useState<'edit' | 'month' | 'day'>('edit')
  const [rs, setRs] = useState('40')
  const [stage, setStage] = useState<'form' | 'confirm' | 'checked'>('form')
  const [ltv, setLtv] = useState('EUR 400')
  const [budget, setBudget] = useState('EUR 8,000')
  const [markets, setMarkets] = useState('DACH, Nordics, United Kingdom, Ireland, Netherlands')
  const [note, setNote] = useState('')
  const [summary, setSummary] = useState(false)
  const initial = { ltv: 'EUR 400', budget: 'EUR 8,000', markets: 'DACH, Nordics, United Kingdom, Ireland, Netherlands' }
  const changed = [
    ltv !== initial.ltv ? `player value is now ${ltv}` : '',
    budget !== initial.budget ? `monthly affiliate spend limit is now ${budget}` : '',
    markets !== initial.markets ? `accepted markets are now ${markets}` : '',
    note ? 'a comment was added' : '',
  ].filter(Boolean)
  return (
    <Scenario id="15">
      <div className="space-y-3 p-3">
        <div className="flex flex-wrap gap-2">
          <Btn tone="choice" selected={tab === 'edit'} onClick={() => setTab('edit')}>Profile edit</Btn>
          <Btn tone="choice" selected={tab === 'month'} onClick={() => setTab('month')}>Monthly feedback</Btn>
          <Btn tone="choice" selected={tab === 'day'} onClick={() => setTab('day')}>Daily summary</Btn>
        </div>
        {tab === 'edit' && (
          <div className="space-y-2 rounded-2xl border border-[var(--line)] p-3">
            <SampleChip />
            <p className="text-sm">The onboarding form reopens pre-filled. Only RevShare maximum is being changed. The other sections stay as last checked.</p>
            {stage === 'form' && (
              <>
                <TextInput value={rs} onChange={(e) => setRs(e.target.value)} />
                <Btn tone="primary" onClick={() => setStage('confirm')}>Save this field</Btn>
              </>
            )}
            {stage === 'confirm' && (
              <>
                <p className="text-sm">Changed field: RevShare maximum {rs}%. Please re-confirm. Draza re-checks only this field.</p>
                <Btn tone="primary" onClick={() => setStage('checked')}>Confirm changed field</Btn>
              </>
            )}
            {stage === 'checked' && <Pill tone="good">Re-confirmed by the brand. Sent to Draza to re-check this field only. Until then the last checked value stays in use.</Pill>}
          </div>
        )}
        {tab === 'month' && (
          <div className="space-y-2">
            <Field label="Player value · DACH · SEO" value={ltv} set={setLtv} />
            <Field label="Monthly affiliate spend limit" value={budget} set={setBudget} />
            <Field label="Accepted markets" value={markets} set={setMarkets} />
            <TextArea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Optional comments" />
            <Btn tone="primary" onClick={() => setSummary(true)}>Post summary card</Btn>
            {summary && (
              <CardFace eyebrow="Brand group" title="Monthly Feedback Summary Card">
                <SampleChip />
                <p>SpinVault after this month’s check. Player value {ltv}. Spend limit {budget}. Markets: {markets}.</p>
                <p>Changed: {changed.length ? changed.join('; ') : 'none'}.</p>
                <p>Notes: {note || 'none'}.</p>
                <p className="text-xs">Changed fields are re-confirmed by the brand and re-checked by Draza. Only this card is posted in the group.</p>
              </CardFace>
            )}
          </div>
        )}
        {tab === 'day' && (
          <StaffChannel>
          <CardFace eyebrow="Internal daily summary · Teams and Telegram" title="Daily Summary Card">
            <SampleChip />
            <p>New affiliates: NorthSea Reviews, KaiStreams, SlotIndex (all sample).</p>
            <p>Deals waiting: SpinVault × NorthSea, with the brand.</p>
            <p>Approvals overdue: one client approval, escalated to Tomas.</p>
            <p>Verdicts: NorthSea listing — proceed as a test.</p>
            <PendingBlock items={[
              'AuroraBet profile not checked by Draza',
              'PulseWin assets pending',
              'Sweden country page not confirmed',
              'Nordics SEO player value pending per deal',
              'SlotIndex track record marked send later',
            ]} />
            <p className="text-xs">Lloyd can read this summary. He is not asked to clear a gate.</p>
          </CardFace>
          </StaffChannel>
        )}
      </div>
    </Scenario>
  )
}

function Field({ label, value, set }: { label: string; value: string; set: (v: string) => void }) {
  const [edit, setEdit] = useState(false)
  return (
    <div className="rounded-xl border border-[var(--line)] p-2 text-sm">
      <div className="text-xs text-[var(--muted)]">{label}</div>
      {edit ? <TextInput value={value} onChange={(e) => set(e.target.value)} /> : <div>{value}</div>}
      <div className="mt-1 flex gap-2">
        <Btn small onClick={() => setEdit(false)}>Confirm</Btn>
        <Btn small onClick={() => setEdit(true)}>Edit</Btn>
      </div>
    </div>
  )
}
