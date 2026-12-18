/** Tier → Region → Country list. Ontario (CA-ON) is tracked separately from Canada.
 * Eastern Europe lists Estonia, Latvia and Lithuania individually (the Baltics group expands to those three).
 */

export type Country = {
  id: string
  name: string
  tier: 'Tier 1' | 'Tier 2' | 'Tier 3'
  region: string
  regionLabel: string
  /** Tracked separately from the country it sits beside. Not included in that country's selection. */
  separate?: boolean
  /** Operations Sheet Lists name, when it differs. */
  listsName?: string
}

type RegionSeed = {
  tier: Country['tier']
  region: string
  countries: { name: string; id?: string; separate?: boolean; listsName?: string }[]
}

const SEEDS: RegionSeed[] = [
  {
    tier: 'Tier 1',
    region: 'DACH',
    countries: [{ name: 'Germany' }, { name: 'Austria' }, { name: 'Switzerland' }],
  },
  {
    tier: 'Tier 1',
    region: 'Nordics',
    countries: [{ name: 'Norway' }, { name: 'Sweden' }, { name: 'Finland' }, { name: 'Denmark' }],
  },
  {
    tier: 'Tier 1',
    region: 'North America',
    countries: [
      { name: 'Canada' },
      { name: 'Ontario (CA-ON)', id: 'ca-on', separate: true },
      { name: 'United States' },
    ],
  },
  {
    tier: 'Tier 1',
    region: 'Oceania',
    countries: [{ name: 'Australia' }, { name: 'New Zealand' }],
  },
  {
    tier: 'Tier 1',
    region: 'Western Europe',
    countries: [
      { name: 'France' },
      { name: 'Netherlands' },
      { name: 'Ireland' },
      { name: 'United Kingdom' },
    ],
  },
  {
    tier: 'Tier 2',
    region: 'Europe',
    countries: [
      { name: 'Italy' },
      { name: 'Spain' },
      { name: 'Portugal' },
      { name: 'Belgium' },
      { name: 'Poland' },
      { name: 'Czechia' },
      { name: 'Greece' },
    ],
  },
  {
    tier: 'Tier 2',
    region: 'LATAM',
    countries: [
      { name: 'Brazil' },
      { name: 'Chile' },
      { name: 'Mexico' },
      { name: 'Argentina' },
      { name: 'Peru' },
      { name: 'Uruguay' },
      { name: 'Costa Rica' },
      { name: 'Panama' },
    ],
  },
  {
    tier: 'Tier 2',
    region: 'Asia',
    countries: [{ name: 'Japan' }, { name: 'South Korea', listsName: 'Korea, Republic of' }],
  },
  { tier: 'Tier 2', region: 'Middle East', countries: [{ name: 'UAE', listsName: 'United Arab Emirates' }] },
  {
    tier: 'Tier 3',
    region: 'Eastern Europe',
    countries: [
      { name: 'Romania' },
      { name: 'Hungary' },
      { name: 'Bulgaria' },
      { name: 'Croatia' },
      { name: 'Serbia' },
      { name: 'Estonia' },
      { name: 'Latvia' },
      { name: 'Lithuania' },
    ],
  },
  {
    tier: 'Tier 3',
    region: 'CIS',
    countries: [{ name: 'Kazakhstan' }, { name: 'Uzbekistan' }, { name: 'Azerbaijan' }],
  },
  {
    tier: 'Tier 3',
    region: 'Asia',
    countries: [
      { name: 'India' },
      { name: 'Thailand' },
      { name: 'Vietnam', listsName: 'Viet Nam' },
      { name: 'Philippines' },
      { name: 'Indonesia' },
      { name: 'Malaysia' },
    ],
  },
  {
    tier: 'Tier 3',
    region: 'Africa',
    countries: [{ name: 'Nigeria' }, { name: 'South Africa' }, { name: 'Kenya' }, { name: 'Ghana' }],
  },
  {
    tier: 'Tier 3',
    region: 'LATAM',
    countries: [
      { name: 'Colombia' },
      { name: 'Ecuador' },
      { name: 'Bolivia', listsName: 'Bolivia, Plurinational State of' },
      { name: 'Paraguay' },
      { name: 'Venezuela', listsName: 'Venezuela, Bolivarian Republic of' },
      { name: 'Guatemala' },
      { name: 'Honduras' },
      { name: 'El Salvador' },
      { name: 'Nicaragua' },
      { name: 'Dominican Republic' },
      { name: 'Puerto Rico' },
      { name: 'Cuba' },
      { name: 'Jamaica' },
      { name: 'Trinidad and Tobago' },
    ],
  },
]

