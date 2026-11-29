import { useState } from 'react'
import { CHAPTER_BY_ID, collect } from '../../content'
import { ComboBadge, GameLayout, XpBadge } from '../../components/GameLayout'
import { ResultScreen } from '../../components/ResultScreen'
import { Button, Card, Pill } from '../../components/ui'
import { burst } from '../../lib/celebrate'
import { sample, shuffle } from '../../lib/random'
import { useProgress } from '../../store/progress'
import { useGameSession } from '../engine/useGameSession'
import type { GameProps } from '../types'

const ROUNDS = 4

/** Rebuild a process step by step: tap the next step; a wrong tap costs the perfect bonus. */
export function SequenceGame({ chapters, restart }: GameProps) {
  const [sequences] = useState(() => sample(collect('sequences', chapters), ROUNDS))
  const [round, setRound] = useState(0)
  const [pool, setPool] = useState(() => shuffleIndexes(sequences[0]?.steps.length ?? 0))
  const [placed, setPlaced] = useState(0)
  const [wrongTap, setWrongTap] = useState<number | null>(null)
  const [errors, setErrors] = useState(0)
  const [perfectRounds, setPerfectRounds] = useState(0)
  const [done, setDone] = useState(false)
  const [newBest, setNewBest] = useState(false)
  const session = useGameSession()
  const submitScore = useProgress((s) => s.submitScore)

  if (sequences.length === 0) {
    return (
      <GameLayout title="Remets dans l’ordre">
        <p className="text-ink-300">Pas de séquences pour ces chapitres.</p>
      </GameLayout>
    )
  }

  const seq = sequences[round]
  const finished = placed === seq.steps.length

  const tap = (stepIndex: number) => {
    if (finished) return
    const ok = stepIndex === placed
    session.score(ok, {
      xp: 4,
      mistake: ok ? undefined : { prompt: `${seq.title} — étape ${placed + 1}`, expected: seq.steps[placed], given: seq.steps[stepIndex] },
    })
    if (!ok) {
      setErrors((e) => e + 1)
      setWrongTap(stepIndex)
      window.setTimeout(() => setWrongTap(null), 400)
      return
    }
    setPool((p) => p.filter((i) => i !== stepIndex))
    const nextPlaced = placed + 1
    setPlaced(nextPlaced)
    if (nextPlaced === seq.steps.length) {
      if (errors === 0) {
        setPerfectRounds((n) => n + 1)
        session.bonus(25)
      }
      burst()
    }
  }

  const nextRound = () => {
    if (round + 1 >= sequences.length) {
      setNewBest(submitScore('sequence', perfectRounds))
      setDone(true)
      return
    }
    const next = sequences[round + 1]
    setRound(round + 1)
    setPool(shuffleIndexes(next.steps.length))
    setPlaced(0)
    setErrors(0)
  }

  if (done) {
    const total = session.correct + session.wrong
    return (
      <GameLayout title="Remets dans l’ordre">
        <ResultScreen
          headline={`${perfectRounds} / ${sequences.length}`}
          subtitle="séquences parfaites (zéro erreur)"
          accuracy={total ? session.correct / total : 0}
          xp={session.xp}
          newBest={newBest}
          stats={[
            { label: 'Erreurs', value: session.wrong },
            { label: 'Meilleur combo', value: session.maxCombo },
          ]}
          mistakes={session.mistakes}
          onReplay={restart}
        />
      </GameLayout>
    )
  }

  const chapter = CHAPTER_BY_ID[seq.chapter]

  return (
    <GameLayout
      title="Remets dans l’ordre"
      progress={(round + placed / seq.steps.length) / sequences.length}
      hud={
        <>
          <ComboBadge combo={session.combo} />
          <XpBadge xp={session.xp} />
        </>
      }
    >
      <div key={round} className="animate-slide-up space-y-4">
        <div className="flex items-center gap-2 text-xs text-ink-300">
          <Pill className={`bg-ink-800 ring-1 ring-ink-600 ${chapter.text}`}>
            {chapter.emoji} Ch.{chapter.number}
          </Pill>
          <span>{seq.topic}</span>
          <span className="ml-auto">{errors === 0 ? '✨ Sans faute' : `${errors} erreur${errors > 1 ? 's' : ''}`}</span>
        </div>
        <p className="font-display text-xl font-semibold">{seq.title}</p>

        <Card className="p-3">
          <ol className="space-y-2">
            {seq.steps.map((step, i) => (
              <li
                key={i}
                className={`flex gap-3 rounded-xl px-3 py-2.5 text-sm ${i < placed ? 'animate-pop bg-bull/10 text-ink-100 ring-1 ring-bull/40' : 'border border-dashed border-ink-600 text-ink-500'}`}
              >
                <span className={`font-mono font-bold ${i < placed ? 'text-bull' : ''}`}>{i + 1}</span>
                <span>{i < placed ? step : '…'}</span>
              </li>
            ))}
          </ol>
        </Card>

        {!finished ? (
          <>
            <p className="text-sm text-ink-300">Quelle est l’étape {placed + 1} ?</p>
            <div className="grid gap-2">
              {pool.map((i) => (
                <button
                  key={i}
                  onClick={() => tap(i)}
                  className={`rounded-xl px-4 py-3 text-left text-sm ring-1 transition active:scale-[0.98] ${wrongTap === i ? 'animate-shake bg-bear/15 ring-bear' : 'bg-ink-800 ring-ink-600 hover:bg-ink-700 hover:ring-accent'}`}
                >
                  {seq.steps[i]}
                </button>
              ))}
            </div>
          </>
        ) : (
          <Button className="w-full" onClick={nextRound} autoFocus>
            {round + 1 >= sequences.length ? 'Voir le score' : 'Séquence suivante →'}
          </Button>
        )}
      </div>
    </GameLayout>
  )
}

function shuffleIndexes(length: number): number[] {
  return shuffle(Array.from({ length }, (_, i) => i))
}
