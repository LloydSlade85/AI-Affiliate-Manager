import { useMemo, useState } from 'react'
import { collapse, COUNTRIES, emptyGeo, namesInOrder, REGIONS, resolveGeoText, TIERS, toggleId, toggleRegion, type GeoSelection } from '../data/geo'
import { Btn, TextInput } from './ui'

export function GeoPicker({
  selection,
  onChange,
}: {
  selection: GeoSelection
  onChange: (next: GeoSelection) => void
}) {
  const [q, setQ] = useState('')
  const [openTier, setOpenTier] = useState<string>('Tier 1')
  const [writeIn, setWriteIn] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const query = q.trim().toLowerCase()

  const resolved = useMemo(() => (writeIn.trim() ? resolveGeoText(writeIn) : null), [writeIn])

  const visibleRegions = REGIONS.filter((r) => {
    if (!query) return r.tier === openTier
    return (
      r.label.toLowerCase().includes(query) ||
      r.countries.some((c) => c.name.toLowerCase().includes(query) || c.id.includes(query))
    )
  })

  const collapsed = collapse(selection)
  const names = namesInOrder(selection)

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Btn tone="choice" selected={selection.worldwide} onClick={() => onChange({ ...emptyGeo(), worldwide: true, echo: 'Worldwide' })}>
          Worldwide
        </Btn>
        {TIERS.map((tier) => (
          <Btn key={tier} tone="choice" selected={openTier === tier && !query} onClick={() => { setOpenTier(tier); setQ('') }}>
            {tier}
          </Btn>
        ))}
      </div>
      <TextInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tier, region or country" />
      <div className="space-y-2">
        {visibleRegions.map((region) => (
          <div key={`${region.tier}-${region.region}`} className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-sm font-semibold">{region.label}</div>
                <div className="text-[11px] text-[var(--muted)]">{region.tier}</div>
              </div>
              <div className="flex gap-2">
                <Btn small onClick={() => onChange(toggleRegion(selection, region, 'all'))}>Select all</Btn>
                <Btn small onClick={() => onChange(toggleRegion(selection, region, 'clear'))}>Clear</Btn>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {region.countries
                .filter((c) => !query || c.name.toLowerCase().includes(query) || region.label.toLowerCase().includes(query))
                .map((c) => {
                  const on = selection.ids.includes(c.id)
                  return (
                    <button
                      key={c.id}
                      onClick={() => onChange(toggleId(selection, c.id))}
                      className={`rounded-full border px-2.5 py-1 text-xs ${on ? 'border-[var(--accent)] bg-[var(--accent)]/15 font-semibold' : 'border-[var(--line)]'} ${c.separate ? 'border-dashed' : ''}`}
                    >
                      {c.name}
                      {c.separate ? ' · separate' : ''}
                    </button>
                  )
                })}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[var(--line)] p-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Write-in GEO</div>
        <p className="mb-2 mt-1 text-xs text-[var(--muted)]">Try “All Tier 1 except UK and US, plus BR and JP”.</p>
        <TextInput value={writeIn} onChange={(e) => { setWriteIn(e.target.value); setConfirmed(false) }} placeholder="Type markets, groups, codes, except, plus" />
        {resolved && (
          <div className="mt-3 space-y-2 text-sm">
            <div><span className="text-[var(--muted)]">Collapsed: </span>{resolved.collapsed || 'Nothing recognised yet'}</div>
            {resolved.selection.excludedIds.length > 0 && (
              <div><span className="text-[var(--muted)]">Exclusions: </span>{resolved.selection.excludedIds.map((id) => COUNTRIES.find((c) => c.id === id)?.name).join(', ')}</div>
            )}
            <div><span className="text-[var(--muted)]">Countries: </span>{resolved.countryNames.join(', ') || '—'}</div>
            {resolved.unknown.length > 0 && (
              <div className="text-[var(--warn)]">Not recognised: {resolved.unknown.join(', ')}. The rest is kept.</div>
            )}
            <div className="flex gap-2">
              <Btn
                tone="primary"
                small
                onClick={() => {
                  onChange(resolved.selection)
                  setConfirmed(true)
                }}
              >
                {confirmed ? 'Confirmed' : 'Confirm'}
              </Btn>
              <Btn small onClick={() => { setConfirmed(false); setWriteIn('') }}>Edit</Btn>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl bg-[var(--bg-elev)] p-3 text-sm">
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Selection</div>
        <div className="mt-1">{selection.worldwide ? 'Worldwide' : collapsed || 'No markets yet'}</div>
        {!selection.worldwide && names.length > 0 && (
          <div className="mt-1 text-[var(--muted)]">Resolved: {names.join(', ')}</div>
        )}
        {selection.extras.length > 0 && <div className="mt-1">Extra write-ins: {selection.extras.join(', ')}</div>}
      </div>
    </div>
  )
}