function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/\(ca-on\)/g, 'ca-on')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const regionCount = new Map<string, number>()
for (const seed of SEEDS) regionCount.set(seed.region, (regionCount.get(seed.region) ?? 0) + 1)

export function regionLabel(tier: string, region: string) {
  if ((regionCount.get(region) ?? 1) > 1) return `${region} (${tier.replace('Tier ', 'T')})`
  return region
}

export const COUNTRIES: Country[] = SEEDS.flatMap((seed) =>
  seed.countries.map((c) => ({
    id: c.id ?? `${slug(seed.tier)}-${slug(seed.region)}-${slug(c.name)}`,
    name: c.name,
    tier: seed.tier,
    region: seed.region,
    regionLabel: regionLabel(seed.tier, seed.region),
    separate: c.separate,
    listsName: c.listsName,
  })),
)

export const TIERS = ['Tier 1', 'Tier 2', 'Tier 3'] as const

export type RegionGroup = {
  tier: Country['tier']
  region: string
  label: string
  countries: Country[]
}

export const REGIONS: RegionGroup[] = SEEDS.map((seed) => ({
  tier: seed.tier,
  region: seed.region,
  label: regionLabel(seed.tier, seed.region),
  countries: COUNTRIES.filter((c) => c.tier === seed.tier && c.region === seed.region),
}))

export function countryById(id: string) {
  return COUNTRIES.find((c) => c.id === id)
}

/** Countries that count toward a full region or tier. CA-ON does not complete North America. */
export function coreCountries(list: Country[]) {
  return list.filter((c) => !c.separate)
}

const ALIAS = new Map<string, string[]>()

function addAlias(keys: string[], ids: string[]) {
  for (const key of keys) ALIAS.set(key.toLowerCase(), ids)
}

for (const c of COUNTRIES) {
  addAlias([c.name, c.listsName ?? ''], [c.id])
}

addAlias(['uk', 'gb', 'great britain', 'britain'], [idOf('United Kingdom')])
addAlias(['us', 'usa', 'u.s.', 'u.s.a.', 'america'], [idOf('United States')])
addAlias(['br'], [idOf('Brazil')])
addAlias(['jp'], [idOf('Japan')])
addAlias(['de', 'ger'], [idOf('Germany')])
addAlias(['at'], [idOf('Austria')])
addAlias(['ch'], [idOf('Switzerland')])
addAlias(['ca'], [idOf('Canada')])
addAlias(['ontario', 'ca-on', 'ca on'], [idOf('Ontario (CA-ON)')])
addAlias(['au'], [idOf('Australia')])
addAlias(['nz'], [idOf('New Zealand')])
addAlias(['fr'], [idOf('France')])
addAlias(['nl', 'holland'], [idOf('Netherlands')])
addAlias(['ie'], [idOf('Ireland')])
addAlias(['se'], [idOf('Sweden')])
addAlias(['no'], [idOf('Norway')])
addAlias(['fi'], [idOf('Finland')])
addAlias(['dk'], [idOf('Denmark')])
addAlias(['it'], [idOf('Italy')])
addAlias(['es'], [idOf('Spain')])
addAlias(['pt'], [idOf('Portugal')])
addAlias(['be'], [idOf('Belgium')])
addAlias(['pl'], [idOf('Poland')])
addAlias(['cz', 'czech republic'], [idOf('Czechia')])
addAlias(['gr'], [idOf('Greece')])
addAlias(['mx'], [idOf('Mexico')])
addAlias(['ar'], [idOf('Argentina')])
addAlias(['cl'], [idOf('Chile')])
addAlias(['ro'], [idOf('Romania')])
addAlias(['hu'], [idOf('Hungary')])
addAlias(['bg'], [idOf('Bulgaria')])
addAlias(['hr'], [idOf('Croatia')])
addAlias(['rs'], [idOf('Serbia')])
addAlias(['ee'], [idOf('Estonia')])
addAlias(['lv'], [idOf('Latvia')])
addAlias(['lt'], [idOf('Lithuania')])
addAlias(['ae', 'uae'], [idOf('UAE')])
addAlias(['kr', 'korea'], [idOf('South Korea')])
addAlias(['in'], [idOf('India')])
addAlias(['vn'], [idOf('Vietnam')])
addAlias(['baltics', 'baltic', 'baltic states'], ['estonia', 'latvia', 'lithuania'].map((n) => idOf(cap(n))))

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function idOf(name: string) {
  const found = COUNTRIES.find((c) => c.name === name)
  if (!found) throw new Error(`Unknown country ${name}`)
  return found.id
}

