import { useEffect, useState } from 'react'
import { CHAPTER_BY_ID, collect } from '../../content'
import { ComboBadge, GameLayout, XpBadge } from '../../components/GameLayout'
import { ResultScreen } from '../../components/ResultScreen'
import { Kbd, Pill } from '../../components/ui'
import { sample, shuffle } from '../../lib/random'
import { useProgress } from '../../store/progress'
import { useGameSession } from '../engine/useGameSession'
import type { GameProps } from '../types'

const SETS = 3
const BUCKET_STYLES = ['from-cyan/25 ring-cyan/50', 'from-accent/25 ring-accent/50', 'from-gold/25 ring-gold/50']

/** One card at a time: send it to the right bucket as fast as you can. */
export function ClassifyGame({ chapters, restart }: GameProps) {
  const [sets] = useState(() => sample(collect('classify', chapters), SETS).map((set) => ({ ...set, items: shuffle(set.items) })))
  const [setIndex, setSetIndex] = useState(0)
  const [itemIndex, setItemIndex] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; bucket: number } | null>(null)
  const [done, setDone] = useState(false)
  const [newBest, setNewBest] = useState(false)
  const session = useGameSession()
  const submitScore = useProgress((s) => s.submitScore)

  const set = sets[setIndex]
  const item = set?.items[itemIndex]

  const answer = (bucket: number) => {
    if (!set || !item || feedback) return
    const ok = bucket === item.bucket
    session.score(ok, {
      xp: 5,
      mistake: ok ? undefined : { prompt: `${set.title} : « ${item.text} »`, expected: set.buckets[item.bucket], given: set.buckets[bucket] },
    })
    setFeedback({ ok, bucket })
    window.setTimeout(
      () => {
        setFeedback(null)
        if (itemIndex + 1 < set.items.length) {
          setItemIndex(itemIndex + 1)
        } else if (setIndex + 1 < sets.length) {
          setSetIndex(setIndex + 1)
          setItemIndex(0)
        } else {
          setNewBest(submitScore('classify', session.read().correct))
          setDone(true)
        }
      },
      ok ? 350 : 1100,
    )
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key)
      if (set && n >= 1 && n <= set.buckets.length) answer(n - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (sets.length === 0) {
    return (
      <GameLayout title="Trie-moi ça">
        <p className="text-ink-300">Rien à trier pour ces chapitres.</p>
      </GameLayout>
    )
  }

  if (done) {
    const total = session.correct + session.wrong
    return (
      <GameLayout title="Trie-moi ça">
        <ResultScreen
          headline={`${session.correct} / ${total}`}
          subtitle="cartes bien rangées"
          accuracy={session.correct / total}
          xp={session.xp}
          newBest={newBest}
          stats={[{ label: 'Meilleur combo', value: session.maxCombo }]}
          mistakes={session.mistakes}
          onReplay={restart}
        />
      </GameLayout>
    )
  }

  const totalItems = sets.reduce((n, s) => n + s.items.length, 0)
  const doneItems = sets.slice(0, setIndex).reduce((n, s) => n + s.items.length, 0) + itemIndex
  const chapter = CHAPTER_BY_ID[set.chapter]

  return (
    <GameLayout
      title="Trie-moi ça"
      progress={doneItems / totalItems}
      hud={
        <>
          <ComboBadge combo={session.combo} />
          <XpBadge xp={session.xp} />
        </>
      }
    >
      <div className="space-y-5">
        <div className="flex items-center gap-2 text-xs text-ink-300">
          <Pill className={`bg-ink-800 ring-1 ring-ink-600 ${chapter.text}`}>
            {chapter.emoji} Ch.{chapter.number}
          </Pill>
          <span>{set.title}</span>
          <span className="ml-auto font-mono">
            {itemIndex + 1}/{set.items.length}
          </span>
        </div>

        <div
          key={`${setIndex}-${itemIndex}`}
          className={`grid min-h-36 animate-pop place-items-center rounded-3xl border p-6 text-center font-display text-xl font-semibold shadow-xl transition ${
            feedback ? (feedback.ok ? 'border-bull bg-bull/10' : 'animate-shake border-bear bg-bear/10') : 'border-ink-600 bg-ink-800'
          }`}
        >
          {item.text}
        </div>

        {feedback && !feedback.ok && (
          <p className="animate-fade-in text-center text-sm text-ink-200">
            C’était : <span className="font-semibold text-bull">{set.buckets[item.bucket]}</span>
          </p>
        )}

        <div className={`grid gap-3 ${set.buckets.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {set.buckets.map((bucket, i) => (
            <button
              key={bucket}
              onClick={() => answer(i)}
              className={`min-h-24 rounded-2xl bg-gradient-to-b to-ink-800 p-3 text-sm font-semibold ring-1 transition active:scale-[0.97] ${BUCKET_STYLES[i]} ${
                feedback?.bucket === i ? (feedback.ok ? 'ring-2 ring-bull' : 'ring-2 ring-bear') : ''
              }`}
            >
              <Kbd>{i + 1}</Kbd> {bucket}
            </button>
          ))}
        </div>
      </div>
    </GameLayout>
  )
}
