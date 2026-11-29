import { describe, expect, it } from 'vitest'
import {
  benchmarks,
  facts,
  factsForMilestone,
  gateByCode,
  gateByLegacyId,
  gates,
  layerByCode,
  layers,
  milestoneByCode,
  milestoneByNum,
  milestones,
  vectorDbPicks,
} from './index'

const milestoneNums = new Set<number>(milestones.map((m) => m.num))

function expectUnique(values: readonly string[]) {
  expect(new Set(values).size).toBe(values.length)
}

describe('content integrity', () => {
  it('has unique codes and ids in every collection', () => {
    expectUnique(milestones.map((m) => m.code))
    expectUnique(gates.map((g) => g.code))
    expectUnique(gates.map((g) => g.legacyId))
    expectUnique(layers.map((l) => l.code))
    expectUnique(facts.map((f) => f.code))
    expectUnique(benchmarks.map((b) => b.id))
    expectUnique(vectorDbPicks.map((v) => v.id))
    for (const b of benchmarks) expectUnique(b.modes.map((m) => m.id))
  })

  it('has milestone nums exactly 1..14 in order, with matching codes', () => {
    expect(milestones.map((m) => m.num)).toEqual(Array.from({ length: 14 }, (_, i) => i + 1))
    for (const m of milestones) expect(m.code).toBe(`M${String(m.num).padStart(2, '0')}`)
  })

  it("lists in each gate exactly the milestones whose gate is that gate", () => {
    for (const g of gates) {
      const expected = milestones.filter((m) => m.gate === g.code).map((m) => m.num)
      expect([...g.milestones].sort((a, b) => a - b)).toEqual(expected)
    }
    for (const m of milestones) {
      if (m.gate !== null) expect(gates.some((g) => g.code === m.gate)).toBe(true)
    }
  })

  it('only references existing milestones from layers and facts', () => {
    for (const l of layers) for (const n of l.milestones) expect(milestoneNums.has(n)).toBe(true)
    const factCodes = new Set(facts.map((f) => f.code))
    for (const l of layers) for (const c of l.facts ?? []) expect(factCodes.has(c)).toBe(true)
    for (const f of facts) for (const n of f.affects) expect(milestoneNums.has(n)).toBe(true)
  })

  it('uses https: for every URL', () => {
    const urls = [
      ...milestones.flatMap((m) => m.resources.map((r) => r.url)),
      ...vectorDbPicks.map((v) => v.url),
      ...facts.flatMap((f) => (f.source === null ? [] : [f.source])),
      ...benchmarks.flatMap((b) => (b.source === null ? [] : [b.source])),
    ]
    expect(urls.length).toBeGreaterThan(0)
    for (const url of urls) expect(url.startsWith('https:')).toBe(true)
  })

  it('never claims a check date without a source', () => {
    for (const f of facts) if (f.source === null) expect(f.checkedOn).toBeNull()
    for (const b of benchmarks) if (b.source === null) expect(b.measuredOn).toBeNull()
  })

  it('gives every milestone at least one resource', () => {
    for (const m of milestones) expect(m.resources.length).toBeGreaterThanOrEqual(1)
  })
})

describe('lookup helpers', () => {
  it('find known items', () => {
    expect(milestoneByCode('M09')?.num).toBe(9)
    expect(milestoneByNum(14)?.code).toBe('M14')
    expect(gateByCode('G3')?.legacyId).toBe('gate-3')
    expect(gateByLegacyId('gate-1')?.code).toBe('G1')
    expect(layerByCode('L6')?.milestones).toEqual([12, 13])
    expect(factsForMilestone(12).map((f) => f.code)).toEqual(['API-01', 'API-04', 'API-05', 'COURSE-01'])
  })

  it('return undefined (or nothing) for unknown input without throwing', () => {
    expect(milestoneByCode('M15')).toBeUndefined()
    expect(milestoneByCode('')).toBeUndefined()
    expect(milestoneByNum(0)).toBeUndefined()
    expect(milestoneByNum(Number.NaN)).toBeUndefined()
    expect(gateByCode('G5')).toBeUndefined()
    expect(gateByLegacyId('gate-5')).toBeUndefined()
    expect(layerByCode('L0')).toBeUndefined()
    expect(factsForMilestone(99)).toEqual([])
  })
})
