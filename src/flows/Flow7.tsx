import { useState } from 'react'
import { CardFace, TalkChannel } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Btn, KeyVal, Pill, SampleChip } from '../components/ui'

export function Flow7() {
  const [revised, setRevised] = useState(false)
  const [confirmed, setConfirmed] = useState('')
  return (
    <Scenario id="7">
      <div className="space-y-3 p-3">
        <TalkChannel name="Nora Berg" kind="Affiliate status · no internal leaks">
          <CardFace eyebrow="Status card" title="SpinVault proposal (sample)">
            <p>Your SpinVault proposal is with the brand. Listing fees need the brand’s approval. The team replies within 2 business days (CET). This one may start as a first-month test.</p>
            <p className="text-xs">No benchmarks, no internal check, no staff names.</p>
          </CardFace>
        </TalkChannel>
        <div className="flex gap-2">
          <Btn tone="primary" onClick={() => setRevised(true)}>Brand requests a lower test fee</Btn>
        </div>
        {revised && (
          <CardFace eyebrow="Affiliate chat" title="Revised Deal Terms Summary Card" actions={
            <>
              <Btn small tone="primary" onClick={() => setConfirmed('Affiliate confirmed the revised terms.')}>Confirm</Btn>
              <Btn small onClick={() => setConfirmed('Affiliate wants another edit. One question follows.')}>Edit</Btn>
            </>
          }>
            <KeyVal rows={[
              { k: 'CPA', v: 'EUR 150' },
              { k: 'RevShare', v: '40%' },
              { k: 'Listing fee', v: 'EUR 1,400 test, then the asked fee only after break-even FTDs' },
              { k: 'Baseline', v: 'EUR 20' },
              { k: 'Markets paid', v: 'Germany only until Sweden is confirmed' },
            ]} />
            {confirmed && <Pill tone="good">{confirmed}</Pill>}
            <p className="text-xs">A revised proposal is prepared for the AM at the same time.</p>
          </CardFace>
        )}
        <TalkChannel name="Aff-Starter x SpinVault (Client)" kind="Reminder, then Tomas">
          <CardFace eyebrow="Brand group" title="Approval reminder">
            <SampleChip />
            <p>The proposal for NorthSea Reviews (northseareviews.example) is still waiting. It was sent two business days ago (CET). Please approve, request changes, or decline.</p>
            <Pill tone="bad">Past 2 business days. Escalated to the Director of Affiliates (Tomas). Tomas does not approve the deal.</Pill>
          </CardFace>
        </TalkChannel>
      </div>
    </Scenario>
  )
}
