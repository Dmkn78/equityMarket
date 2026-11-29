import { useState } from 'react'
import { collect } from '../content'
import type { ChapterId } from '../content/types'
import { pick, shuffle } from '../lib/random'
import { prioritize } from '../lib/srs'
import { useProgress } from '../store/progress'
import { candleHuntQuestion } from './candles/candleHunt'
import { divergenceQuestion } from './candles/divergence'
import { fractalQuestion } from './candles/fractal'
import { drillQuestion } from './drills/drills'
import { mcqQuestion, trueFalseQuestion, type Question } from './engine/question'
import { QuestionRun } from './engine/QuestionRun'
import type { GameProps } from './types'

/** Modes built on the generic question engine. Each one is just a question source + rules. */

const stats = () => useProgress.getState().stats

function recallQuestions(chapters: ChapterId[]): Question[] {
  return prioritize([...collect('mcqs', chapters), ...collect('trueFalse', chapters)], stats()).map((item) =>
    'statement' in item ? trueFalseQuestion(item) : mcqQuestion(item),
  )
}

export function QuizCombo({ chapters, restart }: GameProps) {
  const [questions] = useState(() => prioritize(collect('mcqs', chapters), stats()).slice(0, 15).map(mcqQuestion))
  return <QuestionRun mode="quiz" title="Quiz Combo" questions={questions} completionBonus={30} restart={restart} />
}

export function Survival({ chapters, restart }: GameProps) {
  const [generate] = useState(() => {
    let queue: Question[] = []
    return () => {
      if (queue.length === 0) queue = recallQuestions(chapters)
      return queue.shift()!
    }
  })
  return <QuestionRun mode="survival" title="Survie" generate={generate} lives={3} autoAdvance="correct" xpPerCorrect={8} restart={restart} />
}

export function TrueFalseRush({ chapters, restart }: GameProps) {
  const [questions] = useState(() => shuffle(collect('trueFalse', chapters)).map(trueFalseQuestion))
  return (
    <QuestionRun
      mode="truefalse"
      title="Vrai ou Faux Express"
      questions={questions}
      timeLimit={60}
      timeBonus={{ correct: 1, wrong: 3 }}
      autoAdvance="all"
      xpPerCorrect={5}
      restart={restart}
    />
  )
}

export function CandleHunt({ restart }: GameProps) {
  return <QuestionRun mode="candles" title="Chasse aux chandeliers" generate={candleHuntQuestion} length={12} completionBonus={25} restart={restart} />
}

export function FractalSniper({ restart }: GameProps) {
  return <QuestionRun mode="fractal" title="Fractale 4 barres" generate={fractalQuestion} length={10} completionBonus={20} restart={restart} />
}

export function DivergenceSpotter({ restart }: GameProps) {
  return <QuestionRun mode="divergence" title="Divergences" generate={divergenceQuestion} length={10} completionBonus={20} restart={restart} />
}

export function Drills({ chapters, restart }: GameProps) {
  const [generate] = useState(() => () => drillQuestion(chapters))
  return <QuestionRun mode="drills" title="Calcul mental" generate={generate} length={10} xpPerCorrect={15} completionBonus={25} restart={restart} />
}

export function Mistakes({ chapters, restart }: GameProps) {
  const [questions] = useState(() => {
    const s = stats()
    return recallQuestions(chapters)
      .filter((q) => q.itemId && s[q.itemId]?.box === 0)
      .slice(0, 20)
  })
  return (
    <QuestionRun
      mode="mistakes"
      title="Mes erreurs"
      questions={questions}
      emptyMessage="Aucune erreur en attente. Joue d’abord au quiz ou à la survie : chaque erreur atterrit ici."
      restart={restart}
    />
  )
}

/** Daily mix: weak recall items first, plus calculations and (with chapter 3) visual drills. */
export function DailyRun({ chapters, restart }: GameProps) {
  const [questions] = useState(() => {
    const s = stats()
    const mcqs = prioritize(collect('mcqs', chapters), s).slice(0, 5).map(mcqQuestion)
    const tfs = prioritize(collect('trueFalse', chapters), s).slice(0, 3).map(trueFalseQuestion)
    const calcs = [drillQuestion(chapters), drillQuestion(chapters)]
    const visuals = chapters.includes('ch3')
      ? [pick([candleHuntQuestion, fractalQuestion, divergenceQuestion])(), candleHuntQuestion()]
      : prioritize(collect('mcqs', chapters), s).slice(5, 7).map(mcqQuestion)
    return shuffle([...mcqs, ...tfs, ...calcs, ...visuals])
  })
  return <QuestionRun mode="daily" title="Run du jour" questions={questions} completionBonus={50} restart={restart} />
}
