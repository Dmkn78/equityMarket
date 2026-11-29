import { pick, randFloat } from '../../lib/random'
import type { ChoiceQuestion } from '../engine/question'

/**
 * Course taxonomy (slides 164–169):
 *  - Regular bearish: price higher highs, oscillator lower highs → possible reversal down.
 *  - Regular bullish: price lower lows, oscillator higher lows → possible reversal up.
 *  - Continuation bearish (often called hidden): price lower highs, oscillator higher highs → downtrend may resume.
 *  - Normal confirmation: price and oscillator make the same kind of swing.
 */
type Kind = 'regular-bearish' | 'regular-bullish' | 'continuation-bearish' | 'confirm-highs' | 'confirm-lows'

export const DIVERGENCE_CHOICES = [
  'Regular bearish divergence',
  'Regular bullish divergence',
  'Continuation (hidden) bearish divergence',
  'No divergence: confirmation',
]

const ANSWER: Record<Kind, number> = {
  'regular-bearish': 0,
  'regular-bullish': 1,
  'continuation-bearish': 2,
  'confirm-highs': 3,
  'confirm-lows': 3,
}

const EXPLANATION: Record<Kind, string> = {
  'regular-bearish':
    'Prix : plus haut PLUS HAUT (HH). Oscillateur : plus haut PLUS BAS (LH). Le prix monte mais l’élan s’essouffle → divergence baissière régulière : alerte de retournement à la baisse, à confirmer (ex. fractale de vente).',
  'regular-bullish':
    'Prix : plus bas PLUS BAS (LL). Oscillateur : plus bas PLUS HAUT (HL). La pression vendeuse faiblit → divergence haussière régulière : possible retournement à la hausse, à confirmer.',
  'continuation-bearish':
    'Tendance baissière. Prix : plus haut PLUS BAS (LH) sur le rallye. Oscillateur : plus haut PLUS HAUT (HH). C’est l’exemple de continuation du cours (souvent appelé divergence cachée) : la baisse peut reprendre après le rallye. Attendre une confirmation (ex. fractale de vente), pas de short automatique.',
  'confirm-highs':
    'Prix et oscillateur font tous les deux un plus haut plus haut : l’oscillateur confirme le mouvement. Pas de divergence.',
  'confirm-lows':
    'Prix et oscillateur font tous les deux un plus bas plus bas : l’oscillateur confirme la baisse. Pas de divergence.',
}

interface Series {
  price: number[]
  osc: number[]
  /** Indexes of the two swings to compare. */
  swings: [number, number]
}

/** Piecewise-linear path through key points, plus a little noise. */
function path(points: [number, number][], length: number, noise: number): number[] {
  const out: number[] = []
  for (let x = 0; x < length; x++) {
    const k = points.findIndex(([px]) => px >= x)
    const [x1, y1] = points[Math.max(0, k - 1)]
    const [x2, y2] = points[Math.max(0, k)]
    const t = x2 === x1 ? 0 : (x - x1) / (x2 - x1)
    const isKey = points.some(([px]) => px === x)
    out.push(y1 + (y2 - y1) * t + (isKey ? 0 : randFloat(-noise, noise)))
  }
  return out
}

function build(kind: Kind): Series {
  const n = 36
  const s1 = 10
  const s2 = 27
  const r = randFloat
  const highs = kind === 'regular-bearish' || kind === 'continuation-bearish' || kind === 'confirm-highs'

  if (highs) {
    // Price: two peaks. Oscillator: two peaks at the same bars.
    const continuation = kind === 'continuation-bearish'
    const p1 = continuation ? 106 + r(0, 1) : 106
    const p2 = continuation ? 103 - r(0, 1.5) : 109 + r(0, 2)
    const pricePoints: [number, number][] = continuation
      ? [[0, 113], [5, 101], [s1, p1], [18, 97], [s2, p2], [n - 1, p2 - r(2, 3)]]
      : [[0, 98], [s1, p1], [18, 101], [s2, p2], [n - 1, p2 - r(2, 3)]]
    const o1 = continuation ? 58 + r(0, 6) : 78 + r(0, 6)
    const o2 = kind === 'regular-bearish' ? o1 - r(14, 22) : o1 + r(10, 16)
    return {
      price: path(pricePoints, n, 0.5),
      osc: path([[0, 40], [s1, o1], [18, 30 + r(0, 8)], [s2, Math.min(o2, 96)], [n - 1, 50]], n, 2),
      swings: [s1, s2],
    }
  }

  // Lows: two troughs.
  const p1 = 94
  const p2 = 90 - r(0, 2)
  const o1 = 22 + r(0, 6)
  const o2 = kind === 'regular-bullish' ? o1 + r(14, 22) : o1 - r(8, 14)
  return {
    price: path([[0, 103], [s1, p1], [18, 99], [s2, p2], [n - 1, p2 + r(2, 3)]], n, 0.5),
    osc: path([[0, 60], [s1, o1], [18, 68 + r(0, 8)], [s2, Math.max(o2, 4)], [n - 1, 50]], n, 2),
    swings: [s1, s2],
  }
}

