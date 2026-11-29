import { pick, shuffle } from '../../lib/random'
import type { ChoiceQuestion } from '../engine/question'
import { CandleChart, OhlcReadout } from './CandleChart'
import { trendRun } from './model'
import { PATTERN_BY_ID, PATTERNS } from './patterns'

const UNIT = 1.2
let serial = 0

/** One "name the highlighted pattern" question, drawn at the end of a fresh trend. */
export function candleHuntQuestion(): ChoiceQuestion {
  const pattern = pick(PATTERNS)
  const direction = pattern.context === 'any' ? pick(['up', 'down'] as const) : pattern.context
  const context = trendRun(direction, 7, 100, UNIT)
  const bars = pattern.build(context[context.length - 1].c, UNIT)
  const candles = [...context, ...bars]
  const highlight = bars.map((_, i) => context.length + i)

  const others = shuffle(PATTERNS.filter((p) => p.id !== pattern.id && !pattern.confusers.includes(p.id)))
  const distractors = [...shuffle(pattern.confusers).map((id) => PATTERN_BY_ID[id]), ...others].slice(0, 3)
  const choices = shuffle([pattern.name, ...distractors.map((d) => d.name)])

  return {
    type: 'choice',
    key: `candle-${serial++}`,
    chapter: 'ch3',
    topic: 'Candlesticks',
    prompt: bars.length > 1 ? 'Quelle figure à deux bougies est en surbrillance ?' : 'Quelle bougie est en surbrillance ?',
    visual: (
      <>
        <CandleChart candles={candles} highlight={highlight} />
        {bars.map((bar, i) => (
          <OhlcReadout key={i} candle={bar} label={bars.length > 1 ? `Bougie ${i + 1}` : undefined} />
        ))}
      </>
    ),
    choices,
    answer: choices.indexOf(pattern.name),
    explanation: `${direction === 'up' ? 'Contexte : tendance haussière.' : 'Contexte : tendance baissière.'} ${pattern.explanation}`,
  }
}
