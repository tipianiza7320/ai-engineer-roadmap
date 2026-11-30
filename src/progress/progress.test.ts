import { beforeEach, describe, expect, it } from 'vitest'
import type { Gate, Milestone } from '../content/types'
import {
  KEY_GATES,
  KEY_MILESTONES,
  KEY_PROOFS,
  KEY_SIGNOFFS,
  __reloadForTests,
  applyImport,
  describeProgress,
  exportJSON,
  setProof,
  undoBulkChange,
  getSnapshot,
  parseImport,
  reset,
  shipGate,
  signOff,
  undoSignOff,
} from './store'
import { gateStatus, matchMilestone, matchReason, parseIndexFilters, selectCurrentEntry } from './selectors'

const ms = (num: number, extra: Partial<Milestone> = {}): Milestone => ({
  code: `M${String(num).padStart(2, '0')}` as Milestone['code'],
  short: `Short ${num}`,
  num: num as Milestone['num'],
  title: `Milestone ${num} title`,
  summary: 'summary',
  subtopics: ['Topic'],
  stage: 'foundations',
  gate: num <= 2 ? 'G1' : null,
  hasCert: false,
  resources: [{ name: 'Res', url: 'https://example.org', tag: 'Docs' }],
  action: 'Build it',
  ...extra,
})
const milestones = [ms(1), ms(2), ms(3, { title: 'Embeddings & Vector Databases', hasCert: true })]
const gates: Gate[] = [
  { code: 'G1', short: 'Gate one', legacyId: 'gate-1', title: 'Gate one', milestones: [1, 2], stack: [], deliverable: '' },
]

beforeEach(() => {
  localStorage.clear()
  __reloadForTests()
})

describe('progress store', () => {
  it('loads progress saved by the old navigator unchanged', () => {
    localStorage.setItem(KEY_MILESTONES, JSON.stringify([3, 1, 99, 'x', 1]))
    localStorage.setItem(KEY_GATES, JSON.stringify(['gate-2', 'bogus']))
    __reloadForTests()
    const p = getSnapshot()
    expect(p.milestones).toEqual([1, 3])
    expect(p.gates).toEqual(['gate-2'])
    expect(p.signoffs).toEqual({})
  })

  it('survives corrupt storage without throwing', () => {
    localStorage.setItem(KEY_MILESTONES, '{not json')
    __reloadForTests()
    expect(getSnapshot().milestones).toEqual([])
  })

  it('stamps sign-off dates and writes the legacy array format', () => {
    signOff(6, '2026-11-29')
    expect(JSON.parse(localStorage.getItem(KEY_MILESTONES)!)).toEqual([6])
    expect(JSON.parse(localStorage.getItem(KEY_SIGNOFFS)!)).toEqual({ M06: '2026-11-29' })
    undoSignOff(6)
    expect(getSnapshot().milestones).toEqual([])
    expect(getSnapshot().signoffs).toEqual({})
  })

  it('keeps the snapshot reference stable between changes', () => {
    const a = getSnapshot()
    expect(getSnapshot()).toBe(a)
    signOff(1)
    expect(getSnapshot()).not.toBe(a)
  })

  it('round-trips export and import, and rejects foreign files', () => {
    signOff(2, '2026-10-01')
    shipGate('gate-1', '2026-10-02')
    const text = exportJSON()
    reset()
    const parsed = parseImport(text)
    expect(parsed.ok).toBe(true)
    if (parsed.ok) applyImport(parsed.value)
    expect(getSnapshot().gates).toEqual(['gate-1'])
    expect(getSnapshot().signoffs).toEqual({ M02: '2026-10-01', G1: '2026-10-02' })
    expect(parseImport('{"hello":1}').ok).toBe(false)
    expect(parseImport('nope').ok).toBe(false)
  })

  it('undoes an import or a reset, but only until the next change', () => {
    signOff(1, '2026-09-01')
    reset()
    expect(getSnapshot().undo).toBe('reset')
    undoBulkChange()
    expect(getSnapshot().milestones).toEqual([1])
    expect(getSnapshot().undo).toBeNull()

    const parsed = parseImport(JSON.stringify({ app: 'ai-engineer-roadmap', exportedOn: '2026-10-02', milestones: [4] }))
    expect(parsed.ok && parsed.exportedOn).toBe('2026-10-02')
    if (parsed.ok) applyImport(parsed.value)
    expect(getSnapshot().milestones).toEqual([4])
    signOff(5)
    undoBulkChange() // a later change ends the undo window
    expect(getSnapshot().milestones).toEqual([4, 5])
  })

  it('keeps the original date when a sign-off is undone and signed again', () => {
    signOff(6, '2026-10-10')
    undoSignOff(6)
    signOff(6)
    expect(getSnapshot().signoffs.M06).toBe('2026-10-10')
  })

  it('stores only http(s) proof links and exports them', () => {
    expect(setProof('M06', 'javascript:alert(1)')).toBe(false)
    expect(setProof('M06', 'https://github.com/me/repo/commit/abc')).toBe(true)
    expect(JSON.parse(localStorage.getItem(KEY_PROOFS)!)).toEqual({ M06: 'https://github.com/me/repo/commit/abc' })
    expect(JSON.parse(exportJSON()).proofs.M06).toContain('github.com')
    setProof('M06', null)
    expect(getSnapshot().proofs).toEqual({})
    // What people paste: no scheme. Assume https, but still require a real host.
    expect(setProof('G2', 'github.com/me/hardened-app')).toBe(true)
    expect(getSnapshot().proofs.G2).toBe('https://github.com/me/hardened-app')
    expect(setProof('G2', 'not a link')).toBe(false)
    expect(setProof('G2', 'hello')).toBe(false)
  })

  it('flags a browser that cannot save before anything is signed', () => {
    const original = Storage.prototype.setItem
    Storage.prototype.setItem = () => {
      throw new DOMException('full', 'QuotaExceededError')
    }
    try {
      __reloadForTests()
      expect(getSnapshot().saved).toBe(false)
    } finally {
      Storage.prototype.setItem = original
    }
    __reloadForTests()
    expect(getSnapshot().saved).toBe(true)
  })

  it('pluralizes progress descriptions', () => {
    expect(describeProgress({ milestones: [1], gates: ['gate-1'] })).toBe('1 milestone and 1 gate')
    expect(describeProgress({ milestones: [1, 2], gates: [] })).toBe('2 milestones and 0 gates')
  })
})

