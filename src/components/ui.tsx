import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'ghost' | 'success' | 'danger' | 'subtle'

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-accent text-white hover:brightness-110 shadow-lg shadow-accent/25',
  success: 'bg-bull text-ink-950 hover:brightness-110 shadow-lg shadow-bull/20',
  danger: 'bg-bear text-white hover:brightness-110 shadow-lg shadow-bear/20',
  ghost: 'bg-transparent text-ink-200 ring-1 ring-ink-600 hover:bg-ink-800',
  subtle: 'bg-ink-700 text-ink-100 hover:bg-ink-600',
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition active:scale-[0.97] disabled:opacity-40 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  )
}

export function Card({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`rounded-2xl border border-ink-600/70 bg-ink-800/80 backdrop-blur ${className}`}>{children}</div>
}

export function Pill({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`}>
      {children}
    </span>
  )
}

export function ProgressBar({ value, className = '', barClass = 'bg-accent' }: { value: number; className?: string; barClass?: string }) {
  const pct = Math.max(0, Math.min(1, value)) * 100
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-ink-700 ${className}`}>
      <div className={`h-full rounded-full transition-[width] duration-500 ${barClass}`} style={{ width: `${pct}%` }} />
    </div>
  )
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="hidden rounded-md border border-ink-500 bg-ink-700 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-ink-300 sm:inline-block">
      {children}
    </kbd>
  )
}