function Polyline({ values, min, max, top, height, width, color }: { values: number[]; min: number; max: number; top: number; height: number; width: number; color: string }) {
  const step = width / (values.length - 1)
  const pts = values.map((v, i) => `${(i * step).toFixed(1)},${(top + ((max - v) / (max - min)) * height).toFixed(1)}`).join(' ')
  return <polyline points={pts} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
}

function DivergenceChart({ series }: { series: Series }) {
  const W = 320
  const priceTop = 8
  const priceH = 120
  const oscTop = 150
  const oscH = 100
  const pMin = Math.min(...series.price) - 1
  const pMax = Math.max(...series.price) + 1
  const step = W / (series.price.length - 1)
  const py = (v: number) => priceTop + ((pMax - v) / (pMax - pMin)) * priceH
  const oy = (v: number) => oscTop + ((100 - v) / 100) * oscH
  const [a, b] = series.swings

  return (
    <svg viewBox={`0 0 ${W} 256`} className="block h-auto w-full" role="img" aria-label="Prix et oscillateur">
      <text x={2} y={priceTop + 8} fontSize={9} fill="#94a0bb">Prix</text>
      <Polyline values={series.price} min={pMin} max={pMax} top={priceTop} height={priceH} width={W} color="#e7ebf3" />
      <line x1={a * step} y1={py(series.price[a])} x2={b * step} y2={py(series.price[b])} stroke="#fbbf24" strokeWidth={1.5} strokeDasharray="5 4" />

      <rect x={0} y={oscTop} width={W} height={oscH} fill="#131a2b" rx={4} />
      <line x1={0} x2={W} y1={oy(80)} y2={oy(80)} stroke="#3a4663" strokeDasharray="3 3" />
      <line x1={0} x2={W} y1={oy(20)} y2={oy(20)} stroke="#3a4663" strokeDasharray="3 3" />
      <text x={2} y={oscTop + 9} fontSize={9} fill="#94a0bb">Oscillateur (stochastique)</text>
      <Polyline values={series.osc} min={0} max={100} top={oscTop} height={oscH} width={W} color="#22d3ee" />
      <line x1={a * step} y1={oy(series.osc[a])} x2={b * step} y2={oy(series.osc[b])} stroke="#fbbf24" strokeWidth={1.5} strokeDasharray="5 4" />

      {[a, b].map((i) => (
        <g key={i}>
          <circle cx={i * step} cy={py(series.price[i])} r={3.5} fill="#fbbf24" />
          <circle cx={i * step} cy={oy(series.osc[i])} r={3.5} fill="#fbbf24" />
        </g>
      ))}
    </svg>
  )
}

let serial = 0

export function divergenceQuestion(): ChoiceQuestion {
  const kind = pick<Kind>(['regular-bearish', 'regular-bearish', 'regular-bullish', 'regular-bullish', 'continuation-bearish', 'continuation-bearish', 'confirm-highs', 'confirm-lows'])
  const series = build(kind)
  return {
    type: 'choice',
    key: `divergence-${serial++}`,
    chapter: 'ch3',
    topic: 'Divergence',
    prompt: 'Compare les deux points marqués sur le prix et sur l’oscillateur. Que lis-tu ?',
    visual: <DivergenceChart series={series} />,
    choices: DIVERGENCE_CHOICES,
    answer: ANSWER[kind],
    explanation: EXPLANATION[kind],
  }
}
