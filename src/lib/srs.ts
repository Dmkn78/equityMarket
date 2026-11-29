import { shuffle } from './random'

/**
 * Leitner-style spaced repetition.
 * Box 0 = failed / to relearn, box 5 = mastered. A correct answer moves the item up,
 * a wrong one sends it back to box 0. Higher boxes come back less often.
 */
export interface ItemStat {
  box: number
  seen: number
  correct: number
  /** Timestamp (ms) after which the item should be reviewed again. */
  due: number
  last: number
}

export const MAX_BOX = 5
const DAY_MS = 86_400_000
const INTERVAL_DAYS = [0, 1, 2, 4, 8, 16]

export function nextStat(prev: ItemStat | undefined, correct: boolean, now = Date.now(), step = 1): ItemStat {
  const box = correct ? Math.min(MAX_BOX, (prev?.box ?? 0) + step) : 0
  return {
    box,
    seen: (prev?.seen ?? 0) + 1,
    correct: (prev?.correct ?? 0) + (correct ? 1 : 0),
    due: now + INTERVAL_DAYS[box] * DAY_MS,
    last: now,
  }
}

/** Orders items so what needs work comes first: failed, then new, then due, then the rest. */
export function prioritize<T extends { id: string }>(
  items: readonly T[],
  stats: Record<string, ItemStat>,
  now = Date.now(),
): T[] {
  const tier = (item: T): number => {
    const stat = stats[item.id]
    if (!stat) return 1
    if (stat.box === 0) return 0
    if (stat.due <= now) return 2
    return 3 + stat.box
  }
  // Array.prototype.sort is stable: shuffling first keeps each tier in random order.
  return shuffle(items).sort((a, b) => tier(a) - tier(b))
}

/** 0 → 1 score of how well an item is known (box 3+ counts as known). */
export function knowledge(stat: ItemStat | undefined): number {
  return stat ? Math.min(stat.box, 3) / 3 : 0
}
