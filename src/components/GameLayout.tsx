import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { comboMultiplier } from '../lib/levels'
import { ProgressBar } from './ui'

interface GameLayoutProps {
  title: string
  /** 0 → 1, hidden when undefined (endless modes). */
  progress?: number
  hud?: ReactNode
  children: ReactNode
}

export function GameLayout({ title, progress, hud, children }: GameLayoutProps) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-4 pb-10">
      <header className="sticky top-[env(safe-area-inset-top,0px)] z-20 -mx-4 bg-ink-900/85 px-4 pt-3 pb-3 backdrop-blur">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            aria-label="Retour à l'accueil"
            className="grid size-9 shrink-0 place-items-center rounded-xl bg-ink-800 text-ink-200 ring-1 ring-ink-600 transition hover:bg-ink-700"
          >
            ←
          </Link>
          <h1 className="min-w-0 flex-1 truncate font-display text-lg font-semibold">{title}</h1>
          <div className="flex shrink-0 items-center gap-2">{hud}</div>
        </div>
        {progress !== undefined && <ProgressBar value={progress} className="mt-3" />}
      </header>
      <main className="flex flex-1 flex-col pt-4">{children}</main>
    </div>
  )
}

export function ComboBadge({ combo }: { combo: number }) {
  if (combo < 2) return null
  const multiplier = comboMultiplier(combo)
  return (
    <span
      key={combo}
      className={`animate-pop rounded-lg px-2 py-1 text-xs font-bold ${multiplier >= 3 ? 'animate-glow bg-gold/20 text-gold' : 'bg-accent/20 text-accent'}`}
      title={`Combo ${combo}`}
    >
      🔥 {combo}
      {multiplier > 1 && <span className="ml-1 opacity-80">×{multiplier}</span>}
    </span>
  )
}

export function XpBadge({ xp }: { xp: number }) {
  return (
    <span className="relative rounded-lg bg-ink-800 px-2 py-1 text-xs font-bold text-gold ring-1 ring-ink-600">
      {xp} XP
    </span>
  )
}

export function LivesBadge({ lives, max }: { lives: number; max: number }) {
  return (
    <span className="text-sm tracking-tight" aria-label={`${lives} vies`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < lives ? '' : 'opacity-20 grayscale'}>
          ❤️
        </span>
      ))}
    </span>
  )
}

export function TimerBadge({ seconds }: { seconds: number }) {
  const low = seconds <= 10
  return (
    <span className={`rounded-lg px-2 py-1 font-mono text-xs font-bold ring-1 ${low ? 'animate-pulse bg-bear/20 text-bear ring-bear/40' : 'bg-ink-800 text-ink-100 ring-ink-600'}`}>
      ⏱ {Math.max(0, seconds)}s
    </span>
  )
}
