import { useCallback, useRef, useState } from 'react'
import { comboMultiplier } from '../../lib/levels'
import { sfx } from '../../lib/sound'
import { useProgress } from '../../store/progress'

export interface Mistake {
  prompt: string
  expected: string
  given?: string
  explanation?: string
}

export interface SessionSnapshot {
  correct: number
  wrong: number
  combo: number
  maxCombo: number
  xp: number
  mistakes: Mistake[]
}

export interface ScoreOptions {
  /** Content id fed to spaced repetition. */
  itemId?: string
  /** Base XP before the combo multiplier (default 10). */
  xp?: number
  /** How many Leitner boxes a correct answer climbs (default 1). */
  srsStep?: number
  mistake?: Mistake
  /** Skip the sound (e.g. when the game plays its own). */
  silent?: boolean
}

const EMPTY: SessionSnapshot = { correct: 0, wrong: 0, combo: 0, maxCombo: 0, xp: 0, mistakes: [] }

/** Score, combo and XP bookkeeping shared by every game. */
export function useGameSession() {
  const recordAnswer = useProgress((s) => s.recordAnswer)
  const gainXp = useProgress((s) => s.gainXp)
  const ref = useRef<SessionSnapshot>(EMPTY)
  const [snapshot, setSnapshot] = useState<SessionSnapshot>(EMPTY)

  const commit = (next: SessionSnapshot) => {
    ref.current = next
    setSnapshot(next)
  }

  const score = useCallback(
    (correct: boolean, options: ScoreOptions = {}) => {
      const prev = ref.current
      const combo = correct ? prev.combo + 1 : 0
      const multiplier = comboMultiplier(combo)
      const gained = correct ? (options.xp ?? 10) * multiplier : 0
      commit({
        correct: prev.correct + (correct ? 1 : 0),
        wrong: prev.wrong + (correct ? 0 : 1),
        combo,
        maxCombo: Math.max(prev.maxCombo, combo),
        xp: prev.xp + gained,
        mistakes: !correct && options.mistake ? [...prev.mistakes, options.mistake] : prev.mistakes,
      })
      if (options.itemId) recordAnswer(options.itemId, correct, options.srsStep)
      if (gained) gainXp(gained)
      if (!options.silent) {
        if (correct) sfx.correct(combo)
        else sfx.wrong()
      }
      return { gained, combo, multiplier }
    },
    [recordAnswer, gainXp],
  )

  /** Flat XP not tied to an answer (completion bonus, perfect round…). */
  const bonus = useCallback(
    (xp: number) => {
      if (xp <= 0) return
      commit({ ...ref.current, xp: ref.current.xp + xp })
      gainXp(xp)
    },
    [gainXp],
  )

  const read = useCallback(() => ref.current, [])

  return { ...snapshot, multiplier: comboMultiplier(snapshot.combo), score, bonus, read }
}

export type GameSession = ReturnType<typeof useGameSession>
