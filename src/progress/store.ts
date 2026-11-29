// Progress store: the only mutable state in the app. docs/system-design.md §4.2.
// Legacy keys are read and written in their original formats, so progress
// saved by the old single-file navigator loads unchanged.

export const KEY_MILESTONES = 'ai_roadmap_completed_m_2026'
export const KEY_GATES = 'ai_roadmap_completed_g_2026'
export const KEY_SIGNOFFS = 'ai_roadmap_signoffs_2026'

const GATE_IDS = ['gate-1', 'gate-2', 'gate-3', 'gate-4'] as const
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/
const SIGNOFF_KEY = /^(M(0[1-9]|1[0-4])|G[1-4])$/

export interface Progress {
  readonly milestones: readonly number[]
  readonly gates: readonly string[]
  /** "M06" | "G2" → "YYYY-MM-DD" */
  readonly signoffs: Readonly<Record<string, string>>
  /** false when the last write to storage failed (private mode, quota). */
  readonly saved: boolean
  /** Code just signed in this session ("M06" | "G2"); drives the stamp's press. Not persisted. */
  readonly lastSigned: string | null
}

type Persisted = Omit<Progress, 'saved' | 'lastSigned'>

const EMPTY: Progress = Object.freeze({ milestones: [], gates: [], signoffs: {}, saved: true, lastSigned: null })

const isMilestoneNum = (n: unknown): n is number =>
  typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= 14
const isGateId = (g: unknown): g is string =>
  typeof g === 'string' && (GATE_IDS as readonly string[]).includes(g)

export const milestoneKey = (num: number) => `M${String(num).padStart(2, '0')}`
export const gateKey = (legacyId: string) => `G${legacyId.slice(-1)}`

function parseJSON(raw: string | null): unknown {
  if (raw == null) return undefined
  try {
    return JSON.parse(raw)
  } catch {
    return undefined
  }
}

/** Validate untrusted data into a Progress. Unknown entries are dropped, never thrown. */
export function sanitize(m: unknown, g: unknown, s: unknown): Persisted {
  const milestones = Array.isArray(m) ? [...new Set(m.filter(isMilestoneNum))].sort((a, b) => a - b) : []
  const gates = Array.isArray(g) ? [...new Set(g.filter(isGateId))].sort() : []
  const signoffs: Record<string, string> = {}
  if (s && typeof s === 'object' && !Array.isArray(s)) {
    for (const [k, v] of Object.entries(s as Record<string, unknown>)) {
      if (SIGNOFF_KEY.test(k) && typeof v === 'string' && ISO_DATE.test(v)) signoffs[k] = v
    }
  }
  return { milestones, gates, signoffs }
}

function readStorage(): Progress {
  try {
    const p = sanitize(
      parseJSON(localStorage.getItem(KEY_MILESTONES)),
      parseJSON(localStorage.getItem(KEY_GATES)),
      parseJSON(localStorage.getItem(KEY_SIGNOFFS)),
    )
    return Object.freeze({ ...p, saved: true, lastSigned: null })
  } catch {
    return EMPTY
  }
}

let state: Progress = typeof window === 'undefined' ? EMPTY : readStorage()
const listeners = new Set<() => void>()

function emit() {
  for (const l of listeners) l()
}

function commit(next: Persisted, lastSigned: string | null = null) {
  let saved = true
  try {
    localStorage.setItem(KEY_MILESTONES, JSON.stringify(next.milestones))
    localStorage.setItem(KEY_GATES, JSON.stringify(next.gates))
    localStorage.setItem(KEY_SIGNOFFS, JSON.stringify(next.signoffs))
  } catch {
    saved = false
  }
  state = Object.freeze({ ...next, saved, lastSigned })
  emit()
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === KEY_MILESTONES || e.key === KEY_GATES || e.key === KEY_SIGNOFFS) {
      state = readStorage()
      listener()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export const getSnapshot = (): Progress => state

/** Local calendar date as YYYY-MM-DD. */
export function today(d = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function signOff(num: number, on = today()) {
  if (!isMilestoneNum(num) || state.milestones.includes(num)) return
  commit({
    milestones: [...state.milestones, num].sort((a, b) => a - b),
    gates: state.gates,
    signoffs: { ...state.signoffs, [milestoneKey(num)]: on },
  }, milestoneKey(num))
}

export function undoSignOff(num: number) {
  if (!state.milestones.includes(num)) return
  const signoffs = { ...state.signoffs }
  delete signoffs[milestoneKey(num)]
  commit({ milestones: state.milestones.filter((n) => n !== num), gates: state.gates, signoffs })
}

export function shipGate(legacyId: string, on = today()) {
  if (!isGateId(legacyId) || state.gates.includes(legacyId)) return
  commit({
    milestones: state.milestones,
    gates: [...state.gates, legacyId].sort(),
    signoffs: { ...state.signoffs, [gateKey(legacyId)]: on },
  }, gateKey(legacyId))
}

export function unshipGate(legacyId: string) {
  if (!state.gates.includes(legacyId)) return
  const signoffs = { ...state.signoffs }
  delete signoffs[gateKey(legacyId)]
  commit({ milestones: state.milestones, gates: state.gates.filter((g) => g !== legacyId), signoffs })
}

export function reset() {
  commit({ milestones: [], gates: [], signoffs: {} })
}

export interface ExportFile {
  app: 'ai-engineer-roadmap'
  version: 1
  exportedOn: string
  milestones: readonly number[]
  gates: readonly string[]
  signoffs: Readonly<Record<string, string>>
}

export function exportJSON(): string {
  const file: ExportFile = {
    app: 'ai-engineer-roadmap',
    version: 1,
    exportedOn: today(),
    milestones: state.milestones,
    gates: state.gates,
    signoffs: state.signoffs,
  }
  return JSON.stringify(file, null, 2)
}

export type ImportResult = { ok: true; milestones: number; gates: number }

/** Parse and validate an export file without applying it. */
export function parseImport(text: string): { ok: true; value: Persisted } | { ok: false; reason: string } {
  const data = parseJSON(text)
  if (!data || typeof data !== 'object') return { ok: false, reason: 'This file is not valid JSON.' }
  const f = data as Partial<ExportFile>
  if (f.app !== 'ai-engineer-roadmap') return { ok: false, reason: 'This file was not exported from this notebook.' }
  return { ok: true, value: sanitize(f.milestones, f.gates, f.signoffs) }
}

export function applyImport(value: Persisted): ImportResult {
  commit(value)
  return { ok: true, milestones: value.milestones.length, gates: value.gates.length }
}

/** Test-only: re-read storage into memory. */
export function __reloadForTests() {
  state = readStorage()
  emit()
}
