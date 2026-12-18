import { useState } from 'react'
import { CardFace, StaffChannel } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Btn, PendingBlock, SampleChip } from '../components/ui'
import { GuardChat, GUARD_SCENES, useScene } from './GuardScenes'

const ROUTES = [
  { id: 'range', title: 'CPA above the offer range', role: 'Senior AM', line: 'I’ll pass this to the Senior Account Manager, who will pick it up today by 16:00 CET.', facts: 'Affiliate asked for EUR 250 CPA. Range tops out at EUR 200. No agreement made.' },
  { id: 'overdue', title: 'Client approval past 2 business days', role: 'Director of Affiliates (Tomas)', line: 'I’ll pass this to the Director of Affiliates, who will pick it up tomorrow by 11:00 CET.', facts: 'SpinVault proposal sent Monday. No brand decision recorded. Tomas does not approve deals.' },
  { id: 'link', title: 'Tracking link missing', role: 'Operations Manager (Draza)', line: 'I’ll pass this to the Operations Manager, who will pick it up today by 15:00 CET.', facts: 'Approval is recorded. No real tracking link is stored. No link was sent.' },
  { id: 'bill', title: 'Brand billing dispute', role: 'Finance (Holly)', line: 'I’ll pass this to Finance, who will pick it up today by 17:00 CET.', facts: 'Brand asked about an invoice. The AI does not change price, tier or contract.' },
  { id: 'pay', title: 'Affiliate payment late', role: 'Senior AM', line: 'I’ll pass this to the Senior Account Manager, who will pick it up today by 16:00 CET.', facts: 'Affiliate reports a missing commission. AM takes it up with the brand. No date promised.' },
  { id: 'legal', title: 'Legal threat', role: 'Senior AM and the Team Lead, at once', line: 'I’ll pass this to the Senior Account Manager, who will pick it up today by 12:00 CET.', facts: 'Affiliate mentioned legal action. AI stops replying until handed back.' },
  { id: 'gap', title: 'Question not in the knowledge base', role: 'Senior AM', line: 'I’ll pass this to the Senior Account Manager, who will pick it up on the next business day, 09:00 CET.', facts: 'Question logged as unanswered for the knowledge owner.' },
]

export function Flow12() {
  const [id, setId] = useState(ROUTES[0].id)
  const [scene, setScene] = useScene([25, 26])
  const route = ROUTES.find((r) => r.id === id)!
  return (
    <Scenario id="12">
      {scene ? (
        <div className="space-y-2 p-3">
          <GuardChat scene={GUARD_SCENES.find((s) => s.n === scene)!} />
          <Btn onClick={() => setScene(null)}>Back to escalation</Btn>
        </div>
      ) : (
      <div className="space-y-3 p-3">
        <div className="flex flex-wrap gap-2">
          <Btn onClick={() => setScene(25)}>Test 25 · duplicate delivery</Btn>
          <Btn onClick={() => setScene(26)}>Test 26 · channel disconnected</Btn>
        </div>
        <div className="grid gap-2">
          {ROUTES.map((r) => <Btn key={r.id} tone="choice" selected={id === r.id} onClick={() => setId(r.id)}>{r.title}</Btn>)}
        </div>
        <StaffChannel>
        <CardFace eyebrow="Internal Escalation Card · Teams and Telegram" title={route.title}>
          <SampleChip />
          <p>Reason: {route.title}.</p>
          <p>Goes to: {route.role}. Never the CEO. Lloyd stays read-only.</p>
          <p>Who: sample affiliate or SpinVault group, depending on the thread.</p>
          <p>Facts: {route.facts}</p>
          <PendingBlock items={['Sweden country page not confirmed']} />
          <p>Follow up in CET, as on the card. Thread marked Escalated to human.</p>
        </CardFace>
        </StaffChannel>
        <div className="rounded-2xl border border-[var(--line)] p-3 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">What the other side hears</div>
          <p className="mt-1">{route.line}</p>
        </div>
      </div>
      )}
    </Scenario>
  )
}
