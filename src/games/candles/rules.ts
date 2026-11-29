import { bodySize, fullRange, lowerShadow, upperShadow, type Candle, type Trend } from './model'

/** A single check shown to the player (✓ / ✗) when they validate a drawing. */
export interface Rule {
  label: string
  test: (k: Candle) => boolean
}

export interface BuildTarget {
  name: string
  /** Trend drawn faded before the candle: the same shape gets a different name in a different context. */
  context?: Trend
  brief: string
  rules: Rule[]
  /** A valid example used by "Montre-moi". */
  example: Candle
}

// Thresholds are expressed as shares of the full range H − L.
const share = (value: number, k: Candle) => value / Math.max(fullRange(k), 1e-9)

const bigEnough: Rule = { label: 'Bougie assez grande (H − L ≥ 4)', test: (k) => fullRange(k) >= 4 }
const dojiBody: Rule = { label: 'Doji : O = C (corps ≤ 5 % du range)', test: (k) => share(bodySize(k), k) <= 0.05 }
const smallRealBody: Rule = {
  label: 'Petit corps réel, non nul (5 % à 35 % du range)',
  test: (k) => share(bodySize(k), k) > 0.05 && share(bodySize(k), k) <= 0.35,
}
const noUpper: Rule = { label: 'Pas de mèche haute (H = max(O, C))', test: (k) => share(upperShadow(k), k) <= 0.02 }
const noLower: Rule = { label: 'Pas de mèche basse (L = min(O, C))', test: (k) => share(lowerShadow(k), k) <= 0.02 }
const littleUpper: Rule = { label: 'Peu ou pas de mèche haute (≤ 10 % du range)', test: (k) => share(upperShadow(k), k) <= 0.1 }
const littleLower: Rule = { label: 'Peu ou pas de mèche basse (≤ 10 % du range)', test: (k) => share(lowerShadow(k), k) <= 0.1 }
const longLowerVsBody: Rule = { label: 'Mèche basse ≥ 2 × le corps', test: (k) => lowerShadow(k) >= 2 * bodySize(k) }
const longUpperVsBody: Rule = { label: 'Mèche haute ≥ 2 × le corps', test: (k) => upperShadow(k) >= 2 * bodySize(k) }
const bullish: Rule = { label: 'Corps haussier (C > O)', test: (k) => k.c > k.o }
const bearish: Rule = { label: 'Corps baissier (C < O)', test: (k) => k.c < k.o }

export const BUILD_TARGETS: BuildTarget[] = [
  {
    name: 'Hammer',
    context: 'down',
    brief: 'Après cette baisse, dessine un Hammer.',
    rules: [bigEnough, smallRealBody, longLowerVsBody, littleUpper],
    example: { o: 99, c: 100, h: 100, l: 95.5 },
  },
  {
    name: 'Hanging Man',
    context: 'up',
    brief: 'Après cette hausse, dessine un Hanging Man (indice : même forme qu’un Hammer).',
    rules: [bigEnough, smallRealBody, longLowerVsBody, littleUpper],
    example: { o: 100, c: 99, h: 100, l: 95.5 },
  },
  {
    name: 'Shooting Star',
    context: 'up',
    brief: 'Après cette hausse, dessine un Shooting Star.',
    rules: [bigEnough, smallRealBody, longUpperVsBody, littleLower],
    example: { o: 100, c: 99, h: 103.5, l: 99 },
  },
  {
    name: 'Inverted Hammer',
    context: 'down',
    brief: 'Après cette baisse, dessine un Inverted Hammer.',
    rules: [bigEnough, smallRealBody, longUpperVsBody, littleLower],
    example: { o: 99, c: 100, h: 103.5, l: 99 },
  },
  {
    name: 'Gravestone Doji',
    context: 'up',
    brief: 'Dessine un Gravestone Doji (O = C = L).',
    rules: [bigEnough, dojiBody, { ...noLower, label: 'O = C = L : pas de mèche basse' }],
    example: { o: 98, c: 98, h: 103, l: 98 },
  },
  {
    name: 'Dragonfly Doji',
    context: 'down',
    brief: 'Dessine un Dragonfly Doji (O = C = H).',
    rules: [bigEnough, dojiBody, { ...noUpper, label: 'O = C = H : pas de mèche haute' }],
    example: { o: 102, c: 102, h: 102, l: 97 },
  },
  {
    name: 'Long-legged Doji',
    brief: 'Dessine un Long-legged Doji.',
    rules: [
      bigEnough,
      dojiBody,
      { label: 'Longue mèche haute (≥ 25 % du range)', test: (k) => share(upperShadow(k), k) >= 0.25 },
      { label: 'Longue mèche basse (≥ 25 % du range)', test: (k) => share(lowerShadow(k), k) >= 0.25 },
    ],
    example: { o: 100, c: 100, h: 103, l: 97 },
  },
  {
    name: 'Spinning Top',
    brief: 'Dessine un Spinning Top.',
    rules: [
      bigEnough,
      { label: 'Petit corps non nul (5 % à 30 % du range)', test: (k) => share(bodySize(k), k) > 0.05 && share(bodySize(k), k) <= 0.3 },
      { label: 'Mèche haute plus longue que le corps', test: (k) => upperShadow(k) > bodySize(k) },
      { label: 'Mèche basse plus longue que le corps', test: (k) => lowerShadow(k) > bodySize(k) },
    ],
    example: { o: 99.5, c: 100.5, h: 103, l: 97 },
  },
  {
    name: 'Bullish Marubozu',
    brief: 'Dessine un Bullish Marubozu.',
    rules: [bigEnough, bullish, { ...noLower, label: 'O = L (pas de mèche basse)' }, { ...noUpper, label: 'C = H (pas de mèche haute)' }],
    example: { o: 97, c: 103, h: 103, l: 97 },
  },
  {
    name: 'Bearish Marubozu',
    brief: 'Dessine un Bearish Marubozu.',
    rules: [bigEnough, bearish, { ...noUpper, label: 'O = H (pas de mèche haute)' }, { ...noLower, label: 'C = L (pas de mèche basse)' }],
    example: { o: 103, c: 97, h: 103, l: 97 },
  },
  {
    name: 'Shaven Top (haussière)',
    brief: 'Dessine un Shaven Top haussier : clôture au plus haut, avec une mèche basse.',
    rules: [
      bigEnough,
      bullish,
      { ...noUpper, label: 'C = H (pas de mèche haute)' },
      { label: 'Une vraie mèche basse (≥ 15 % du range)', test: (k) => share(lowerShadow(k), k) >= 0.15 },
    ],
    example: { o: 99, c: 103, h: 103, l: 97 },
  },
  {
    name: 'Standard (bullish)',
    brief: 'Dessine un Standard pattern haussier : long corps, petites mèches des deux côtés.',
    rules: [
      bigEnough,
      bullish,
      { label: 'Long corps (≥ 60 % du range)', test: (k) => share(bodySize(k), k) >= 0.6 },
      { label: 'Petites mèches présentes des deux côtés', test: (k) => upperShadow(k) > 0 && lowerShadow(k) > 0 },
      { label: 'Mèches courtes (≤ 20 % du range chacune)', test: (k) => share(upperShadow(k), k) <= 0.2 && share(lowerShadow(k), k) <= 0.2 },
    ],
    example: { o: 97.5, c: 102.5, h: 103, l: 97 },
  },
]
