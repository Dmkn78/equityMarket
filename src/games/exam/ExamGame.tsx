import { useEffect, useState } from 'react'
import { CHAPTER_BY_ID, collect } from '../../content'
import { GameLayout, TimerBadge, XpBadge } from '../../components/GameLayout'
import { ResultScreen } from '../../components/ResultScreen'
import { Button, Card, Pill } from '../../components/ui'
import { prioritize } from '../../lib/srs'
import { sfx } from '../../lib/sound'
import { useProgress } from '../../store/progress'
import { useGameSession } from '../engine/useGameSession'
import type { GameProps } from '../types'

const QUESTIONS = 3
/** Exam pace: 80 minutes for 18 questions ≈ 4 minutes each. */
const SECONDS_PER_QUESTION = 240

/**
 * Exam simulation: answer an open question against the clock (in your head, on paper or in the box),
 * then tick the key points you actually covered. Honest self-grading = real progress.
 */
export function ExamGame({ chapters, restart }: GameProps) {
  const [questions] = useState(() => prioritize(collect('openQuestions', chapters), useProgress.getState().stats).slice(0, QUESTIONS))
  const [index, setIndex] = useState(0)
  const [notes, setNotes] = useState('')
  const [revealed, setRevealed] = useState(false)
  const [ticked, setTicked] = useState<boolean[]>([])
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION)
  const [points, setPoints] = useState({ got: 0, total: 0 })
  const [done, setDone] = useState(false)
  const session = useGameSession()

  const question = questions[index]

  useEffect(() => {
    if (revealed || done) return
    const id = window.setInterval(() => setTimeLeft((t) => t - 1), 1000)
    return () => window.clearInterval(id)
  }, [revealed, done, index])

  if (!question) {
    return (
      <GameLayout title="Mode Exam">
        <p className="text-ink-300">Pas de questions ouvertes pour ces chapitres.</p>
      </GameLayout>
    )
  }

  const reveal = () => {
    setRevealed(true)
    setTicked(question.keyPoints.map(() => false))
    sfx.tap()
  }

  const validate = () => {
    const got = ticked.filter(Boolean).length
    const share = got / question.keyPoints.length
    session.score(share >= 0.6, {
      itemId: question.id,
      xp: got * 6,
      mistake: share >= 0.6 ? undefined : { prompt: question.question, expected: question.modelAnswer },
    })
    setPoints((p) => ({ got: p.got + got, total: p.total + question.keyPoints.length }))
    if (index + 1 >= questions.length) {
      setDone(true)
      return
    }
    setIndex(index + 1)
    setNotes('')
    setRevealed(false)
    setTimeLeft(SECONDS_PER_QUESTION)
  }

  if (done) {
    return (
      <GameLayout title="Mode Exam">
        <ResultScreen
          headline={`${points.got} / ${points.total}`}
          subtitle="points clés couverts"
          accuracy={points.total ? points.got / points.total : 0}
          xp={session.xp}
          stats={[{ label: 'Questions validées', value: `${session.correct}/${questions.length}` }]}
          mistakes={session.mistakes}
          onReplay={restart}
        />
      </GameLayout>
    )
  }

  const chapter = CHAPTER_BY_ID[question.chapter]

  return (
    <GameLayout
      title="Mode Exam"
      progress={index / questions.length}
      hud={
        <>
          {!revealed && <TimerBadge seconds={timeLeft} />}
          <XpBadge xp={session.xp} />
        </>
      }
    >
      <div key={question.id} className="animate-slide-up space-y-4">
        <div className="flex items-center gap-2 text-xs text-ink-300">
          <Pill className={`bg-ink-800 ring-1 ring-ink-600 ${chapter.text}`}>
            {chapter.emoji} Ch.{chapter.number}
          </Pill>
          <span>{question.topic}</span>
          <span className="ml-auto font-mono">
            Q{index + 1}/{questions.length}
          </span>
        </div>

        <Card className="p-5">
          <p className="font-display text-xl leading-snug font-semibold">{question.question}</p>
          <p className="mt-2 text-xs text-ink-400">Structure attendue : définition → mécanisme → application / nuance.</p>
        </Card>

        {!revealed ? (
          <>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={6}
              placeholder="Écris ta réponse ou juste tes mots-clés (optionnel, tu peux aussi répondre à voix haute)…"
              className="w-full rounded-2xl bg-ink-800 p-4 text-sm ring-1 ring-ink-600 outline-none focus:ring-2 focus:ring-accent"
            />
            {timeLeft <= 0 && <p className="text-sm text-bear">⏰ Temps écoulé : à l’exam, tu passerais à la suite.</p>}
            <Button className="w-full" onClick={reveal}>
              Voir la correction
            </Button>
          </>
        ) : (
          <div className="animate-slide-up space-y-4">
            {notes.trim() && (
              <Card className="p-4">
                <p className="text-xs font-semibold tracking-wider text-ink-400 uppercase">Ta réponse</p>
                <p className="mt-2 text-sm whitespace-pre-line text-ink-200">{notes}</p>
              </Card>
            )}
            <Card className="p-4">
              <p className="text-xs font-semibold tracking-wider text-cyan uppercase">Points clés : coche ceux que tu as donnés</p>
              <ul className="mt-3 space-y-2">
                {question.keyPoints.map((point, i) => (
                  <li key={i}>
                    <label className={`flex cursor-pointer gap-3 rounded-xl p-3 text-sm ring-1 transition ${ticked[i] ? 'bg-bull/10 ring-bull/50' : 'bg-ink-850 ring-ink-700'}`}>
                      <input
                        type="checkbox"
                        checked={ticked[i] ?? false}
                        onChange={() => setTicked((t) => t.map((v, j) => (j === i ? !v : v)))}
                        className="mt-0.5 size-4 accent-[#22c55e]"
                      />
                      {point}
                    </label>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-4">
              <p className="text-xs font-semibold tracking-wider text-accent uppercase">Réponse modèle</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-200">{question.modelAnswer}</p>
            </Card>
            <Button className="w-full" onClick={validate}>
              Valider ({ticked.filter(Boolean).length}/{question.keyPoints.length})
            </Button>
          </div>
        )}
      </div>
    </GameLayout>
  )
}
