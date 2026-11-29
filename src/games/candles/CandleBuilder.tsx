import { useEffect, useMemo, useState } from 'react'
import { ComboBadge, GameLayout, XpBadge } from '../../components/GameLayout'
import { ResultScreen } from '../../components/ResultScreen'
import { Button, Card, Kbd } from '../../components/ui'
import { burst } from '../../lib/celebrate'
import { sample } from '../../lib/random'
import { useProgress } from '../../store/progress'
import type { GameProps } from '../types'
import { useGameSession } from '../engine/useGameSession'
import { bodySize, fullRange, lowerShadow, trendRun, upperShadow, type Candle } from './model'
import { BUILD_TARGETS, type BuildTarget } from './rules'

const ROUNDS = 6
const MIN = 88
const MAX = 112
const START: Candle = { o: 99, h: 102, l: 97, c: 101 }

export function CandleBuilder({ restart }: GameProps) {
  const [targets] = useState(() => sample(BUILD_TARGETS, ROUNDS))
  const [round, setRound] = useState(0)
  const [k, setK] = useState<Candle>(START)
  const [checked, setChecked] = useState(false)
  const [attempted, setAttempted] = useState(false)
  const [solved, setSolved] = useState(false)
  const [done, setDone] = useState(false)
  const [newBest, setNewBest] = useState(false)
  const session = useGameSession()
  const submitScore = useProgress((s) => s.submitScore)

  const target = targets[round]
  const context = useMemo(
    () => (target.context ? trendRun(target.context, 6, target.context === 'up' ? 93 : 107, 1.2) : []),
    [target],
  )
  const results = target.rules.map((rule) => ({ rule, ok: rule.test(k) }))

  const update = (field: keyof Candle, value: number) => {
    setChecked(false)
    setK((prev) => {
      const next = { ...prev, [field]: value }
      if (field === 'o' || field === 'c') {
        next.h = Math.max(next.h, value)
        next.l = Math.min(next.l, value)
      }
      if (field === 'h') next.h = Math.max(value, next.o, next.c)
      if (field === 'l') next.l = Math.min(value, next.o, next.c)
      return next
    })
  }

  const validate = () => {
    if (solved) return
    const ok = results.every((r) => r.ok)
    setChecked(true)
    if (!attempted) {
      setAttempted(true)
      session.score(ok, {
        xp: 20,
        mistake: ok ? undefined : { prompt: `Dessiner : ${target.name}`, expected: target.rules.map((r) => r.label).join(' · ') },
      })
    }
    if (ok) {
      setSolved(true)
      burst()
    }
  }

  const showMe = () => {
    if (!attempted) {
      setAttempted(true)
      session.score(false, { mistake: { prompt: `Dessiner : ${target.name}`, expected: target.rules.map((r) => r.label).join(' · ') } })
    }
    setK(target.example)
    setChecked(true)
    setSolved(true)
  }

  const next = () => {
    if (round + 1 >= targets.length) {
      setNewBest(submitScore('builder', session.read().correct))
      setDone(true)
      return
    }
    setRound(round + 1)
    setK(START)
    setChecked(false)
    setAttempted(false)
    setSolved(false)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter') return
      e.preventDefault()
      if (solved) next()
      else validate()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (done) {
    return (
      <GameLayout title="Dessine la bougie">
        <ResultScreen
          headline={`${session.correct} / ${targets.length}`}
          subtitle="bougies réussies du premier coup"
          accuracy={session.correct / targets.length}
          xp={session.xp}
          newBest={newBest}
          stats={[{ label: 'Meilleur combo', value: session.maxCombo }]}
          mistakes={session.mistakes}
          onReplay={restart}
        />
      </GameLayout>
    )
  }

  return (
    <GameLayout
      title="Dessine la bougie"
      progress={(round + (solved ? 1 : 0)) / targets.length}
      hud={
        <>
          <ComboBadge combo={session.combo} />
          <XpBadge xp={session.xp} />
        </>
      }
    >
      <div key={round} className="animate-slide-up space-y-4">
        <Card className="p-4">
          <p className="text-xs tracking-wider text-ink-300 uppercase">Manche {round + 1} / {targets.length}</p>
          <p className="mt-1 font-display text-2xl font-bold text-accent">{target.name}</p>
          <p className="mt-1 text-sm text-ink-200">{target.brief}</p>
        </Card>

        <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-ink-600/70 bg-ink-850 p-3">
            <BuilderChart context={context} candle={k} />
            <div className="mt-2 grid grid-cols-4 gap-1 text-center text-[11px] text-ink-300">
              <Metric label="Corps" value={bodySize(k)} />
              <Metric label="Mèche haute" value={upperShadow(k)} />
              <Metric label="Mèche basse" value={lowerShadow(k)} />
              <Metric label="Range" value={fullRange(k)} />
            </div>
          </div>

          <Card className="space-y-3 p-4">
            <Slider label="High (H)" value={k.h} onChange={(v) => update('h', v)} disabled={solved} />
            <Slider label="Open (O)" value={k.o} onChange={(v) => update('o', v)} disabled={solved} />
            <Slider label="Close (C)" value={k.c} onChange={(v) => update('c', v)} disabled={solved} />
            <Slider label="Low (L)" value={k.l} onChange={(v) => update('l', v)} disabled={solved} />
          </Card>
        </div>

        {checked && <RuleList results={results} />}

        <div className="flex gap-3">
          {solved ? (
            <Button className="flex-1" onClick={next} autoFocus>
              {round + 1 >= targets.length ? 'Voir le score' : 'Bougie suivante'} <Kbd>Entrée</Kbd>
            </Button>
          ) : (
            <>
              <Button className="flex-1" onClick={validate}>
                Valider <Kbd>Entrée</Kbd>
              </Button>
              <Button variant="ghost" onClick={showMe}>
                Montre-moi
              </Button>
            </>
          )}
        </div>
        {target.context && solved && <ContextNote target={target} />}
      </div>
    </GameLayout>
  )
}

function ContextNote({ target }: { target: BuildTarget }) {
  return (
    <p className="text-sm text-ink-300">
      Rappel : la forme seule ne suffit pas, c’est le contexte ({target.context === 'up' ? 'après une hausse' : 'après une baisse'}) qui donne son nom à la bougie, et il faut une
      confirmation sur la bougie suivante.
    </p>
  )
}

function RuleList({ results }: { results: { rule: { label: string }; ok: boolean }[] }) {
  return (
    <ul className="animate-fade-in space-y-1.5 rounded-2xl bg-ink-850 p-4 text-sm">
      {results.map(({ rule, ok }) => (
        <li key={rule.label} className={ok ? 'text-bull' : 'text-bear'}>
          {ok ? '✓' : '✗'} {rule.label}
        </li>
      ))}
    </ul>
  )
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-ink-800 py-1">
      <div className="font-mono text-sm text-ink-100">{value.toFixed(1)}</div>
      {label}
    </div>
  )
}

