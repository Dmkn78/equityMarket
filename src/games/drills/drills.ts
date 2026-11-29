import type { ChapterId } from '../../content/types'
import { formatNumber as fmt } from '../../lib/answers'
import { pick, randInt, randStep, round } from '../../lib/random'
import type { NumericQuestion } from '../engine/question'

/**
 * Procedurally generated calculation drills, built only on the formulas of the course
 * (chapter 4 stops before CAPM). Every call returns fresh numbers.
 */

type Drill = () => NumericQuestion

let serial = 0

function q(
  chapter: ChapterId,
  topic: string,
  prompt: string,
  answer: number,
  explanation: string,
  options: { unit?: string; decimals?: number; tolerance?: number } = {},
): NumericQuestion {
  const decimals = options.decimals ?? 2
  return {
    type: 'numeric',
    key: `drill-${serial++}`,
    chapter,
    topic,
    prompt,
    answer: round(answer, decimals),
    unit: options.unit,
    decimals,
    tolerance: options.tolerance ?? Math.max(Math.abs(answer) * 0.01, 10 ** -decimals),
    explanation,
  }
}

const pct = (x: number) => `${fmt(x * 100)} %`

// ───────────────────────────── Chapter 2 ─────────────────────────────

const ch2Drills: Drill[] = [
  // Leverage and ROE (no tax)
  () => {
    const E = pick([30, 40, 50, 60])
    const D = 100 - E
    const rD = pick([0.04, 0.05, 0.06, 0.07])
    const ebit = randInt(2, 15)
    const interest = rD * D
    const roe = ((ebit - interest) / E) * 100
    return q(
      'ch2',
      'Leverage',
      `Actif = 100, dette D = ${D} à ${pct(rD)}, equity E = ${E}, EBIT = ${ebit}. Pas d’impôt. ROE ?`,
      roe,
      `Intérêts = ${pct(rD)} × ${D} = ${fmt(interest)}. ROE = (EBIT − intérêts) / E = (${ebit} − ${fmt(interest)}) / ${E} = ${fmt(roe)} %.\nLecture : ROE = rA + (rA − rD)·D/E avec rA = ${ebit} %. Si rA < rD, la dette fait baisser le ROE.`,
      { unit: '%' },
    )
  },
  // Rights issue: TERP and value of a right
  () => {
    const k = pick([2, 3, 4, 5])
    const P = randStep(4, 20, 0.5)
    const S = round(P * (1 - pick([0.15, 0.2, 0.25, 0.3])), 2)
    const terp = (k * P + S) / (k + 1)
    const variant = pick(['terp', 'right-new', 'right-old'] as const)
    const setup = `Rights issue : 1 action nouvelle pour ${k} anciennes, prix actuel $${fmt(P)}, prix de souscription $${fmt(S)}.`
    const base = `TERP = (${k} × ${fmt(P)} + 1 × ${fmt(S)}) / ${k + 1} = $${fmt(terp)}.`
    if (variant === 'terp') return q('ch2', 'Rights issue', `${setup} TERP (theoretical ex-rights price) ?`, terp, base, { unit: '$' })
    if (variant === 'right-new')
      return q('ch2', 'Rights issue', `${setup} Valeur du droit attaché à UNE action nouvelle ?`, terp - S, `${base} Droit sur 1 action nouvelle = TERP − souscription = ${fmt(terp)} − ${fmt(S)} = $${fmt(terp - S)}. Pas P − S : l’émission change le nombre d’actions.`, { unit: '$' })
    return q('ch2', 'Rights issue', `${setup} Valeur du droit détenu par UNE action ancienne ?`, (terp - S) / k, `${base} Droit par action nouvelle = ${fmt(terp - S)} ; une action ancienne en porte 1/${k} → $${fmt((terp - S) / k)}.`, { unit: '$', decimals: 3 })
  },
  // Expected portfolio return
  () => {
    const wA = pick([0.5, 0.6, 0.7, 0.8])
    const muA = randInt(6, 20)
    const muB = randInt(6, 25)
    const er = wA * muA + (1 - wA) * muB
    return q('ch2', 'Portfolio theory', `Portefeuille : ${wA * 100} % en A (E[R] = ${muA} %), ${round((1 - wA) * 100)} % en B (E[R] = ${muB} %). Rendement espéré ?`, er, `E[Rp] = wA·μA + wB·μB = ${wA} × ${muA} + ${round(1 - wA, 2)} × ${muB} = ${fmt(er)} %. Le rendement, lui, est bien une moyenne pondérée.`, { unit: '%' })
  },
  // Two-asset portfolio volatility
  () => {
    const wA = pick([0.5, 0.6, 0.7])
    const wB = round(1 - wA, 2)
    const sA = randInt(15, 35)
    const sB = randInt(20, 40)
    const rho = pick([-1, -0.5, 0, 0.4, 0.8, 1])
    const a = (wA * sA) ** 2
    const b = (wB * sB) ** 2
    const cross = 2 * wA * wB * sA * sB * rho
    const vol = Math.sqrt(a + b + cross)
    return q(
      'ch2',
      'Portfolio theory',
      `wA = ${wA}, σA = ${sA} % ; wB = ${wB}, σB = ${sB} % ; corrélation ρ = ${rho}. Volatilité du portefeuille σp ?`,
      vol,
      `σp² = (wAσA)² + (wBσB)² + 2·wA·wB·σA·σB·ρ = ${fmt(a)} + ${fmt(b)} + ${fmt(cross)} = ${fmt(a + b + cross)} → σp = ${fmt(vol)} %.\nMoyenne pondérée des volatilités = ${fmt(wA * sA + wB * sB)} % : on ne l’obtient que si ρ = 1. Plus ρ est faible, plus la diversification réduit le risque.`,
      { unit: '%' },
    )
  },
  // IPO proceeds: primary vs secondary shares
  () => {
    const n = randInt(2, 8)
    const m = randInt(1, 6)
    const P = randInt(10, 40)
    const variant = pick(['issuer', 'sellers', 'gross'] as const)
    const setup = `IPO : ${n} m d’actions nouvelles + ${m} m d’actions existantes vendues, au prix de $${P}.`
    const lines = `Brut = (${n} + ${m}) × ${P} = $${(n + m) * P} m. Émetteur (actions nouvelles) = ${n} × ${P} = $${n * P} m. Actionnaires vendeurs = ${m} × ${P} = $${m * P} m (avant frais).`
    if (variant === 'issuer') return q('ch2', 'IPO', `${setup} Combien la SOCIÉTÉ encaisse-t-elle (en $ m) ?`, n * P, lines, { unit: '$ m', decimals: 0, tolerance: 0 })
    if (variant === 'sellers') return q('ch2', 'IPO', `${setup} Combien vont aux actionnaires VENDEURS (en $ m) ?`, m * P, lines, { unit: '$ m', decimals: 0, tolerance: 0 })
    return q('ch2', 'IPO', `${setup} Taille brute de l’opération (en $ m) ?`, (n + m) * P, lines, { unit: '$ m', decimals: 0, tolerance: 0 })
  },
  // Short sale P&L
  () => {
    const qty = pick([100, 200, 300, 500])
    const sell = randInt(30, 80)
    const buy = sell + pick([-12, -8, -5, -3, 4, 7, 10])
    const pnl = qty * (sell - buy)
    return q('ch2', 'Stock lending', `Vente à découvert de ${qty} actions empruntées à $${sell}, rachat à $${buy}. P&L avant frais d’emprunt ?`, pnl, `Π = q × (P vente − P rachat) = ${qty} × (${sell} − ${buy}) = $${fmt(pnl)}. ${pnl < 0 ? 'Le prix a monté : perte (potentiellement illimitée).' : 'Le prix a baissé : gain.'}`, { unit: '$', decimals: 0, tolerance: 0 })
  },
  // Market capitalisation: outstanding, not authorised
  () => {
    const out = randInt(2, 9)
    const auth = out * 2
    const P = randInt(10, 60)
    return q('ch2', 'Common stock', `${auth} m d’actions autorisées, ${out} m en circulation, cours $${P}. Capitalisation (en $ m) ?`, out * P, `Capitalisation = actions EN CIRCULATION × prix = ${out} × ${P} = $${out * P} m. Les actions autorisées non émises ne comptent pas.`, { unit: '$ m', decimals: 0, tolerance: 0 })
  },
  // Active weight
  () => {
    const bench = pick([20, 30, 40, 50])
    const port = bench + pick([-15, -10, -5, 5, 10, 15])
    return q('ch2', 'Investment styles', `Poids d’un pays : ${port} % dans le fonds, ${bench} % dans le benchmark. Poids actif (en points de %, signe compris) ?`, port - bench, `Poids actif = ${port} − ${bench} = ${port - bench} points (${port > bench ? 'surpondération' : 'sous-pondération'}). Ce sont des points de pourcentage, pas un écart relatif.`, { unit: 'pp', decimals: 0, tolerance: 0 })
  },
]

