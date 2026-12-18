import { useEffect, useMemo, useState } from 'react'
import { collapse, countryById, emptyGeo, marketCardsFromGeo, namesInOrder, resolveGeoText, type GeoSelection } from '../data/geo'
import { cpaLabel, CPA_KEYS, ltvLabel, LTV_KEYS, suggestOffer } from '../data/money'
import { GeoPicker } from '../components/GeoPicker'
import { Bubble, MiniApp, TalkChannel } from '../components/frames'
import { Scenario } from '../components/Scenario'
import { Btn, ChoiceGrid, CustomAmount, KeyVal, MultiGrid, PendingBlock, Pill, SampleChip, TextArea, TextInput, WizardNav } from '../components/ui'

const TRAFFIC = ['SEO', 'PPC', 'Paid Social', 'Comparison/Listing', 'Streamer/Community', 'Telegram']
const EXCLUSIONS = [
  'No brand-bidding PPC',
  'No incentivised traffic',
  'No fraud, spam or bot traffic',
  'No misleading bonus or RTP claims',
]
const HYBRID = [
  { id: 'client', label: 'Client approves all' },
  { id: 'lead-limit', label: 'Team Lead up to a limit' },
  { id: 'lead-all', label: 'Team Lead approves all' },
]
const PAYOUT = ['Weekly', 'Twice a month', 'Monthly', 'Net 15', 'Net 30']

type Card = { id: string; label: string; countryIds: string[]; ltv: Record<string, string>; cpa: string }
type Form = {
  surface: 'mini' | 'chat'
  url: string
  products: string
  licence: string
  welcome: string
  restricted: string
  naming: string
  confirmed: Record<string, boolean>
  currency: string
  customCurrency: string
  geo: GeoSelection
  traffic: string[]
  trafficCustom: string
  rules: string
  revshare: string
  hybrid: string
  spend: string
  flat: string
  flatAmount: string
  listing: string
  listingAmount: string
  exposure: string
  period: string
  payout: string
  cards: Card[]
  cardIndex: number
  offers: Record<string, 'default' | 'custom'>
  offerCustom: Record<string, string>
  assets: string
  assetLink: string
  assetFiles: string[]
  approver: string
  handle: string
  comments: string
  profileConfirmed: boolean
  geoKey: string
}

const blank = (): Form => ({
  surface: 'mini', url: '', products: '', licence: '', welcome: '', restricted: '', naming: '',
  confirmed: {}, currency: 'EUR', customCurrency: '', geo: emptyGeo(), traffic: [], trafficCustom: '',
  rules: '', revshare: '', hybrid: '', spend: '', flat: '', flatAmount: '', listing: '', listingAmount: '',
  exposure: '', period: '', payout: '', cards: [], cardIndex: 0, offers: {}, offerCustom: {},
  assets: '', assetLink: '', assetFiles: [], approver: '', handle: '', comments: '',
  profileConfirmed: false, geoKey: '',
})

function spinVault(): Form {
  const geo = resolveGeoText('DACH, Nordics, plus UK, Ireland and Netherlands').selection
  const base = blank()
  return {
    ...base,
    url: 'https://www.spinvault.example',
    products: 'Casino, live casino, sportsbook',
    licence: 'Curaçao — sample footer',
    welcome: '20',
    restricted: 'United States, France',
    naming: 'yes',
    currency: 'EUR',
    geo,
    geoKey: geo.ids.join('|'),
    traffic: ['SEO', 'Comparison/Listing', 'Streamer/Community'],
    revshare: '40',
    hybrid: 'lead-limit',
    spend: '8000',
    flat: 'yes',
    flatAmount: '1500',
    listing: 'yes',
    listingAmount: '2000',
    exposure: 'Homepage logo and GEO review pages',
    period: '30 days',
    payout: 'Monthly',
    approver: 'Mira Kovacs',
    handle: '@mira_spinvault',
    comments: 'Sample note: the brand may be named. No Twitch until the licence pack is updated.',
    assets: 'ready',
    assetLink: 'https://assets.spinvault.example/brand',
  }
}

function curOf(f: Form) {
  return f.currency === 'custom' ? (f.customCurrency || 'CUSTOM') : f.currency
}

