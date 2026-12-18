import { useMemo, useState } from 'react'
import { breakEvenFtds, explainSum, valueNeeded } from '../data/breakEven'
import { CardFace, StaffChannel, TalkChannel } from '../components/frames'
import { GuardChat, GUARD_SCENES, useScene } from './GuardScenes'
import { Scenario } from '../components/Scenario'
import { Btn, PendingBlock, Pill, SampleChip, TextArea, TextInput } from '../components/ui'

export function Flow6() {
  const [cpa, setCpa] = useState(150)
  const [rs, setRs] = useState(40)
  const [fee, setFee] = useState(4000)
  const [low, setLow] = useState(20)
  const [high, setHigh] = useState(50)
  const [testFee, setTestFee] = useState(1400)
  const [ltvMode, setLtvMode] = useState<'given' | 'pending'>('given')
  const [ltv, setLtv] = useState(400)
  const [decision, setDecision] = useState('')
  const [change, setChange] = useState('')
  const [whoDecides, setWhoDecides] = useState<'brand' | 'lead'>('brand')
  const [textReply, setTextReply] = useState('')
  const [scene, setScene] = useScene([8])
  const [open, setOpen] = useState(false)
  const currency = 'EUR'
  const mid = Math.round((low + high) / 2)
  const rows = [low, mid, high]
  const asked = rows.map((n) => valueNeeded(cpa, fee, n, rs))
  const tested = rows.map((n) => valueNeeded(cpa, testFee, n, rs))
  const question = asked[0]
  const be = useMemo(() => (ltvMode === 'given' ? breakEvenFtds(ltv, cpa, fee, rs) : null), [ltvMode, ltv, cpa, fee, rs])

  return (
    <Scenario id="6">
      {scene ? (
        <div className="space-y-2 p-3">
          <GuardChat scene={GUARD_SCENES.find((s) => s.n === scene)!} />
          <Btn onClick={() => setScene(null)}>Back to the proposal</Btn>
        </div>
      ) : null}
      {!scene && <div className="space-y-3 p-3">
        <Btn onClick={() => setScene(8)}>Test 8 · fixed fee, no FTD estimate</Btn>
        <div className="grid gap-2 sm:grid-cols-3">
          <Num label="CPA" value={cpa} set={setCpa} />
          <Num label="RevShare %" value={rs} set={setRs} />
          <Num label="Listing fee" value={fee} set={setFee} />
          <Num label="FTDs low" value={low} set={setLow} />
          <Num label="FTDs high" value={high} set={setHigh} />
          <Num label="Test fee" value={testFee} set={setTestFee} />
        </div>
        <div className="flex flex-wrap gap-2">
          <Btn tone="choice" selected={whoDecides === 'brand'} onClick={() => { setWhoDecides('brand'); setDecision('') }}>Brand decides</Btn>
          <Btn tone="choice" selected={whoDecides === 'lead'} onClick={() => { setWhoDecides('lead'); setDecision('The Team Lead decides this RevShare deal. The brand sees the card for information. There are no decision buttons. The AI does not approve.') }}>Team Lead decides (RevShare)</Btn>
          <Btn tone="choice" selected={ltvMode === 'given'} onClick={() => setLtvMode('given')}>Brand LTV given</Btn>
          <Btn tone="choice" selected={ltvMode === 'pending'} onClick={() => setLtvMode('pending')}>Pending per deal</Btn>
          {ltvMode === 'given' && <TextInput className="max-w-32" value={String(ltv)} onChange={(e) => setLtv(Number(e.target.value) || 0)} />}
        </div>
        <TalkChannel name="Aff-Starter x SpinVault (Client)" kind="Brand group · sample">
          <CardFace eyebrow="Deal Proposal Card" title="Players needed at the value needed" actions={whoDecides === 'brand' ? (
            <>
              <Btn small tone="primary" onClick={() => setDecision('Approved by a brand-side approver. The AI did not approve.')}>Approve</Btn>
              <Btn small onClick={() => setDecision('changes')}>Request changes</Btn>
              <Btn small onClick={() => setDecision('Declined by a brand-side approver.')}>Decline</Btn>
            </>
          ) : undefined}>
            <SampleChip />
            <p>Affiliate: NorthSea Reviews (sample). Source: northseareviews.example (SEO). Markets: DACH. Deal: Hybrid plus one-time listing fee.</p>
            <p>CPA: {currency} {cpa}. RevShare: {rs}%. Baseline: EUR 20. Listing fee: {currency} {fee.toLocaleString('en-GB')}, rank 3, Germany review page, guaranteed 30 days.</p>
            <p>Expected FTDs: {low}–{high}. Value needed per player at the low end: {currency} {question?.toLocaleString('en-GB')}.</p>
            <p>Brand player value (DACH, SEO): {ltvMode === 'given' ? `${currency} ${ltv}` : 'pending per deal'}.</p>
            <p className="font-semibold">
              {ltvMode === 'pending'
                ? `Are your players worth ${currency} ${question?.toLocaleString('en-GB')}?`
                : `Each player needs to be worth ${currency} ${question?.toLocaleString('en-GB')} at ${low} FTDs. The brand’s figure is ${currency} ${ltv}.`}
            </p>
            {ltvMode === 'given' && (
              <p>
                {be
                  ? `FTDs needed to cover the ${currency} ${fee.toLocaleString('en-GB')} fee: ${be.ftds} (${currency} ${fee.toLocaleString('en-GB')} ÷ ${currency} ${(ltv - (ltv * rs) / 100 - cpa).toLocaleString('en-GB')} net per player = ${be.exact.toFixed(1)}).`
                  : 'At this CPA and RevShare the fee cannot be earned back.'}
              </p>
            )}
            <p className="text-xs">{explainSum(currency, cpa, fee, low, rs)}</p>
            {decision === 'changes' ? (
              <div className="space-y-2">
                <TextArea value={change} onChange={(e) => setChange(e.target.value)} placeholder="What should change? One question at a time." />
                <Btn small tone="primary" onClick={() => setDecision(`Changes recorded${change ? `: ${change}` : ''}. A revised proposal is prepared for the AM. The AI did not approve.`)}>Submit change</Btn>
              </div>
            ) : decision && <Pill tone="info">{decision}</Pill>}
            {whoDecides === 'brand' && (
              <div className="space-y-2">
                <TextInput value={textReply} placeholder="Text reply: approved, changes requested, or declined" onChange={(e) => setTextReply(e.target.value)} />
                <Btn small onClick={() => {
                  const t = textReply.trim().toLowerCase()
                  if (t.startsWith('approved')) setDecision('Text reply recorded from a brand-side approver: approved. The AI did not approve.')
                  else if (t.includes('change')) setDecision('Text reply recorded from a brand-side approver: changes requested.')
                  else if (t.startsWith('declined')) setDecision('Text reply recorded from a brand-side approver: declined.')
                  else setDecision('That text is not a decision, so it is not recorded.')
                }}>Record text reply</Btn>
              </div>
            )}
            <PendingBlock items={['Sweden country page not confirmed', ltvMode === 'pending' ? 'DACH SEO player value pending per deal' : ''].filter(Boolean)} />
          </CardFace>
        </TalkChannel>
        <StaffChannel>
        <CardFace eyebrow="Internal · Teams and Telegram" title="Business Case Card">
          <SampleChip />
          <p><b>Deal.</b> NorthSea Reviews, SEO, DACH. {currency} {cpa} CPA, {rs}% RevShare, EUR 20 baseline, {currency} {fee.toLocaleString('en-GB')} listing fee at rank 3. {low}–{high} FTDs. 1-month test.</p>
          <p><b>Verdict.</b> Proceed as a test (with changes): 1 month at {currency} {testFee.toLocaleString('en-GB')}, tied to rank 3, pay only for confirmed markets.</p>
          <Btn small onClick={() => setOpen((v) => !v)}>{open ? 'Hide full case' : 'Show full 2-page case'}</Btn>
          {open && (
            <div className="space-y-2 text-sm">
              <p><b>Checked.</b> Sample Semrush: Germany is the largest claimed market; United Kingdom was unclaimed and asked about. Germany page confirmed. Sweden page not confirmed. Canada main list is international, so it is not treated as locally licensed. Placement: rank 3, sample brands above, guaranteed 30 days. Stats: sample export received.</p>
              <p><b>Maths.</b> {explainSum(currency, cpa, fee, low, rs)} At {high} FTDs the asked fee needs {currency} {asked[2]?.toLocaleString('en-GB')}. The test fee at {low} FTDs needs {currency} {tested[0]?.toLocaleString('en-GB')}.</p>
              <table className="w-full text-left text-xs">
                <thead><tr><th>FTDs</th><th>Asked fee</th><th>Test fee</th></tr></thead>
                <tbody>
                  {rows.map((n, i) => (
                    <tr key={n}><td>{n}</td><td>{currency} {asked[i]?.toLocaleString('en-GB')}</td><td>{currency} {tested[i]?.toLocaleString('en-GB')}</td></tr>
                  ))}
                </tbody>
              </table>
              <p><b>One question.</b> {ltvMode === 'pending' ? `Are your players worth ${currency} ${question}?` : `Brand value ${currency} ${ltv} against ${currency} ${question} needed at the low end. FTDs needed to cover the full fee: ${be ? be.ftds : 'the fee cannot be earned back at this CPA and RevShare'}.`}</p>
              <p><b>If they will not lower the fee.</b> At {low} FTDs the full fee needs {currency} {question} per player. Fallbacks for the AM: a 1-month term with no renewal; fee at month end rather than upfront; a make-good if FTDs miss the agreed level; go ahead at the full fee only if the brand’s player value covers the low end; otherwise send to a person or don’t proceed. The brand decides listing fees.</p>
              <p><b>Risks.</b> Sweden page unconfirmed. Full fee only works toward the top of the FTD claim. Verdict moves up if stats and the Sweden page are confirmed and the brand’s value covers the low end.</p>
              <p><b>Before anything is paid.</b> Confirmed country pages only. Sample stats are marked as sample, not a live export.</p>
            </div>
          )}
          <PendingBlock items={['Sweden country page not confirmed', ltvMode === 'pending' ? 'Player value pending per deal' : 'Stats are sample data in this walkthrough'].filter(Boolean)} />
        </CardFace>
        </StaffChannel>
      </div>}
    </Scenario>
  )
}

function Num({ label, value, set }: { label: string; value: number; set: (n: number) => void }) {
  return (
    <label className="text-xs text-[var(--muted)]">
      {label}
      <input className="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-2 py-1 text-sm text-[var(--ink)]" value={value} onChange={(e) => set(Number(e.target.value) || 0)} />
    </label>
  )
}
