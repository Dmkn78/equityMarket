import { chance, randFloat } from '../../lib/random'
import { candle, type Candle, type Trend } from './model'

export type PatternId =
  | 'standard-bull'
  | 'standard-bear'
  | 'spinning-top'
  | 'long-legged-doji'
  | 'gravestone-doji'
  | 'dragonfly-doji'
  | 'hammer'
  | 'hanging-man'
  | 'inverted-hammer'
  | 'shooting-star'
  | 'marubozu-bull'
  | 'marubozu-bear'
  | 'shaven-top'
  | 'shaven-bottom'
  | 'bullish-engulfing'
  | 'bearish-engulfing'

export interface PatternDef {
  id: PatternId
  /** Name as used in the course. */
  name: string
  /** Trend that must precede the pattern for this name to apply. */
  context: Trend | 'any'
  /** Draws the pattern bar(s) starting from the previous close `p`, with `u` the typical bar size. */
  build: (p: number, u: number) => Candle[]
  /** Look-alikes used as distractors. */
  confusers: PatternId[]
  explanation: string
}

const r = randFloat
const side = () => (chance(0.5) ? 1 : -1)

/** Small real body near the top, long lower shadow (Hammer / Hanging Man geometry). */
function umbrella(p: number, u: number): Candle[] {
  const body = r(0.45, 0.65) * u
  const top = p + r(-0.1, 0.2) * u
  const bull = chance(0.5)
  return [candle(bull ? top - body : top, bull ? top : top - body, r(0, 0.05) * u, body * r(2.3, 3))]
}

/** Small real body near the bottom, long upper shadow (Inverted Hammer / Shooting Star geometry). */
function invertedUmbrella(p: number, u: number): Candle[] {
  const body = r(0.45, 0.65) * u
  const bottom = p + r(-0.2, 0.1) * u
  const bull = chance(0.5)
  return [candle(bull ? bottom : bottom + body, bull ? bottom + body : bottom, body * r(2.3, 3), r(0, 0.05) * u)]
}

