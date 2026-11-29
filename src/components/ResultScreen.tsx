import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { bigWin, burst } from '../lib/celebrate'
import { sfx } from '../lib/sound'
import type { Mistake } from '../games/engine/useGameSession'
import { Button, Card } from './ui'

interface ResultScreenProps {
  headline: string
  subtitle?: string
  /** 0 → 1; drives the verdict and the confetti. */
  accuracy?: number
  stats: { label: string; value: string | number }[]
  xp: number
  newBest?: boolean
  mistakes?: Mistake[]
  onReplay: () => void
}

function verdict(accuracy: number | undefined): { emoji: string; text: string } {
  if (accuracy === undefined) return { emoji: '🏁', text: 'Session terminée' }
  if (accuracy >= 0.95) return { emoji: '🏆', text: 'Parfait. Tu domines.' }
  if (accuracy >= 0.8) return { emoji: '🚀', text: 'Excellent run !' }
  if (accuracy >= 0.6) return { emoji: '💪', text: 'Solide, encore un effort.' }
  if (accuracy >= 0.4) return { emoji: '📈', text: 'Ça monte. Relance une partie.' }
  return { emoji: '🧠', text: 'Les erreurs, c’est là que tu apprends.' }
}

export function ResultScreen({ headline, subtitle, accuracy, stats, xp, newBest, mistakes = [], onReplay }: ResultScreenProps) {
  useEffect(() => {
    if (accuracy === undefined || accuracy >= 0.8 || newBest) {
      bigWin()
      sfx.win()
    } else if (accuracy >= 0.5) burst()
  }, [accuracy, newBest])

  const { emoji, text } = verdict(accuracy)

  return (
    <div className="animate-slide-up space-y-5">
      <Card className="p-6 text-center">
        <div className="text-5xl">{emoji}</div>
        <p className="mt-2 text-ink-300">{text}</p>
        <div className="mt-3 font-display text-5xl font-bold tracking-tight">{headline}</div>
        {subtitle && <p className="mt-1 text-sm text-ink-300">{subtitle}</p>}
        {newBest && (
          <div className="mt-3 inline-block animate-pop rounded-full bg-gold/20 px-3 py-1 text-sm font-bold text-gold">⭐ Nouveau record !</div>
        )}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="XP gagnés" value={`+${xp}`} highlight />
          {stats.map((s) => (
            <Stat key={s.label} label={s.label} value={s.value} />
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button onClick={onReplay} autoFocus>
            ↻ Rejouer
          </Button>
          <Link to="/" className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold text-ink-200 ring-1 ring-ink-600 hover:bg-ink-800">
            Autre jeu
          </Link>
        </div>
      </Card>

      {mistakes.length > 0 && (
        <Card className="p-5">
          <h2 className="font-display text-lg font-semibold">À revoir ({mistakes.length})</h2>
          <ul className="mt-3 space-y-3">
            {mistakes.map((m, i) => (
              <li key={i} className="rounded-xl bg-ink-850 p-4 text-sm">
                <p className="font-medium text-ink-100">{m.prompt}</p>
                {m.given && <p className="mt-2 text-bear">✗ {m.given}</p>}
                <p className="mt-1 text-bull">✓ {m.expected}</p>
                {m.explanation && <p className="mt-2 text-ink-300">{m.explanation}</p>}
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  )
}

function Stat({ label, value, highlight }: { label: string; value: string | number; highlight?: boolean }) {
  return (
    <div className="rounded-xl bg-ink-850 p-3">
      <div className={`font-display text-2xl font-bold ${highlight ? 'text-gold' : ''}`}>{value}</div>
      <div className="text-xs text-ink-300">{label}</div>
    </div>
  )
}
