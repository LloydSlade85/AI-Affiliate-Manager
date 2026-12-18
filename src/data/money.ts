export const CURRENCIES = ['EUR', 'USD', 'GBP', 'USDT'] as const
export type KnownCurrency = (typeof CURRENCIES)[number]

export function moneyLabel(currency: string, text: string) {
  return text.replaceAll('{cur}', currency || 'EUR')
}

export function formatAmount(currency: string, amount: number) {
  const rounded = Number.isInteger(amount) ? amount.toLocaleString('en-GB') : amount.toLocaleString('en-GB', { maximumFractionDigits: 0 })
  return `${currency} ${rounded}`
}

/** Round half away from zero to a whole currency unit, matching the published break-even table. */
export function roundMoney(n: number) {
  return Math.round(n)
}

export const LTV_KEYS = [
  'under-100',
  '100-200',
  '200-350',
  '350-500',
  '500-750',
  '750-1000',
  '1000-plus',
  'pending',
] as const

export function ltvLabel(currency: string, key: string) {
  const map: Record<string, string> = {
    'under-100': `Under ${currency} 100`,
    '100-200': `${currency} 100–200`,
    '200-350': `${currency} 200–350`,
    '350-500': `${currency} 350–500`,
    '500-750': `${currency} 500–750`,
    '750-1000': `${currency} 750–1,000`,
    '1000-plus': `${currency} 1,000+`,
    pending: 'Not sure yet',
  }
  if (key.startsWith('custom:')) return `${currency} ${Number(key.slice(7)).toLocaleString('en-GB')}`
  return map[key] ?? key
}

export const CPA_KEYS = [
  'none',
  'up-to-50',
  '50-100',
  '100-150',
  '150-200',
  '200-250',
  '250-350',
  '350-plus',
] as const

export function cpaLabel(currency: string, key: string) {
  const map: Record<string, string> = {
    none: 'No CPA',
    'up-to-50': `Up to ${currency} 50`,
    '50-100': `${currency} 50–100`,
    '100-150': `${currency} 100–150`,
    '150-200': `${currency} 150–200`,
    '200-250': `${currency} 200–250`,
    '250-350': `${currency} 250–350`,
    '350-plus': `${currency} 350+`,
  }
  if (key.startsWith('custom:')) return `${currency} ${Number(key.slice(7)).toLocaleString('en-GB')}`
  return map[key] ?? key
}

/** Top of a guided CPA band, used only to suggest an opening offer about 20% below the maximum. */
export function cpaMaxNumber(key: string): number | null {
  if (key === 'none' || key === '') return null
  if (key.startsWith('custom:')) return Number(key.slice(7))
  const tops: Record<string, number> = {
    'up-to-50': 50,
    '50-100': 100,
    '100-150': 150,
    '150-200': 200,
    '200-250': 250,
    '250-350': 350,
    '350-plus': 350,
  }
  return tops[key] ?? null
}

export function suggestOffer(revshareMax: number, cpaKey: string) {
  const rsOpen = Math.round(revshareMax * 0.8)
  const cpaTop = cpaMaxNumber(cpaKey)
  const cpaOpen = cpaTop == null ? null : Math.round(cpaTop * 0.8)
  return { rsOpen, rsMax: revshareMax, cpaOpen, cpaMax: cpaTop }
}
