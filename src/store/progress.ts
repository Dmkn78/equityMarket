import { create } from 'zustand'
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware'
import type { ChapterId } from '../content/types'
import { dayKey, yesterdayKey } from '../lib/dates'
import { levelInfo } from '../lib/levels'
import { nextStat, type ItemStat } from '../lib/srs'

export type Celebration = { kind: 'level'; level: number; title: string } | { kind: 'goal' }

interface ProgressState {
  xp: number
  streak: number
  lastActiveDay: string | null
  dailyXp: number
  dailyDay: string | null
  dailyGoal: number
  sound: boolean
  chapters: ChapterId[]
  stats: Record<string, ItemStat>
  best: Record<string, number>
  /** Not persisted: drives the level-up / daily-goal overlay. */
  celebration: Celebration | null

  recordAnswer: (itemId: string, correct: boolean, step?: number) => void
  gainXp: (amount: number) => void
  submitScore: (mode: string, score: number) => boolean
  toggleSound: () => void
  toggleChapter: (id: ChapterId) => void
  dismissCelebration: () => void
  resetProgress: () => void
}

const ALL_CHAPTERS: ChapterId[] = ['ch1', 'ch2', 'ch3', 'ch4']

/** localStorage can throw (private mode, blocked storage): progress then simply lives in memory. */
const safeStorage: StateStorage = {
  getItem: (key) => {
    try {
      return window.localStorage.getItem(key)
    } catch {
      return null
    }
  },
  setItem: (key, value) => {
    try {
      window.localStorage.setItem(key, value)
    } catch {
      /* ignore */
    }
  },
  removeItem: (key) => {
    try {
      window.localStorage.removeItem(key)
    } catch {
      /* ignore */
    }
  },
}

const initialData = {
  xp: 0,
  streak: 0,
  lastActiveDay: null,
  dailyXp: 0,
  dailyDay: null,
  dailyGoal: 200,
  sound: true,
  chapters: ALL_CHAPTERS,
  stats: {},
  best: {},
  celebration: null,
} satisfies Partial<ProgressState>

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initialData,

      recordAnswer: (itemId, correct, step = 1) =>
        set((state) => ({
          stats: { ...state.stats, [itemId]: nextStat(state.stats[itemId], correct, Date.now(), step) },
        })),

      gainXp: (amount) => {
        if (amount <= 0) return
        const state = get()
        const today = dayKey()
        const dailyBefore = state.dailyDay === today ? state.dailyXp : 0
        const dailyXp = dailyBefore + amount
        const streak =
          state.lastActiveDay === today
            ? state.streak
            : state.lastActiveDay === yesterdayKey()
              ? state.streak + 1
              : 1
        const before = levelInfo(state.xp)
        const after = levelInfo(state.xp + amount)

        let celebration = state.celebration
        if (after.level > before.level) celebration = { kind: 'level', level: after.level, title: after.title }
        else if (dailyBefore < state.dailyGoal && dailyXp >= state.dailyGoal) celebration = { kind: 'goal' }

        set({ xp: state.xp + amount, dailyXp, dailyDay: today, streak, lastActiveDay: today, celebration })
      },

      submitScore: (mode, score) => {
        const previous = get().best[mode] ?? 0
        if (score <= previous) return false
        set((state) => ({ best: { ...state.best, [mode]: score } }))
        return previous > 0
      },

      toggleSound: () => set((state) => ({ sound: !state.sound })),

      toggleChapter: (id) =>
        set((state) => {
          const has = state.chapters.includes(id)
          if (has && state.chapters.length === 1) return state // keep at least one chapter
          const chapters = has ? state.chapters.filter((c) => c !== id) : [...state.chapters, id]
          return { chapters: ALL_CHAPTERS.filter((c) => chapters.includes(c)) }
        }),

      dismissCelebration: () => set({ celebration: null }),

      resetProgress: () => set({ ...initialData }),
    }),
    {
      name: 'equity-arcade-progress',
      version: 2,
      // v2 adds chapter 1: select it for players who saved a v1 selection.
      migrate: (persisted, version) => {
        const state = persisted as Partial<ProgressState>
        if (version < 2) state.chapters = ['ch1', ...(state.chapters ?? ALL_CHAPTERS).filter((c) => c !== 'ch1')]
        return state as ProgressState
      },
      storage: createJSONStorage(() => safeStorage),
      partialize: ({ celebration: _celebration, ...rest }) => rest,
    },
  ),
)

/** Streak as displayed today: a missed day breaks it even before the next answer. */
export function currentStreak(state: Pick<ProgressState, 'streak' | 'lastActiveDay'>): number {
  return state.lastActiveDay === dayKey() || state.lastActiveDay === yesterdayKey() ? state.streak : 0
}

export function todayXp(state: Pick<ProgressState, 'dailyXp' | 'dailyDay'>): number {
  return state.dailyDay === dayKey() ? state.dailyXp : 0
}