function idsForRegion(region: string, tier?: Country['tier']) {
  return coreCountries(
    COUNTRIES.filter((c) => c.region.toLowerCase() === region.toLowerCase() && (!tier || c.tier === tier)),
  ).map((c) => c.id)
}

function idsForTier(tier: Country['tier']) {
  return coreCountries(COUNTRIES.filter((c) => c.tier === tier)).map((c) => c.id)
}

const GROUP_ALIASES: { keys: string[]; ids: string[]; label: string }[] = [
  { keys: ['tier 1', 't1', 'all tier 1'], ids: idsForTier('Tier 1'), label: 'Tier 1' },
  { keys: ['tier 2', 't2', 'all tier 2'], ids: idsForTier('Tier 2'), label: 'Tier 2' },
  { keys: ['tier 3', 't3', 'all tier 3'], ids: idsForTier('Tier 3'), label: 'Tier 3' },
  { keys: ['dach'], ids: idsForRegion('DACH'), label: 'DACH' },
  { keys: ['nordics', 'nordic'], ids: idsForRegion('Nordics'), label: 'Nordics' },
  { keys: ['north america', 'na'], ids: idsForRegion('North America'), label: 'North America' },
  { keys: ['oceania'], ids: idsForRegion('Oceania'), label: 'Oceania' },
  { keys: ['western europe'], ids: idsForRegion('Western Europe'), label: 'Western Europe' },
  { keys: ['europe'], ids: idsForRegion('Europe', 'Tier 2'), label: 'Europe' },
  { keys: ['latam', 'lat am', 'latin america'], ids: [...idsForRegion('LATAM', 'Tier 2'), ...idsForRegion('LATAM', 'Tier 3')], label: 'LatAm' },
  { keys: ['latam (t2)', 'latam t2'], ids: idsForRegion('LATAM', 'Tier 2'), label: 'LATAM (T2)' },
  { keys: ['latam (t3)', 'latam t3'], ids: idsForRegion('LATAM', 'Tier 3'), label: 'LATAM (T3)' },
  { keys: ['asia (t2)', 'asia t2'], ids: idsForRegion('Asia', 'Tier 2'), label: 'Asia (T2)' },
  { keys: ['asia (t3)', 'asia t3'], ids: idsForRegion('Asia', 'Tier 3'), label: 'Asia (T3)' },
  { keys: ['middle east'], ids: idsForRegion('Middle East'), label: 'Middle East' },
  { keys: ['eastern europe', 'ee region'], ids: idsForRegion('Eastern Europe'), label: 'Eastern Europe' },
  { keys: ['cis'], ids: idsForRegion('CIS'), label: 'CIS' },
  { keys: ['africa'], ids: idsForRegion('Africa'), label: 'Africa' },
]

export type GeoSelection = {
  worldwide: boolean
  ids: string[]
  extras: string[]
  /** Present when the text used except / excluding / without. */
  excludedIds: string[]
  /** Phrase built from the write-in, when one was used. */
  echo?: string
}

export function emptyGeo(): GeoSelection {
  return { worldwide: false, ids: [], extras: [], excludedIds: [] }
}

export type ResolveResult = {
  selection: GeoSelection
  unknown: string[]
  countryNames: string[]
  collapsed: string
}