export const PATTERNS: PatternDef[] = [
  {
    id: 'standard-bull',
    name: 'Standard (bullish)',
    context: 'any',
    build: (p, u) => {
      const o = p + r(-0.1, 0.1) * u
      return [candle(o, o + r(2.2, 2.8) * u, r(0.12, 0.25) * u, r(0.12, 0.25) * u)]
    },
    confusers: ['marubozu-bull', 'shaven-top', 'spinning-top'],
    explanation:
      'Standard pattern : long corps, petites mèches des deux côtés. Un camp a dominé la séance → plutôt continuation dans le sens de la bougie, pas un signal de retournement à lui seul. Vérifie la tendance et les niveaux.',
  },
  {
    id: 'standard-bear',
    name: 'Standard (bearish)',
    context: 'any',
    build: (p, u) => {
      const o = p + r(-0.1, 0.1) * u
      return [candle(o, o - r(2.2, 2.8) * u, r(0.12, 0.25) * u, r(0.12, 0.25) * u)]
    },
    confusers: ['marubozu-bear', 'shaven-bottom', 'spinning-top'],
    explanation:
      'Standard pattern baissier : long corps rouge, petites mèches des deux côtés. Les vendeurs ont dominé → continuation probable dans le sens de la bougie, pas un retournement en soi.',
  },
  {
    id: 'spinning-top',
    name: 'Spinning Top',
    context: 'any',
    build: (p, u) => {
      const body = r(0.25, 0.4) * u
      const o = p + r(-0.2, 0.2) * u
      return [candle(o, o + side() * body, r(1.1, 1.5) * u, r(1.1, 1.5) * u)]
    },
    confusers: ['long-legged-doji', 'hammer', 'standard-bull'],
    explanation:
      'Spinning Top : petit corps NON nul, longues mèches des deux côtés. Les deux camps ont testé les extrêmes, peu de conviction nette → pause / consolidation, alerte si tendance. Différence avec le Long-legged Doji : le corps n’est pas nul. Attendre une cassure d’un extrême avant de trader.',
  },
  {
    id: 'long-legged-doji',
    name: 'Long-legged Doji',
    context: 'any',
    build: (p, u) => {
      const o = p + r(-0.1, 0.1) * u
      return [candle(o, o, r(1.6, 2.2) * u, r(1.6, 2.2) * u)]
    },
    confusers: ['spinning-top', 'gravestone-doji', 'dragonfly-doji'],
    explanation:
      'Long-legged Doji : O = C (en croix), grandes mèches des deux côtés. Grosse indécision : la tendance peut faire une pause ou se retourner. Un Doji seul ne prouve pas un retournement : il faut une confirmation.',
  },
  {
    id: 'gravestone-doji',
    name: 'Gravestone Doji',
    context: 'up',
    build: (p, u) => {
      const o = p + r(0, 0.3) * u
      return [candle(o, o, r(2.4, 3.2) * u, 0)]
    },
    confusers: ['shooting-star', 'dragonfly-doji', 'long-legged-doji', 'inverted-hammer'],
    explanation:
      'Gravestone Doji : O = C = L, longue mèche haute (T inversé). Les acheteurs ont poussé, les vendeurs ont tout repris jusqu’au plus bas. Après une hausse (surtout sur résistance) = alerte baissière. Déclencheur short : cassure sous son plus bas.',
  },
  {
    id: 'dragonfly-doji',
    name: 'Dragonfly Doji',
    context: 'down',
    build: (p, u) => {
      const o = p - r(0, 0.3) * u
      return [candle(o, o, 0, r(2.4, 3.2) * u)]
    },
    confusers: ['hammer', 'hanging-man', 'gravestone-doji', 'long-legged-doji'],
    explanation:
      'Dragonfly Doji : O = C = H, longue mèche basse (forme de T). Les vendeurs ont poussé vers le bas, les acheteurs ont ramené le prix à l’ouverture. Après une baisse (sur support) = alerte haussière. Confirmation : clôture haussière au-dessus ; stop sous le plus bas. Différence avec le Hammer : corps nul.',
  },
  {
    id: 'hammer',
    name: 'Hammer',
    context: 'down',
    build: umbrella,
    confusers: ['hanging-man', 'dragonfly-doji', 'inverted-hammer', 'spinning-top'],
    explanation:
      'Hammer : petit corps en haut, mèche basse ≈ 2–3× le corps, peu ou pas de mèche haute, APRÈS UNE BAISSE. Forts achats depuis le bas → le support peut tenir. À confirmer (suite haussière / cassure de l’oblique baissière) ; le plus bas sert d’invalidation. Même forme après une hausse = Hanging Man.',
  },
  {
    id: 'hanging-man',
    name: 'Hanging Man',
    context: 'up',
    build: umbrella,
    confusers: ['hammer', 'dragonfly-doji', 'shooting-star', 'spinning-top'],
    explanation:
      'Hanging Man : même forme que le Hammer (petit corps en haut, mèche basse ≈ 2–3× le corps) mais APRÈS UNE HAUSSE. Le test violent vers le bas montre une faiblesse des acheteurs. Confirmation : clôture sous le support dans les 3 périodes suivantes ou cassure de l’oblique. La couleur du corps est secondaire.',
  },
  {
    id: 'inverted-hammer',
    name: 'Inverted Hammer',
    context: 'down',
    build: invertedUmbrella,
    confusers: ['shooting-star', 'gravestone-doji', 'hammer', 'spinning-top'],
    explanation:
      'Inverted Hammer : petit corps en bas, longue mèche haute, peu de mèche basse, APRÈS UNE BAISSE (sur support). Les acheteurs ont tenté un rallye sans tenir le haut : possible changement de demande. Ne pas acheter sans confirmation (clôture au-dessus). Même forme après une hausse = Shooting Star.',
  },
  {
    id: 'shooting-star',
    name: 'Shooting Star',
    context: 'up',
    build: invertedUmbrella,
    confusers: ['inverted-hammer', 'gravestone-doji', 'hanging-man', 'spinning-top'],
    explanation:
      'Shooting Star : petit corps en bas, longue mèche haute, APRÈS UNE HAUSSE (nouveau plus haut / résistance). Les acheteurs ont voulu prolonger, les vendeurs ont ramené le prix près de l’ouverture → alerte baissière. Confirmation : clôture sous la bougie. Même forme après une baisse = Inverted Hammer.',
  },
  {
    id: 'marubozu-bull',
    name: 'Bullish Marubozu',
    context: 'any',
    build: (p, u) => {
      const o = p + r(-0.1, 0.1) * u
      return [candle(o, o + r(2.4, 3) * u, 0, 0)]
    },
    confusers: ['standard-bull', 'shaven-top', 'shaven-bottom'],
    explanation:
      'Bullish Marubozu : aucune mèche, O = L et C = H. Conviction acheteuse maximale → continuation ou début de tendance, souvent après une news sur des graphiques courts.',
  },
  {
    id: 'marubozu-bear',
    name: 'Bearish Marubozu',
    context: 'any',
    build: (p, u) => {
      const o = p + r(-0.1, 0.1) * u
      return [candle(o, o - r(2.4, 3) * u, 0, 0)]
    },
    confusers: ['standard-bear', 'shaven-bottom', 'shaven-top'],
    explanation:
      'Bearish Marubozu : aucune mèche, O = H et C = L. Conviction vendeuse maximale. Le cours l’utilise comme setup de vente quand un rallye est rejeté sur une zone de résistance.',
  },
  {
    id: 'shaven-top',
    name: 'Shaven Top',
    context: 'any',
    build: (p, u) => {
      const o = p + r(-0.1, 0.1) * u
      // Either close = high (bullish body) or open = high (bearish body): only the top shadow is missing.
      return [candle(o, o + side() * r(1.4, 1.9) * u, 0, r(0.8, 1.2) * u)]
    },
    confusers: ['shaven-bottom', 'marubozu-bull', 'standard-bull', 'hanging-man'],
    explanation:
      'Shaven Top : pas de mèche haute, H = max(O, C), mais une vraie mèche basse. Clôture au plus haut = force acheteuse ; si c’est l’ouverture qui est au plus haut, le corps est baissier : lis toujours les 4 prix, pas seulement la forme. Plutôt continuation.',
  },
  {
    id: 'shaven-bottom',
    name: 'Shaven Bottom',
    context: 'any',
    build: (p, u) => {
      const o = p + r(-0.1, 0.1) * u
      return [candle(o, o + side() * r(1.4, 1.9) * u, r(0.8, 1.2) * u, 0)]
    },
    confusers: ['shaven-top', 'marubozu-bear', 'standard-bear', 'inverted-hammer'],
    explanation:
      'Shaven Bottom : pas de mèche basse, L = min(O, C), mais une vraie mèche haute. Clôture au plus bas = force vendeuse ; ouverture au plus bas = corps haussier. Plutôt continuation, à lire avec le contexte.',
  },
  {
    id: 'bullish-engulfing',
    name: 'Bullish Engulfing',
    context: 'down',
    build: (p, u) => {
      const o1 = p + r(0, 0.15) * u
      const c1 = o1 - r(0.7, 1) * u
      const o2 = c1 - r(0.1, 0.25) * u
      const c2 = o1 + r(0.3, 0.6) * u
      return [candle(o1, c1, r(0.1, 0.25) * u, r(0.1, 0.25) * u), candle(o2, c2, r(0.1, 0.2) * u, r(0.1, 0.2) * u)]
    },
    confusers: ['bearish-engulfing', 'hammer', 'standard-bull'],
    explanation:
      'Bullish Engulfing : 2 bougies de sens opposé, le CORPS de la 2ᵉ (verte) couvre tout le corps de la 1ʳᵉ (rouge) : O2 ≤ C1 et C2 ≥ O1. Les mèches n’ont pas besoin d’être englobées. Contexte : baisse ou pullback, support. Les vendeurs ont été submergés par les acheteurs.',
  },
  {
    id: 'bearish-engulfing',
    name: 'Bearish Engulfing',
    context: 'up',
    build: (p, u) => {
      const o1 = p - r(0, 0.15) * u
      const c1 = o1 + r(0.7, 1) * u
      const o2 = c1 + r(0.1, 0.25) * u
      const c2 = o1 - r(0.3, 0.6) * u
      return [candle(o1, c1, r(0.1, 0.25) * u, r(0.1, 0.25) * u), candle(o2, c2, r(0.1, 0.2) * u, r(0.1, 0.2) * u)]
    },
    confusers: ['bullish-engulfing', 'shooting-star', 'standard-bear'],
    explanation:
      'Bearish Engulfing : le corps rouge de la 2ᵉ bougie couvre tout le corps vert de la 1ʳᵉ : O2 ≥ C1 et C2 ≤ O1. Contexte : hausse ou rallye, résistance. Les acheteurs ont été submergés par les vendeurs.',
  },
]

export const PATTERN_BY_ID = Object.fromEntries(PATTERNS.map((p) => [p.id, p])) as Record<PatternId, PatternDef>
