import { useState } from 'react'
import { CardFace } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Btn, Pill, TextArea } from '../components/ui'

const GAPS = [
  { id: 'io', q: 'Is a signed email IO still required after an approval is recorded?', n: 6, flow: 'J7 go-live', draft: 'A person will follow up. Whether a signed email IO is still required is [TBC].' },
  { id: 'history', q: 'How many years has Aff-Starter operated, and how many brands have been scaled?', n: 4, flow: 'J1 first reply', draft: 'Do not use history claims until a person adds them to the knowledge base.' },
  { id: 'twitch', q: 'Can this sample brand be promoted on Twitch?', n: 3, flow: 'J3 matching', draft: 'Answer only from the brand profile and KB 15. If the profile is silent, hand to the AM.' },
]

export function Flow14() {
  const [added, setAdded] = useState<string[]>([])
  const [text, setText] = useState<Record<string, string>>({})
  return (
    <Scenario id="14">
      <div className="p-3">
        <CardFace eyebrow="Weekly · knowledge owner" title="Knowledge Gaps Card">
          <p>Grouped by question, ranked by how often each came up. One answer is written once.</p>
          {GAPS.map((g) => (
            <div key={g.id} className="rounded-xl border border-black/10 p-2 dark:border-white/10">
              <div className="text-xs">{g.n} times · blocks {g.flow}</div>
              <div className="font-semibold">{g.q}</div>
              <TextArea className="mt-2" value={text[g.id] ?? g.draft} onChange={(e) => setText({ ...text, [g.id]: e.target.value })} />
              {added.includes(g.id) ? <Pill tone="good">Approved into the knowledge base draft</Pill> : (
                <Btn small tone="primary" onClick={() => setAdded([...added, g.id])}>Approve to KB</Btn>
              )}
            </div>
          ))}
        </CardFace>
      </div>
    </Scenario>
  )
}
