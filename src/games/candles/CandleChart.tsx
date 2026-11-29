import type { Candle } from './model'

interface CandleChartProps {
  candles: Candle[]
  /** Indexes drawn with a highlight halo. */
  highlight?: number[]
  /** Optional label under each candle (e.g. fractal numbering 4 3 2 1). */
  labels?: string[]
  /** Indexes drawn faded (context only). */
  faded?: number[]
  height?: number
  /** Horizontal reference lines. */
  levels?: { value: number; label: string; color: string }[]
}

const SLOT = 28
const PAD_Y = 14

/** Responsive SVG candlestick chart. */
export function CandleChart({ candles, highlight = [], labels, faded = [], height = 220, levels = [] }: CandleChartProps) {
  const width = Math.max(candles.length, 4) * SLOT
  const labelSpace = labels ? 18 : 0
  const plotH = height - labelSpace
  const prices = candles.flatMap((k) => [k.h, k.l]).concat(levels.map((l) => l.value))
  const max = Math.max(...prices)
  const min = Math.min(...prices)
  const span = max - min || 1
  const y = (price: number) => PAD_Y + ((max - price) / span) * (plotH - 2 * PAD_Y)
  const offset = (width - candles.length * SLOT) / 2

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" style={{ maxHeight: height * 1.4 }} role="img" aria-label="Graphique en chandeliers">
      {levels.map((level) => (
        <g key={level.label}>
          <line x1={0} x2={width} y1={y(level.value)} y2={y(level.value)} stroke={level.color} strokeDasharray="4 3" strokeWidth={1} opacity={0.8} />
          <text x={width - 2} y={y(level.value) - 3} textAnchor="end" fontSize={8} fill={level.color}>
            {level.label}
          </text>
        </g>
      ))}
      {candles.map((k, i) => {
        const cx = offset + i * SLOT + SLOT / 2
        const bodyW = SLOT * 0.56
        const top = y(Math.max(k.o, k.c))
        const bottom = y(Math.min(k.o, k.c))
        const doji = Math.abs(k.c - k.o) < span * 0.004
        const color = doji ? '#c4cbdb' : k.c > k.o ? '#22c55e' : '#f43f5e'
        const isHighlighted = highlight.includes(i)
        return (
          <g key={i} opacity={faded.includes(i) ? 0.35 : 1}>
            {isHighlighted && (
              <rect x={cx - SLOT / 2 + 1} y={2} width={SLOT - 2} height={plotH - 4} rx={6} fill="#8b5cf6" opacity={0.14} stroke="#8b5cf6" strokeOpacity={0.5} />
            )}
            <line x1={cx} x2={cx} y1={y(k.h)} y2={y(k.l)} stroke={color} strokeWidth={1.6} strokeLinecap="round" />
            {doji ? (
              <line x1={cx - bodyW / 2} x2={cx + bodyW / 2} y1={top} y2={top} stroke={color} strokeWidth={2} />
            ) : (
              <rect x={cx - bodyW / 2} y={top} width={bodyW} height={Math.max(bottom - top, 1.5)} rx={1.5} fill={color} />
            )}
            {labels?.[i] && (
              <text x={cx} y={height - 4} textAnchor="middle" fontSize={10} fontWeight={700} fill={isHighlighted ? '#c4b5fd' : '#94a0bb'}>
                {labels[i]}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

/** Compact O/H/L/C readout for one candle. */
export function OhlcReadout({ candle, label }: { candle: Candle; label?: string }) {
  const items: [string, number][] = [
    ['O', candle.o],
    ['H', candle.h],
    ['L', candle.l],
    ['C', candle.c],
  ]
  return (
    <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-xs text-ink-300">
      {label && <span className="font-sans font-semibold text-accent">{label}</span>}
      {items.map(([k, v]) => (
        <span key={k}>
          {k} <span className="text-ink-100">{v.toFixed(1)}</span>
        </span>
      ))}
    </div>
  )
}
