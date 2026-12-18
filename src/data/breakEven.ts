import { roundMoney } from './money'

/** Player value needed = (CPA + fee / FTDs) / (1 − RevShare). Fee is 0 when the deal has none. */
export function valueNeeded(cpa: number, monthlyFee: number, ftds: number, revsharePct: number) {
  if (ftds <= 0) return null
  const keep = 1 - revsharePct / 100
  if (keep <= 0) return null
  const cost = cpa + monthlyFee / ftds
  return roundMoney(cost / keep)
}

export function costPerPlayer(cpa: number, monthlyFee: number, ftds: number) {
  if (ftds <= 0) return null
  return roundMoney(cpa + monthlyFee / ftds)
}

/** FTDs needed to cover a monthly fee. Null when net value per player is zero or negative.
 * The count is rounded up so the fee is actually covered (4,000 / 90 = 44.4, so 45).
 */
export function breakEvenFtds(playerValue: number, cpa: number, monthlyFee: number, revsharePct: number) {
  const net = playerValue - (playerValue * revsharePct) / 100 - cpa
  if (net <= 0 || monthlyFee <= 0) return null
  const exact = monthlyFee / net
  return { exact, ftds: Math.ceil(exact - 1e-9) }
}

export function explainSum(currency: string, cpa: number, fee: number, ftds: number, revsharePct: number) {
  const cost = cpa + fee / ftds
  const keep = 1 - revsharePct / 100
  const needed = valueNeeded(cpa, fee, ftds, revsharePct)
  const costText = fee
    ? `${currency} ${cpa.toLocaleString('en-GB')} CPA + ${currency} ${fee.toLocaleString('en-GB')} ÷ ${ftds} FTDs = ${currency} ${roundMoney(cost).toLocaleString('en-GB')} per player`
    : `${currency} ${cpa.toLocaleString('en-GB')} CPA`
  return `${costText}; ÷ ${keep} (brand keeps ${Math.round(keep * 100)}% after ${revsharePct}% RevShare) = ${currency} ${needed?.toLocaleString('en-GB')} needed per player.`
}
