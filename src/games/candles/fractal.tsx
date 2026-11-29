import { pick, randFloat, round } from '../../lib/random'
import type { ChoiceQuestion } from '../engine/question'
import { CandleChart } from './CandleChart'
import { candle, type Candle } from './model'

/**
 * Course rule (four-bar fractal), bars numbered backwards from the current completed bar:
 *   Buy  if C1 > max(H2, H4)
 *   Sell if C1 < min(L2, L4)
 * Bar 3 is irrelevant; the close (not the high/low) of bar 1 is tested.
 */
type Case =
  | 'buy'
  | 'sell'
  | 'buy-despite-bar3'
  | 'sell-despite-bar3'
  | 'above-h2-only'
  | 'below-l2-only'
  | 'wick-not-close-up'
  | 'wick-not-close-down'
  | 'equal-high'

export const FRACTAL_CHOICES = ['Signal d’achat', 'Signal de vente', 'Aucun signal']

/** Short-side cases are built as their long-side twin, then mirrored. */
const SHORT_TO_LONG: Partial<Record<Case, Case>> = {
  sell: 'buy',
  'sell-despite-bar3': 'buy-despite-bar3',
  'below-l2-only': 'above-h2-only',
  'wick-not-close-down': 'wick-not-close-up',
}

let serial = 0
const r = randFloat

/** Returns [bar4, bar3, bar2, bar1] for a long-side scenario; short side is mirrored. */
function buildLong(kind: Case): Candle[] {
  const h4 = round(100 + r(1.5, 3), 1)
  const h2 = round(100 + r(0.5, 2.5), 1)
  const hMax = Math.max(h2, h4)
  const bar4 = candle(h4 - r(1, 1.6), h4 - r(0.3, 0.6), 0, r(0.3, 0.8))
  const bar2 = candle(h2 - r(0.4, 0.8), h2 - r(1, 1.6), 0, r(0.3, 0.8))
  bar4.h = h4
  bar2.h = h2
  let bar3 = candle(99.5 - r(0, 1), 98.6 - r(0, 1), r(0.2, 0.5), r(0.3, 0.8))
  let c1: number
  let h1: number
  switch (kind) {
    case 'buy':
      c1 = round(hMax + r(0.4, 1.2), 1)
      h1 = c1 + r(0.1, 0.4)
      break
    case 'buy-despite-bar3':
      c1 = round(hMax + r(0.3, 0.8), 1)
      h1 = c1 + r(0.1, 0.3)
      bar3 = candle(98.5, c1 + 1.5, 0.6, 0.4) // bar 3 high above C1: does not matter
      break
    case 'above-h2-only': {
      // Need H4 > H2 with C1 in between.
      const top = Math.max(h2, h4) + 1.5
      bar4.h = round(top, 1)
      bar4.c = round(top - 0.4, 1)
      c1 = round(h2 + (top - h2) * r(0.3, 0.7), 1)
      h1 = c1 + r(0.1, 0.3)
      break
    }
    case 'wick-not-close-up':
      c1 = round(hMax - r(0.3, 0.9), 1)
      h1 = hMax + r(0.6, 1.2)
      break
    default: // 'equal-high'
      c1 = hMax
      h1 = c1 + r(0.2, 0.5)
  }
  const o1 = Math.min(c1 - r(0.8, 1.4), 99.8)
  const bar1 = { o: round(o1, 1), h: round(Math.max(h1, c1), 1), l: round(o1 - r(0.2, 0.6), 1), c: c1 }
  return [bar4, bar3, bar2, bar1].map((k) => ({ o: round(k.o, 1), h: round(k.h, 1), l: round(k.l, 1), c: round(k.c, 1) }))
}

/** Mirror a long scenario around 100 to get the short-side twin. */
function mirror(bars: Candle[]): Candle[] {
  const m = (v: number) => round(200 - v, 1)
  return bars.map((k) => ({ o: m(k.o), c: m(k.c), h: m(k.l), l: m(k.h) }))
}

export function fractalQuestion(): ChoiceQuestion {
  const kind = pick<Case>(['buy', 'sell', 'buy-despite-bar3', 'sell-despite-bar3', 'above-h2-only', 'below-l2-only', 'wick-not-close-up', 'wick-not-close-down', 'equal-high'])
  const longKind = SHORT_TO_LONG[kind]
  const shortSide = longKind !== undefined
  const long = buildLong(longKind ?? kind)
  const bars = shortSide ? mirror(long) : long
  const [b4, , b2, b1] = bars

  const buy = b1.c > Math.max(b2.h, b4.h)
  const sell = b1.c < Math.min(b2.l, b4.l)
  const answer = buy ? 0 : sell ? 1 : 2

  const maxH = Math.max(b2.h, b4.h)
  const minL = Math.min(b2.l, b4.l)
  const lines = [
    `Achat si C1 > max(H2, H4) = max(${b2.h}, ${b4.h}) = ${maxH}. Vente si C1 < min(L2, L4) = min(${b2.l}, ${b4.l}) = ${minL}.`,
    `Ici C1 = ${b1.c} → ${buy ? 'signal d’ACHAT.' : sell ? 'signal de VENTE.' : 'aucun signal.'}`,
  ]
  if (kind === 'wick-not-close-up' || kind === 'wick-not-close-down')
    lines.push('Piège : la mèche de la barre 1 dépasse le niveau, mais la règle teste la CLÔTURE, pas le plus haut / plus bas.')
  if (kind === 'buy-despite-bar3' || kind === 'sell-despite-bar3') lines.push('Piège : la barre 3 n’entre pas dans la règle, seules les barres 2 et 4 comptent.')
  if (kind === 'above-h2-only' || kind === 'below-l2-only') lines.push('Piège : dépasser la barre 2 ne suffit pas, il faut aussi dépasser la barre 4.')
  if (kind === 'equal-high') lines.push('Piège : égalité → l’inégalité stricte n’est pas satisfaite, pas de signal.')

  return {
    type: 'choice',
    key: `fractal-${serial++}`,
    chapter: 'ch3',
    topic: 'Four-bar fractal',
    prompt: 'Fractale 4 barres : quel signal à la clôture de la barre 1 ?',
    visual: (
      <>
        <CandleChart candles={bars} labels={['4', '3', '2', '1']} highlight={[3]} height={200} />
        <table className="mx-auto mt-2 font-mono text-xs text-ink-300">
          <thead>
            <tr className="text-ink-400">
              <th className="px-2 text-left font-sans">Barre</th>
              <th className="px-2">H</th>
              <th className="px-2">L</th>
              <th className="px-2">C</th>
            </tr>
          </thead>
          <tbody>
            {bars.map((k, i) => (
              <tr key={i} className={i === 3 ? 'text-accent' : 'text-ink-100'}>
                <td className="px-2 font-sans font-semibold">{4 - i}</td>
                <td className="px-2">{k.h.toFixed(1)}</td>
                <td className="px-2">{k.l.toFixed(1)}</td>
                <td className="px-2">{k.c.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    ),
    choices: FRACTAL_CHOICES,
    answer,
    explanation: lines.join('\n'),
  }
}
