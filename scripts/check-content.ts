/**
 * Sanity checks for a chapter content file.
 * Usage: node scripts/check-content.ts ch2
 */
import type { ChapterContent } from '../src/content/types.ts'

const chapter = process.argv[2]
if (!chapter) throw new Error('Usage: node scripts/check-content.ts <ch2|ch3|ch4>')

const mod = (await import(`../src/content/${chapter}.ts`)) as Record<string, ChapterContent>
const content = mod[chapter]
if (!content) throw new Error(`src/content/${chapter}.ts must export const ${chapter}`)

const errors: string[] = []
const ids = new Set<string>()
const fail = (id: string, msg: string) => errors.push(`${id}: ${msg}`)

const all = Object.entries(content) as [keyof ChapterContent, { id: string; chapter: string; topic: string }[]][]
for (const [kind, list] of all) {
  for (const item of list) {
    if (ids.has(item.id)) fail(item.id, 'duplicate id')
    ids.add(item.id)
    if (!item.id.startsWith(`${chapter}-`)) fail(item.id, `id must start with "${chapter}-"`)
    if (item.chapter !== chapter) fail(item.id, `chapter must be "${chapter}"`)
    if (!item.topic?.trim()) fail(item.id, `missing topic (${kind})`)
  }
}

const answerSpread = [0, 0, 0, 0]
for (const q of content.mcqs) {
  if (q.choices.length !== 4) fail(q.id, 'needs exactly 4 choices')
  if (new Set(q.choices).size !== 4) fail(q.id, 'duplicate choices')
  if (q.answer < 0 || q.answer > 3) fail(q.id, 'answer must be 0-3')
  answerSpread[q.answer]++
}
for (const p of content.pairs) {
  if (p.term.length > 45) fail(p.id, `term too long (${p.term.length} > 45)`)
  if (p.definition.length > 100) fail(p.id, `definition too long (${p.definition.length} > 100)`)
}
for (const f of content.flashcards) if (f.back.length > 320) fail(f.id, `back too long (${f.back.length} > 320)`)
for (const o of content.openQuestions)
  if (o.keyPoints.length < 3 || o.keyPoints.length > 5) fail(o.id, 'needs 3-5 keyPoints')
for (const s of content.sequences) if (s.steps.length < 4 || s.steps.length > 7) fail(s.id, 'needs 4-7 steps')
for (const c of content.classify) {
  if (c.buckets.length < 2 || c.buckets.length > 3) fail(c.id, 'needs 2-3 buckets')
  if (c.items.length < 6 || c.items.length > 10) fail(c.id, 'needs 6-10 items')
  for (const it of c.items) if (it.bucket < 0 || it.bucket >= c.buckets.length) fail(c.id, `bad bucket for "${it.text}"`)
}

const topics = new Map<string, number>()
for (const [, list] of all) for (const item of list) topics.set(item.topic, (topics.get(item.topic) ?? 0) + 1)

console.log(`${chapter}:`, Object.fromEntries(all.map(([k, v]) => [k, v.length])))
console.log('MCQ answer index spread:', answerSpread)
console.log('Topics:', Object.fromEntries(topics))
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n- ` + errors.join('\n- '))
  process.exit(1)
}
console.log('OK')
