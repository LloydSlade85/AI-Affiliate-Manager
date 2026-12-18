import { useEffect, useMemo, useState } from 'react'
import { DEAL_MODELS, STREAM_PLACEMENTS } from '../data/dealModels'
import { collapse, emptyGeo, namesInOrder, resolveGeoText, type GeoSelection } from '../data/geo'
import { GeoPicker } from '../components/GeoPicker'
import { Bubble, CardFace, MiniApp, TalkChannel } from '../components/frames'
import { GuardChat, GUARD_SCENES, useScene } from './GuardScenes'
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
  const [streamerPay, setStreamerPay] = useState({ fee: '', cpa: '', rs: '', cashout: '' })
  const [summaryNote, setSummaryNote] = useState('')
  useEffect(() => {
    const who = sessionStorage.getItem('aam-prefill')
    if (!who) return
    sessionStorage.removeItem('aam-prefill')
    setKind('seo')
    setSource(who === 'ReelDaily' ? 'https://reeldaily.example' : 'https://nordicbonus.example')
    setContact(who)
    setGeo(resolveGeoText(who === 'ReelDaily' ? 'DACH' : 'Nordics').selection)
    setChecked(true)
    setSurface('mini')
    setStep(1)
  }, [])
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
      setFtd('')
      setIncludeUk('')
      setProof('')
      setFiles([])
      setLocalMarkets([])
      setStreamerPay({ fee: '', cpa: '', rs: '', cashout: '' })
      setChatQ(0)
    }
  }

  const countries = namesInOrder(geo)
  const site = kind === 'seo' || kind === 'listing'
  const typeLabel = kind === 'seo' ? 'SEO review site' : kind === 'streamer' ? 'Streamer' : kind === 'listing' ? 'Listing site' : 'Not set'
  const [chatQ, setChatQ] = useState(0)
  const [scene, setScene] = useScene([14, 19, 20, 22, 23, 24])
  const pending = useMemo(() => {
    const items: string[] = []
    if (proof === 'later' || proof === '') items.push('Track record pending — not paid against stats until received')
    countries.forEach((c) => { if (pages[c] !== 'confirmed') items.push(`${c}: country page link needed — not paid until confirmed`) })
    if (site && checked && includeUk === '') items.push('United Kingdom showed in the sample traffic check and is not claimed')
    if (kind === 'listing' && !placement.exposure) items.push('Listing exposure missing')
    return items
  }, [proof, countries, pages, includeUk, kind, placement.exposure, site, checked])

  const form = (
    <div className="space-y-4">
      {surface === 'mini' && <div className="flex flex-wrap gap-2">
        <Btn tone="choice" selected={surface === 'mini'} onClick={() => setSurface('mini')}>Mini App / web form</Btn>
        <Btn tone="choice" selected={false} onClick={() => setSurface('chat')}>Chat fallback</Btn>
      </div>}
      {surface === 'mini' && <div className="grid gap-2">
        <Btn tone="choice" selected={kind === 'seo'} onClick={() => apply('seo')}>SEO Review Site</Btn>
        <Btn tone="choice" selected={kind === 'streamer'} onClick={() => apply('streamer')}>Streamer</Btn>
        <Btn tone="choice" selected={kind === 'listing'} onClick={() => apply('listing')}>Listing / Flat Fee Site</Btn>
        <Btn tone="choice" selected={kind === 'blank'} onClick={() => apply('blank')}>Start blank</Btn>
      </div>}
      <div className="text-xs text-[var(--muted)]">{surface === 'chat' ? `Question ${step} of 6` : `Step ${step} of 6`}</div>
      {step === 1 && (
        <div className="space-y-2">
          <TextInput value={source} onChange={(e) => { setSource(e.target.value); setChecked(false) }} placeholder="Site URL or channel handle" />
          <Btn onClick={() => setChecked(true)}>Run sample lookup</Btn>
          {checked && !source && <p className="text-sm">No URL or handle, so the lookup is not run.</p>}
          {checked && source && !/northseareviews|kaistreams|slotindex/i.test(source) && (
            <p className="text-sm">Not in the launch database. Live pages: not checked. Semrush: not checked. Nothing is estimated.</p>
          )}
          {checked && /northseareviews|kaistreams|slotindex/i.test(source) && (
            <div className="space-y-2 rounded-xl border border-[var(--line)] p-3 text-sm">
              <div className="flex gap-2"><SampleChip /> <span>Database, live page and Semrush checks are sample results.</span></div>
              <div>Known source: {kind === 'blank' ? 'Type not chosen yet' : /kaistreams/i.test(source) ? 'Streamer / Community' : /slotindex/i.test(source) ? 'Comparison / Listing' : 'SEO site'}.</div>
              {site && <div>Sample Semrush: Germany 42%, Sweden 18%, United Kingdom 22%, Canada 8%.</div>}
              {site && <Pill tone="warn">United Kingdom is a strong unclaimed GEO.</Pill>}
              {site && includeUk === '' && (
                <div className="grid grid-cols-2 gap-2">
                  <Btn onClick={() => {
                    const extra = resolveGeoText('United Kingdom').selection.ids
                    setGeo((g) => ({ ...g, worldwide: false, echo: undefined, ids: [...new Set([...g.ids, ...extra])] }))
                    setIncludeUk('yes')
                  }}>Include UK players</Btn>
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
      {step === 2 && kind === 'blank' && (
        <div className="space-y-2">
          <p className="text-sm">What do you run? This intake stays blank until you choose.</p>
          <Btn onClick={() => setKind('seo')}>SEO review site</Btn>
          <Btn onClick={() => setKind('streamer')}>Streamer</Btn>
          <Btn onClick={() => setKind('listing')}>Listing / flat fee site</Btn>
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
      {step === 2 && kind === 'streamer' && <p className="text-sm">Local-licence question is for sites and listings. Streamer intake continues to markets.</p>}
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
            <label key={id} className="block text-xs text-[var(--muted)]">
              {{ rs: 'RevShare %', cpa: `CPA (${currency})`, hybrid: `Hybrid (${currency})`, flat: `Flat / exposure fee (${currency})`, listing: `One-time listing fee (${currency})` }[id]}
              <TextInput value={fees[id] ?? ''} onChange={(e) => setFees({ ...fees, [id]: e.target.value })} />
            </label>
          ))}
          {(shapes.includes('flat') || shapes.includes('listing') || kind === 'listing') && (
            <div className="space-y-2">
              {([
                ['rank', 'Exact rank'],
                ['pages', 'Pages'],
                ['above', 'Brands above'],
                ['hold', 'Guaranteed or rotating, and for how long'],
                ['traffic', 'Traffic and clicks'],
                ['contract', 'Contract and notice'],
                ['drop', 'Drop protection'],
                ['exposure', 'Site exposure included with the listing fee'],
                ['period', 'Period for that exposure'],
              ] as const).map(([key, label]) => (
                <label key={key} className="block text-xs text-[var(--muted)]">{label}<TextInput value={placement[key]} onChange={(e) => setPlacement({ ...placement, [key]: e.target.value })} /></label>
              ))}
            </div>
          )}
        </div>
      )}
      {step === 5 && kind === 'blank' && (
        <div className="space-y-2">
          <p className="text-sm">Choose what this affiliate runs before any deal model is shown.</p>
          <Btn onClick={() => setKind('seo')}>SEO review site</Btn>
          <Btn onClick={() => setKind('streamer')}>Streamer</Btn>
          <Btn onClick={() => setKind('listing')}>Listing / flat fee site</Btn>
        </div>
      )}
      {step === 5 && kind === 'streamer' && (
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
                <div className="mt-2 text-xs">
                  <Pill tone="warn">[TBC]</Pill>
                  <p className="mt-1 text-[var(--muted)]">[TBC]. No balance type, commitment, earning method or KPIs are recorded.</p>
                  <TextArea className="mt-1" value={wagering} onChange={(e) => { setWagering(e.target.value); setModel(m.id) }} placeholder="What the streamer said, in their words" />
                </div>
              )}
            </div>
          ))}
          <ChoiceGrid columns={3} options={['EUR', 'USD', 'GBP', 'USDT'].map((id) => ({ id, label: id }))} value={currency} onChange={setCurrency} />
          {model === 'fee-revshare' && (
            <div className="space-y-2">
              <label className="block text-xs">Fee per stream ({currency})<TextInput value={streamerPay.fee} onChange={(e) => setStreamerPay({ ...streamerPay, fee: e.target.value })} /></label>
              <label className="block text-xs">RevShare %<TextInput value={streamerPay.rs} onChange={(e) => setStreamerPay({ ...streamerPay, rs: e.target.value })} /></label>
            </div>
          )}
          {model === 'cpa-revshare' && (
            <div className="space-y-2">
              <label className="block text-xs">CPA ({currency})<TextInput value={streamerPay.cpa} onChange={(e) => setStreamerPay({ ...streamerPay, cpa: e.target.value })} /></label>
              <label className="block text-xs">RevShare %<TextInput value={streamerPay.rs} onChange={(e) => setStreamerPay({ ...streamerPay, rs: e.target.value })} /></label>
            </div>
          )}
          {model === 'withdrawable' && (
            <label className="block text-xs">Monthly maximum cash-out ({currency})<TextInput value={streamerPay.cashout} onChange={(e) => setStreamerPay({ ...streamerPay, cashout: e.target.value })} /></label>
          )}
          {model === 'wagering' && <p className="text-xs">[TBC]. No fee, CPA, RevShare or cash-out is recorded for this model.</p>}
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
          <CardFace eyebrow="Affiliate chat" title="Qualification Summary Card" actions={<><Btn small tone="primary" onClick={() => setSummaryNote('Affiliate confirmed the summary. Checks stay on the internal card.')}>Confirm</Btn><Btn small onClick={() => { setSummaryNote(''); setStep(1) }}>Edit</Btn></>}>
            <KeyVal rows={[
              { k: 'Source', v: source || '—' },
              { k: 'Type', v: typeLabel },
              { k: 'Markets', v: collapse(geo) || '—' },
              { k: 'Brands accepted', v: kind === 'blank' ? 'Type not set. Licence question not asked.' : !site ? 'Not a site. Licence question not asked.' : local === '' ? 'Not answered yet' : countries.map((c) => `${c}: ${local === 'yes' && localMarkets.includes(c) ? 'regulated only' : 'regulated and unregulated'}`).join('; ') || '—' },
              { k: 'Pages', v: countries.map((c) => `${c}: ${pages[c] === 'confirmed' ? (c === 'Canada' ? 'confirmed, main list is international; Ontario is the licensed list' : 'confirmed') : 'not confirmed'}`).join('; ') || '—' },
              { k: 'FTDs', v: ftd || '—' },
              { k: 'Deal', v: kind === 'blank' ? 'Not set' : kind === 'streamer' ? `${DEAL_MODELS.find((m) => m.id === model)?.name}. ${currency} fee ${streamerPay.fee || '—'}, CPA ${streamerPay.cpa || '—'}, RevShare ${streamerPay.rs || '—'}%, cash-out ${streamerPay.cashout || '—'}` : shapes.map((id) => `${id} ${fees[id] || '—'}`).join(', ') || '—' },
              { k: 'Track record', v: proof === 'received' ? 'Received' : 'Missing' },
              { k: 'Contact', v: `${contact || '—'} · ${channel}` },
            ]} />
            {summaryNote && <Pill tone="good">{summaryNote}</Pill>}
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
      {!scene && (
        <div className="flex flex-wrap gap-2 p-3">
          {[14, 19, 20, 22, 23, 24].map((n) => (
            <Btn key={n} onClick={() => setScene(n)}>Test {n}</Btn>
          ))}
        </div>
      )}
      <div className="space-y-0">
        <TalkChannel name={contact || 'Affiliate'} kind="Affiliate chat · sample">
          <Bubble side="in" who={contact || 'Affiliate'}>Hey, what CPA can you do?</Bubble>
          <Bubble side="out" who="AI Affiliate Manager">
            Hey {contact || 'there'}, thanks for reaching out. This is the Aff-Starter affiliate team. We work with casino and sportsbook brands, crypto and fiat. Share your site or channel, the GEOs you cover and the traffic you run, and I’ll see which brands fit. I can’t quote a CPA before that.
            <div className="mt-2 flex flex-wrap gap-2">
              <Btn small tone="primary" onClick={() => setSurface('mini')}>Open intake form</Btn>
              <Btn small onClick={() => { setSurface('chat'); setStep(1) }}>Answer in chat</Btn>
            </div>
            <DraftBar hasNumber={false} state={draft} onChange={setDraft} />
          </Bubble>
        </TalkChannel>
        {scene ? (
          <div className="space-y-2 p-3">
            <GuardChat scene={GUARD_SCENES.find((s) => s.n === scene)!} />
            <Btn onClick={() => setScene(null)}>Back to the intake</Btn>
          </div>
        ) : surface === 'mini' ? <MiniApp title="Affiliate intake" subtitle="Sample affiliates only">{form}</MiniApp> : (
          <TalkChannel name={contact || 'Affiliate'} kind="One question, edited in place">
            <Bubble side="out" who="AI Affiliate Manager">
              <div className="text-[11px] opacity-70">Question {chatQ + 1} of 8. This message is edited in place.</div>
              {chatQ === 0 && (
                <div className="space-y-2">
                  <p>What is your site or channel?</p>
                  <TextInput value={source} onChange={(e) => { setSource(e.target.value); setChecked(false) }} placeholder="URL or handle" />
                  <Btn onClick={() => setChecked(true)}>Run sample lookup</Btn>
                </div>
              )}
              {chatQ === 1 && (
                <div className="space-y-2">
                  <p>{!source ? 'No URL or handle, so the lookup is not run.' : /northseareviews|kaistreams|slotindex/i.test(source) ? `Sample lookup ready. Known source: ${typeLabel}.` : 'Not in the launch database. Live pages: not checked. Semrush: not checked.'}</p>
                  {checked && source && <div className="flex gap-2"><Btn small tone="primary" onClick={() => setChatQ(2)}>Confirm</Btn><Btn small onClick={() => { setChecked(false); setChatQ(0) }}>Edit</Btn></div>}
                </div>
              )}
              {chatQ === 2 && kind === 'blank' && (
                <div className="space-y-2">
                  <p>What do you run? Nothing is assumed.</p>
                  <div className="flex flex-wrap gap-2">
                    <Btn onClick={() => setKind('seo')}>SEO review site</Btn>
                    <Btn onClick={() => setKind('streamer')}>Streamer</Btn>
                    <Btn onClick={() => setKind('listing')}>Listing / flat fee site</Btn>
                  </div>
                </div>
              )}
              {chatQ === 2 && site && (
                <div className="space-y-2">
                  <p>Do any of your sources only accept locally licensed brands?</p>
                  <div className="flex gap-2">
                    <Btn tone="choice" selected={local === 'yes'} onClick={() => setLocal('yes')}>Yes</Btn>
                    <Btn tone="choice" selected={local === 'no'} onClick={() => setLocal('no')}>No</Btn>
                  </div>
                </div>
              )}
              {chatQ === 2 && kind === 'streamer' && (
                <div className="space-y-2">
                  <p>Which platform do you stream on?</p>
                  <TextInput value={platform} onChange={(e) => setPlatform(e.target.value)} placeholder="Platform" />
                </div>
              )}
              {chatQ === 3 && (
                <div className="space-y-2">
                  <p>Which GEOs do you cover?</p>
                  <GeoPicker selection={geo} onChange={setGeo} />
                </div>
              )}
              {chatQ === 4 && (
                <div className="space-y-2">
                  <p>How many FTDs a month do you expect?</p>
                  <ChoiceGrid options={FTD} value={ftd} onChange={setFtd} />
                  <CustomAmount currency="FTDs" onSubmit={(n) => setFtd(String(n))} placeholder="Exact FTDs / month" />
                </div>
              )}
              {chatQ === 5 && (
                <div className="space-y-2">
                  <p>What is your name?</p>
                  <TextInput value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Your name" />
                </div>
              )}
              {chatQ === 6 && kind === 'blank' && (
                <div className="space-y-2">
                  <p>Choose what you run before a deal model is shown.</p>
                  <div className="flex flex-wrap gap-2">
                    <Btn onClick={() => setKind('seo')}>SEO review site</Btn>
                    <Btn onClick={() => setKind('streamer')}>Streamer</Btn>
                    <Btn onClick={() => setKind('listing')}>Listing / flat fee site</Btn>
                  </div>
                </div>
              )}
              {chatQ === 6 && site && (
                <div className="space-y-2">
                  <p>Which commercial term are you asking for? Each option is its own button.</p>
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
                </div>
              )}
              {chatQ === 6 && kind === 'streamer' && (
                <div className="space-y-2">
                  <p>Which deal model? Wagering based model is [TBC].</p>
                  {DEAL_MODELS.map((m) => (
                    <Btn key={m.id} tone="choice" selected={model === m.id} onClick={() => setModel(m.id)}>{m.name}</Btn>
                  ))}
                </div>
              )}
              {chatQ === 7 && (
                <div className="space-y-2">
                  <p>Qualification summary. Source {source || 'missing'}. Type {typeLabel}. Markets {collapse(geo) || 'none'}.</p>
                  <div className="flex gap-2">
                    <Btn small tone="primary" onClick={() => setSummaryNote('Affiliate confirmed the summary. Checks stay on the internal card.')}>Confirm</Btn>
                    <Btn small onClick={() => { setSummaryNote(''); setChatQ(0) }}>Edit</Btn>
                  </div>
                  {summaryNote && <p>{summaryNote}</p>}
                </div>
              )}
              <div className="mt-2 flex gap-2">
                {chatQ > 0 && <Btn onClick={() => setChatQ((q) => q - 1)}>Back</Btn>}
                {chatQ < 7 && <Btn tone="primary" onClick={() => setChatQ((q) => q + 1)}>Next</Btn>}
              </div>
            </Bubble>
          </TalkChannel>
        )}
      </div>
    </Scenario>
  )
}
