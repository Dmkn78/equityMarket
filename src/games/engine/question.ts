import type { ReactNode } from 'react'
import type { ChapterId, Mcq, TrueFalse } from '../../content/types'
import { formatNumber } from '../../lib/answers'
import { shuffle } from '../../lib/random'

interface BaseQuestion {
  /** Unique within a run (React key). */
  key: string
  /** Content id, when the answer should feed spaced repetition. */
  itemId?: string
  chapter: ChapterId
  topic: string
  prompt: string
  /** Optional drawing shown above the answers (candles, divergence chart…). */
  visual?: ReactNode
  explanation: string
}

export interface ChoiceQuestion extends BaseQuestion {
  type: 'choice'
  choices: string[]
  answer: number
  variant?: 'list' | 'truefalse'
}

export interface NumericQuestion extends BaseQuestion {
  type: 'numeric'
  answer: number
  /** Absolute tolerance accepted around `answer`. */
  tolerance: number
  unit?: string
  decimals?: number
}

export type Question = ChoiceQuestion | NumericQuestion

export function expectedLabel(question: Question): string {
  if (question.type === 'choice') return question.choices[question.answer]
  return `${formatNumber(question.answer, question.decimals ?? 2)}${question.unit ? ` ${question.unit}` : ''}`
}

export function mcqQuestion(mcq: Mcq): ChoiceQuestion {
  const order = shuffle([0, 1, 2, 3])
  return {
    type: 'choice',
    key: mcq.id,
    itemId: mcq.id,
    chapter: mcq.chapter,
    topic: mcq.topic,
    prompt: mcq.question,
    choices: order.map((i) => mcq.choices[i]),
    answer: order.indexOf(mcq.answer),
    explanation: mcq.explanation,
  }
}

export function trueFalseQuestion(item: TrueFalse): ChoiceQuestion {
  return {
    type: 'choice',
    variant: 'truefalse',
    key: item.id,
    itemId: item.id,
    chapter: item.chapter,
    topic: item.topic,
    prompt: item.statement,
    choices: ['Vrai', 'Faux'],
    answer: item.answer ? 0 : 1,
    explanation: item.explanation,
  }
}
