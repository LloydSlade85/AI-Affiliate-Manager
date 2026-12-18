import { CardFace } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Pill, SampleChip } from '../components/ui'

const BRANDS = [
  {
    name: 'SpinVault Casino',
    gate: 'Ready to suggest',
    tone: 'good' as const,
    lines: [
      'Germany, Sweden: brand accepts the market and the sample page can list it.',
      'Canada: main list is international. Ontario (CA-ON) only if the brand holds that licence. This sample profile does not.',
      'Profile confirmed and checked by Draza. Assets received.',
      'SEO player value, DACH: EUR 400. Nordics SEO: pending per deal.',
      'Offer range, DACH SEO Hybrid: EUR 160–200 CPA and 32–40% RevShare.',
      'CPA maximum, DACH: EUR 200.',
    ],
  },
  {
    name: 'AuroraBet',
    gate: 'Gated · profile not checked',
    tone: 'warn' as const,
    lines: ['GEO and SEO traffic would fit Germany.', 'Draza has not checked the profile. Not suggested for a deal.'],
  },
  {
    name: 'PulseWin',
    gate: 'Gated · assets pending',
    tone: 'warn' as const,
    lines: ['Sweden SEO would fit.', 'Assets were skipped at onboarding. Deals stay gated until they arrive.'],
  },
]

export function Flow4() {
  return (
    <Scenario id="4">
      <div className="p-3">
        <CardFace eyebrow="Internal · AM only" title="Match Card · NorthSea Reviews (sample)">
          <SampleChip />
          <p>Affiliate does not see this card. Several brands fit, so the AM chooses. Gated brands stay visible and are not suggested.</p>
          {BRANDS.map((b) => (
            <div key={b.name} className="rounded-xl border border-black/10 p-2 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-2 font-semibold">{b.name} <SampleChip /> <Pill tone={b.tone}>{b.gate}</Pill></div>
              <ul className="mt-1 list-disc pl-4">{b.lines.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          ))}
          <div className="text-xs">Pending: Nordics SEO player value pending per deal. AuroraBet profile not checked. PulseWin assets pending.</div>
        </CardFace>
      </div>
    </Scenario>
  )
}