export function Flow1() {
  const [f, setF] = useState<Form>(blank)
  const [step, setStep] = useState(1)
  const [editField, setEditField] = useState<string | null>(null)
  const [chatPart, setChatPart] = useState(0)
  const [sectionPick, setSectionPick] = useState(false)
  const cur = curOf(f)
  const patch = (p: Partial<Form>) => setF((s) => ({ ...s, ...p }))

  useEffect(() => {
    const key = f.geo.worldwide ? 'ww' : f.geo.ids.join('|')
    if (key === f.geoKey) return
    const built = f.geo.worldwide
      ? [{ id: 'worldwide', label: 'Worldwide', countryIds: [], ltv: {}, cpa: '' }]
      : marketCardsFromGeo(f.geo.ids).map((c) => ({ ...c, ltv: {}, cpa: '' }))
    setF((s) => {
      const prev = new Map(s.cards.map((c) => [c.id, c]))
      const cards = built.map((c) => {
        const old = prev.get(c.id)
        return old ? { ...c, ltv: old.ltv, cpa: old.cpa } : c
      })
      return { ...s, geoKey: key, cards, cardIndex: Math.min(s.cardIndex, Math.max(cards.length - 1, 0)) }
    })
  }, [f.geo, f.geoKey])

  const loadSample = () => {
    const next = spinVault()
    const cards = marketCardsFromGeo(next.geo.ids).map((c) => ({
      ...c,
      ltv: c.label === 'Nordics'
        ? { SEO: 'pending', 'Comparison/Listing': '500-750', 'Streamer/Community': '200-350' }
        : c.label === 'DACH'
          ? { SEO: 'custom:400', 'Comparison/Listing': '500-750', 'Streamer/Community': '200-350' }
          : { SEO: '350-500', 'Comparison/Listing': '500-750', 'Streamer/Community': '200-350' },
      cpa: c.label === 'DACH' ? 'custom:200' : '150-200',
    }))
    setF({ ...next, cards, cardIndex: 0, geoKey: next.geo.ids.join('|') })
    setStep(1)
    setChatPart(0)
  }

  const card = f.cards[f.cardIndex]
  const rs = f.revshare.startsWith('custom:') ? Number(f.revshare.slice(7)) : Number(f.revshare || 0)

  const pending = useMemo(() => {
    const items: string[] = []
    if (!f.confirmed.products) items.push('Products not confirmed')
    if (!f.confirmed.licence) items.push('Licence footer not confirmed')
    if (!f.welcome) items.push('Welcome bonus minimum deposit missing')
    if (!f.geo.worldwide && f.geo.ids.length === 0) items.push('Accepted markets missing')
    if (!f.traffic.length) items.push('Accepted traffic types missing')
    if (!f.revshare) items.push('RevShare maximum missing')
    if (f.assets === 'later' || (f.assets === 'ready' && !f.assetLink && f.assetFiles.length === 0)) items.push('Brand assets pending — deals stay gated')
    f.cards.forEach((c) => {
      f.traffic.forEach((t) => {
        if (c.ltv[t] === 'pending') items.push(`${c.label} · ${t} player value pending per deal`)
        if (!c.ltv[t]) items.push(`${c.label} · ${t} player value missing`)
      })
      if (!c.cpa) items.push(`${c.label} CPA maximum missing`)
    })
    return items
  }, [f])
  const blockers = pending.filter((item) => !item.includes('pending per deal') && !item.includes('Brand assets pending'))
  const chatFields = ['url', 'products', 'licence', 'welcome', 'restricted', 'naming'] as const
  const labels = ['', 'Currency', 'Website pre-fill', 'Markets', 'Traffic types', 'Commercial limits', 'Region cards', 'Offer ranges', 'Assets and approvers', 'Brand profile']

  const advance = () => {
    const parts = step === 2 ? chatFields.length : step === 5 ? 7 : 1
    if (f.surface === 'chat' && chatPart < parts - 1) {
      setChatPart((n) => n + 1)
      return
    }
    setChatPart(0)
    if (step < 9) setStep(step + 1)
  }

  const retreat = () => {
    if (chatPart > 0) {
      setChatPart((n) => n - 1)
      return
    }
    if (step > 1) {
      setChatPart(0)
      setStep(step - 1)
    }
  }

  const question = (
    <div className="space-y-3">
      <div className="text-[11px] opacity-70">Step {step} of 9: {labels[step]}. One question. This message is edited in place.</div>
      {step === 1 && <StepCurrency f={f} patch={patch} />}
      {step === 2 && (
        <StepWebsite
          f={f}
          cur={cur}
          patch={patch}
          editField={editField}
          setEditField={setEditField}
          only={chatFields[Math.min(chatPart, chatFields.length - 1)]}
        />
      )}
      {step === 3 && <GeoPicker selection={f.geo} onChange={(geo) => patch({ geo })} />}
      {step === 4 && <StepTraffic f={f} patch={patch} />}
      {step === 5 && <StepLimits f={f} patch={patch} cur={cur} only={chatPart} />}
      {step === 6 && (
        <RegionStep f={f} cur={cur} card={card} onCard={(c) => patch({ cards: f.cards.map((x) => x.id === c.id ? c : x) })} onIndex={(cardIndex) => patch({ cardIndex })} onCards={(cards, cardIndex) => patch({ cards, cardIndex })} />
      )}
      {step === 7 && <OfferStep f={f} cur={cur} rs={rs} patch={patch} />}
      {step === 8 && <StepAssets f={f} patch={patch} />}
      {step === 9 && (
        <Summary f={f} cur={cur} rs={rs} pending={pending} blockers={blockers} picking={sectionPick} onPick={(n) => { setSectionPick(false); setStep(n) }} onTogglePick={() => setSectionPick((v) => !v)} />
      )}
      <WizardNav
        step={step}
        total={9}
        label={labels[step]}
        onBack={step > 1 || chatPart > 0 ? retreat : undefined}
        onNext={step < 9 ? advance : undefined}
        onSkip={step < 9 ? () => { setChatPart(0); setStep(step + 1) } : undefined}
        nextLabel={step === 8 ? 'Review summary' : 'Next'}
      />
    </div>
  )

  const body = (
    <div className="space-y-4">
      {step === 1 && <StepCurrency f={f} patch={patch} />}
      {step === 2 && <StepWebsite f={f} cur={cur} patch={patch} editField={editField} setEditField={setEditField} />}
      {step === 3 && <GeoPicker selection={f.geo} onChange={(geo) => patch({ geo })} />}
      {step === 4 && <StepTraffic f={f} patch={patch} />}
      {step === 5 && <StepLimits f={f} patch={patch} cur={cur} />}
      {step === 6 && (
        <RegionStep
          f={f}
          cur={cur}
          card={card}
          onCard={(c) => patch({ cards: f.cards.map((x) => x.id === c.id ? c : x) })}
          onIndex={(cardIndex) => patch({ cardIndex })}
          onCards={(cards, cardIndex) => patch({ cards, cardIndex })}
        />
      )}
      {step === 7 && <OfferStep f={f} cur={cur} rs={rs} patch={patch} />}
      {step === 8 && <StepAssets f={f} patch={patch} />}
      {step === 9 && (
        <Summary f={f} cur={cur} rs={rs} pending={pending} blockers={blockers} picking={sectionPick} onPick={(n) => { setSectionPick(false); setStep(n) }} onTogglePick={() => setSectionPick((v) => !v)} />
      )}
      <WizardNav
        step={step}
        total={9}
        label={labels[step]}
        onBack={step > 1 ? () => { setChatPart(0); setStep(step - 1) } : undefined}
        onNext={step < 9 ? advance : undefined}
        onSkip={step < 9 ? () => { setChatPart(0); setStep(step + 1) } : undefined}
        nextLabel={step === 8 ? 'Review summary' : 'Next'}
      />
    </div>
  )

  return (
    <Scenario id="1">
      <div className="flex flex-wrap gap-2 p-3">
        <Btn tone="choice" selected={f.surface === 'mini'} onClick={() => patch({ surface: 'mini' })}>Mini App / web form</Btn>
        <Btn tone="choice" selected={f.surface === 'chat'} onClick={() => { patch({ surface: 'chat' }); setChatPart(0) }}>Chat fallback</Btn>
        <Btn tone="primary" onClick={loadSample}>Load sample brand: SpinVault</Btn>
        <Btn onClick={() => { setF(blank()); setStep(1); setChatPart(0) }}>Start blank</Btn>
      </div>
      {f.surface === 'mini' ? (
        <MiniApp title="Brand onboarding" subtitle={f.url ? f.url : 'Currency first, then the website'}>
          {body}
        </MiniApp>
      ) : (
        <TalkChannel name="Aff-Starter x SpinVault (Client)" kind="One message, edited in place · sample group">
          <Bubble side="out" who="AI Affiliate Manager">{question}</Bubble>
        </TalkChannel>
      )}
    </Scenario>
  )
}

