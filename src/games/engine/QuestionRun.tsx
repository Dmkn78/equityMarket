import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CHAPTER_BY_ID } from '../../content'
import { ComboBadge, GameLayout, LivesBadge, TimerBadge, XpBadge } from '../../components/GameLayout'
import { ResultScreen } from '../../components/ResultScreen'
import { Button, Card, Kbd, Pill } from '../../components/ui'
import { formatNumber, isClose, parseNumber } from '../../lib/answers'
import { useProgress } from '../../store/progress'
import { expectedLabel, type ChoiceQuestion, type NumericQuestion, type Question } from './question'
import { useGameSession } from './useGameSession'

export interface QuestionRunProps {
  mode: string
  title: string
  /** Fixed list of questions… */
  questions?: Question[]
  /** …or a generator (endless modes, procedurally generated drills). */
  generate?: () => Question
  /** With `generate`: number of questions. Leave undefined with `lives` for an endless run. */
  length?: number
  lives?: number
  /** Global countdown in seconds. */
  timeLimit?: number
  /** Seconds added / removed per answer when `timeLimit` is set. */
  timeBonus?: { correct: number; wrong: number }
  /** 'correct': right answers move on by themselves. 'all': every answer does (speed modes). */
  autoAdvance?: 'correct' | 'all'
  xpPerCorrect?: number
  /** XP for finishing the whole run. */
  completionBonus?: number
  emptyMessage?: string
  restart: () => void
}

type Phase = 'answer' | 'feedback' | 'done'

export function QuestionRun(props: QuestionRunProps) {
  const { questions, generate } = props
  const [first] = useState<Question | undefined>(() => (questions ? questions[0] : generate?.()))

  if (!first) {
    return (
      <GameLayout title={props.title}>
        <Card className="p-8 text-center">
          <div className="text-4xl">🎉</div>
          <p className="mt-3 text-ink-200">{props.emptyMessage ?? 'Rien à jouer avec les chapitres sélectionnés.'}</p>
          <Link to="/" className="mt-5 inline-block rounded-xl bg-accent px-5 py-3 font-semibold text-white">
            Retour
          </Link>
        </Card>
      </GameLayout>
    )
  }
  return <Run {...props} first={first} />
}

