import { chance, randFloat, round } from '../../lib/random'

/** One OHLC bar. */
export interface Candle {
  o: number
  h: number
  l: number
  c: number
}

export const bodySize = (k: Candle) => Math.abs(k.c - k.o)
export const upperShadow = (k: Candle) => k.h - Math.max(k.o, k.c)
export const lowerShadow = (k: Candle) => Math.min(k.o, k.c) - k.l
export const fullRange = (k: Candle) => k.h - k.l
export const isBullish = (k: Candle) => k.c > k.o

/** Builds a valid candle from open/close plus shadow lengths. */
export function candle(o: number, c: number, upper = 0, lower = 0): Candle {
  return { o: round(o), c: round(c), h: round(Math.max(o, c) + upper), l: round(Math.min(o, c) - lower) }
}

export type Trend = 'up' | 'down'

/**
 * A short, believable trend leading into a pattern.
 * Mostly candles in the trend direction, with the odd small counter-move.
 */
export function trendRun(direction: Trend, count: number, start: number, unit: number): Candle[] {
  const sign = direction === 'up' ? 1 : -1
  const bars: Candle[] = []
  let close = start
  for (let i = 0; i < count; i++) {
    const open = close + randFloat(-0.15, 0.15) * unit
    const counter = i > 0 && i < count - 1 && chance(0.2)
    const move = counter ? -sign * randFloat(0.2, 0.5) * unit : sign * randFloat(0.6, 1.3) * unit
    close = open + move
    bars.push(candle(open, close, randFloat(0.08, 0.4) * unit, randFloat(0.08, 0.4) * unit))
  }
  return bars
}