function StepWebsite({ f, cur, patch, editField, setEditField, only }: { f: Form; cur: string; patch: (p: Partial<Form>) => void; editField: string | null; setEditField: (s: string | null) => void; only?: string }) {
  const read = () => {
    const sample = /spinvault/i.test(f.url)
    if (sample) {
      const s = spinVault()
      patch({ url: s.url, products: s.products, licence: s.licence, welcome: s.welcome, restricted: s.restricted, naming: s.naming, confirmed: {} })
    } else {
      patch({ products: '', licence: '', welcome: '', restricted: '', naming: '', confirmed: {} })
    }
  }
  const row = (key: keyof Form, label: string) => (
    <div className="rounded-xl border border-[var(--line)] p-3">
      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
        <span>{label}</span>
        {f.confirmed[key] && <Pill tone="good">Confirmed</Pill>}
        {String(f[key] || '').includes('sample') && <SampleChip />}
      </div>
      {editField === key ? (
        <div className="mt-2 flex gap-2">
          <TextInput value={String(f[key] ?? '')} onChange={(e) => patch({ [key]: e.target.value } as Partial<Form>)} />
          <Btn tone="primary" onClick={() => { patch({ confirmed: { ...f.confirmed, [key]: true } }); setEditField(null) }}>Confirm</Btn>
        </div>
      ) : !String(f[key] || '') ? (
        <TextInput className="mt-2" placeholder="Enter it" value="" onChange={(e) => patch({ [key]: e.target.value } as Partial<Form>)} />
      ) : (
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <div className="text-sm">{displayFact(key, f, cur)}</div>
          <Btn small tone="primary" onClick={() => patch({ confirmed: { ...f.confirmed, [key]: true } })}>Confirm</Btn>
          <Btn small onClick={() => setEditField(key)}>Edit</Btn>
        </div>
      )}
    </div>
  )
  return (
    <div className="space-y-3">
      {(!only || only === 'url') && <TextInput value={f.url} placeholder="Brand website URL" onChange={(e) => patch({ url: e.target.value })} />}
      {(!only || only === 'url') && <Btn onClick={read}>Check website and pre-fill</Btn>}
      {(!only) && <p className="text-xs text-[var(--muted)]">Sample check for spinvault.example. Any other URL leaves the facts blank. Nothing is used until it is confirmed. Currency was chosen in the previous step.</p>}
      {(!only || only === 'products') && row('products', 'Products')}
      {(!only || only === 'licence') && row('licence', 'Licence footer')}
      {(!only || only === 'welcome') && row('welcome', `Welcome bonus minimum deposit (${cur})`)}
      {(!only || only === 'restricted') && row('restricted', 'Restricted countries')}
      {(!only || only === 'naming') && <div className="rounded-xl border border-[var(--line)] p-3">
        <div className="text-xs text-[var(--muted)]">May the brand be named to affiliates?</div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Btn tone="choice" selected={f.naming === 'yes'} onClick={() => patch({ naming: 'yes', confirmed: { ...f.confirmed, naming: true } })}>Yes</Btn>
          <Btn tone="choice" selected={f.naming === 'no'} onClick={() => patch({ naming: 'no', confirmed: { ...f.confirmed, naming: true } })}>No</Btn>
        </div>
      </div>}
    </div>
  )
}

