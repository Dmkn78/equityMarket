import { useEffect, useState } from 'react'
import { CHAPTER_BY_ID, collect } from '../../content'
import { ComboBadge, GameLayout, XpBadge } from '../../components/GameLayout'
import { ResultScreen } from '../../components/ResultScreen'
import { Button, Kbd, Pill } from '../../components/ui'
import { sfx } from '../../lib/sound'
import { prioritize } from '../../lib/srs'
import { useProgress } from '../../store/progress'
import { useGameSession } from '../engine/useGameSession'
import type { GameProps } from '../types'

const SESSION_SIZE = 20

/** Leitner flashcards: due and failed cards first, flip, then say honestly if you knew it. */
export function Flashcards({ chapters, restart }: GameProps) {
  const [deck] = useState(() => prioritize(collect('flashcards', chapters), useProgress.getState().stats).slice(0, SESSION_SIZE))
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [done, setDone] = useState(false)
  const session = useGameSession()

  const card = deck[index]

  const flip = () => {
    setFlipped((f) => !f)
    sfx.tap()
  }

  const grade = (knew: boolean, easy = false) => {
    if (!flipped || done) return
    session.score(knew, {
      itemId: card.id,
      xp: easy ? 8 : 5,
      srsStep: easy ? 2 : 1,
      mistake: knew ? undefined : { prompt: card.front, expected: card.back },
    })
    if (index + 1 >= deck.length) {
      setDone(true)
      return
    }
    setFlipped(false)
    setIndex(index + 1)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        if (!flipped) flip()
      }
      if (!flipped) return
      if (e.key === '1' || e.key === 'ArrowLeft') grade(false)
      if (e.key === '2' || e.key === 'ArrowRight') grade(true)
      if (e.key === '3' || e.key === 'ArrowUp') grade(true, true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (deck.length === 0) {
    return (
      <GameLayout title="Flashcards">
        <p className="text-ink-300">Pas de cartes pour ces chapitres.</p>
      </GameLayout>
    )
  }

  if (done) {
    const total = session.correct + session.wrong
    return (
      <GameLayout title="Flashcards">
        <ResultScreen
          headline={`${session.correct} / ${total}`}
          subtitle="cartes sues"
          accuracy={session.correct / total}
          xp={session.xp}
          stats={[
            { label: 'À revoir', value: session.wrong },
            { label: 'Meilleure série', value: session.maxCombo },
          ]}
          mistakes={session.mistakes}
          onReplay={restart}
        />
      </GameLayout>
    )
  }

  const chapter = CHAPTER_BY_ID[card.chapter]
  const box = useProgress.getState().stats[card.id]?.box

  return (
    <GameLayout
      title="Flashcards"
      progress={index / deck.length}
      hud={
        <>
          <ComboBadge combo={session.combo} />
          <XpBadge xp={session.xp} />
        </>
      }
    >
      <div className="flex items-center gap-2 text-xs text-ink-300">
        <Pill className={`bg-ink-800 ring-1 ring-ink-600 ${chapter.text}`}>
          {chapter.emoji} Ch.{chapter.number}
        </Pill>
        <span>{card.topic}</span>
        <span className="ml-auto">{box === undefined ? '✨ Nouvelle' : `Boîte ${box}/5`}</span>
      </div>

      <button key={card.id} onClick={flip} className="flip-scene mt-4 block w-full animate-slide-up text-left" aria-label="Retourner la carte">
        <div className={`flip-card min-h-80 sm:min-h-80 ${flipped ? 'is-flipped' : ''}`}>
          <div className="flip-face flex flex-col justify-center overflow-y-auto rounded-3xl border border-ink-600 bg-gradient-to-br from-ink-800 to-ink-850 p-6 shadow-xl">
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">Question</p>
            <p className="mt-3 font-display text-xl leading-snug font-semibold sm:text-2xl">{card.front}</p>
            <p className="mt-auto pt-6 text-center text-sm text-ink-400">
              Touche pour retourner <Kbd>Espace</Kbd>
            </p>
          </div>
          <div className="flip-face back flex flex-col justify-center overflow-y-auto rounded-3xl border border-accent/50 bg-gradient-to-br from-accent/15 to-ink-850 p-6 shadow-xl shadow-accent/10">
            <p className="text-xs font-semibold tracking-widest text-cyan uppercase">Réponse</p>
            <p className="mt-3 text-base leading-relaxed text-ink-100 sm:text-lg">{card.back}</p>
          </div>
        </div>
      </button>

      <div className={`mt-5 grid grid-cols-3 gap-3 transition ${flipped ? 'opacity-100' : 'pointer-events-none opacity-30'}`}>
        <Button variant="danger" onClick={() => grade(false)}>
          Raté <Kbd>1</Kbd>
        </Button>
        <Button variant="subtle" onClick={() => grade(true)}>
          Su <Kbd>2</Kbd>
        </Button>
        <Button variant="success" onClick={() => grade(true, true)}>
          Facile <Kbd>3</Kbd>
        </Button>
      </div>
      <p className="mt-3 text-center text-xs text-ink-400">Sois honnête : « Raté » renvoie la carte en boîte 0, elle reviendra vite.</p>
    </GameLayout>
  )
}
