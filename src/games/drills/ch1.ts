import { pick, randInt } from '../../lib/random'
import { fmt, pct, q, type Drill } from './helpers'

/** Chapter 1: experimental asset markets, call auction, dealer quotes, P/E. */

/** `count` distinct integers between min and max. */
function distinctInts(count: number, min: number, max: number): number[] {
  const values = new Set<number>()
  while (values.size < count) values.add(randInt(min, max))
  return [...values]
}

export const ch1Drills: Drill[] = [
  // Experimental asset: expected dividend, then perpetuity benchmark
  () => {
    const H = pick([0.8, 1, 1.2, 1.5])
    const L = pick([0.2, 0.4, 0.5])
    const r = pick([0.05, 0.08, 0.1, 0.2])
    const D = (H + L) / 2
    return q(
      'ch1',
      'Experimental markets',
      `Actif risqué : dividende de $${fmt(H)} ou $${fmt(L)} avec probabilité ½ chacun, chaque période ; taux r = ${pct(r)}. Valeur fondamentale (perpétuité) ?`,
      D / r,
      `D = (H + L) / 2 = (${fmt(H)} + ${fmt(L)}) / 2 = ${fmt(D, 3)}. V = D / r = ${fmt(D, 3)} / ${fmt(r, 2)} = $${fmt(D / r)}. Ex. du cours : 0,70 / 0,10 = 7 ; si r double, la valeur est divisée par deux.`,
      { unit: '$' },
    )
  },
  // Declining fundamental value, no discounting
  () => {
    const n = pick([10, 12, 15])
    const d = pick([0.1, 0.16, 0.2, 0.25])
    const t = randInt(1, n)
    const v = d * (n + 1 - t)
    return q(
      'ch1',
      'Experimental markets',
      `${n} rounds, dividende espéré $${fmt(d)} par round, pas de remboursement final, pas d’actualisation. Valeur fondamentale au début du round ${t} ?`,
      v,
      `Il reste ${n + 1 - t} dividende(s) : V_t = ${fmt(d)} × (${n + 1} − ${t}) = $${fmt(v)}. La valeur baisse à chaque round, car un paiement futur disparaît.`,
      { unit: '$' },
    )
  },
  // Constant value with destruction risk (Ball and Holt)
  () => {
    const d = pick([1, 2])
    const k = pick([4, 5, 6, 8, 10])
    return q(
      'ch1',
      'Experimental markets',
      `Chaque action survivante paie $${d} par round, puis est détruite avec probabilité 1/${k}. Le remboursement final garde la valeur constante. Valeur fondamentale (neutre au risque) ?`,
      d * k,
      `V = ${d} + (1 − 1/${k}) × V ⇒ V = ${d} / (1/${k}) = $${d * k}. Ex. du cours (Ball et Holt) : 1 + 5/6 × 6 = 6. C’est une espérance, pas un paiement garanti.`,
      { unit: '$', decimals: 0, tolerance: 0 },
    )
  },
  // Call auction: executed quantity at a candidate price
  () => {
    const bids = distinctInts(3, 8, 14).sort((a, b) => b - a)
    const asks = distinctInts(3, 7, 13).sort((a, b) => a - b)
    const price = randInt(9, 12)
    const buyers = bids.filter((b) => b >= price).length
    const sellers = asks.filter((a) => a <= price).length
    const qty = Math.min(buyers, sellers)
    return q(
      'ch1',
      'Order book',
      `Enchère (call auction), 1 action par ordre. Achats limites : ${bids.join(', ')}. Ventes limites : ${asks.join(', ')}. Combien d’actions s’échangent au prix ${price} ?`,
      qty,
      `À ${price} : ${buyers} acheteur(s) acceptent (limite ≥ ${price}), ${sellers} vendeur(s) acceptent (limite ≤ ${price}). Quantité = min(${buyers}, ${sellers}) = ${qty}, toutes au même prix ${price}, même pour qui offrait plus.`,
      { decimals: 0, tolerance: 0 },
    )
  },
  // Dealer quotes
  () => {
    const bid = randInt(95, 120)
    const spread = pick([0.5, 1, 2])
    const ask = bid + spread
    const qty = pick([100, 500, 1000])
    const variant = pick(['sell', 'buy', 'roundtrip'] as const)
    if (variant === 'roundtrip') {
      return q(
        'ch1',
        'Dealers',
        `Dealer : bid ${bid}, ask ${fmt(ask)}. Il achète puis revend ${qty} actions sans que ses cotations bougent. Gain brut ?`,
        qty * spread,
        `Gain = quantité × spread = ${qty} × ${fmt(spread)} = ${fmt(qty * spread)}. Rien n’est garanti en réalité : risque d’inventaire et sélection adverse.`,
        { decimals: 0, tolerance: 0 },
      )
    }
    return q(
      'ch1',
      'Dealers',
      `Dealer : bid ${bid}, ask ${fmt(ask)}. Un client veut ${variant === 'sell' ? 'VENDRE' : 'ACHETER'} ${qty} actions tout de suite. Prix unitaire ?`,
      variant === 'sell' ? bid : ask,
      `Le client ${variant === 'sell' ? 'vend au bid : le dealer achète' : 'achète à l’ask : le dealer vend'}. Le spread rémunère l’immédiateté et le risque d’inventaire.`,
      { tolerance: 0 },
    )
  },
  // P/E when EPS changes
  () => {
    const pe = pick([10, 12, 15, 20])
    const factor = pick([0.5, 0.8, 1.25, 2])
    return q(
      'ch1',
      'Fundamental analysis',
      `P/E = ${pe}. Le cours ne bouge pas, l’EPS est multiplié par ${fmt(factor)}. Nouveau P/E ?`,
      pe / factor,
      `P/E = P / EPS : EPS × ${fmt(factor)} ⇒ P/E ÷ ${fmt(factor)} = ${fmt(pe / factor)}. Un P/E plus élevé ne rend pas l’entreprise plus attractive.`,
      { decimals: 1 },
    )
  },
]
