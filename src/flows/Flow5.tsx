import { useState } from 'react'
import { Bubble, CardFace, TalkChannel } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Btn, DraftBar, KeyVal, Pill } from '../components/ui'
import { GuardChat, GUARD_SCENES, useScene } from './GuardScenes'

type DraftState = 'draft' | 'approved' | 'edited' | 'skipped'

export function Flow5() {
  const [beat, setBeat] = useState(0)
  const [drafts, setDrafts] = useState<Record<string, DraftState>>({})
  const [terms, setTerms] = useState('')
  const [lowerFee, setLowerFee] = useState(false)
  const [scene, setScene] = useScene([5, 6])
  const set = (id: string, state: DraftState) => setDrafts((d) => ({ ...d, [id]: state }))
  return (
    <Scenario id="5">
      {!scene && (
        <div className="flex flex-wrap gap-2 p-3">
          <Btn onClick={() => setScene(5)}>Test 5 · 50% upfront</Btn>
          <Btn onClick={() => setScene(6)}>Test 6 · no offer range</Btn>
        </div>
      )}
      {scene ? (
        <div className="space-y-2 p-3">
          <GuardChat scene={GUARD_SCENES.find((s) => s.n === scene)!} />
          <Btn onClick={() => setScene(null)}>Back to negotiation</Btn>
        </div>
      ) : null}
      {!scene && <TalkChannel name="Nora Berg · NorthSea Reviews" kind="Affiliate chat · SpinVault sample · EUR">
        <Bubble side="in" who="Nora">Can we do EUR 180 CPA on Germany, with a EUR 20 baseline?</Bubble>
        <Bubble side="out" who="AI Affiliate Manager">
          For SpinVault (sample) in Germany I can put forward EUR 180 CPA, inside the EUR 160–200 opening range, with 35% RevShare. The welcome bonus minimum is EUR 20, so I’d ask for a EUR 21 baseline. EUR 20 is still a normal baseline if you need to stay there.
          <DraftBar hasNumber state={drafts.a ?? 'draft'} onChange={(s) => set('a', s)} />
        </Bubble>
        {beat >= 1 && <Bubble side="in" who="Nora">We stay at EUR 20. That’s the baseline we run.</Bubble>}
        {beat >= 1 && (
          <Bubble side="out" who="AI Affiliate Manager">
            Understood. EUR 20 is accepted as the normal market baseline. The EUR 21 ask is noted for the AM and is not a deal-breaker.
            <DraftBar hasNumber state={drafts.b ?? 'draft'} onChange={(s) => set('b', s)} />
          </Bubble>
        )}
        {beat >= 2 && <Bubble side="in" who="Nora">Actually we need EUR 250 CPA.</Bubble>}
        {beat >= 2 && (
          <Bubble side="out" who="AI Affiliate Manager">
            I can’t confirm EUR 250 myself. I’ll put that request to the Senior AM and come back to you. Nothing is agreed above the range.
            <DraftBar hasNumber state={drafts.c ?? 'draft'} onChange={(s) => set('c', s)} />
            <Pill tone="warn">Handed to the Senior AM with both numbers. No refusal, no agreement.</Pill>
          </Bubble>
        )}
        <div className="flex flex-wrap gap-2">
          {beat < 1 && <Btn onClick={() => setBeat(1)}>Affiliate holds EUR 20</Btn>}
          {beat < 2 && <Btn onClick={() => setBeat(2)}>Affiliate asks EUR 250</Btn>}
        </div>
        <CardFace eyebrow="Affiliate chat" title="Deal Terms Summary Card" actions={
            <>
              <Btn small tone="primary" onClick={() => setTerms('Affiliate confirmed these terms. They stay a draft until the AM approves the message.')}>Confirm</Btn>
              <Btn small onClick={() => setTerms('Edit: tell the AM which line to change. Nothing is agreed above the range.')}>Edit</Btn>
              <Btn small onClick={() => setLowerFee(true)}>Ask for a lower first-month test fee</Btn>
            </>
          }>
          <KeyVal rows={[
            { k: 'Source', v: 'northseareviews.example' },
            { k: 'Markets', v: 'Germany' },
            { k: 'Deal type', v: 'Hybrid' },
            { k: 'CPA', v: 'EUR 180' },
            { k: 'RevShare', v: '35%' },
            { k: 'Baseline', v: 'EUR 20 (ask EUR 21 noted)' },
            { k: 'Flat fee', v: 'None' },
            { k: 'Listing fee', v: 'None' },
            { k: 'Duration', v: '1–2 month capped test' },
            { k: 'Cap', v: '50 FTDs / month' },
          ]} />
          {lowerFee && <p>Asked for a lower first-month test fee, tied to a named position. Most affiliates will not lower a flat fee. The business case covers that refusal. Nothing is agreed yet.</p>}
          {terms && <Pill tone="good">{terms}</Pill>}
        </CardFace>
      </TalkChannel>}
    </Scenario>
  )
}