function Run({
  mode,
  title,
  questions,
  generate,
  length,
  lives: maxLives,
  timeLimit,
  timeBonus,
  autoAdvance,
  xpPerCorrect = 10,
  completionBonus = 0,
  restart,
  first,
}: QuestionRunProps & { first: Question }) {
  const session = useGameSession()
  const submitScore = useProgress((s) => s.submitScore)
  const total = questions ? questions.length : length

  const [index, setIndex] = useState(0)
  const [current, setCurrent] = useState<Question>(first)
  const [phase, setPhase] = useState<Phase>('answer')
  const [selected, setSelected] = useState<number | null>(null)
  const [input, setInput] = useState('')
  const [lastCorrect, setLastCorrect] = useState(false)
  const [lastGain, setLastGain] = useState(0)
  const [lives, setLives] = useState(maxLives ?? 0)
  const [timeLeft, setTimeLeft] = useState(timeLimit ?? 0)
  const [newBest, setNewBest] = useState(false)

  const livesRef = useRef(maxLives ?? 0)
  const finishedRef = useRef(false)
  const advanceTimer = useRef<number | undefined>(undefined)

  const finish = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    window.clearTimeout(advanceTimer.current)
    const snap = session.read()
    const completed = maxLives === undefined && !timeLimit
    if (completed && completionBonus) session.bonus(completionBonus)
    setNewBest(submitScore(mode, snap.correct))
    setPhase('done')
  }, [session, maxLives, timeLimit, completionBonus, submitScore, mode])

  const next = useCallback(() => {
    window.clearTimeout(advanceTimer.current)
    if (finishedRef.current) return
    const nextIndex = index + 1
    const outOfLives = maxLives !== undefined && livesRef.current <= 0
    const exhausted = total !== undefined && nextIndex >= total
    if (outOfLives || exhausted) {
      finish()
      return
    }
    setIndex(nextIndex)
    setCurrent(questions ? questions[nextIndex] : generate!())
    setSelected(null)
    setInput('')
    setPhase('answer')
  }, [index, maxLives, total, finish, questions, generate])

  const resolve = (correct: boolean, given: string) => {
    if (phase !== 'answer') return
    const { gained } = session.score(correct, {
      itemId: current.itemId,
      xp: xpPerCorrect,
      mistake: correct
        ? undefined
        : { prompt: current.prompt, expected: expectedLabel(current), given, explanation: current.explanation },
    })
    setLastCorrect(correct)
    setLastGain(gained)
    setPhase('feedback')
    if (maxLives !== undefined && !correct) {
      livesRef.current -= 1
      setLives(livesRef.current)
    }
    if (timeLimit && timeBonus) setTimeLeft((t) => Math.max(0, t + (correct ? timeBonus.correct : -timeBonus.wrong)))
    if (autoAdvance === 'all' || (autoAdvance === 'correct' && correct)) {
      advanceTimer.current = window.setTimeout(next, correct ? 600 : 1600)
    }
  }

  const choose = (choice: number) => {
    if (current.type !== 'choice' || phase !== 'answer') return
    setSelected(choice)
    resolve(choice === current.answer, current.choices[choice])
  }

  const submitNumeric = (event?: FormEvent) => {
    event?.preventDefault()
    if (current.type !== 'numeric' || phase !== 'answer') return
    const value = parseNumber(input)
    if (value === null) return
    resolve(isClose(value, current.answer, current.tolerance), `${input}${current.unit ? ` ${current.unit}` : ''}`)
  }

  // Global countdown.
  const running = phase !== 'done'
  useEffect(() => {
    if (!timeLimit || !running) return
    const id = window.setInterval(() => setTimeLeft((t) => t - 1), 1000)
    return () => window.clearInterval(id)
  }, [timeLimit, running])

  useEffect(() => {
    if (timeLimit && timeLeft <= 0) finish()
  }, [timeLimit, timeLeft, finish])

  useEffect(() => () => window.clearTimeout(advanceTimer.current), [])

  // Keyboard: 1-4 / ← → to answer, Enter or Space to continue.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
      if (phase === 'feedback' && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault()
        next()
        return
      }
      if (phase !== 'answer' || current.type !== 'choice') return
      if (current.variant === 'truefalse') {
        if (event.key === 'ArrowLeft' || event.key === '1' || event.key.toLowerCase() === 'v') choose(0)
        if (event.key === 'ArrowRight' || event.key === '2' || event.key.toLowerCase() === 'f') choose(1)
        return
      }
      const n = Number(event.key)
      if (n >= 1 && n <= current.choices.length) choose(n - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (phase === 'done') {
    const answered = session.correct + session.wrong
    return (
      <GameLayout title={title}>
        <ResultScreen
          headline={`${session.correct} / ${answered}`}
          subtitle={timeLimit ? 'bonnes réponses avant la fin du chrono' : maxLives !== undefined ? 'bonnes réponses avant de tomber' : 'bonnes réponses'}
          accuracy={answered ? session.correct / answered : 0}
          xp={session.xp}
          newBest={newBest}
          stats={[
            { label: 'Précision', value: `${answered ? Math.round((session.correct / answered) * 100) : 0}%` },
            { label: 'Meilleur combo', value: session.maxCombo },
            { label: 'Record', value: useProgress.getState().best[mode] ?? 0 },
          ]}
          mistakes={session.mistakes}
          onReplay={restart}
        />
      </GameLayout>
    )
  }

  const chapter = CHAPTER_BY_ID[current.chapter]

  return (
    <GameLayout
      title={title}
      progress={total ? (index + (phase === 'feedback' ? 1 : 0)) / total : undefined}
      hud={
        <>
          <ComboBadge combo={session.combo} />
          {maxLives !== undefined && <LivesBadge lives={lives} max={maxLives} />}
          {timeLimit !== undefined && <TimerBadge seconds={timeLeft} />}
          <XpBadge xp={session.xp} />
        </>
      }
    >
      <div key={current.key + index} className="animate-slide-up space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-300">
          <Pill className={`bg-ink-800 ring-1 ring-ink-600 ${chapter.text}`}>
            {chapter.emoji} Ch.{chapter.number}
          </Pill>
          <span>{current.topic}</span>
          <span className="ml-auto font-mono">{total ? `${index + 1}/${total}` : `#${index + 1}`}</span>
        </div>

        {current.visual && <div className="overflow-hidden rounded-2xl border border-ink-600/70 bg-ink-850 p-3">{current.visual}</div>}

        <p className="font-display text-xl leading-snug font-semibold sm:text-2xl">{current.prompt}</p>

        {current.type === 'choice' ? (
          <Choices question={current} selected={selected} phase={phase} onChoose={choose} />
        ) : (
          <NumericField question={current} value={input} onChange={setInput} onSubmit={submitNumeric} phase={phase} />
        )}

        {phase === 'feedback' && (
          <Feedback correct={lastCorrect} gain={lastGain} question={current} onNext={next} autoAdvancing={autoAdvance === 'all' || (autoAdvance === 'correct' && lastCorrect)} />
        )}
      </div>
    </GameLayout>
  )
}

