import type { ComponentType } from 'react'
import type { ChapterId } from '../content/types'
import { CandleBuilder } from './candles/CandleBuilder'
import { ClassifyGame } from './classify/ClassifyGame'
import { ExamGame } from './exam/ExamGame'
import { Flashcards } from './flashcards/Flashcards'
import { MatchGame } from './match/MatchGame'
import { CandleHunt, DailyRun, DivergenceSpotter, Drills, FractalSniper, Mistakes, QuizCombo, Survival, TrueFalseRush } from './modes'
import { SequenceGame } from './sequence/SequenceGame'
import type { GameProps } from './types'

export type Category = 'memory' | 'understand' | 'visual' | 'calc' | 'exam'

export interface GameMode {
  id: string
  title: string
  tagline: string
  emoji: string
  category: Category
  /** Chapters the mode draws from. */
  chapters: ChapterId[]
  component: ComponentType<GameProps>
  /** Tailwind gradient for the card. */
  tint: string
}

const ALL: ChapterId[] = ['ch1', 'ch2', 'ch3', 'ch4']
const TA: ChapterId[] = ['ch3']

export const CATEGORIES: { id: Category; title: string; subtitle: string }[] = [
  { id: 'memory', title: 'Mémoriser', subtitle: 'Le par cœur, sans la douleur' },
  { id: 'understand', title: 'Comprendre', subtitle: 'Mécanismes, pièges, cas concrets' },
  { id: 'visual', title: 'Analyse technique visuelle', subtitle: 'Chapitre 3 : lis le graphique' },
  { id: 'calc', title: 'Calcul', subtitle: 'Des chiffres neufs à chaque partie' },
  { id: 'exam', title: 'Exam', subtitle: '18 questions ouvertes, 4 min chacune' },
]

export const DAILY: GameMode = {
  id: 'daily',
  title: 'Run du jour',
  tagline: '12 questions mixées, tes points faibles en priorité. Le meilleur point de départ.',
  emoji: '⚡',
  category: 'memory',
  chapters: ALL,
  component: DailyRun,
  tint: 'from-accent/30 via-cyan/10',
}

export const MODES: GameMode[] = [
  { id: 'flashcards', title: 'Flashcards', tagline: 'Répétition espacée : les cartes ratées reviennent vite.', emoji: '🃏', category: 'memory', chapters: ALL, component: Flashcards, tint: 'from-cyan/20' },
  { id: 'match', title: 'Memory Match', tagline: 'Associe terme et définition, contre la montre.', emoji: '🧩', category: 'memory', chapters: ALL, component: MatchGame, tint: 'from-cyan/20' },
  { id: 'truefalse', title: 'Vrai ou Faux Express', tagline: '60 s. +1 s si juste, −3 s si faux. Pièges subtils.', emoji: '⏱️', category: 'memory', chapters: ALL, component: TrueFalseRush, tint: 'from-cyan/20' },
  { id: 'quiz', title: 'Quiz Combo', tagline: '15 QCM de compréhension. Enchaîne pour multiplier tes XP.', emoji: '🔥', category: 'understand', chapters: ALL, component: QuizCombo, tint: 'from-accent/20' },
  { id: 'survival', title: 'Survie', tagline: '3 vies, questions infinies. Jusqu’où tu tiens ?', emoji: '❤️', category: 'understand', chapters: ALL, component: Survival, tint: 'from-bear/20' },
  { id: 'sequence', title: 'Remets dans l’ordre', tagline: 'IPO, rights issue, DDM… reconstruis le processus.', emoji: '🪜', category: 'understand', chapters: ALL, component: SequenceGame, tint: 'from-accent/20' },
  { id: 'classify', title: 'Trie-moi ça', tagline: 'Range chaque carte dans la bonne case, vite.', emoji: '🗂️', category: 'understand', chapters: ALL, component: ClassifyGame, tint: 'from-accent/20' },
  { id: 'mistakes', title: 'Mes erreurs', tagline: 'Rejoue uniquement ce que tu as raté.', emoji: '🎯', category: 'understand', chapters: ALL, component: Mistakes, tint: 'from-bear/15' },
  { id: 'candles', title: 'Chasse aux chandeliers', tagline: 'Nomme la bougie. Hammer ou Hanging Man ? Le contexte décide.', emoji: '🕯️', category: 'visual', chapters: TA, component: CandleHunt, tint: 'from-bull/20' },
  { id: 'builder', title: 'Dessine la bougie', tagline: 'Règle O / H / L / C pour construire la figure demandée.', emoji: '✏️', category: 'visual', chapters: TA, component: CandleBuilder, tint: 'from-bull/20' },
  { id: 'fractal', title: 'Fractale 4 barres', tagline: 'C1 > max(H2, H4) ? Achat, vente ou rien.', emoji: '🎯', category: 'visual', chapters: TA, component: FractalSniper, tint: 'from-bull/20' },
  { id: 'divergence', title: 'Divergences', tagline: 'Prix vs oscillateur : régulière, cachée ou confirmation ?', emoji: '📉', category: 'visual', chapters: TA, component: DivergenceSpotter, tint: 'from-bull/20' },
  { id: 'drills', title: 'Calcul mental', tagline: 'TERP, σ portefeuille, Gordon, ratios, DDM 2 étapes…', emoji: '🧮', category: 'calc', chapters: ALL, component: Drills, tint: 'from-gold/20' },
  { id: 'exam', title: 'Mode Exam', tagline: 'Question ouverte chronométrée, puis auto-correction par points clés.', emoji: '📝', category: 'exam', chapters: ALL, component: ExamGame, tint: 'from-gold/20' },
]

export const MODE_BY_ID: Record<string, GameMode> = Object.fromEntries([DAILY, ...MODES].map((m) => [m.id, m]))
