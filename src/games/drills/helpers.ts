import type { ChapterId } from '../../content/types'
import { formatNumber as fmt } from '../../lib/answers'
import { round } from '../../lib/random'
import type { NumericQuestion } from '../engine/question'

/** Shared helpers for the drill generators. */

export type Drill = () => NumericQuestion

let serial = 0

export function q(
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

export const pct = (x: number) => `${fmt(x * 100)} %`

export { fmt }