function StepCurrency({ f, patch }: { f: Form; patch: (p: Partial<Form>) => void }) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-[var(--muted)]">Every amount on the rest of this profile uses this currency.</p>
      <ChoiceGrid
        columns={3}
        options={['EUR', 'USD', 'GBP', 'USDT', 'custom'].map((id) => ({ id, label: id === 'custom' ? 'Custom' : id }))}
        value={f.currency}
        onChange={(currency) => patch({ currency })}
      />
      {f.currency === 'custom' && <TextInput value={f.customCurrency} placeholder="Currency code" onChange={(e) => patch({ customCurrency: e.target.value.toUpperCase() })} />}
    </div>
  )
}

function StepTraffic({ f, patch }: { f: Form; patch: (p: Partial<Form>) => void }) {
  return (
    <div className="space-y-3">
      <MultiGrid options={TRAFFIC.map((id) => ({ id, label: id }))} value={f.traffic} onToggle={(id) => patch({ traffic: f.traffic.includes(id) ? f.traffic.filter((t) => t !== id) : [...f.traffic, id] })} />
      <TextInput value={f.trafficCustom} placeholder="Other traffic type" onChange={(e) => patch({ trafficCustom: e.target.value })} />
      <div className="rounded-xl bg-[var(--bg-elev)] p-3 text-sm">
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Applied automatically</div>
        <ul className="mt-1 list-disc pl-4">{EXCLUSIONS.map((e) => <li key={e}>{e}</li>)}</ul>
      </div>
      <TextArea value={f.rules} placeholder="Brand-specific rules (Twitch/Kick, compliance wording, creative rules)" onChange={(e) => patch({ rules: e.target.value })} />
    </div>
  )
}

