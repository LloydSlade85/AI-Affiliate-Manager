import { useMemo, useState } from 'react'
import { DEAL_MODELS, STREAM_PLACEMENTS } from '../data/dealModels'
import { collapse, emptyGeo, namesInOrder, resolveGeoText, type GeoSelection } from '../data/geo'
import { GeoPicker } from '../components/GeoPicker'
import { Bubble, CardFace, MiniApp, TgShell } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Btn, ChoiceGrid, CustomAmount, DraftBar, KeyVal, MultiGrid, PendingBlock, Pill, SampleChip, TextArea, TextInput } from '../components/ui'

type Kind = 'seo' | 'streamer' | 'listing' | 'blank'
type PageStatus = 'confirmed' | 'needed'

const FTD = [
  { id: 'under-10', label: 'Under 10' },
  { id: '10-20', label: '10–20' },
  { id: '20-50', label: '20–50' },
  { id: '50-100', label: '50–100' },
  { id: '100-plus', label: '100+' },
]

export function Flow2() {
  const [kind, setKind] = useState<Kind>('seo')
  const [surface, setSurface] = useState<'mini' | 'chat'>('mini')
  const [step, setStep] = useState(1)
  const [draft, setDraft] = useState<'draft' | 'approved' | 'edited' | 'skipped'>('draft')
  const [source, setSource] = useState('https://northseareviews.example')
  const [platform, setPlatform] = useState('Kick')
  const [schedule, setSchedule] = useState('Weeknights, 20:00 CET')
  const [viewers, setViewers] = useState('1,200 average (sample)')
  const [partners, setPartners] = useState('Two sample casino partners, results attached later')
  const [local, setLocal] = useState<'yes' | 'no' | ''>('')
  const [localMarkets, setLocalMarkets] = useState<string[]>([])
  const [geo, setGeo] = useState<GeoSelection>(resolveGeoText('Germany, Sweden, Canada').selection)
  const [pages, setPages] = useState<Record<string, PageStatus>>({ Germany: 'confirmed', Sweden: 'needed', Canada: 'confirmed' })
  const [includeUk, setIncludeUk] = useState<'yes' | 'no' | ''>('')
  const [ftd, setFtd] = useState('20-50')
  const [proof, setProof] = useState<'received' | 'later' | ''>('')
  const [files, setFiles] = useState<string[]>([])
  const [contact, setContact] = useState('Nora Berg')
  const [channel, setChannel] = useState('Telegram')
  const [currency, setCurrency] = useState('EUR')
  const [shapes, setShapes] = useState<string[]>([])
  const [fees, setFees] = useState<Record<string, string>>({})
  const [placement, setPlacement] = useState({ rank: '3', pages: 'Germany and Sweden review pages', above: 'Two sample international brands', hold: 'Guaranteed, 30 days', traffic: 'Sample: 18,000 visits / month on those pages', contract: '1 month, 7 days notice', drop: 'Make-good: position kept for another month', exposure: 'Homepage logo plus the GEO page', period: '30 days' })
  const [model, setModel] = useState(DEAL_MODELS[0].id)
  const [wagering, setWagering] = useState('')
  const [upfront, setUpfront] = useState<'yes' | 'no' | ''>('')
  const [upfrontDetail, setUpfrontDetail] = useState('')
  const [streams, setStreams] = useState('10')
  const [hours, setHours] = useState('3')
  const [monthHours, setMonthHours] = useState('40')
  const [kpis, setKpis] = useState({ wagering: '', deposits: '', ftds: '', time: '' })
  const [race, setRace] = useState('')
  const [places, setPlaces] = useState<string[]>([])
  const [exclusive, setExclusive] = useState<'yes' | 'no' | ''>('')
  const [competing, setCompeting] = useState('')
  const [makegood, setMakegood] = useState('')
  const [checked, setChecked] = useState(true)

  const apply = (next: Kind) => {
    setKind(next)
    setStep(1)
    setLocal('')
    setShapes([])
    if (next === 'seo') {
      setSource('https://northseareviews.example')
      setGeo(resolveGeoText('Germany, Sweden, Canada').selection)
      setPages({ Germany: 'confirmed', Sweden: 'needed', Canada: 'confirmed' })
      setContact('Nora Berg')
    } else if (next === 'streamer') {
      setSource('https://kick.com/kaistreams')
      setGeo(resolveGeoText('Germany, Brazil').selection)
      setPages({})
      setContact('Kai')
      setModel(DEAL_MODELS[0].id)
    } else if (next === 'listing') {
      setSource('https://slotindex.example')
      setGeo(resolveGeoText('DACH').selection)
      setPages({ Germany: 'confirmed', Austria: 'confirmed', Switzerland: 'needed' })
      setContact('Ivo Marin')
      setShapes(['listing'])
    } else {
      setSource('')
      setGeo(emptyGeo())
      setPages({})
      setContact('')
      setChecked(false)
    }
  }

  const countries = namesInOrder(geo)
  const site = kind !== 'streamer'
  const pending = useMemo(() => {
    const items: string[] = []
    if (proof === 'later' || proof === '') items.push('Track record pending — not paid against stats until received')
    countries.forEach((c) => { if (pages[c] !== 'confirmed') items.push(`${c}: country page link needed — not paid until confirmed`) })
    if (includeUk === '') items.push('United Kingdom showed in the sample traffic check and is not claimed')
    if (kind === 'listing' && !placement.exposure) items.push('Listing exposure missing')
    return items
  }, [proof, countries, pages, includeUk, kind, placement.exposure])

  const form = (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Btn tone="choice" selected={surface === 'mini'} onClick={() => setSurface('mini')}>Mini App / web form</Btn>
        <Btn tone="choice" selected={surface === 'chat'} onClick={() => setSurface('chat')}>Chat fallback</Btn>
      </div>
      <div className="grid gap-2">
        <Btn tone="choice" selected={kind === 'seo'} onClick={() => apply('seo')}>SEO Review Site</Btn>
        <Btn tone="choice" selected={kind === 'streamer'} onClick={() => apply('streamer')}>Streamer</Btn>
        <Btn tone="choice" selected={kind === 'listing'} onClick={() => apply('listing')}>Listing / Flat Fee Site</Btn>
        <Btn tone="choice" selected={kind === 'blank'} onClick={() => apply('blank')}>Start blank</Btn>
      </div>
      <div className="text-xs text-[var(--muted)]">Step {step} of 6</div>
      {step === 1 && (
        <div className="space-y-2">
          <TextInput value={source} onChange={(e) => { setSource(e.target.value); setChecked(false) }} placeholder="Site URL or channel handle" />
          <Btn onClick={() => setChecked(true)}>Run sample lookup</Btn>
          {checked && kind !== 'blank' && (
            <div className="space-y-2 rounded-xl border border-[var(--line)] p-3 text-sm">
              <div className="flex gap-2"><SampleChip /> <span>Database, live page and Semrush checks are sample results.</span></div>
              <div>Known source: {kind === 'streamer' ? 'Streamer / Community' : kind === 'listing' ? 'Comparison / Listing' : 'SEO site'}.</div>
              {site && <div>Sample Semrush: Germany 42%, Sweden 18%, United Kingdom 22%, Canada 8%.</div>}
              {site && <Pill tone="warn">United Kingdom is a strong unclaimed GEO.</Pill>}
              {site && includeUk === '' && (
                <div className="grid grid-cols-2 gap-2">
                  <Btn onClick={() => setIncludeUk('yes')}>Include UK players</Btn>
                  <Btn onClick={() => setIncludeUk('no')}>Do not include UK</Btn>
                </div>
              )}
              {kind === 'streamer' && (
                <div className="space-y-2">
                  <TextInput value={platform} onChange={(e) => setPlatform(e.target.value)} placeholder="Platform" />
                  <TextInput value={schedule} onChange={(e) => setSchedule(e.target.value)} placeholder="Schedule" />
                  <TextInput value={viewers} onChange={(e) => setViewers(e.target.value)} placeholder="Average viewers" />
                  <TextArea value={partners} onChange={(e) => setPartners(e.target.value)} placeholder="Past casino partners" />
                </div>
              )}
              {kind === 'seo' && <p>Canada page sample: the main Canada list is topped by international brands. The licensed brands sit on a separate Ontario page.</p>}
              <div className="flex gap-2"><Btn tone="primary" onClick={() => setStep(2)}>Confirm</Btn><Btn onClick={() => setChecked(false)}>Edit</Btn></div>
            </div>
          )}
        </div>
      )}
      {step === 2 && site && (
        <div className="space-y-2">
          <p className="text-sm">Do any of your sources only accept locally licensed brands?</p>
          <div className="grid grid-cols-2 gap-2">
            <Btn tone="choice" selected={local === 'yes'} onClick={() => setLocal('yes')}>Yes</Btn>
            <Btn tone="choice" selected={local === 'no'} onClick={() => setLocal('no')}>No</Btn>
          </div>
          {local === 'yes' && (
            <MultiGrid options={countries.map((id) => ({ id, label: id }))} value={localMarkets} onToggle={(id) => setLocalMarkets((m) => m.includes(id) ? m.filter((x) => x !== id) : [...m, id])} />
          )}
          {local === 'yes' && <p className="text-xs text-[var(--muted)]">Markets not selected are recorded as accepting all brands.</p>}
          <TextInput placeholder="Optional: brand types that top the pages and convert" />
        </div>
      )}
      {step === 2 && !site && <p className="text-sm">Local-licence question is for sites and listings. Streamer intake continues to markets.</p>}
      {step === 3 && (
        <div className="space-y-2">
          <GeoPicker selection={geo} onChange={setGeo} />
          {countries.map((c) => (
            <div key={c} className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span>{c}</span>
              <div className="flex gap-2">
                <Btn small tone="choice" selected={pages[c] === 'confirmed'} onClick={() => setPages({ ...pages, [c]: 'confirmed' })}>Page confirmed</Btn>
                <Btn small tone="choice" selected={pages[c] === 'needed'} onClick={() => setPages({ ...pages, [c]: 'needed' })}>Country page link needed</Btn>
              </div>
            </div>
          ))}
        </div>
      )}
      {step === 4 && (
        <div className="space-y-2">
          <ChoiceGrid options={FTD} value={ftd} onChange={setFtd} />
          <CustomAmount currency="FTDs" onSubmit={(n) => setFtd(String(n))} placeholder="Exact FTDs / month" />
          <label className="block rounded-xl border border-dashed border-[var(--line)] p-3 text-sm">
            Drag proof here, or browse
            <input className="mt-2 block text-xs" type="file" multiple onChange={(e) => { setFiles(Array.from(e.target.files ?? []).map((file) => file.name)); setProof('received') }} />
          </label>
          {files.length > 0 && <div className="text-xs">{files.join(', ')}</div>}
          <Btn tone="choice" selected={proof === 'later'} onClick={() => setProof('later')}>Send later</Btn>
          <TextInput value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Contact name" />
          <ChoiceGrid options={['Telegram', 'WhatsApp', 'Email'].map((id) => ({ id, label: id }))} value={channel} onChange={setChannel} />
          <Pill tone="info">New affiliates start on a 1–2 month capped test.</Pill>
        </div>
      )}
      {step === 5 && site && (
        <div className="space-y-3">
          <ChoiceGrid columns={3} options={['EUR', 'USD', 'GBP', 'USDT'].map((id) => ({ id, label: id }))} value={currency} onChange={setCurrency} />
          <MultiGrid
            options={[
              { id: 'rs', label: 'RevShare' },
              { id: 'cpa', label: 'CPA' },
              { id: 'hybrid', label: 'Hybrid' },
              { id: 'flat', label: 'Flat / exposure fee' },
              { id: 'listing', label: 'One-time listing fee' },
            ]}
            value={shapes}
            onToggle={(id) => setShapes((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id])}
          />
          {shapes.map((id) => (
            <TextInput key={id} placeholder={`${id} amount in ${currency}`} value={fees[id] ?? ''} onChange={(e) => setFees({ ...fees, [id]: e.target.value })} />
          ))}
          {(shapes.includes('flat') || shapes.includes('listing') || kind === 'listing') && (
            <div className="space-y-2">
              {(['rank', 'pages', 'above', 'hold', 'traffic', 'contract', 'drop', 'exposure', 'period'] as const).map((key) => (
                <TextInput key={key} value={placement[key]} placeholder={key} onChange={(e) => setPlacement({ ...placement, [key]: e.target.value })} />
              ))}
            </div>
          )}
        </div>
      )}
      {step === 5 && !site && (
        <div className="space-y-3">
          {DEAL_MODELS.map((m) => (
            <div key={m.id} className={`rounded-2xl border p-3 ${model === m.id ? 'border-[var(--accent)]' : 'border-[var(--line)]'}`}>
              <button className="w-full text-left" onClick={() => setModel(m.id)}>
                <div className="flex flex-wrap gap-2 font-semibold">{m.name} {m.undefinedModel && <Pill tone="warn">Undefined</Pill>}</div>
                {m.undefinedModel ? <p className="text-xs text-[var(--muted)]">Tracker row “{m.trackerName}” has no balance type, commitment or KPIs.</p> : (
                  <p className="text-xs text-[var(--muted)]">{m.balanceType} · {m.minimumCommitment}</p>
                )}
              </button>
              {m.undefinedModel && (
                <label className="mt-2 block text-xs text-[var(--muted)]">
                  Describe the wagering model
                  <TextArea className="mt-1" value={wagering} onChange={(e) => { setWagering(e.target.value); setModel(m.id) }} placeholder="In the streamer's words. No terms are invented." />
                </label>
              )}
            </div>
          ))}
          <div className="grid grid-cols-2 gap-2">
            <Btn tone="choice" selected={upfront === 'yes'} onClick={() => setUpfront('yes')}>Upfront payment: Yes</Btn>
            <Btn tone="choice" selected={upfront === 'no'} onClick={() => setUpfront('no')}>Upfront payment: No</Btn>
          </div>
          {upfront === 'yes' && <TextArea value={upfrontDetail} onChange={(e) => setUpfrontDetail(e.target.value)} placeholder="Upfront details — this goes to the AM, it is not agreed" />}
          <ChoiceGrid options={['10', '15', '20'].map((id) => ({ id, label: `${id} streams` }))} value={streams} onChange={setStreams} />
          <CustomAmount currency="streams" onSubmit={(n) => setStreams(String(n))} />
          <label className="block text-xs text-[var(--muted)]">Hours per stream<TextInput value={hours} onChange={(e) => setHours(e.target.value)} /></label>
          <label className="block text-xs text-[var(--muted)]">Hours per month<TextInput value={monthHours} onChange={(e) => setMonthHours(e.target.value)} /></label>
          <label className="block text-xs text-[var(--muted)]">KPI minimum · wagering<TextInput value={kpis.wagering} onChange={(e) => setKpis({ ...kpis, wagering: e.target.value })} /></label>
          <label className="block text-xs text-[var(--muted)]">KPI minimum · deposits<TextInput value={kpis.deposits} onChange={(e) => setKpis({ ...kpis, deposits: e.target.value })} /></label>
          <label className="block text-xs text-[var(--muted)]">KPI minimum · FTDs<TextInput value={kpis.ftds} onChange={(e) => setKpis({ ...kpis, ftds: e.target.value })} /></label>
          <label className="block text-xs text-[var(--muted)]">KPI minimum · stream time<TextInput value={kpis.time} onChange={(e) => setKpis({ ...kpis, time: e.target.value })} /></label>
          <label className="block text-xs text-[var(--muted)]">Sponsored wager race and prize pool<TextInput value={race} onChange={(e) => setRace(e.target.value)} /></label>
          <MultiGrid options={STREAM_PLACEMENTS.map((id) => ({ id, label: id }))} value={places} onToggle={(id) => setPlaces((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id])} />
          <div className="grid grid-cols-2 gap-2">
            <Btn tone="choice" selected={exclusive === 'yes'} onClick={() => setExclusive('yes')}>Exclusivity: Yes</Btn>
            <Btn tone="choice" selected={exclusive === 'no'} onClick={() => setExclusive('no')}>Exclusivity: No</Btn>
          </div>
          <label className="block text-xs text-[var(--muted)]">Competing brands<TextInput value={competing} onChange={(e) => setCompeting(e.target.value)} /></label>
          <label className="block text-xs text-[var(--muted)]">Missed-stream make-good<TextInput value={makegood} onChange={(e) => setMakegood(e.target.value)} /></label>
        </div>
      )}
      {step === 6 && (
        <div className="space-y-3">
          <CardFace eyebrow="Affiliate chat" title="Qualification Summary Card" actions={<><Btn small>Confirm</Btn><Btn small>Edit</Btn></>}>
            <KeyVal rows={[
              { k: 'Source', v: source || '—' },
              { k: 'Type', v: kind === 'streamer' ? 'Streamer' : kind === 'listing' ? 'Listing site' : 'SEO review site' },
              { k: 'Markets', v: collapse(geo) || '—' },
              { k: 'Local licence', v: local === 'yes' ? `Only in ${localMarkets.join(', ') || 'none selected'}` : local === 'no' ? 'No' : '—' },
              { k: 'FTDs', v: ftd },
              { k: 'Track record', v: proof === 'received' ? 'Received' : 'Missing' },
              { k: 'Contact', v: `${contact} · ${channel}` },
            ]} />
            <p className="text-xs">Still needed from the affiliate is listed below. Checks are not on this card.</p>
            <PendingBlock items={pending.filter((p) => p.includes('page') || p.includes('Track') || p.includes('exposure'))} />
          </CardFace>
          <CardFace eyebrow="Internal only" title="AM Handoff Card">
            <SampleChip />
            <ul className="list-disc pl-4 text-sm">
              <li>Sample DB lookup: {checked ? 'matched a stored source' : 'not checked'}.</li>
              {site && <li>Sample Semrush: UK 22% unclaimed. Answer: {includeUk || 'not asked yet'}.</li>}
              {kind === 'seo' && <li>Canada page disagrees if the affiliate calls the main list locally licensed only. Ontario (CA-ON) is the licensed list.</li>}
              <li>New affiliate: 1–2 month capped test.</li>
              {upfront === 'yes' && <li>Upfront asked. Not agreed. Hand to the AM.</li>}
              {exclusive === 'yes' && <li>Exclusivity asked. Not agreed.</li>}
            </ul>
            <PendingBlock items={pending} />
          </CardFace>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {step > 1 && <Btn onClick={() => setStep(step - 1)}>Back</Btn>}
        {step < 6 && <Btn tone="primary" onClick={() => setStep(step + 1)}>Next</Btn>}
      </div>
    </div>
  )

  return (
    <Scenario id="2">
      <div className="space-y-0">
        <TgShell name={contact || 'Affiliate'} kind="Affiliate chat · sample">
          <Bubble side="in" who={contact || 'Affiliate'}>Hey, what CPA can you do?</Bubble>
          <Bubble side="out" who="AI Affiliate Manager">
            Hey {contact || 'there'}, thanks for reaching out. This is the Aff-Starter affiliate team. We work with casino and sportsbook brands, crypto and fiat. Share your site or channel, the GEOs you cover and the traffic you run, and I’ll see which brands fit. I can’t quote a CPA before that.
            <div className="mt-2 flex flex-wrap gap-2">
              <Btn small tone="primary">Open intake form</Btn>
              <Btn small>Answer in chat</Btn>
            </div>
            <DraftBar hasNumber={false} state={draft} onChange={setDraft} />
          </Bubble>
        </TgShell>
        {surface === 'mini' ? <MiniApp title="Affiliate intake" subtitle="Sample affiliates only">{form}</MiniApp> : (
          <TgShell name={contact || 'Affiliate'} kind="One question, edited in place">
            <Bubble side="out" who="AI Affiliate Manager">{form}</Bubble>
          </TgShell>
        )}
      </div>
    </Scenario>
  )
}
