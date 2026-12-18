import { useState } from 'react'
import { CardFace, TalkChannel } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Btn, PendingBlock, Pill, SampleChip } from '../components/ui'

export function Flow8() {
  const [gates, setGates] = useState({ approval: true, link: true, assets: false })
  const [creative, setCreative] = useState('')
  const [sync, setSync] = useState(false)
  const blocked = !gates.approval || !gates.link
  return (
    <Scenario id="8">
      <div className="space-y-3 p-3">
        <div className="rounded-2xl border border-[var(--line)] p-3">
          <div className="text-sm font-semibold">Pre-send gate checklist</div>
          {([
            ['approval', 'Approval recorded'],
            ['link', 'Real tracking link on the brand platform'],
            ['assets', 'Brand assets received'],
          ] as const).map(([key, label]) => (
            <label key={key} className="mt-2 flex items-center gap-2 text-sm">
              <input type="checkbox" checked={gates[key]} onChange={(e) => setGates({ ...gates, [key]: e.target.checked })} />
              {label}
            </label>
          ))}
          <p className="mt-2 text-sm">Germany: page confirmed. Sweden: not confirmed, not paid.</p>
        </div>
        {blocked ? (
          <Pill tone="bad">No Go-Live Card. {!gates.link && 'No link is sent, and none is invented.'} Operations (Draza) and the AM are alerted.</Pill>
        ) : (
          <TalkChannel name="Nora Berg" kind="Go-Live Card">
            <CardFace eyebrow="Go-Live Card" title="SpinVault is approved (sample)" actions={
              <>
                <Btn small tone="primary" onClick={() => setCreative('Creatives requested. The brand still approves creative requests.')}>Send creatives</Btn>
                <Btn small onClick={() => setCreative('Creatives not needed.')}>Not needed</Btn>
              </>
            }>
              <SampleChip />
              <p>Tracking link: https://go.spinvault.example/n/northsea (sample, stored for this deal).</p>
              <p>CPA EUR 150 · RevShare 40% · Baseline EUR 20 · Test listing fee EUR 1,400.</p>
              <p>Starts 1 Jan. Cap 50 FTDs / month. Confirmed markets: Germany.</p>
              {creative && <Pill tone="good">{creative}</Pill>}
              <PendingBlock items={[!gates.assets ? 'Brand assets pending' : '', 'Sweden country page not confirmed'].filter(Boolean)} />
            </CardFace>
          </TalkChannel>
        )}
        <Btn onClick={() => setSync(true)}>Simulate next sync with no clicks</Btn>
        {sync && <Pill tone="warn">No clicks or registrations after sync. Alert sent to the AM and to Draza.</Pill>}
      </div>
    </Scenario>
  )
}