function StepLimits({ f, patch, cur, only }: { f: Form; patch: (p: Partial<Form>) => void; cur: string; only?: number }) {
  const show = (i: number) => only === undefined || only === i
  return (
    <div className="space-y-4">
      {show(0) && <Block title="Max RevShare %">
        <ChoiceGrid columns={3} options={[...Array.from({ length: 8 }, (_, i) => 25 + i * 5).map((n) => ({ id: String(n), label: `${n}%` })), { id: 'custom', label: 'Custom' }]} value={f.revshare.startsWith('custom') ? 'custom' : f.revshare} onChange={(id) => patch({ revshare: id === 'custom' ? 'custom:' : id })} />
        {f.revshare.startsWith('custom') && <CustomAmount currency="%" onSubmit={(n) => patch({ revshare: `custom:${n}` })} />}
      </Block>}
      {show(1) && <Block title="Hybrid approval mode">
        <ChoiceGrid options={HYBRID} value={f.hybrid} onChange={(hybrid) => patch({ hybrid })} />
      </Block>}
      {show(2) && <Block title={`Monthly affiliate spend limit (${cur})`}>
        <TextInput value={f.spend} inputMode="decimal" placeholder={`Amount in ${cur}`} onChange={(e) => patch({ spend: e.target.value })} />
      </Block>}
      {show(3) && <Block title={`Flat / exposure fee monthly budget (${cur})`}>
        <YesNo value={f.flat} onChange={(flat) => patch({ flat })} />
        {f.flat === 'yes' && <TextInput value={f.flatAmount} placeholder={`Monthly budget in ${cur}`} onChange={(e) => patch({ flatAmount: e.target.value })} />}
      </Block>}
      {show(4) && <Block title={`One-time listing fee budget (${cur})`}>
        <YesNo value={f.listing} onChange={(listing) => patch({ listing })} />
        {f.listing === 'yes' && (
          <div className="space-y-2">
            <label className="block text-xs text-[var(--muted)]">One-time budget ({cur})<TextInput value={f.listingAmount} onChange={(e) => patch({ listingAmount: e.target.value })} /></label>
            <label className="block text-xs text-[var(--muted)]">Minimum site exposure included<TextInput value={f.exposure} onChange={(e) => patch({ exposure: e.target.value })} /></label>
            <label className="block text-xs text-[var(--muted)]">Period<TextInput value={f.period} onChange={(e) => patch({ period: e.target.value })} /></label>
          </div>
        )}
      </Block>}
      {show(5) && <Block title={`Welcome bonus minimum deposit (${cur})`}>
        <ChoiceGrid options={['10', '15', '20', '25', '50'].map((id) => ({ id, label: `${cur} ${id}` }))} value={['10', '15', '20', '25', '50'].includes(f.welcome) ? f.welcome : undefined} onChange={(welcome) => patch({ welcome })} />
        <CustomAmount currency={cur} onSubmit={(n) => patch({ welcome: String(n) })} />
      </Block>}
      {show(6) && <Block title="Payout cycle">
        <ChoiceGrid options={PAYOUT.map((id) => ({ id, label: id }))} value={f.payout} onChange={(payout) => patch({ payout })} />
        <TextInput placeholder="Or write a cycle" onChange={(e) => patch({ payout: e.target.value })} />
      </Block>}
    </div>
  )
}