describe('selectors', () => {
  const p = (m: number[], g: string[] = []) => ({ milestones: m, gates: g, signoffs: {}, proofs: {}, saved: true, lastSigned: null, undo: null })

  it('derives gate status without any locked state', () => {
    expect(gateStatus(gates[0], p([]))).toBe('not-started')
    expect(gateStatus(gates[0], p([1]))).toBe('in-progress')
    expect(gateStatus(gates[0], p([1, 2]))).toBe('ready')
    expect(gateStatus(gates[0], p([1, 2], ['gate-1']))).toBe('shipped')
  })

  it('puts a ready gate before the next milestone', () => {
    expect(selectCurrentEntry(milestones, gates, p([]))).toMatchObject({ kind: 'milestone', milestone: { num: 1 } })
    expect(selectCurrentEntry(milestones, gates, p([2]))).toMatchObject({ kind: 'milestone', milestone: { num: 1 } })
    expect(selectCurrentEntry(milestones, gates, p([1, 2]))).toMatchObject({ kind: 'gate' })
    expect(selectCurrentEntry(milestones, gates, p([1, 2], ['gate-1']))).toMatchObject({
      kind: 'milestone',
      milestone: { num: 3 },
    })
    expect(selectCurrentEntry(milestones, gates, p([1, 2, 3], ['gate-1']))).toEqual({ kind: 'complete' })
  })

  it('matches search, gate and certificate filters', () => {
    const f = { q: '', gate: 'all' as const, cert: false }
    expect(milestones.filter((m) => matchMilestone(m, { ...f, gate: 'G1' })).map((m) => m.num)).toEqual([1, 2])
    expect(milestones.filter((m) => matchMilestone(m, { ...f, gate: 'appendix' })).map((m) => m.num)).toEqual([3])
    expect(parseIndexFilters(new URLSearchParams('gate=G9&cert=1'))).toEqual({ q: '', gate: 'all', cert: true })
    expect(milestones.filter((m) => matchMilestone(m, { ...f, q: 'vector' })).map((m) => m.num)).toEqual([3])
    expect(milestones.filter((m) => matchMilestone(m, { ...f, q: 'm03' })).map((m) => m.num)).toEqual([3])
    expect(milestones.filter((m) => matchMilestone(m, { ...f, cert: true })).map((m) => m.num)).toEqual([3])
  })

  it('says where a search term was found', () => {
    expect(matchReason(milestones[2], 'm03')).toBe('the code')
    expect(matchReason(milestones[2], 'vector')).toBe('the title')
    expect(matchReason(milestones[0], 'topic')).toBe('topic: Topic')
    expect(matchReason(milestones[0], 'docs')).toBe('resource: Res')
    expect(matchReason(milestones[0], 'build it')).toBe('the procedure')
    expect(matchReason(milestones[0], '')).toBeNull()
  })
})
