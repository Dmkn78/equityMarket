import { useEffect } from 'react'
import { bigWin } from '../lib/celebrate'
import { sfx } from '../lib/sound'
import { useProgress } from '../store/progress'

/** Level-up / daily-goal banner, shown above whatever is on screen. */
export function CelebrationToast() {
  const celebration = useProgress((s) => s.celebration)
  const dismiss = useProgress((s) => s.dismissCelebration)

  useEffect(() => {
    if (!celebration) return
    sfx.levelUp()
    bigWin()
    const id = window.setTimeout(dismiss, 3200)
    return () => window.clearTimeout(id)
  }, [celebration, dismiss])

  if (!celebration) return null
  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <button
        onClick={dismiss}
        className="pointer-events-auto animate-pop rounded-2xl border border-gold/50 bg-ink-800/95 px-5 py-3 text-center shadow-2xl shadow-gold/20 backdrop-blur"
      >
        {celebration.kind === 'level' ? (
          <>
            <div className="text-xs font-semibold tracking-widest text-gold uppercase">Level up !</div>
            <div className="font-display text-xl font-bold">
              Niveau {celebration.level} · {celebration.title}
            </div>
          </>
        ) : (
          <>
            <div className="text-xs font-semibold tracking-widest text-gold uppercase">Objectif du jour</div>
            <div className="font-display text-xl font-bold">Atteint ! La série continue 🔥</div>
          </>
        )}
      </button>
    </div>
  )
}