function RegionStep({ f, cur, card, onCard, onIndex, onCards }: {
  f: Form
  cur: string
  card?: Card
  onCard: (c: Card) => void
  onIndex: (n: number) => void
  onCards: (cards: Card[], index: number) => void
}) {
  const [copyEdit, setCopyEdit] = useState(false)
  if (!card) return <p className="text-sm">Choose accepted markets first. Worldwide uses one card.</p>
  const single = f.cards.length === 1
  const prev = f.cards[f.cardIndex - 1]
  const copyFromPrev = () => {
    if (!prev) return
    onCard({ ...card, ltv: { ...prev.ltv }, cpa: prev.cpa })
  }
  return (
    <div className="space-y-3">
      <div className="text-sm font-semibold">Region {f.cardIndex + 1} of {f.cards.length}: {card.label}</div>
      {!single && f.cardIndex > 0 && (
        <div className="grid gap-2">
          <Btn onClick={() => { copyFromPrev(); setCopyEdit(false) }}>Copy {prev?.label}</Btn>
          <Btn onClick={() => { copyFromPrev(); setCopyEdit(true) }}>Copy {prev?.label} & edit</Btn>
          <Btn onClick={() => onCards(f.cards.map((c, i) => i > f.cardIndex ? { ...c, ltv: { ...card.ltv }, cpa: card.cpa } : c), f.cardIndex)}>Apply to all remaining</Btn>
          <Btn onClick={() => { onCard({ ...card, ltv: {}, cpa: '' }); setCopyEdit(false) }}>Enter fresh</Btn>
        </div>
      )}
      {copyEdit && <Btn tone="primary" onClick={() => setCopyEdit(false)}>Done</Btn>}
      {!single && card.countryIds.length > 1 && (
        <Btn onClick={() => {
          const parts = card.countryIds.map((id) => ({ id: `split-${id}`, label: countryById(id)?.name ?? id, countryIds: [id], ltv: { ...card.ltv }, cpa: card.cpa }))
          onCards([...f.cards.slice(0, f.cardIndex), ...parts, ...f.cards.slice(f.cardIndex + 1)], f.cardIndex)
        }}>Split by country</Btn>
      )}
      {(f.traffic.length ? f.traffic : ['SEO']).map((t) => (
        <div key={t} className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">LTV · {t}</div>
          <ChoiceGrid options={LTV_KEYS.map((id) => ({ id, label: ltvLabel(cur, id) }))} value={card.ltv[t]} onChange={(id) => onCard({ ...card, ltv: { ...card.ltv, [t]: id } })} />
          <CustomAmount currency={cur} onSubmit={(n) => onCard({ ...card, ltv: { ...card.ltv, [t]: `custom:${n}` } })} />
          {card.ltv[t] && <Pill tone={card.ltv[t] === 'pending' ? 'warn' : 'good'}>{ltvLabel(cur, card.ltv[t])}</Pill>}
        </div>
      ))}
      <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Max CPA</div>
      <ChoiceGrid options={CPA_KEYS.map((id) => ({ id, label: cpaLabel(cur, id) }))} value={card.cpa} onChange={(cpa) => onCard({ ...card, cpa })} />
      <CustomAmount currency={cur} onSubmit={(n) => onCard({ ...card, cpa: `custom:${n}` })} />
      <div className="flex gap-2">
        {f.cardIndex > 0 && <Btn onClick={() => onIndex(f.cardIndex - 1)}>Previous region</Btn>}
        {f.cardIndex < f.cards.length - 1 && <Btn tone="primary" onClick={() => onIndex(f.cardIndex + 1)}>Next region</Btn>}
      </div>
    </div>
  )
}

