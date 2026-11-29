import { knowledge, type ItemStat } from '../lib/srs'
import { ch1 } from './ch1'
import { ch2 } from './ch2'
import { ch3 } from './ch3'
import { ch4 } from './ch4'
import type { ChapterContent, ChapterId } from './types'

export interface ChapterMeta {
  id: ChapterId
  number: number
  title: string
  short: string
  emoji: string
  /** Tailwind text / background classes for the chapter colour. */
  text: string
  bg: string
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'ch1', number: 1, title: 'Introduction to financial markets', short: 'Intro marchés', emoji: '🌍', text: 'text-bull', bg: 'bg-bull' },
  { id: 'ch2', number: 2, title: 'Equity markets & valuation', short: 'Marchés actions', emoji: '🏛️', text: 'text-cyan', bg: 'bg-cyan' },
  { id: 'ch3', number: 3, title: 'Technical analysis', short: 'Analyse technique', emoji: '🕯️', text: 'text-accent', bg: 'bg-accent' },
  { id: 'ch4', number: 4, title: 'Fundamental analysis', short: 'Analyse fondamentale', emoji: '📊', text: 'text-gold', bg: 'bg-gold' },
]

export const CHAPTER_BY_ID = Object.fromEntries(CHAPTERS.map((c) => [c.id, c])) as Record<ChapterId, ChapterMeta>

export const CONTENT: Record<ChapterId, ChapterContent> = { ch1, ch2, ch3, ch4 }

/** All items of one kind across the selected chapters. */
export function collect<K extends keyof ChapterContent>(kind: K, chapters: readonly ChapterId[]): ChapterContent[K] {
  return chapters.flatMap((chapter) => CONTENT[chapter][kind] as unknown[]) as ChapterContent[K]
}

/** Share (0 → 1) of a chapter's recall items the player knows well. */
export function chapterMastery(chapter: ChapterId, stats: Record<string, ItemStat>): number {
  const { flashcards, mcqs, trueFalse, pairs } = CONTENT[chapter]
  const items = [...flashcards, ...mcqs, ...trueFalse, ...pairs]
  if (items.length === 0) return 0
  return items.reduce((sum, item) => sum + knowledge(stats[item.id]), 0) / items.length
}