// ───────────────────────────── Chapter 3 ─────────────────────────────

const ch3Drills: Drill[] = [
  () => {
    const o = randInt(95, 105)
    const c = o + pick([-5, -4, -3, -2, 2, 3, 4, 5])
    const h = Math.max(o, c) + randInt(0, 5)
    const l = Math.min(o, c) - randInt(0, 5)
    const variant = pick(['body', 'upper', 'lower', 'range'] as const)
    const values = { body: Math.abs(c - o), upper: h - Math.max(o, c), lower: Math.min(o, c) - l, range: h - l }
    const label = { body: 'Taille du corps réel', upper: 'Mèche haute', lower: 'Mèche basse', range: 'Range total (H − L)' }[variant]
    return q(
      'ch3',
      'Candlesticks',
      `O = ${o}, H = ${h}, L = ${l}, C = ${c}. ${label} ?`,
      values[variant],
      `Corps = |C − O| = ${values.body} (${c > o ? 'haussier' : 'baissier'}). Mèche haute = H − max(O, C) = ${values.upper}. Mèche basse = min(O, C) − L = ${values.lower}. Range = H − L = ${values.range}.`,
      { decimals: 0, tolerance: 0 },
    )
  },
  () => {
    const budget = pick([100, 200, 250, 500, 1000])
    const entry = randInt(40, 120)
    const dist = pick([2, 2.5, 4, 5, 8, 10])
    const long = Math.random() < 0.5
    const stop = long ? entry - dist : entry + dist
    const vpp = pick([1, 2, 5])
    const units = Math.floor(budget / (dist * vpp))
    return q(
      'ch3',
      'Entry & exit',
      `${long ? 'Long' : 'Short'} : budget de risque ${budget}, entrée ${entry}, stop ${stop}, valeur du point ${vpp}. Nombre max d’unités ?`,
      units,
      `Unités ≤ budget / (|entrée − stop| × valeur du point) = ${budget} / (${dist} × ${vpp}) = ${fmt(budget / (dist * vpp))} → ${units}. Stop deux fois plus loin = position deux fois plus petite. Un stop n’est pas un prix d’exécution garanti (gaps).`,
      { decimals: 0, tolerance: 0 },
    )
  },
]

