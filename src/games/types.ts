import type { ChapterId } from '../content/types'

/** Props every game screen receives. */
export interface GameProps {
  /** Chapters selected on the home screen (games ignore the ones they do not cover). */
  chapters: ChapterId[]
  /** Starts a fresh run of the same game. */
  restart: () => void
}
