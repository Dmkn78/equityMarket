import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CHAPTERS, chapterMastery } from '../content'
import { Card, ProgressBar } from '../components/ui'
import { levelInfo } from '../lib/levels'
import { CATEGORIES, DAILY, MODES, type GameMode } from '../games/registry'
import { currentStreak, todayXp, useProgress } from '../store/progress'

export function Home() {
  const state = useProgress()
  const level = levelInfo(state.xp)
  const streak = currentStreak(state)
  const today = todayXp(state)
  const goal = Math.min(1, today / state.dailyGoal)

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-5 pb-16">
      <header className="flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-accent to-cyan text-xl shadow-lg shadow-accent/30">🕯️</div>
        <div className="flex-1">
          <h1 className="font-display text-xl leading-tight font-bold">Equity Arcade</h1>
          <p className="text-xs text-ink-300">Equity markets & trading strategies · Ch. 1 à 4</p>
        </div>
        <button
          onClick={state.toggleSound}
          className="grid size-10 place-items-center rounded-xl bg-ink-800 ring-1 ring-ink-600 hover:bg-ink-700"
          aria-label={state.sound ? 'Couper le son' : 'Activer le son'}
          title={state.sound ? 'Son activé' : 'Son coupé'}
        >
          {state.sound ? '🔊' : '🔇'}
        </button>
      </header>

      {/* Player card */}
      <Card className="mt-5 p-4">
        <div className="flex items-center gap-4">
          <div className="relative grid size-16 shrink-0 place-items-center">
            <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#273149" strokeWidth="3" />
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#8b5cf6" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${level.progress * 97.4} 97.4`} />
            </svg>
            <span className="font-display text-2xl font-bold">{level.level}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-semibold">{level.title}</p>
            <p className="text-xs text-ink-300">
              {state.xp} XP · encore {level.toNext} XP pour le niveau {level.level + 1}
            </p>
            <ProgressBar value={level.progress} className="mt-2" />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-ink-850 p-3">
            <div className={`font-display text-2xl font-bold ${streak > 0 ? 'text-gold' : 'text-ink-400'}`}>🔥 {streak}</div>
            <div className="text-xs text-ink-300">{streak > 1 ? 'jours d’affilée' : streak === 1 ? 'jour de série' : 'Lance ta série aujourd’hui'}</div>
          </div>
          <div className="rounded-xl bg-ink-850 p-3">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-2xl font-bold">{today}</span>
              <span className="text-xs text-ink-300">/ {state.dailyGoal} XP</span>
            </div>
            <ProgressBar value={goal} className="mt-2" barClass={goal >= 1 ? 'bg-bull' : 'bg-gold'} />
            <div className="mt-1 text-xs text-ink-300">{goal >= 1 ? 'Objectif du jour ✓' : 'Objectif du jour'}</div>
          </div>
        </div>
      </Card>

      {/* Chapter filter */}
      <section className="mt-6">
        <h2 className="text-xs font-semibold tracking-widest text-ink-300 uppercase">Chapitres à réviser</h2>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {CHAPTERS.map((chapter) => {
            const active = state.chapters.includes(chapter.id)
            const mastery = chapterMastery(chapter.id, state.stats)
            return (
              <button
                key={chapter.id}
                onClick={() => state.toggleChapter(chapter.id)}
                aria-pressed={active}
                className={`rounded-xl p-3 text-left ring-1 transition ${active ? 'bg-ink-800 ring-ink-500' : 'bg-ink-900 opacity-45 ring-ink-700'}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg">{chapter.emoji}</span>
                  <span className={`text-xs font-bold ${active ? chapter.text : 'text-ink-400'}`}>{active ? '✓' : ''}</span>
                </div>
                <div className="mt-1 text-sm font-semibold">Ch. {chapter.number}</div>
                <div className="truncate text-[11px] text-ink-300">{chapter.short}</div>
                <ProgressBar value={mastery} className="mt-2 h-1.5" barClass={chapter.bg} />
                <div className="mt-1 text-[10px] text-ink-400">Maîtrise {Math.round(mastery * 100)} %</div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Daily run */}
      <Link
        to={`/play/${DAILY.id}`}
        className={`group mt-6 block rounded-3xl border border-accent/40 bg-gradient-to-br ${DAILY.tint} to-ink-800 p-5 shadow-xl shadow-accent/10 transition hover:border-accent`}
      >
        <div className="flex items-center gap-4">
          <span className="text-4xl transition group-hover:scale-110">{DAILY.emoji}</span>
          <div className="flex-1">
            <p className="font-display text-xl font-bold">{DAILY.title}</p>
            <p className="text-sm text-ink-200">{DAILY.tagline}</p>
          </div>
          <span className="rounded-xl bg-accent px-4 py-2 font-semibold text-white">Go</span>
        </div>
      </Link>

      {CATEGORIES.map((category) => {
        const modes = MODES.filter((m) => m.category === category.id)
        return (
          <section key={category.id} className="mt-7">
            <h2 className="font-display text-lg font-semibold">{category.title}</h2>
            <p className="text-xs text-ink-300">{category.subtitle}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {modes.map((mode) => (
                <ModeCard key={mode.id} mode={mode} best={state.best[mode.id]} enabled={mode.chapters.some((c) => state.chapters.includes(c))} />
              ))}
            </div>
          </section>
        )
      })}

      {/* Separate static page (public/calcul-stochastique/), not part of the Equity question banks */}
      <section className="mt-7">
        <h2 className="font-display text-lg font-semibold">Calcul stochastique</h2>
        <p className="text-xs text-ink-300">Flashcards pour reconstruire les démonstrations du cours de T. Guillaume</p>
        <a
          href="./calcul-stochastique/"
          className="mt-3 flex items-center gap-3 rounded-2xl border border-ink-600/70 bg-gradient-to-br from-emerald-500/20 to-ink-800 p-4 transition hover:-translate-y-0.5 hover:border-ink-400 hover:shadow-lg active:scale-[0.99]"
        >
          <span className="text-3xl">∫</span>
          <div className="min-w-0 flex-1">
            <p className="font-display font-semibold">Démos du cours</p>
            <p className="text-[13px] leading-snug text-ink-300">Intégrale d’Itô · Évaluation des actifs contingents · petits jeux</p>
          </div>
        </a>
      </section>

      <footer className="mt-10 text-center text-xs text-ink-400">
        <p>Contenu tiré du cours (slides + fiches Visual Active Recall). Chapitre 4 : jusqu’au DDM, sans le CAPM.</p>
        <p className="mt-1">Ta progression reste dans ce navigateur.</p>
        <ResetButton onReset={state.resetProgress} />
      </footer>
    </div>
  )
}

function ModeCard({ mode, best, enabled }: { mode: GameMode; best?: number; enabled: boolean }) {
  const body = (
    <>
      <span className="text-3xl">{mode.emoji}</span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="font-display font-semibold">{mode.title}</p>
          {best !== undefined && best > 0 && <span className="rounded-md bg-gold/15 px-1.5 py-0.5 text-[10px] font-bold text-gold">★ {best}</span>}
        </div>
        <p className="text-[13px] leading-snug text-ink-300">{enabled ? mode.tagline : 'Active le chapitre 3 pour jouer.'}</p>
      </div>
    </>
  )
  const className = `flex items-center gap-3 rounded-2xl border border-ink-600/70 bg-gradient-to-br ${mode.tint} to-ink-800 p-4 transition`
  if (!enabled) return <div className={`${className} opacity-40`}>{body}</div>
  return (
    <Link to={`/play/${mode.id}`} className={`${className} hover:-translate-y-0.5 hover:border-ink-400 hover:shadow-lg active:scale-[0.99]`}>
      {body}
    </Link>
  )
}

/** Two-step reset, confirmed inside the page (native confirm dialogs are not available everywhere). */
function ResetButton({ onReset }: { onReset: () => void }) {
  const [armed, setArmed] = useState(false)
  if (!armed) {
    return (
      <button className="mt-3 underline decoration-dotted hover:text-ink-200" onClick={() => setArmed(true)}>
        Réinitialiser la progression
      </button>
    )
  }
  return (
    <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
      <span className="text-ink-200">Effacer XP, série et cartes ?</span>
      <button
        className="rounded-lg bg-bear px-3 py-1 font-semibold text-white"
        onClick={() => {
          onReset()
          setArmed(false)
        }}
      >
        Oui, effacer
      </button>
      <button className="rounded-lg px-3 py-1 ring-1 ring-ink-600" onClick={() => setArmed(false)}>
        Annuler
      </button>
    </div>
  )
}
