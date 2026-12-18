import { useState } from 'react'
import { Scenario } from '../components/Scenario'
import { Btn, Pill } from '../components/ui'

const PHASES = [
  { id: 'now', label: 'Standalone, before Aff-Starter OS' },
  { id: 'later', label: 'After Aff-Starter OS is live' },
] as const

export function Standalone() {
  const [phase, setPhase] = useState<(typeof PHASES)[number]['id']>('now')
  return (
    <Scenario id="S">
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap gap-2">
          {PHASES.map((p) => (
            <Btn key={p.id} tone="choice" selected={phase === p.id} onClick={() => setPhase(p.id)}>{p.label}</Btn>
          ))}
        </div>
        {phase === 'now' ? <Now /> : <Later />}
      </div>
    </Scenario>
  )
}

function Now() {
  return (
    <div className="space-y-3 text-sm">
      <p>The agent does the day-to-day conversation work before Aff-Starter OS exists. It must be usable on its own.</p>
      <Grid title="DialogBrain" body="Drafts, knowledge files 01–19, handoff, and the tools that read and write the launch database. Write tools stay off except create_deal_draft and add_note. Every message is a draft a person approves. There is no auto-send." />
      <Grid title="Telegram" body="A launch channel. Affiliates in their own chats. One Telegram group per brand. The internal team can work here too. Which account or bot speaks is [TBC] (D2)." />
      <Grid title="Teams" body="A launch channel, together with Telegram. Affiliates, brand conversations, and the internal team. The same drafts and cards are used. How the Teams tenant is connected in DialogBrain is [TBC]." />
      <Grid title="Mini App or web form" body="Brand onboarding, affiliate intake, and monthly feedback. A native Telegram WebApp button versus a hosted form on AWS is [TBC] (D27). Whether submissions reach the right thread is [TBC] (D29)." />
      <Grid title="AWS launch database" body="System of record for brands, affiliates, sources, deals, checks, approvals, messages, player values, and the audit log. DialogBrain reaches it through an HTTP API or MCP, or uses its workspace database. Which one is [TBC] (D26)." />
      <Grid title="Semrush" body="Real organic traffic by country for sites. If the lookup cannot be run, the traffic is marked not checked. This walkthrough’s traffic figures are sample data." />
      <div className="rounded-2xl border border-[var(--line)] p-3">
        <div className="font-semibold">Each of the 15 flows</div>
        <p className="mt-1 text-[var(--muted)]">Shows the launch-database tables it writes, on the line under the title. Nothing in those flows waits for Aff-Starter OS.</p>
      </div>
      <Pill tone="warn">Open: D2, D14, D15, D20, D26, D27, D28, D29, D30. Field mapping at the later switch is [TBC].</Pill>
    </div>
  )
}

function Later() {
  return (
    <div className="space-y-3 text-sm">
      <p>When Aff-Starter OS is live (target: first week of January 2027) it becomes the system of record. The agent keeps doing the same jobs. The data tools point at the OS API instead of the AWS API.</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Export brands, affiliates, sources, deals, deal checks, approvals and player values from the AWS database.</li>
        <li>Load them into Aff-Starter OS. Field mapping is [TBC].</li>
        <li>Point the agent’s data tools at the Aff-Starter OS API. How the switch is done is [TBC] (D26).</li>
        <li>Keep the AWS database read-only for a period, then archive it. The length of that period is [TBC].</li>
        <li>Telegram and Teams stay the channels unless that is decided otherwise.</li>
      </ol>
      <p>DialogBrain stays the system of record for conversations, channel identities and drafts. Approvals that were recorded in the launch database are recorded in Aff-Starter OS after the switch.</p>
    </div>
  )
}

function Grid({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
      <div className="font-semibold">{title}</div>
      <p className="mt-1 text-[var(--muted)]">{body}</p>
    </div>
  )
}
