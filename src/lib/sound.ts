/** Tiny synthesised sound effects (Web Audio, no asset files). */

let context: AudioContext | null = null
let enabled = true

export function setSoundEnabled(value: boolean): void {
  enabled = value
}

function audio(): AudioContext | null {
  if (!enabled || typeof window === 'undefined') return null
  if (!context) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    context = new Ctor()
  }
  if (context.state === 'suspended') void context.resume()
  return context
}

function tone(frequency: number, delay: number, duration: number, type: OscillatorType = 'triangle', volume = 0.07): void {
  const ctx = audio()
  if (!ctx) return
  const start = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(frequency, start)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain).connect(ctx.destination)
  osc.start(start)
  osc.stop(start + duration + 0.02)
}

export const sfx = {
  /** Pitch rises with the combo: the longer the streak, the brighter the ding. */
  correct(combo = 0): void {
    const base = 523 * 2 ** (Math.min(combo, 12) / 12)
    tone(base, 0, 0.1)
    tone(base * 1.5, 0.07, 0.14)
  },
  wrong(): void {
    tone(196, 0, 0.16, 'sawtooth', 0.04)
    tone(147, 0.09, 0.22, 'sawtooth', 0.04)
  },
  tap(): void {
    tone(880, 0, 0.04, 'sine', 0.03)
  },
  win(): void {
    ;[523, 659, 784].forEach((f, i) => tone(f, i * 0.08, 0.16))
  },
  levelUp(): void {
    ;[523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.08, 0.2))
  },
}
