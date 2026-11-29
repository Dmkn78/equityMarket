/** Parses what a player typed in a numeric field: "12,5", "12.5 %", "$1,200" (thousands) … */
export function parseNumber(raw: string): number | null {
  let text = raw.trim().replace(/[\s$€%xX×]/g, '')
  if (!text) return null
  // "1,200.5" → thousands separator; "12,5" → decimal comma
  if (text.includes(',') && text.includes('.')) text = text.replace(/,/g, '')
  else text = text.replace(',', '.')
  const value = Number(text)
  return Number.isFinite(value) ? value : null
}

export function isClose(given: number, expected: number, tolerance: number): boolean {
  return Math.abs(given - expected) <= tolerance + 1e-9
}

export function formatNumber(value: number, decimals = 2): string {
  return value.toLocaleString('fr-FR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
}
