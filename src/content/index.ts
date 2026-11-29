import type { Fact, Gate, Layer, Milestone } from './types'
import { milestones } from './milestones'
import { gates } from './gates'
import { layers } from './layers'
import { facts } from './facts'

export type * from './types'
export { milestones } from './milestones'
export { gates } from './gates'
export { layers } from './layers'
export { facts } from './facts'
export { benchmarks } from './benchmarks'
export { vectorDbPicks } from './vectordb'

export function milestoneByCode(code: string): Milestone | undefined {
  return milestones.find((m) => m.code === code)
}

export function milestoneByNum(n: number): Milestone | undefined {
  return milestones.find((m) => m.num === n)
}

export function gateByCode(code: string): Gate | undefined {
  return gates.find((g) => g.code === code)
}

export function gateByLegacyId(legacyId: string): Gate | undefined {
  return gates.find((g) => g.legacyId === legacyId)
}

export function layerByCode(code: string): Layer | undefined {
  return layers.find((l) => l.code === code)
}

/** Facts whose `affects` lists milestone n. Empty array for unknown n. */
export function factsForMilestone(n: number): Fact[] {
  return facts.filter((f) => (f.affects as readonly number[]).includes(n))
}
