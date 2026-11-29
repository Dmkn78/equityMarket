/**
 * Content model shared by every game mode.
 * Course content is written in English (the language of the slides and the exam);
 * the interface itself is in French.
 */

export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4'

interface BaseItem {
  /** Unique, stable id, e.g. "ch2-mcq-014". Never reuse or renumber: progress is keyed on it. */
  id: string
  chapter: ChapterId
  /** Short section label, reused across items of the same section (e.g. "Rights issue"). */
  topic: string
}

/** Active-recall card: prompt on the front, crisp answer on the back. */
export interface Flashcard extends BaseItem {
  front: string
  back: string
}

/** Understanding-oriented multiple-choice question with exactly four options. */
export interface Mcq extends BaseItem {
  difficulty: 1 | 2 | 3
  question: string
  choices: [string, string, string, string]
  /** Index (0-3) of the correct choice in `choices`. */
  answer: 0 | 1 | 2 | 3
  /** One to three sentences: why the right answer is right and the tempting one is wrong. */
  explanation: string
}

/** Fast swipe statement. */
export interface TrueFalse extends BaseItem {
  statement: string
  answer: boolean
  explanation: string
}

/** Term <-> short definition pair for the matching game. */
export interface MatchPair extends BaseItem {
  term: string
  definition: string
}

/** Exam-style open question (definition -> mechanism -> application/qualification). */
export interface OpenQuestion extends BaseItem {
  question: string
  /** 3 to 5 points a grader would look for. The player ticks the ones they covered. */
  keyPoints: string[]
  modelAnswer: string
}

/** Steps to put back in the right order. */
export interface Sequence extends BaseItem {
  title: string
  /** Steps in the CORRECT order (the game shuffles them). 4 to 7 steps. */
  steps: string[]
}

/** Sort items into buckets. */
export interface Classify extends BaseItem {
  title: string
  /** 2 or 3 bucket labels. */
  buckets: string[]
  /** `bucket` is the index into `buckets`. 6 to 10 items. */
  items: { text: string; bucket: number }[]
}

export interface ChapterContent {
  flashcards: Flashcard[]
  mcqs: Mcq[]
  trueFalse: TrueFalse[]
  pairs: MatchPair[]
  openQuestions: OpenQuestion[]
  sequences: Sequence[]
  classify: Classify[]
}