function OfferStep({ f, cur, rs, patch }: { f: Form; cur: string; rs: number; patch: (p: Partial<Form>) => void }) {
  if (!rs) return <p className="text-sm">Set a RevShare maximum first. Opening ranges sit about 20% below each maximum.</p>
  return (
    <div className="space-y-3">
      {f.cards.map((c) => {
        const s = suggestOffer(rs, c.cpa)
        const mode = f.offers[c.id] ?? 'default'
        return (
          <div key={c.id} className="rounded-2xl border border-[var(--line)] p-3 text-sm">
            <div className="font-semibold">{c.label}</div>
            <p className="mt-1">RevShare {s.rsOpen}% – {s.rsMax}%. CPA {!c.cpa ? 'not set yet' : s.cpaOpen == null ? 'No CPA' : `${cur} ${s.cpaOpen.toLocaleString('en-GB')} – ${cur} ${s.cpaMax?.toLocaleString('en-GB')}`}.</p>
            <div className="mt-2 flex gap-2">
              <Btn tone="choice" selected={mode === 'default'} onClick={() => patch({ offers: { ...f.offers, [c.id]: 'default' } })}>Accept default</Btn>
              <Btn tone="choice" selected={mode === 'custom'} onClick={() => patch({ offers: { ...f.offers, [c.id]: 'custom' } })}>Customise</Btn>
            </div>
            {mode === 'custom' && (
              <TextInput className="mt-2" placeholder="Custom range" value={f.offerCustom[c.id] ?? ''} onChange={(e) => patch({ offerCustom: { ...f.offerCustom, [c.id]: e.target.value } })} />
            )}
          </div>
        )
      })}
    </div>
  )
}

function StepAssets({ f, patch }: { f: Form; patch: (p: Partial<Form>) => void }) {
  return (
    <div className="space-y-3">
      <div className="grid gap-2">
        <Btn tone="choice" selected={f.assets === 'ready'} onClick={() => patch({ assets: 'ready' })}>Ready now</Btn>
        <Btn tone="choice" selected={f.assets === 'later'} onClick={() => patch({ assets: 'later' })}>Skip for now — remind me later</Btn>
      </div>
      {f.assets === 'ready' && (
        <div className="space-y-2 rounded-xl border border-[var(--line)] p-3">
          <div className="text-sm font-semibold">Logos, banners and other creatives</div>
          <TextInput value={f.assetLink} placeholder="Folder link" onChange={(e) => patch({ assetLink: e.target.value })} />
          <label className="block rounded-xl border border-dashed border-[var(--line)] p-4 text-center text-sm">
            Drop files or browse
            <input className="mt-2 block w-full text-xs" type="file" multiple onChange={(e) => patch({ assetFiles: [...f.assetFiles, ...Array.from(e.target.files ?? []).map((file) => file.name)] })} />
          </label>
          {f.assetFiles.length > 0 && <div className="text-xs">{f.assetFiles.join(', ')}</div>}
          <Btn onClick={() => patch({ assets: 'later' })}>Skip for now — remind me later</Btn>
        </div>
      )}
      {f.assets === 'later' && <Pill tone="warn">Deals stay gated until assets are received.</Pill>}
      <TextInput value={f.approver} placeholder="Brand-side approver name" onChange={(e) => patch({ approver: e.target.value })} />
      <TextInput value={f.handle} placeholder="Telegram handle" onChange={(e) => patch({ handle: e.target.value })} />
      <TextArea value={f.comments} placeholder="Optional comments" onChange={(e) => patch({ comments: e.target.value })} />
    </div>
  )
}

