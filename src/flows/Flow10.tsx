import { useState } from 'react'
import { Bubble, CardFace, TalkChannel } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Btn, DraftBar, PendingBlock, SampleChip } from '../components/ui'

export function Flow10() {
  const [late, setLate] = useState(false)
  const [draft, setDraft] = useState<'draft' | 'approved' | 'edited' | 'skipped'>('draft')
  return (
    <Scenario id="10">
      <TalkChannel name="Nora Berg" kind="Payment question · deal currency EUR">
        <Bubble side="in" who="Nora">When will I be paid, and does Sweden count?</Bubble>
        <Bubble side="out" who="AI Affiliate Manager">
          Commission is paid by the brand through its affiliate platform, under the payout terms on this deal: monthly, in EUR. Payment covers confirmed markets only. Sweden is not in that set yet. I won’t promise a date or an amount.
          <DraftBar hasNumber state={draft} onChange={setDraft} />
        </Bubble>
        <Btn onClick={() => setLate(true)}>Affiliate says the payment is late</Btn>
        {late && (
          <>
            <Bubble side="out" who="AI Affiliate Manager">I’ll pass this to the Senior Account Manager, who will pick it up today by 16:00 CET.</Bubble>
            <CardFace eyebrow="Internal escalation" title="Late payment">
              <SampleChip />
              <p>Reason: affiliate says the last commission was not paid. Goes to: Senior AM. Who: Nora Berg, NorthSea Reviews. Facts: SpinVault sample deal, EUR, monthly payout, Germany confirmed, Sweden not confirmed. No date promised.</p>
              <PendingBlock items={['Sweden country page not confirmed']} />
              <p>Follow up by 16:00 CET.</p>
            </CardFace>
          </>
        )}
      </TalkChannel>
    </Scenario>
  )
}