function Choices({
  question,
  selected,
  phase,
  onChoose,
}: {
  question: ChoiceQuestion
  selected: number | null
  phase: Phase
  onChoose: (i: number) => void
}) {
  const isTf = question.variant === 'truefalse'
  return (
    <div className={isTf ? 'grid grid-cols-2 gap-3' : 'grid gap-3'}>
      {question.choices.map((choice, i) => {
        const answered = phase !== 'answer'
        const isAnswer = i === question.answer
        const isSelected = i === selected
        let tone = 'bg-ink-800 ring-ink-600 hover:bg-ink-700 hover:ring-ink-500'
        if (answered && isAnswer) tone = 'bg-bull/15 ring-bull text-ink-100 animate-pop'
        else if (answered && isSelected) tone = 'bg-bear/15 ring-bear animate-shake'
        else if (answered) tone = 'bg-ink-800 ring-ink-700 opacity-50'
        return (
          <button
            key={i}
            onClick={() => onChoose(i)}
            disabled={answered}
            className={`flex items-center gap-3 rounded-xl px-4 text-left ring-1 transition active:scale-[0.98] disabled:cursor-default ${tone} ${isTf ? 'justify-center py-6 font-display text-xl font-bold' : 'py-3.5'}`}
          >
            {isTf ? (
              <>
                <Kbd>{i === 0 ? '←' : '→'}</Kbd>
                {i === 0 ? '✓ ' : '✗ '}
                {choice}
              </>
            ) : (
              <>
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-ink-700 text-xs font-bold text-ink-300">{i + 1}</span>
                <span className="text-[15px] leading-snug">{choice}</span>
              </>
            )}
          </button>
        )
      })}
    </div>
  )
}

function NumericField({
  question,
  value,
  onChange,
  onSubmit,
  phase,
}: {
  question: NumericQuestion
  value: string
  onChange: (v: string) => void
  onSubmit: (e?: FormEvent) => void
  phase: Phase
}) {
  return (
    <form onSubmit={onSubmit} className="flex gap-3">
      <div className="relative flex-1">
        <input
          autoFocus
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={phase !== 'answer'}
          placeholder="Ta réponse"
          className="w-full rounded-xl bg-ink-800 px-4 py-3.5 font-mono text-lg ring-1 ring-ink-600 outline-none focus:ring-2 focus:ring-accent disabled:opacity-70"
        />
        {question.unit && <span className="absolute top-1/2 right-4 -translate-y-1/2 text-ink-300">{question.unit}</span>}
      </div>
      {phase === 'answer' && (
        <Button type="submit" disabled={parseNumber(value) === null}>
          Valider
        </Button>
      )}
    </form>
  )
}

function Feedback({
  correct,
  gain,
  question,
  onNext,
  autoAdvancing,
}: {
  correct: boolean
  gain: number
  question: Question
  onNext: () => void
  autoAdvancing: boolean
}) {
  return (
    <div className={`animate-slide-up rounded-2xl p-4 ring-1 ${correct ? 'bg-bull/10 ring-bull/40' : 'bg-bear/10 ring-bear/40'}`}>
      <div className="flex items-center gap-3">
        <span className="text-2xl">{correct ? '✅' : '❌'}</span>
        <div className="flex-1">
          <p className="font-display font-semibold">{correct ? 'Bien joué !' : 'Raté'}</p>
          {!correct && question.type === 'numeric' && (
            <p className="text-sm text-ink-200">
              Réponse : <span className="font-mono font-semibold text-bull">{formatNumber(question.answer, question.decimals ?? 2)}{question.unit ? ` ${question.unit}` : ''}</span>
            </p>
          )}
        </div>
        {gain > 0 && <span className="animate-pop font-bold text-gold">+{gain} XP</span>}
      </div>
      {question.explanation && <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-ink-200">{question.explanation}</p>}
      {!autoAdvancing && (
        <Button onClick={onNext} className="mt-4 w-full" autoFocus>
          Continuer <Kbd>Entrée</Kbd>
        </Button>
      )}
    </div>
  )
}