function lookupToken(token: string): { ids: string[]; label?: string } | null {
  const key = token.trim().toLowerCase().replace(/\.$/, '')
  if (!key) return null
  if (['worldwide', 'ww', 'global', 'all countries'].includes(key)) return { ids: ['*'], label: 'Worldwide' }
  const group = GROUP_ALIASES.find((g) => g.keys.includes(key))
  if (group) return { ids: group.ids, label: group.label }
  const ids = ALIAS.get(key)
  if (ids) return { ids }
  return null
}

function tokenize(part: string) {
  return part
    .split(/,|&|\+|\band\b/i)
    .map((t) => t.trim())
    .filter((t) => t && !['all', 'the'].includes(t.toLowerCase()))
}

export function resolveGeoText(input: string): ResolveResult {
  const raw = input.trim()
  if (!raw) return { selection: emptyGeo(), unknown: [], countryNames: [], collapsed: '' }

  const exceptSplit = raw.split(/\b(?:except|excluding|without)\b/i)
  const basePart = exceptSplit[0] ?? ''
  const rest = exceptSplit.slice(1).join(' ')
  const plusSplit = rest.split(/\bplus\b/i)
  const excludePart = plusSplit[0] ?? ''
  const extraInclude = [basePart.split(/\bplus\b/i).slice(1).join(' '), plusSplit.slice(1).join(' ')].filter(Boolean).join(', ')
  const includeBase = basePart.split(/\bplus\b/i)[0] ?? ''

  const unknown: string[] = []
  const include = new Set<string>()
  const excluded = new Set<string>()
  let worldwide = false
  const baseLabels: string[] = []
  const excludedInOrder: string[] = []

  const consume = (part: string, into: Set<string>, labels?: string[], order?: string[]) => {
    for (const token of tokenize(part)) {
      const hit = lookupToken(token)
      if (!hit) {
        unknown.push(token)
        continue
      }
      if (hit.ids.includes('*')) {
        worldwide = true
        labels?.push('Worldwide')
        continue
      }
      hit.ids.forEach((id) => {
        into.add(id)
        const name = countryById(id)?.name
        if (order && name) order.push(name)
      })
      if (labels && hit.label && hit.ids.length > 1) labels.push(hit.label)
    }
  }

  consume(includeBase, include, baseLabels)
  consume(extraInclude, include)
  consume(excludePart, excluded, undefined, excludedInOrder)

  excluded.forEach((id) => include.delete(id))

  const ids = COUNTRIES.map((c) => c.id).filter((id) => include.has(id))
  const excludedIds = COUNTRIES.map((c) => c.id).filter((id) => excluded.has(id))
  const addedNames = tokenize(extraInclude)
    .map((token) => {
      const hit = lookupToken(token)
      if (!hit || hit.ids.includes('*')) return null
      return hit.ids.map((id) => countryById(id)?.name).filter(Boolean).join(', ')
    })
    .filter((x): x is string => Boolean(x))

  const excludedNames = excludedInOrder.filter((name, i) => excludedInOrder.indexOf(name) === i)

  let echo = ''
  if (worldwide && excludedIds.length === 0 && ids.length === 0) echo = 'Worldwide'
  else if (baseLabels.length && (excludedNames.length || addedNames.length)) {
    const base = [...new Set(baseLabels)].join(', ')
    echo = base
    if (excludedNames.length) echo += ` except ${joinAnd(excludedNames)}`
    if (addedNames.length) echo += `, plus ${joinAnd(addedNames)}`
  }

  const selection: GeoSelection = {
    worldwide: worldwide && ids.length === 0 && excludedIds.length === 0,
    ids: worldwide && excludedIds.length === 0 && ids.length === 0 ? [] : ids,
    extras: unknown,
    excludedIds,
    echo: echo || undefined,
  }

  // Worldwide with no exceptions
  if (/^(worldwide|ww|global)$/i.test(raw.trim())) {
    selection.worldwide = true
    selection.ids = []
    selection.excludedIds = []
    selection.extras = []
    selection.echo = 'Worldwide'
  }

  return {
    selection,
    unknown,
    countryNames: namesInOrder(selection),
    collapsed: collapse(selection),
  }
}

