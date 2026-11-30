// Pure derivations over content + progress. docs/system-design.md §4.3.
import type { Fact, Gate, GateCode, Milestone } from '../content/types'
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

/** Index filters group entries the same way the rail does: by the gate they count toward. */
export type GateFilter = GateCode | 'appendix' | 'all'
export const GATE_FILTERS: readonly GateFilter[] = ['all', 'G1', 'G2', 'G3', 'G4', 'appendix']

export interface IndexFilters {
  q: string
  gate: GateFilter
  cert: boolean
}

export const EMPTY_FILTERS: IndexFilters = { q: '', gate: 'all', cert: false }

/** Read filters from the URL (?q=, ?gate=G2, ?cert=1); unknown values fall back to "all". */
export function parseIndexFilters(params: URLSearchParams): IndexFilters {
  const g = params.get('gate') ?? ''
  return {
    q: params.get('q') ?? '',
    gate: (GATE_FILTERS as readonly string[]).includes(g) ? (g as GateFilter) : 'all',
    cert: params.get('cert') === '1',
  }
}

export function hasActiveFilters(f: IndexFilters): boolean {
  return f.q.trim() !== '' || f.gate !== 'all' || f.cert
}

/** Same haystack as the original navigator's search. */
export function matchMilestone(m: Milestone, f: IndexFilters): boolean {
  if (f.gate !== 'all' && (m.gate ?? 'appendix') !== f.gate) return false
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

/** Where a search term was found, in the order a reader would look: code, title, topic, resource, text. */
export function matchReason(m: Milestone, query: string): string | null {
  const q = query.trim().toLowerCase()
  if (!q) return null
  const has = (text: string) => text.toLowerCase().includes(q)
  if (has(m.code) || has(`milestone ${m.num}`)) return 'the code'
  if (has(m.title)) return 'the title'
  const topic = m.subtopics.find(has)
  if (topic) return `topic: ${topic}`
  const resource = m.resources.find((r) => has(`${r.name} ${r.tag}`))
  if (resource) return `resource: ${resource.name}`
  if (has(m.summary)) return 'the summary'
  if (has(m.action)) return 'the procedure'
  return null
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
