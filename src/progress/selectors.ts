// Pure derivations over content + progress. docs/system-design.md §4.3.
import type { Fact, Gate, Milestone, Stage } from '../content/types'
import type { Progress } from './store'

export type GateStatus = 'shipped' | 'ready' | 'in-progress' | 'not-started'

export function gateStatus(gate: Gate, p: Progress): GateStatus {
  if (p.gates.includes(gate.legacyId)) return 'shipped'
  const done = gate.milestones.filter((n) => p.milestones.includes(n)).length
  if (done === gate.milestones.length) return 'ready'
  return done > 0 ? 'in-progress' : 'not-started'
}

export const GATE_STATUS_LABEL: Record<GateStatus, string> = {
  shipped: 'Shipped',
  ready: 'Ready to ship',
  'in-progress': 'In progress',
  'not-started': 'Not started',
}

export type CurrentEntry =
  | { kind: 'gate'; gate: Gate }
  | { kind: 'milestone'; milestone: Milestone }
  | { kind: 'complete' }

/** Proof before more study: a ready gate outranks the next milestone. */
export function selectCurrentEntry(
  milestones: readonly Milestone[],
  gates: readonly Gate[],
  p: Progress,
): CurrentEntry {
  const ready = gates.find((g) => gateStatus(g, p) === 'ready')
  if (ready) return { kind: 'gate', gate: ready }
  const next = milestones.find((m) => !p.milestones.includes(m.num))
  if (next) return { kind: 'milestone', milestone: next }
  return { kind: 'complete' }
}

export interface IndexFilters {
  q: string
  stage: Stage | 'all'
  cert: boolean
}

export const EMPTY_FILTERS: IndexFilters = { q: '', stage: 'all', cert: false }

export function hasActiveFilters(f: IndexFilters): boolean {
  return f.q.trim() !== '' || f.stage !== 'all' || f.cert
}

/** Same haystack as the original navigator's search. */
export function matchMilestone(m: Milestone, f: IndexFilters): boolean {
  if (f.stage !== 'all' && m.stage !== f.stage) return false
  if (f.cert && !m.hasCert) return false
  const q = f.q.trim().toLowerCase()
  if (!q) return true
  const haystack = [
    `milestone ${m.num}`,
    m.code.toLowerCase(),
    m.title,
    m.summary,
    m.action,
    ...m.subtopics,
    ...m.resources.map((r) => `${r.name} ${r.tag}`),
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(q)
}

const STATUS_ORDER: Record<Fact['status'], number> = {
  retired: 0,
  upcoming: 1,
  paywalled: 2,
  freemium: 3,
  free: 4,
}

export function sortFacts(facts: readonly Fact[]): Fact[] {
  return [...facts].sort(
    (a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status] || (a.date ?? '9').localeCompare(b.date ?? '9'),
  )
}

export const STAGE_LABEL: Record<Stage, string> = {
  foundations: 'M01–M04 Foundations',
  'prompt-safety': 'M05–M07 APIs & safety',
  'rag-oss': 'M08–M10 Open source & RAG',
  'agents-multi': 'M11–M14 Agents & beyond',
}
