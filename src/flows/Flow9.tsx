import { useState } from 'react'
import { CardFace } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Btn, PendingBlock, Pill, SampleChip } from '../components/ui'

const NUDGES = [
  { id: '80', title: 'Cap at 80%', body: 'NorthSea Reviews has used 40 of 50 FTDs on SpinVault this month. Ask whether to raise the cap. The AM decides.' },
  { id: '100', title: 'Cap at 100%', body: 'The cap is reached. New FTDs stop counting on this deal only. The team is reviewing.' },
  { id: 'exp', title: 'Expiring', body: 'The 1-month test ends on 31 Jan. Renewal business case: 28 delivered FTDs against 20–50 expected. Cost per player at the test fee is inside the sample EUR 400 value. Pending: Sweden page.' },
  { id: 'reg', title: 'Low Reg to FTD', body: 'Reg to FTD is 9% against the affiliate’s recent 18%. Ask what changed in the traffic. Do not tell the affiliate the brand has a conversion problem.' },
  { id: 'fee', title: 'Fixed-fee underdelivery', body: '18 FTDs delivered against 40 expected at the test fee. Renewal case recommends a make-good or a pause. The brand decides listing fees.' },
  { id: 'dor', title: 'Dormant', body: 'No traffic for 21 days. Ask what changed. This is not the 90-day dormant revival list.' },
]

export function Flow9() {
  const [id, setId] = useState('80')
  const [rec, setRec] = useState('')
  const nudge = NUDGES.find((n) => n.id === id)!
  const renewal = id === 'exp' || id === 'fee'
  return (
    <Scenario id="9">
      <div className="space-y-3 p-3">
        <CardFace eyebrow="Affiliate · own deals only" title="Weekly Numbers Card">
          <SampleChip />
          <p>SpinVault · 8–14 Dec (data date 15 Dec, after the Monday sync).</p>
          <p>Clicks 12,400 · Registrations 640 · FTDs 28 · Reg to FTD 4.4% · Deposits: Not reported.</p>
        </CardFace>
        <CardFace eyebrow="Brand group" title="Weekly Results Card">
          <p>Hello Mira. SpinVault results for 8–14 Dec (data date 15 Dec): clicks 12,400, registrations 640, FTDs 28, Reg to FTD 4.4%. Deposits are not reported this week.</p>
        </CardFace>
        <div className="flex flex-wrap gap-2">
          {NUDGES.map((n) => <Btn key={n.id} tone="choice" selected={id === n.id} onClick={() => { setId(n.id); setRec('') }}>{n.title}</Btn>)}
        </div>
        <CardFace eyebrow="Internal · AM" title={renewal ? 'Renewal Action Card' : 'Nudge Action Card'}>
          <p>{nudge.body}</p>
          {renewal && (
            <>
              <p className="text-xs">Value needed is compared with the brand’s player value for this GEO and source type, or marked pending per deal. Buttons record a recommendation only.</p>
              <div className="flex flex-wrap gap-2">
                {['Renew', 'Renegotiate', 'Pause', 'End'].map((label) => (
                  <Btn key={label} small onClick={() => setRec(`${label} recorded. The AM and Team Lead decide. The brand decides where the deal type requires it.`)}>{label}</Btn>
                ))}
              </div>
              {rec && <Pill tone="info">{rec}</Pill>}
              <PendingBlock items={['Sweden country page not confirmed']} />
            </>
          )}
        </CardFace>
      </div>
    </Scenario>
  )
}
