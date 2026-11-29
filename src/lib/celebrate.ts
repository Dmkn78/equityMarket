import confetti from 'canvas-confetti'

const COLORS = ['#8b5cf6', '#22d3ee', '#22c55e', '#fbbf24', '#f43f5e']

export function burst(): void {
  void confetti({ particleCount: 70, spread: 75, origin: { y: 0.7 }, colors: COLORS, disableForReducedMotion: true })
}

export function bigWin(): void {
  const shoot = (x: number, angle: number) =>
    confetti({ particleCount: 90, angle, spread: 65, origin: { x, y: 0.75 }, colors: COLORS, disableForReducedMotion: true })
  void shoot(0, 60)
  void shoot(1, 120)
  window.setTimeout(burst, 250)
}
