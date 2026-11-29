import { useEffect, useState } from 'react'
import { collect } from '../../content'
import type { MatchPair } from '../../content/types'
import { ComboBadge, GameLayout, XpBadge } from '../../components/GameLayout'
import { ResultScreen } from '../../components/ResultScreen'
import { prioritize } from '../../lib/srs'
import { shuffle } from '../../lib/random'
import { useProgress } from '../../store/progress'
import { useGameSession } from '../engine/useGameSession'
import type { GameProps } from '../types'

const ROUNDS = 3
const PAIRS_PER_ROUND = 5

type Flash = { id: string; kind: 'ok' | 'ko' } | null

/** Tap a term, then its definition. Three timed rounds of five pairs. */
export function MatchGame({ chapters, restart }: GameProps) {
  const [rounds] = useState(() => {
    const pool = prioritize(collect('pairs', chapters), useProgress.getState().stats).slice(0, ROUNDS * PAIRS_PER_ROUND)
    return Array.from({ length: Math.ceil(pool.length / PAIRS_PER_ROUND) }, (_, i) => pool.slice(i * PAIRS_PER_ROUND, (i + 1) * PAIRS_PER_ROUND))
  })
  const [round, setRound] = useState(0)
  const [defs, setDefs] = useState<MatchPair[]>(() => shuffle(rounds[0] ?? []))
  const [terms, setTerms] = useState<MatchPair[]>(() => shuffle(rounds[0] ?? []))
  const [selected, setSelected] = useState<string | null>(null)
  const [matched, setMatched] = useState<string[]>([])
  const [missed, setMissed] = useState<string[]>([])
  const [flash, setFlash] = useState<Flash>(null)
  const [start] = useState(() => Date.now())
  const [elapsed, setElapsed] = useState(0)
  const [done, setDone] = useState(false)
  const [newBest, setNewBest] = useState(false)
  const session = useGameSession()
  const submitScore = useProgress((s) => s.submitScore)

  useEffect(() => {
    if (done) return
    const id = window.setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 500)
    return () => window.clearInterval(id)
  }, [done, start])

  if (rounds.length === 0) {
    return (
      <GameLayout title="Memory Match">
        <p className="text-ink-300">Pas de paires pour ces chapitres.</p>
      </GameLayout>
    )
  }

  const current = rounds[round]

  const pickDefinition = (pair: MatchPair) => {
    if (!selected || matched.includes(pair.id)) return
    const term = current.find((p) => p.id === selected)!
    const ok = term.id === pair.id
    // A pair counts as known only if it was matched without any wrong attempt.
    const firstTry = !missed.includes(term.id)
    session.score(ok, {
      itemId: ok ? term.id : undefined,
      xp: 6,
      mistake: ok ? undefined : { prompt: term.term, expected: term.definition, given: pair.definition },
    })
    if (!ok) {
      setMissed((m) => (m.includes(term.id) ? m : [...m, term.id]))
      useProgress.getState().recordAnswer(term.id, false)
    } else if (!firstTry) {
      // Already recorded as a miss: do not promote it.
    }
    setFlash({ id: pair.id, kind: ok ? 'ok' : 'ko' })
    window.setTimeout(() => setFlash(null), 450)
    if (!ok) return

    const nextMatched = [...matched, term.id]
    setMatched(nextMatched)
    setSelected(null)
    if (nextMatched.length === current.length) {
      window.setTimeout(() => {
        if (round + 1 >= rounds.length) {
          const seconds = Math.max(1, Math.floor((Date.now() - start) / 1000))
          // Score: faster and cleaner is better.
          setNewBest(submitScore('match', Math.max(0, 1000 - seconds * 5 - session.read().wrong * 25)))
          session.bonus(20)
          setDone(true)
          return
        }
        const next = rounds[round + 1]
        setRound(round + 1)
        setTerms(shuffle(next))
        setDefs(shuffle(next))
        setMatched([])
      }, 500)
    }
  }

  if (done) {
    const total = rounds.flat().length
    return (
      <GameLayout title="Memory Match">
        <ResultScreen
          headline={`${elapsed}s`}
          subtitle={`${total} paires associées`}
          accuracy={total / (total + session.wrong)}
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

  return (
    <GameLayout
      title="Memory Match"
      progress={(round + matched.length / current.length) / rounds.length}
      hud={
        <>
          <ComboBadge combo={session.combo} />
          <span className="rounded-lg bg-ink-800 px-2 py-1 font-mono text-xs ring-1 ring-ink-600">⏱ {elapsed}s</span>
          <XpBadge xp={session.xp} />
        </>
      }
    >
      <p className="mb-3 text-sm text-ink-300">
        Manche {round + 1}/{rounds.length} · Touche un terme, puis sa définition.
      </p>
      <div key={round} className="grid animate-slide-up grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
        <div className="space-y-2">
          {terms.map((pair) => {
            const isMatched = matched.includes(pair.id)
            const isSelected = selected === pair.id
            return (
              <button
                key={pair.id}
                disabled={isMatched}
                onClick={() => setSelected(pair.id)}
                className={`w-full rounded-xl px-3 py-3 text-left text-sm font-semibold ring-1 transition ${
                  isMatched
                    ? 'bg-bull/10 text-bull opacity-50 ring-bull/30'
                    : isSelected
                      ? 'scale-[1.02] bg-accent/20 ring-2 ring-accent'
                      : 'bg-ink-800 ring-ink-600 hover:bg-ink-700'
                }`}
              >
                {pair.term}
              </button>
            )
          })}
        </div>
        <div className="space-y-2">
          {defs.map((pair) => {
            const isMatched = matched.includes(pair.id)
            const f = flash?.id === pair.id ? flash.kind : null
            return (
              <button
                key={pair.id}
                disabled={isMatched || !selected}
                onClick={() => pickDefinition(pair)}
                className={`w-full rounded-xl px-3 py-3 text-left text-[13px] leading-snug ring-1 transition disabled:cursor-default ${
                  isMatched
                    ? 'bg-bull/10 text-bull opacity-50 ring-bull/30'
                    : f === 'ko'
                      ? 'animate-shake bg-bear/15 ring-bear'
                      : f === 'ok'
                        ? 'animate-pop bg-bull/20 ring-bull'
                        : selected
                          ? 'bg-ink-800 ring-ink-500 hover:bg-ink-700 hover:ring-accent'
                          : 'bg-ink-800/60 text-ink-300 ring-ink-700'
                }`}
              >
                {pair.definition}
              </button>
            )
          })}
        </div>
      </div>
    </GameLayout>
  )
}
