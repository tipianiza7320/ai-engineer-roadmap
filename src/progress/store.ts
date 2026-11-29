// Progress store: the only mutable state in the app. docs/system-design.md §4.2.
// Legacy keys are read and written in their original formats, so progress
// saved by the old single-file navigator loads unchanged.

export const KEY_MILESTONES = 'ai_roadmap_completed_m_2026'
export const KEY_GATES = 'ai_roadmap_completed_g_2026'
export const KEY_SIGNOFFS = 'ai_roadmap_signoffs_2026'
export const KEY_PROOFS = 'ai_roadmap_proofs_2026'
const KEYS = [KEY_MILESTONES, KEY_GATES, KEY_SIGNOFFS, KEY_PROOFS]

const GATE_IDS = ['gate-1', 'gate-2', 'gate-3', 'gate-4'] as const
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/
const SIGNOFF_KEY = /^(M(0[1-9]|1[0-4])|G[1-4])$/
const MAX_URL = 500

/** What the last bulk change replaced, so it can be undone this session. */
export type UndoKind = 'import' | 'reset'

export interface Progress {
  readonly milestones: readonly number[]
  readonly gates: readonly string[]
  /** "M06" | "G2" → "YYYY-MM-DD" */
  readonly signoffs: Readonly<Record<string, string>>
  /** "M06" | "G2" → http(s) URL of the commit, repo, or write-up that proves it. */
  readonly proofs: Readonly<Record<string, string>>
  /** false when the last write to storage failed (private mode, quota). */
  readonly saved: boolean
  /** Code just signed in this session ("M06" | "G2"); drives the stamp's press. Not persisted. */
  readonly lastSigned: string | null
  /** Set right after an import or reset; cleared by the next change. Not persisted. */
  readonly undo: UndoKind | null
}

export type Persisted = Pick<Progress, 'milestones' | 'gates' | 'signoffs' | 'proofs'>

const EMPTY: Progress = Object.freeze({
  milestones: [],
  gates: [],
  signoffs: {},
  proofs: {},
  saved: true,
  lastSigned: null,
  undo: null,
})

const isMilestoneNum = (n: unknown): n is number =>
  typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= 14
const isGateId = (g: unknown): g is string =>
  typeof g === 'string' && (GATE_IDS as readonly string[]).includes(g)

export const milestoneKey = (num: number) => `M${String(num).padStart(2, '0')}`
export const gateKey = (legacyId: string) => `G${legacyId.slice(-1)}`

/** A proof link must be an absolute http(s) URL; anything else is rejected. */
export function normalizeProofUrl(raw: string): string | null {
  const s = raw.trim()
  if (!s || s.length > MAX_URL) return null
  try {
    const u = new URL(s)
    const web = u.protocol === 'https:' || u.protocol === 'http:'
    return web && u.hostname.includes('.') ? u.href : null
  } catch {
    return null
  }
}

function parseJSON(raw: string | null): unknown {
  if (raw == null) return undefined
  try {
    return JSON.parse(raw)
  } catch {
    return undefined
  }
}

function sanitizeMap(s: unknown, valid: (v: string) => string | null): Record<string, string> {
  const out: Record<string, string> = {}
  if (s && typeof s === 'object' && !Array.isArray(s)) {
    for (const [k, v] of Object.entries(s as Record<string, unknown>)) {
      if (!SIGNOFF_KEY.test(k) || typeof v !== 'string') continue
      const ok = valid(v)
      if (ok) out[k] = ok
    }
  }
  return out
}

/** Validate untrusted data into a Progress. Unknown entries are dropped, never thrown. */
export function sanitize(m: unknown, g: unknown, s: unknown, pr?: unknown): Persisted {
  const milestones = Array.isArray(m) ? [...new Set(m.filter(isMilestoneNum))].sort((a, b) => a - b) : []
  const gates = Array.isArray(g) ? [...new Set(g.filter(isGateId))].sort() : []
  const signoffs = sanitizeMap(s, (v) => (ISO_DATE.test(v) ? v : null))
  const proofs = sanitizeMap(pr, normalizeProofUrl)
  return { milestones, gates, signoffs, proofs }
}

/** Probe once at load, so a private window or full storage is flagged before the first sign-off is lost. */
function canWrite(): boolean {
  const probe = 'ai_roadmap_write_probe'
  try {
    localStorage.setItem(probe, '1')
    localStorage.removeItem(probe)
    return true
  } catch {
    return false
  }
}

function readStorage(): Progress {
  try {
    const p = sanitize(
      parseJSON(localStorage.getItem(KEY_MILESTONES)),
      parseJSON(localStorage.getItem(KEY_GATES)),
      parseJSON(localStorage.getItem(KEY_SIGNOFFS)),
      parseJSON(localStorage.getItem(KEY_PROOFS)),
    )
    return Object.freeze({ ...p, saved: canWrite(), lastSigned: null, undo: null })
  } catch {
    // Storage itself is blocked: nothing can be read or saved.
    return Object.freeze({ ...EMPTY, saved: false })
  }
}

let state: Progress = typeof window === 'undefined' ? EMPTY : readStorage()
/** The progress an import or reset replaced; kept in memory only. */
let previous: Persisted | null = null
/** Dates of sign-offs undone this session, restored if the entry is signed again. */
let undoneDates: Record<string, string> = {}
const listeners = new Set<() => void>()

function emit() {
  for (const l of listeners) l()
}

const persisted = (p: Progress): Persisted => ({
  milestones: p.milestones,
  gates: p.gates,
  signoffs: p.signoffs,
  proofs: p.proofs,
})