function Summary({ f, cur, rs, pending, blockers, picking, onPick, onTogglePick }: { f: Form; cur: string; rs: number; pending: string[]; blockers: string[]; picking: boolean; onPick: (step: number) => void; onTogglePick: () => void }) {
  const [done, setDone] = useState(false)
  const sections = ['Currency', 'Website pre-fill', 'Markets', 'Traffic types', 'Commercial limits', 'Region cards', 'Offer ranges', 'Assets and approvers']
  return (
    <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
      <div className="flex items-center gap-2"><div className="text-xs font-semibold uppercase tracking-wider">Brand Profile Summary Card</div><SampleChip /></div>
      <KeyVal rows={[
        { k: 'Brand', v: /spinvault/i.test(f.url) ? 'SpinVault Casino' : (f.url || 'New brand') },
        { k: 'Currency', v: cur },
        { k: 'Products', v: f.products || '—' },
        { k: 'Licences', v: f.licence || '—' },
        { k: 'Naming', v: f.naming === 'yes' ? 'May be named' : f.naming === 'no' ? 'Do not name' : '—' },
        { k: 'Markets', v: f.geo.worldwide ? 'Worldwide' : collapse(f.geo) || '—' },
        { k: 'Countries', v: f.geo.worldwide ? 'All listed countries' : namesInOrder(f.geo).join(', ') || '—' },
        { k: 'Traffic', v: [...f.traffic, f.trafficCustom].filter(Boolean).join(', ') || '—' },
        { k: 'Exclusions', v: EXCLUSIONS.join('; ') },
        { k: 'Rules', v: f.rules || 'None added' },
        { k: 'RevShare max', v: rs ? `${rs}%` : '—' },
        { k: 'Hybrid', v: HYBRID.find((h) => h.id === f.hybrid)?.label || '—' },
        { k: 'Spend limit', v: f.spend ? `${cur} ${f.spend}` : '—' },
        { k: 'Flat budget', v: f.flat === 'yes' ? `${cur} ${f.flatAmount || '—'} / month` : f.flat === 'no' ? 'No' : '—' },
        { k: 'Listing budget', v: f.listing === 'yes' ? `${cur} ${f.listingAmount || '—'} · ${f.exposure || 'exposure missing'} · ${f.period || 'period missing'}` : f.listing === 'no' ? 'No' : '—' },
        { k: 'Welcome min', v: f.welcome ? `${cur} ${f.welcome}` : '—' },
        { k: 'Payout', v: f.payout || '—' },
        { k: 'Approver', v: [f.approver, f.handle].filter(Boolean).join(' · ') || '—' },
        { k: 'Notes', v: f.comments || '—' },
        { k: 'Assets', v: f.assets === 'ready' && (f.assetLink || f.assetFiles.length) ? 'Received' : 'Pending' },
      ]} />
      {f.cards.map((c) => (
        <div key={c.id} className="text-sm">
          <span className="font-semibold">{c.label}: </span>
          {Object.entries(c.ltv).map(([t, v]) => `${t} ${ltvLabel(cur, v)}`).join(' · ') || 'LTV missing'}
          {' · CPA '}{c.cpa ? cpaLabel(cur, c.cpa) : 'missing'}
          {' · Offer '}{f.offers[c.id] === 'custom' ? (f.offerCustom[c.id] || 'Custom') : 'Default, about 20% below max'}
        </div>
      ))}
      <PendingBlock items={pending} />
      {!done ? (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <Btn tone="primary" disabled={blockers.length > 0} onClick={() => setDone(true)}>Confirm Brand Profile</Btn>
            <Btn onClick={onTogglePick}>Edit</Btn>
          </div>
          {blockers.length > 0 && <p className="text-sm">Required sections are still open. The profile is not sent to Draza. No deals go forward.</p>}
          {picking && (
            <div className="grid gap-2">
              {sections.map((label, i) => <Btn key={label} onClick={() => onPick(i + 1)}>{label}</Btn>)}
            </div>
          )}
        </div>
      ) : (
        <Pill tone="good">{pending.some((item) => item.includes('Brand assets pending')) ? 'Confirmed — sent to Draza for check. Deals stay gated until assets are received and Draza has checked the profile.' : 'Confirmed — sent to Draza for check. No deals go forward until Draza has checked it.'}</Pill>
      )}
    </div>
  )
}

function displayFact(key: keyof Form, f: Form, cur: string) {
  const raw = String(f[key] ?? '')
  if (!raw) return 'Not found on the page — enter it'
  if (key === 'welcome' && /^\d/.test(raw)) return `${cur} ${raw}`
  return raw
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="space-y-2"><h3 className="text-sm font-semibold">{title}</h3>{children}</section>
}

function YesNo({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <Btn tone="choice" selected={value === 'yes'} onClick={() => onChange('yes')}>Yes</Btn>
      <Btn tone="choice" selected={value === 'no'} onClick={() => onChange('no')}>No</Btn>
    </div>
  )
}
