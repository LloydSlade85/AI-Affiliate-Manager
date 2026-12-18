import { useState } from 'react'
import { CardFace } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Btn, DraftBar, Pill, SampleChip } from '../components/ui'

export function Flow11() {
  const [draft, setDraft] = useState<'draft' | 'approved' | 'edited' | 'skipped'>('draft')
  const [saved, setSaved] = useState(false)
  return (
    <Scenario id="11">
      <div className="space-y-3 p-3">
        <CardFace eyebrow="Pre-call · from the record" title="Brief for the Senior AM">
          <SampleChip />
          <p>NorthSea Reviews. Open deal: SpinVault Hybrid, EUR 150 CPA, 40% RevShare, EUR 20 baseline, EUR 1,400 test listing fee. Germany confirmed. Sweden page pending. Player value DACH SEO EUR 400.</p>
        </CardFace>
        <CardFace eyebrow="After the call" title="Call Notes Card">
          <p>Decision mentioned: Nora asked to move CPA to EUR 180 and to add Sweden once the page is live. Owner: Senior AM to check the range. Follow-up: Friday 11:00 CET.</p>
          <p>Mapped to the record: CPA on the call is EUR 180. Stored CPA is EUR 150. <Pill tone="warn">Conflict — the stored deal is not overwritten.</Pill></p>
          <p>Sweden was discussed. Stored page status remains unconfirmed.</p>
          <DraftBar hasNumber state={draft} onChange={setDraft} />
          <Btn small tone="primary" disabled={draft === 'draft' || draft === 'skipped'} onClick={() => setSaved(true)}>Save notes</Btn>
          {saved && <Pill tone="good">Saved after approval. The booking change also waited.</Pill>}
        </CardFace>
      </div>
    </Scenario>
  )
}