function commit(next: Persisted, opts: { lastSigned?: string | null; undo?: UndoKind | null } = {}) {
  let saved = true
  try {
    localStorage.setItem(KEY_MILESTONES, JSON.stringify(next.milestones))
    localStorage.setItem(KEY_GATES, JSON.stringify(next.gates))
    localStorage.setItem(KEY_SIGNOFFS, JSON.stringify(next.signoffs))
    localStorage.setItem(KEY_PROOFS, JSON.stringify(next.proofs))
  } catch {
    saved = false
  }
  if (!opts.undo) previous = null
  state = Object.freeze({ ...next, saved, lastSigned: opts.lastSigned ?? null, undo: opts.undo ?? null })
  emit()
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || KEYS.includes(e.key)) {
      state = readStorage()
      previous = null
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

function without<T>(map: Readonly<Record<string, T>>, key: string): Record<string, T> {
  const next = { ...map }
  delete next[key]
  return next
}

/** Sign off a milestone. Re-signing after an undo in the same session keeps the original date. */
export function signOff(num: number, on?: string) {
  if (!isMilestoneNum(num) || state.milestones.includes(num)) return
  const key = milestoneKey(num)
  const date = on ?? undoneDates[key] ?? today()
  undoneDates = without(undoneDates, key)
  commit(
    {
      ...persisted(state),
      milestones: [...state.milestones, num].sort((a, b) => a - b),
      signoffs: { ...state.signoffs, [key]: date },
    },
    { lastSigned: key },
  )
}

export function undoSignOff(num: number) {
  if (!state.milestones.includes(num)) return
  const key = milestoneKey(num)
  if (state.signoffs[key]) undoneDates = { ...undoneDates, [key]: state.signoffs[key] }
  commit({
    ...persisted(state),
    milestones: state.milestones.filter((n) => n !== num),
    signoffs: without(state.signoffs, key),
  })
}

export function shipGate(legacyId: string, on?: string) {
  if (!isGateId(legacyId) || state.gates.includes(legacyId)) return
  const key = gateKey(legacyId)
  const date = on ?? undoneDates[key] ?? today()
  undoneDates = without(undoneDates, key)
  commit(
    {
      ...persisted(state),
      gates: [...state.gates, legacyId].sort(),
      signoffs: { ...state.signoffs, [key]: date },
    },
    { lastSigned: key },
  )
}

export function unshipGate(legacyId: string) {
  if (!state.gates.includes(legacyId)) return
  const key = gateKey(legacyId)
  if (state.signoffs[key]) undoneDates = { ...undoneDates, [key]: state.signoffs[key] }
  commit({
    ...persisted(state),
    gates: state.gates.filter((g) => g !== legacyId),
    signoffs: without(state.signoffs, key),
  })
}

/** Attach (or with null, remove) the proof link for "M06" / "G2". Returns false for an invalid URL. */
export function setProof(code: string, url: string | null): boolean {
  if (!SIGNOFF_KEY.test(code)) return false
  if (url === null || url.trim() === '') {
    if (!(code in state.proofs)) return true
    commit({ ...persisted(state), proofs: without(state.proofs, code) }, { lastSigned: state.lastSigned })
    return true
  }
  const trimmed = url.trim()
  // "github.com/you/repo" is what people paste; assume https when no scheme is given.
  const ok = normalizeProofUrl(/^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`)
  if (!ok) return false
  commit({ ...persisted(state), proofs: { ...state.proofs, [code]: ok } }, { lastSigned: state.lastSigned })
  return true
}

export function reset() {
  const before = persisted(state)
  commit({ milestones: [], gates: [], signoffs: {}, proofs: {} }, { undo: 'reset' })
  previous = before
}

/** Put back what the last import or reset replaced. No-op once anything else has changed. */
export function undoBulkChange() {
  if (!previous || !state.undo) return
  const back = previous
  commit(back)
}

export interface ExportFile {
  app: 'ai-engineer-roadmap'
  version: 1
  exportedOn: string
  milestones: readonly number[]
  gates: readonly string[]
  signoffs: Readonly<Record<string, string>>
  proofs?: Readonly<Record<string, string>>
}

export function exportJSON(): string {
  const file: ExportFile = {
    app: 'ai-engineer-roadmap',
    version: 1,
    exportedOn: today(),
    milestones: state.milestones,
    gates: state.gates,
    signoffs: state.signoffs,
    proofs: state.proofs,
  }
  return JSON.stringify(file, null, 2)
}

export type ParsedImport =
  | { ok: true; value: Persisted; exportedOn: string | null }
  | { ok: false; reason: string }

/** Parse and validate an export file without applying it. */
export function parseImport(text: string): ParsedImport {
  const data = parseJSON(text)
  if (!data || typeof data !== 'object') return { ok: false, reason: 'This file is not valid JSON.' }
  const f = data as Partial<ExportFile>
  if (f.app !== 'ai-engineer-roadmap') return { ok: false, reason: 'This file was not exported from this notebook.' }
  const exportedOn = typeof f.exportedOn === 'string' && ISO_DATE.test(f.exportedOn) ? f.exportedOn : null
  return { ok: true, value: sanitize(f.milestones, f.gates, f.signoffs, f.proofs), exportedOn }
}

/** Replace progress with an import. The replaced progress can be restored with undoBulkChange(). */
export function applyImport(value: Persisted) {
  const before = persisted(state)
  commit(value, { undo: 'import' })
  previous = before
}

/** "6 milestones and 1 gate", with correct plurals. */
export function describeProgress(p: Pick<Persisted, 'milestones' | 'gates'>): string {
  const m = p.milestones.length
  const g = p.gates.length
  return `${m} ${m === 1 ? 'milestone' : 'milestones'} and ${g} ${g === 1 ? 'gate' : 'gates'}`
}

/** Test-only: re-read storage into memory. */
export function __reloadForTests() {
  state = readStorage()
  previous = null
  undoneDates = {}
  emit()
}
