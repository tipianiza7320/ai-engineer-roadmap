// Content model. Static, immutable, imported at build time.
// See docs/system-design.md §4.1. Content edits never touch UI code.

export type MilestoneNum = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14;
export type MilestoneCode =
  | 'M01' | 'M02' | 'M03' | 'M04' | 'M05' | 'M06' | 'M07'
  | 'M08' | 'M09' | 'M10' | 'M11' | 'M12' | 'M13' | 'M14';
export type GateCode = 'G1' | 'G2' | 'G3' | 'G4';
export type LegacyGateId = 'gate-1' | 'gate-2' | 'gate-3' | 'gate-4';
export type LayerCode = 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6';
export type Stage = 'foundations' | 'prompt-safety' | 'rag-oss' | 'agents-multi';
/** "YYYY-MM" */
export type YearMonth = `${number}-${number}`;

export interface Resource {
  name: string;
  url: string;
  tag: string;
  /** Plain statement of what is free and when a paywall applies, for freemium items. */
  cost?: string;
}

export interface Milestone {
  code: MilestoneCode;
  /** Short label for the Index rail; the full title is used everywhere else. */
  short: string;
  num: MilestoneNum;
  title: string;
  summary: string;
  subtopics: string[];
  stage: Stage;
  /** null = appendix (M14, not part of a gate) */
  gate: GateCode | null;
  hasCert: boolean;
  resources: Resource[];
  action: string;
}

export interface Gate {
  code: GateCode;
  /** Short label for the Index rail. */
  short: string;
  legacyId: LegacyGateId;
  title: string;
  milestones: MilestoneNum[];
  stack: string[];
  deliverable: string;
}

export interface Layer {
  code: LayerCode;
  title: string;
  summary: string;
  components: string[];
  caveat: string;
  /** Codes of the dated facts the caveat restates (e.g. a retirement date), so it can point at them. */
  facts?: string[];
  milestones: MilestoneNum[];
}

export type FactKind = 'api' | 'lab' | 'course';
export type FactStatus = 'retired' | 'upcoming' | 'free' | 'freemium' | 'paywalled';

export interface Fact {
  /** API-01…, LAB-01…, COURSE-01… */
  code: string;
  kind: FactKind;
  name: string;
  detail: string;
  status: FactStatus;
  /** ISO date (YYYY-MM-DD) of the retirement or change, when known. */
  date?: string;
  successor?: string;
  affects: MilestoneNum[];
  /** URL of the source; null when none recorded yet. */
  source: string | null;
  /** Month the fact was last checked against its source; null = unverified. */
  checkedOn: YearMonth | null;
}

export interface BenchmarkRow {
  label: string;
  value: number;
}

export interface BenchmarkMode {
  id: string;
  label: string;
  metric: string;
  unit: string;
  rows: BenchmarkRow[];
  caption: string;
  /** Overrides Benchmark.title / takeaway when this mode is shown. */
  title?: string;
  takeaway?: string;
}

export interface Benchmark {
  id: string;
  title: string;
  modes: BenchmarkMode[];
  takeaway: string;
  source: string | null;
  measuredOn: YearMonth | null;
}

export interface VectorDbPick {
  id: string;
  /** The constraint the owner picks ("Already running PostgreSQL"). */
  constraint: string;
  name: string;
  why: string;
  url: string;
}
