/** XP curve, level titles and combo multipliers. */

const TITLES = [
  'Stagiaire',
  'Analyste junior',
  'Analyste',
  'Associate',
  'Trader',
  'Senior trader',
  'Gérant de fonds',
  'Head of desk',
  'Market wizard',
]

/** Cumulative XP needed to reach `level` (level 1 = 0 XP, 2 = 100, 3 = 300, 4 = 600…). */
export function xpForLevel(level: number): number {
  return 50 * (level - 1) * level
}

export interface LevelInfo {
  level: number
  title: string
  /** 0 → 1 progress inside the current level. */
  progress: number
  toNext: number
}

export function levelInfo(xp: number): LevelInfo {
  let level = 1
  while (xp >= xpForLevel(level + 1)) level++
  const floor = xpForLevel(level)
  const ceil = xpForLevel(level + 1)
  return {
    level,
    title: TITLES[Math.min(level - 1, TITLES.length - 1)],
    progress: (xp - floor) / (ceil - floor),
    toNext: ceil - xp,
  }
}

export function comboMultiplier(combo: number): number {
  if (combo >= 10) return 4
  if (combo >= 6) return 3
  if (combo >= 3) return 2
  return 1
}