function joinAnd(items: string[]) {
  if (items.length <= 1) return items[0] ?? ''
  if (items.length === 2) return `${items[0]} and ${items[1]}`
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

export function namesInOrder(selection: GeoSelection) {
  if (selection.worldwide) return ['Worldwide']
  const set = new Set(selection.ids)
  const names = COUNTRIES.filter((c) => set.has(c.id)).map((c) => c.name)
  return names
}

export function collapse(selection: GeoSelection) {
  if (selection.echo) {
    const countries = namesInOrder(selection)
    return countries.length ? `${selection.echo}` : selection.echo
  }
  if (selection.worldwide) return 'Worldwide'
  const set = new Set(selection.ids)
  const parts: string[] = []
  const used = new Set<string>()

  for (const tier of TIERS) {
    const ids = idsForTier(tier)
    if (ids.length && ids.every((id) => set.has(id))) {
      parts.push(tier)
      ids.forEach((id) => used.add(id))
    }
  }

  const latam = [...idsForRegion('LATAM', 'Tier 2'), ...idsForRegion('LATAM', 'Tier 3')]
  if (latam.every((id) => set.has(id)) && latam.some((id) => !used.has(id))) {
    parts.push('LatAm')
    latam.forEach((id) => used.add(id))
  }

  const storedGroups: { label: string; ids: string[] }[] = [
    { label: 'DACH', ids: idsForRegion('DACH') },
    { label: 'Nordics', ids: idsForRegion('Nordics') },
    { label: 'North America', ids: idsForRegion('North America') },
    { label: 'Oceania', ids: idsForRegion('Oceania') },
    { label: 'CIS', ids: idsForRegion('CIS') },
  ]
  for (const g of storedGroups) {
    if (g.ids.every((id) => set.has(id)) && g.ids.some((id) => !used.has(id))) {
      parts.push(g.label)
      g.ids.forEach((id) => used.add(id))
    }
  }

  for (const region of REGIONS) {
    const ids = coreCountries(region.countries).map((c) => c.id)
    if (ids.length && ids.every((id) => set.has(id)) && ids.some((id) => !used.has(id))) {
      parts.push(region.label)
      ids.forEach((id) => used.add(id))
    }
  }

  for (const c of COUNTRIES) {
    if (set.has(c.id) && !used.has(c.id)) parts.push(c.listsName ?? c.name)
  }
  for (const extra of selection.extras) parts.push(extra)
  return parts.join(', ')
}

export function toggleId(selection: GeoSelection, id: string): GeoSelection {
  const has = selection.ids.includes(id)
  const ids = has ? selection.ids.filter((x) => x !== id) : [...selection.ids, id]
  return { ...selection, worldwide: false, echo: undefined, ids }
}

export function toggleRegion(selection: GeoSelection, region: RegionGroup, mode: 'all' | 'clear'): GeoSelection {
  const ids = new Set(selection.ids)
  for (const c of region.countries) {
    if (c.separate) continue
    if (mode === 'all') ids.add(c.id)
    else ids.delete(c.id)
  }
  return { ...selection, worldwide: false, echo: undefined, ids: COUNTRIES.map((c) => c.id).filter((id) => ids.has(id)) }
}

/** Group accepted countries into region cards, Tier then Region order. CA-ON is its own card. */
export function marketCardsFromGeo(ids: string[]) {
  const set = new Set(ids)
  const cards: { id: string; label: string; countryIds: string[] }[] = []
  for (const region of REGIONS) {
    const picked = region.countries.filter((c) => set.has(c.id))
    const separate = picked.filter((c) => c.separate)
    const rest = picked.filter((c) => !c.separate)
    if (rest.length) {
      cards.push({
        id: `region-${region.tier}-${region.region}`,
        label: rest.length === region.countries.filter((c) => !c.separate).length ? region.label : rest.map((c) => c.name).join(', '),
        countryIds: rest.map((c) => c.id),
      })
    }
    for (const c of separate) {
      cards.push({ id: `country-${c.id}`, label: c.name, countryIds: [c.id] })
    }
  }
  return cards
}