// ───────────────────────────── Chapter 4 (before CAPM) ─────────────────────────────

const ch4Drills: Drill[] = [
  () => {
    const ebit = randInt(50, 400)
    const da = randInt(10, 120)
    return q('ch4', 'EBIT & EBITDA', `EBIT = ${ebit}, D&A = ${da}. EBITDA ?`, ebit + da, `EBITDA = EBIT + D&A = ${ebit} + ${da} = ${ebit + da}. On rajoute une charge comptable (pas un décaissement) : EBITDA ignore le capex nécessaire.`, { decimals: 0, tolerance: 0 })
  },
  () => {
    const gross = randInt(300, 900)
    const sga = randInt(100, gross - 50)
    return q('ch4', 'Income statement', `Marge brute = ${gross}, SG&A = ${sga}. Résultat opérationnel ?`, gross - sga, `Operating profit (EBIT) = marge brute − SG&A = ${gross} − ${sga} = ${gross - sga}.`, { decimals: 0, tolerance: 0 })
  },
  () => {
    const ni = randInt(200, 1500)
    const shares = randInt(100, 600)
    return q('ch4', 'EPS', `Résultat net (part des actionnaires ordinaires) = $${ni} m, nombre moyen pondéré d’actions = ${shares} m. EPS ?`, ni / shares, `EPS = résultat net / nombre moyen pondéré d’actions = ${ni} / ${shares} = $${fmt(ni / shares)}. Émettre des actions à résultat constant fait baisser l’EPS.`, { unit: '$' })
  },
  () => {
    const eps = randStep(1, 8, 0.25)
    const dps = round(eps * pick([0.2, 0.3, 0.4, 0.5, 0.6]), 2)
    const variant = pick(['payout', 'cover'] as const)
    if (variant === 'payout')
      return q('ch4', 'Dividend policy', `EPS = $${fmt(eps)}, DPS = $${fmt(dps)}. Payout ratio ?`, (dps / eps) * 100, `Payout = DPS / EPS = ${fmt(dps)} / ${fmt(eps)} = ${fmt((dps / eps) * 100)} %. Rétention = 1 − payout.`, { unit: '%' })
    return q('ch4', 'Dividend policy', `EPS = $${fmt(eps)}, DPS = $${fmt(dps)}. Dividend cover (en fois) ?`, eps / dps, `Cover = EPS / DPS = ${fmt(eps)} / ${fmt(dps)} = ${fmt(eps / dps)} fois (l’inverse du payout).`, { unit: '×' })
  },
  () => {
    const cl = randInt(100, 400)
    const ca = round(cl * randStep(0.6, 2.2, 0.1), 0)
    const inv = round(ca * randStep(0.2, 0.6, 0.05), 0)
    const variant = pick(['current', 'quick', 'wc'] as const)
    const all = `CR = CA / CL = ${fmt(ca / cl)} ; QR = (CA − stocks) / CL = ${fmt((ca - inv) / cl)} ; BFR comptable WC = CA − CL = ${ca - cl}.`
    if (variant === 'current') return q('ch4', 'Liquidity ratios', `Actif courant = ${ca}, dont stocks = ${inv} ; passif courant = ${cl}. Current ratio ?`, ca / cl, all, { unit: '×' })
    if (variant === 'quick') return q('ch4', 'Liquidity ratios', `Actif courant = ${ca}, dont stocks = ${inv} ; passif courant = ${cl}. Quick ratio ?`, (ca - inv) / cl, `${all} Le quick ratio exclut les stocks, plus lents à vendre.`, { unit: '×' })
    return q('ch4', 'Liquidity ratios', `Actif courant = ${ca}, passif courant = ${cl}. Working capital (CA − CL) ?`, ca - cl, `${all} Un CR < 1 n’est pas forcément un problème (ex. supermarché : rotation rapide, crédit fournisseurs).`, { decimals: 0, tolerance: 0 })
  },
  () => {
    const margin = pick([1, 2, 3, 4, 5, 8, 10])
    const turnover = pick([0.5, 0.8, 1, 1.5, 2, 3, 4])
    return q('ch4', 'Profitability ratios', `Marge nette = ${margin} %, rotation de l’actif (ventes / actif total) = ${turnover}. ROTA ?`, margin * turnover, `ROTA = marge × rotation = ${margin} % × ${turnover} = ${fmt(margin * turnover)} %. Une marge faible peut cohabiter avec une forte efficacité de l’actif.`, { unit: '%' })
  },
  () => {
    const cover = pick([1.3, 1.5, 2, 2.5, 3, 4])
    const drop = pick([0.2, 0.25, 0.3, 0.4, 0.5])
    const newCover = cover * (1 - drop)
    return q('ch4', 'Leverage ratios', `Interest cover = ${cover}. L’EBIT baisse de ${drop * 100} %, intérêts inchangés. Nouvel interest cover ?`, newCover, `IC = EBIT / intérêts. EBIT × ${round(1 - drop, 2)} → IC = ${cover} × ${round(1 - drop, 2)} = ${fmt(newCover)}. ${newCover < 1 ? 'Sous 1 : l’EBIT ne couvre plus les intérêts.' : 'Le coussin se réduit : la charge d’intérêts, elle, ne baisse pas.'}`)
  },
  () => {
    const eps = randStep(1, 10, 0.5)
    const pe = randInt(8, 30)
    const price = eps * pe
    const variant = pick(['pe', 'value'] as const)
    if (variant === 'pe') return q('ch4', 'Valuation multiples', `Cours = $${fmt(price)}, EPS = $${fmt(eps)}. P/E ?`, pe, `P/E = cours / EPS = ${fmt(price)} / ${fmt(eps)} = ${pe}. Un P/E élevé n’est pas « cher » en soi : il faut comparer croissance, risque, qualité des résultats.`, { unit: '×', decimals: 1 })
    return q('ch4', 'Valuation multiples', `EPS prévu = $${fmt(eps)}, P/E forward des comparables = ${pe}. Valeur estimée par action ?`, price, `Valeur = EPS × multiple des pairs = ${fmt(eps)} × ${pe} = $${fmt(price)}. Si tout le secteur est surévalué, la méthode reproduit l’erreur.`, { unit: '$' })
  },
  () => {
    const ebitda = randInt(20, 150)
    const multiple = pick([5, 6, 7, 8, 9, 10, 12])
    const debt = randInt(20, 300)
    const fv = ebitda * multiple
    return q('ch4', 'Valuation multiples', `EBITDA estimé = ${ebitda}, multiple FV/EBITDA des pairs = ${multiple}, dette (valeur de marché) = ${debt}. Valeur des FONDS PROPRES ?`, fv - debt, `FV = EBITDA × multiple = ${ebitda} × ${multiple} = ${fv}. Equity = FV − dette = ${fv} − ${debt} = ${fv - debt}. Piège : ne pas s’arrêter à la valeur de la firme.`, { decimals: 0, tolerance: 0 })
  },
  () => {
    const repl = randInt(100, 500)
    const q0 = pick([0.6, 0.8, 0.9, 1.2, 1.5, 2])
    const mv = round(repl * q0, 0)
    const value = mv / repl
    return q('ch4', "Tobin's q", `Valeur de marché (dette + equity) = ${mv}, coût de remplacement des actifs = ${repl}. Tobin’s q ?`, value, `q = valeur de marché / coût de remplacement = ${mv} / ${repl} = ${fmt(value)}. ${value > 1 ? 'q > 1 : investir / créer ces actifs crée de la valeur (incitation à entrer).' : value < 1 ? 'q < 1 : moins cher d’acheter la firme que de reconstruire ses actifs.' : 'q = 1 : équilibre.'} Le seuil est 1, pas 0.`)
  },
  () => {
    const d0 = randStep(1, 6, 0.5)
    const g = pick([0.02, 0.03, 0.04, 0.05, 0.06, 0.08])
    const r = g + pick([0.03, 0.04, 0.05, 0.06])
    const d1 = d0 * (1 + g)
    const value = d1 / (r - g)
    return q('ch4', 'Gordon model', `Dernier dividende d0 = $${fmt(d0)}, croissance g = ${pct(g)} à l’infini, rendement exigé re = ${pct(r)}. Valeur de l’action (Gordon) ?`, value, `d1 = d0 × (1 + g) = ${fmt(d0)} × ${fmt(1 + g, 2)} = ${fmt(d1, 3)}. S0 = d1 / (re − g) = ${fmt(d1, 3)} / ${fmt(r - g, 2)} = $${fmt(value)}. Piège classique : utiliser d0 au lieu de d1. Valide seulement si re > g.`, { unit: '$' })
  },
  () => {
    const d1 = randStep(1, 6, 0.2)
    const price = randInt(30, 150)
    const g = pick([0.02, 0.03, 0.04, 0.05, 0.06, 0.08])
    const implied = d1 / price + g
    return q('ch4', 'Gordon model', `Cours = $${price}, dividende attendu d1 = $${fmt(d1)}, croissance g = ${pct(g)}. Rendement implicite ?`, implied * 100, `r implicite = d1 / P + g = ${fmt(d1)} / ${price} + ${pct(g)} = ${fmt(implied * 100)} %. Rendement du dividende + croissance.`, { unit: '%' })
  },
  () => {
    const b = pick([0.3, 0.4, 0.5, 0.6, 0.7])
    const g = pick([0.03, 0.04, 0.05, 0.06, 0.08])
    const r = g + pick([0.03, 0.04, 0.05])
    return q('ch4', 'P/E and payout', `Payout b = ${b * 100} %, rendement exigé ${pct(r)}, croissance ${pct(g)}. P/E forward (P0 / e1) ?`, b / (r - g), `Avec d1 = b·e1 dans Gordon : P0 / e1 = b / (re − g) = ${b} / ${fmt(r - g, 2)} = ${fmt(b / (r - g))}. Ex. du cours : 0,5 / 0,04 = 12,5.`, { unit: '×' })
  },
  () => {
    const b = pick([0.2, 0.3, 0.4, 0.5, 0.6])
    const R = pick([0.08, 0.1, 0.12, 0.15, 0.2])
    const g = (1 - b) * R
    return q('ch4', 'P/E and payout', `Payout b = ${b * 100} %, rentabilité des fonds réinvestis R = ${pct(R)}. Croissance soutenable g ?`, g * 100, `g = (1 − b) × R = ${round(1 - b, 2)} × ${pct(R)} = ${fmt(g * 100)} %. Réinvestir plus ne crée de valeur que si R > re.`, { unit: '%' })
  },
  () => {
    const cf = randStep(2, 10, 0.5)
    const r = pick([0.04, 0.05, 0.06, 0.08, 0.1])
    return q('ch4', 'Present value', `Perpétuité : flux de $${fmt(cf)} par an, taux exigé ${pct(r)}. Valeur actuelle ?`, cf / r, `PV = CF / r = ${fmt(cf)} / ${fmt(r, 2)} = $${fmt(cf / r)}. Ex. du cours : coupon 4, taux 5 % → 80.`, { unit: '$' })
  },
  () => {
    const s0 = randInt(50, 150)
    const div = randStep(1, 8, 0.5)
    const s1 = s0 + randInt(-10, 25)
    const r = pick([0.08, 0.1, 0.12, 0.15, 0.2])
    const fair = (div + s1) / (1 + r)
    return q('ch4', 'Present value', `Dans un an : dividende $${fmt(div)} et prix de revente attendu $${s1}. Rendement exigé ${pct(r)}. Juste valeur aujourd’hui ?`, fair, `S0 = (D1 + S1) / (1 + r) = (${fmt(div)} + ${s1}) / ${fmt(1 + r, 2)} = $${fmt(fair)}. Si r monte, la valeur baisse pour les mêmes flux futurs.`, { unit: '$' })
  },
  () => {
    const d0 = pick([2, 3, 4, 5])
    const g1 = pick([0.08, 0.1, 0.12])
    const n = pick([3, 4, 5])
    const g2 = pick([0.03, 0.04, 0.05, 0.06])
    const r = pick([0.1, 0.11, 0.12])
    let pvDivs = 0
    let d = d0
    for (let t = 1; t <= n; t++) {
      d = d * (1 + g1)
      pvDivs += d / (1 + r) ** t
    }
    const tv = (d * (1 + g2)) / (r - g2)
    const pvTv = tv / (1 + r) ** n
    const value = pvDivs + pvTv
    return q(
      'ch4',
      'Two-stage DDM',
      `DDM 2 étapes : d0 = $${d0}, croissance ${pct(g1)} pendant ${n} ans puis ${pct(g2)} à l’infini, re = ${pct(r)}. Valeur ? (calculatrice autorisée)`,
      value,
      `1) Dividendes années 1 à ${n} actualisés : ${fmt(pvDivs)}.\n2) Valeur terminale en fin d’année ${n} : d${n + 1} / (re − g2) = ${fmt(d * (1 + g2), 3)} / ${fmt(r - g2, 2)} = ${fmt(tv)}, actualisée sur ${n} ans : ${fmt(pvTv)}.\nTotal = $${fmt(value)}. Une grosse part de la valeur vient souvent de la valeur terminale.`,
      { unit: '$' },
    )
  },
]

const DRILLS: Record<ChapterId, Drill[]> = { ch2: ch2Drills, ch3: ch3Drills, ch4: ch4Drills }

/** A random drill from the selected chapters (chapter 3 has fewer formulas, so it is picked less often). */
export function drillQuestion(chapters: readonly ChapterId[]): NumericQuestion {
  const pool = chapters.flatMap((c) => DRILLS[c])
  return pick(pool)()
}