function Slider({ label, value, onChange, disabled }: { label: string; value: number; onChange: (v: number) => void; disabled: boolean }) {
  return (
    <label className="block">
      <div className="flex justify-between text-sm">
        <span className="text-ink-200">{label}</span>
        <span className="font-mono text-ink-100">{value.toFixed(1)}</span>
      </div>
      <input
        type="range"
        min={MIN}
        max={MAX}
        step={0.5}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full"
      />
    </label>
  )
}

/** Fixed-scale chart so the candle does not jump while sliders move. */
function BuilderChart({ context, candle: k }: { context: Candle[]; candle: Candle }) {
  const W = 220
  const H = 240
  const y = (p: number) => 8 + ((MAX - p) / (MAX - MIN)) * (H - 16)
  const slot = 18
  const bull = k.c > k.o
  const doji = k.c === k.o
  const color = doji ? '#c4cbdb' : bull ? '#22c55e' : '#f43f5e'
  const cx = W - 45
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block h-auto w-full max-w-xs" role="img" aria-label="Ta bougie">
      {[90, 95, 100, 105, 110].map((p) => (
        <g key={p}>
          <line x1={0} x2={W} y1={y(p)} y2={y(p)} stroke="#273149" strokeWidth={0.6} />
          <text x={2} y={y(p) - 2} fontSize={8} fill="#66728f">{p}</text>
        </g>
      ))}
      {context.map((c, i) => {
        const x = 24 + i * slot
        const col = c.c >= c.o ? '#22c55e' : '#f43f5e'
        return (
          <g key={i} opacity={0.35}>
            <line x1={x} x2={x} y1={y(c.h)} y2={y(c.l)} stroke={col} strokeWidth={1.2} />
            <rect x={x - 5} y={y(Math.max(c.o, c.c))} width={10} height={Math.max(y(Math.min(c.o, c.c)) - y(Math.max(c.o, c.c)), 1)} fill={col} />
          </g>
        )
      })}
      <line x1={cx} x2={cx} y1={y(k.h)} y2={y(k.l)} stroke={color} strokeWidth={2.5} strokeLinecap="round" />
      {doji ? (
        <line x1={cx - 18} x2={cx + 18} y1={y(k.o)} y2={y(k.o)} stroke={color} strokeWidth={3} />
      ) : (
        <rect x={cx - 18} y={y(Math.max(k.o, k.c))} width={36} height={Math.max(y(Math.min(k.o, k.c)) - y(Math.max(k.o, k.c)), 2)} rx={2} fill={color} />
      )}
      <text x={cx + 24} y={y(k.h) + 3} fontSize={9} fill="#94a0bb">H</text>
      <text x={cx + 24} y={y(k.l) + 3} fontSize={9} fill="#94a0bb">L</text>
    </svg>
  )
}
