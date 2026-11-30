# System Design: AI Engineer Roadmap (React rebuild)

Date: 2026-11-29. Companion to [redesign-plan.md](redesign-plan.md) (UX) and the direction contract in `.impeccable/surfaces/` (visual). This document is the engineering contract: every UI promise in those two files maps to a module, a data field, and a test (§6).

Stack versions were checked against current docs (Context7) and the npm registry on 2026-11-29.

## 1. Requirements

**Functional**
1. Show the current entry ("next step first"): the lowest unsigned milestone, or a gate once all its milestones are signed but it isn't shipped yet.
2. Sign off milestones and mark gates shipped, with the date stamped. Undo is allowed.
3. Browse all 14 entries by stable code (`/m/06`), and the 4 gates (`/g/2`).
4. Index: search plus gate and certificate filters that **dim in place** (no reordering), and the Vector DB picker.
5. Architecture map: selecting a layer marks its milestones in the Index rail.
6. Dated facts: API retirements and lab/course checks, each with source and `checkedOn`. Facts that haven't been checked show "unverified".
7. Benchmarks: two comparisons, each with source and measured-on date.
8. Export, import, and reset progress.

**Non-functional**
- Offline after first load. No backend, no login, no analytics.
- Existing progress loads: `ai_roadmap_completed_m_2026` and `ai_roadmap_completed_g_2026` are read and written unchanged.
- Initial JS ≤ 120 KB gzip. LCP < 1.5 s on a local or static host. No layout shift when a row is signed off.
- WCAG 2.2 AA: keyboard reachable, visible focus, real tabs and buttons, contrast ≥ 4.5:1 for text.
- Phone (390), tablet (768), and desktop (1440) layouts.

**Constraints:** one owner-developer. Content edits must not touch UI code. Zero-dollar hosting.

## 2. Stack (checked 2026-11-29)

| Concern | Choice | Version | Note from current docs |
|---|---|---|---|
| Build | Vite (`create-vite` react-ts template) | 8.4 | Needs Node ^20.19 or ≥22.12 (local: 26.12 ✓). Build script is `tsc -b && vite build` with project references |
| UI | React + react-dom | 19.3 | `useSyncExternalStore` for the storage store |
| Language | TypeScript | 7.0 (native) | `baseUrl`, `esModuleInterop`, `allowSyntheticDefaultImports`, `downlevelIteration`, and `moduleResolution: node10` are removed. Use `bundler` resolution and relative imports (no path aliases via baseUrl) |
| Routing | React Router, data mode | 8.5 | `react-router-dom` is removed. Import from `react-router`, and `RouterProvider` from `react-router/dom`. Create the router once, outside React. Needs Node ≥22.22 |
| Offline | vite-plugin-pwa (generateSW) | 2.0 | `registerType: 'autoUpdate'`. Add `woff2` to `workbox.globPatterns` (the default precache is only js, css, and html) |
| Fonts | @fontsource/public-sans, @fontsource/red-hat-mono | 5.3 | Self-hosted, so fonts work offline. Load only the weights we use |
| Styling | Plain CSS: global `tokens.css` plus CSS Modules | built in | No Tailwind. Tokens map 1:1 to the direction contract |
| Tests | Vitest + Testing Library + jsdom | 5.1 / 16.3 / 31 | Unit tests for logic, component tests for sign-off and filters |
| Lint | oxlint (template default) | 1.9x | |
| Deploy | GitHub Pages via Actions (free) | — | Hash routing means no 404 rewrites are needed |

## 3. High-level design

```
            ┌─────────────────────────── browser ───────────────────────────┐
            │                                                               │
 content/*.ts (typed, static) ──► selectors (pure) ──► routes/views ──► components
            │                          ▲                     │              │
            │                          │                     ▼              │
            │                 progressStore (module) ◄── actions (signOff, ship, reset, import)
            │                     │   ▲                                     │
            │      localStorage ◄─┘   └─ 'storage' event (other tabs)       │
            │                                                               │
            │   service worker (workbox precache: js, css, html, woff2, svg)│
            └───────────────────────────────────────────────────────────────┘
```

- **Content is static and immutable.** It's imported at build time, with no fetching and no loaders.
- **Progress is the only mutable state.** It lives in one external store module, not React context. Components read it through `useProgress()`, a wrapper over `useSyncExternalStore`.
- **Derived state is computed by pure selectors** (`selectCurrentEntry`, `gateStatus`, `matchMilestone`). These are fully unit-tested and memoized by input identity.
- **URL state:** the route identifies the entity (`/m/06`). Index filters live in the query string (`/index?q=react&gate=G3&cert=1`), so filtered views can be linked and survive reloads. The selected architecture layer is `/architecture?layer=L4`.

### Routes (data mode, `createHashRouter`)

```
/                 Root (Shell: TopBar + IndexRail + <Outlet/>)
├─ index          TodayView          → selectCurrentEntry → EntrySheet | GateSheet
├─ m/:code        EntryView          → milestone by code (01–14), 404 element if unknown
├─ g/:n           GateView
├─ gates          GatesView
├─ index          IndexView          (search, filters, Vector DB picker)
├─ architecture   ArchitectureView   (?layer=)
├─ facts          FactsView          (?kind=api|lab|course&status=)
├─ benchmarks     BenchmarksView
└─ *              NotFound (notebook-styled, links back to Today)
```

Why hash routing: it works on GitHub Pages under any subpath, from `vite preview`, and offline with no server rewrite rules. The cost is `#/` in URLs, which is acceptable for a personal tool (§7).

## 4. Deep dive

### 4.1 Content model (`src/content/types.ts`)

```ts
export type MilestoneCode = `M${'01'|'02'|'03'|'04'|'05'|'06'|'07'|'08'|'09'|'10'|'11'|'12'|'13'|'14'}`;
export type GateCode = 'G1' | 'G2' | 'G3' | 'G4';
export type Stage = 'foundations' | 'prompt-safety' | 'rag-oss' | 'agents-multi';
export type YearMonth = `${number}-${number}`;            // "2026-11"

export interface Resource { name: string; url: string; tag: string; cost?: string }
export interface Milestone {
  code: MilestoneCode; num: number; title: string; summary: string;
  subtopics: string[]; stage: Stage; gate: GateCode | null;   // M14 → null (appendix)
  hasCert: boolean; resources: Resource[]; action: string;
}
export interface Gate {
  code: GateCode; legacyId: 'gate-1'|'gate-2'|'gate-3'|'gate-4';
  title: string; milestones: number[]; stack: string[]; deliverable: string;
}
export interface Layer {
  code: 'L1'|'L2'|'L3'|'L4'|'L5'|'L6'; title: string; summary: string;
  components: string[]; caveat: string; milestones: number[];
}
export interface Fact {
  code: string;                       // API-01…, LAB-01…, COURSE-01…
  kind: 'api' | 'lab' | 'course';
  name: string; detail: string;
  status: 'retired' | 'upcoming' | 'free' | 'freemium' | 'paywalled';
  date?: string;                      // ISO date of retirement/change, when known
  successor?: string;
  affects: number[];                  // milestone nums
  source: string | null;              // URL; null = no source yet
  checkedOn: YearMonth | null;        // null = unverified
}
export interface Benchmark {
  id: string; title: string; metric: string; unit: string;
  rows: { label: string; value: number }[];
  source: string | null; measuredOn: YearMonth | null; caveat: string;
}
export interface VectorDbPick { id: string; constraint: string; name: string; why: string; url: string }
```

**Content integrity test** (`content.test.ts`, which runs in CI):
- Codes are unique and milestone nums run 1–14.
- Every gate's `milestones` matches the milestones whose `gate` points to it.
- Every `affects` and every layer's `milestones` refers to existing milestones.
- Every URL is `https:`.
- `checkedOn === null` whenever `source === null`, so a fact can't claim verification without a source.

Initial migration: every fact and benchmark ships with `checkedOn: null` and `source` taken from the old HTML where one exists. Verification is a separate content task.

### 4.2 Progress store (`src/progress/store.ts`)

```ts
interface Progress {
  milestones: readonly number[];          // ↔ ai_roadmap_completed_m_2026 (unchanged format)
  gates: readonly string[];               // ↔ ai_roadmap_completed_g_2026 ('gate-1'… unchanged)
  signoffs: Readonly<Record<string, string>>; // ↔ ai_roadmap_signoffs_2026 {"M06":"2026-11-29","G2":…}
  proofs: Readonly<Record<string, string>>;   // ↔ ai_roadmap_proofs_2026 {"M06":"https://…"} (http/https only)
  // in memory only: saved, lastSigned, undo: "import" | "reset" | null
}
```

- **Read:** parse all three keys inside `try/catch`. Accept only arrays of valid values (drop unknown nums or ids). On missing or corrupt data, fall back to empty and never throw.
- **Write:** one `persist()` writes the three keys. Failures (private mode, quota) are caught and surface a quiet "progress not saved" notice in the tally menu.
- **Snapshot:** an immutable object replaced on every change, so `getSnapshot` returns a cached reference (required by `useSyncExternalStore`, or it loops).
- **Cross-tab:** `window.addEventListener('storage')` re-reads and notifies.
- **Actions:** `signOff(code, today)`, `undoSignOff(code)`, `shipGate(code, today)`, `unshipGate(code)`, `reset()`, `exportJSON()`, `importJSON(text)`. Import is validated, then replaces state after a confirmation in the UI. `today` is injected, which keeps the actions testable.
- **Legacy completions** (present in the arrays but missing from `signoffs`) render as "signed off · date not recorded".

### 4.3 Selectors (`src/progress/selectors.ts`)

- `gateStatus(gate, p)` returns `'shipped'` (gate in `p.gates`), `'ready'` (all milestones signed), `'in-progress'` (≥1 signed), or `'not-started'`. There's no "locked" status.
- `selectCurrentEntry(p)`: the first gate in order with status `'ready'` → `{kind:'gate', gate}`. Otherwise the lowest unsigned milestone → `{kind:'milestone'}`. If everything is done → `{kind:'complete'}`.
- `matchMilestone(m, filters)` returns a boolean over the same haystack as the old search (number, title, summary, action, subtopics, resource names and tags). Views **dim** non-matches (`aria-hidden` is not used; the row stays focusable, with `data-match=false` and a visually reduced style) and announce "n of 14 match" in a polite live region.
- `factsFor(milestoneNum)` returns facts sorted by status severity, then date.

### 4.4 Component tree and ownership

```
Shell
├─ TopBar ── ViewTabs (NavLink, aria-current) · Tally (MilestoneCells ×14, GateCount) · TallyMenu (export/import/reset)
├─ IndexRail ── GateGroup ×4 (+Appendix) ── IndexRow ×14 (fixed grid: code | title | stamp)
│     └─ mobile: <dialog> drawer opened from Tally
└─ <Outlet/>
    ├─ TodayView → EntrySheet | GateSheet | CompleteSheet
    ├─ EntryView → EntrySheet  (StampLine · Title · Lede · Topics · Materials · Procedure · Result) + FactsAside
    ├─ GateView/GatesView → GateSheet / GateList
    ├─ IndexView → SearchField · StageFilter (radio group) · CertToggle · VectorDbPicker · IndexTable
    ├─ ArchitectureView → LayerMap (6 rows, radio-like buttons, aria-pressed) · LayerDetail
    ├─ FactsView → FactFilter (tabs) · FactList (FactRow + Stamp)
    └─ BenchmarksView → BarCompare (semantic <table> + CSS bars) ×2
Primitives: Stamp · Button (primary=blue ink, ghost) · Rule · SectionLabel · ExternalLink · LiveRegion
```

**Signature move, specified:** `<Stamp variant="signoff">` renders a boxed mono stamp `SIGNED 2026-11-29` in blue ink. When it mounts after an action it plays a 150ms press (scale 1.04 → 1, opacity 0 → 1). Under `prefers-reduced-motion`, the animation is skipped. The same stamp appears in the IndexRow's third column, which has a fixed width, so the row never reflows.

### 4.5 Styling system

`src/styles/tokens.css` defines the direction contract's values as custom properties: `--pad, --sheet, --ink, --ink-2, --rule, --grid, --blue, --red, --amber`, the font stacks, `--u: 8px`, and a type scale (12 / 13 / 15 / 16 / 20 / 34). Components use CSS Modules that reference only tokens. A lint check (a grep in CI) rejects raw hex outside `tokens.css`. Square corners: `border-radius` is banned except `50%` (none expected). Layout uses CSS grid on the 8px module. Breakpoints: `≤767` (one column, drawer rail), `768–1199` (rail + sheet, facts below), `≥1200` (three columns).

### 4.6 Errors and edge cases

- An unknown `/m/99` gets the route's `errorElement`, a notebook-styled "No entry M99" with a link to the Index.
- Corrupt storage resets to empty in memory without overwriting the stored data until the next deliberate action (no destructive auto-repair).
- Import of an invalid file shows an inline error with the reason and changes nothing.
- A SW update applies automatically (`autoUpdate`). Content is static, so there's no data migration on update.
- Empty filter result: the list stays (all rows dimmed) and the live region says "No entries match. Clear filters" with a button.

## 5. Scale, reliability, operations

- Scale is one user and about 100 KB of content, so there's nothing to scale. The real risk is **content staleness**, handled by `checkedOn` plus visible "unverified" stamps and a `npm run facts:stale` script listing facts older than 3 months.
- Reliability: everything is static and precached, so it works offline. Progress lives in localStorage, and Export is the backup path.
- Monitoring: none (no analytics, by principle). CI runs typecheck, lint, unit tests, the content test, and the build.

## 6. UI ↔ engineering contract (the tandem checklist)

| UI promise (plan / direction contract) | Implementation | Verified by |
|---|---|---|
| Next step first; gate before more study | `selectCurrentEntry` | selector unit tests (incl. ready-gate case) |
| Tally counts milestones **and** gates | `Tally` reads store | component test |
| Sign-off stamp writes a date in place | `signOff` + `Stamp` + fixed-width IndexRow column | component test; no CLS in a screenshot diff |
| Filters dim, never reorder | `matchMilestone` + `data-match` styling; list order constant | test asserts DOM order unchanged |
| Stable codes in UI and URLs | `MilestoneCode`/`GateCode` types; routes `/m/:code`, `/g/:n` | route tests |
| Blue only where you act | `--blue` used only by Button, links in Materials, Stamp[signoff], focus ring | CSS grep check |
| Map and Index are one space | `?layer=` → IndexRail highlights `layer.milestones` | component test |
| Dated truth | `Fact.checkedOn/source`; `Stamp variant="unverified"` | content test + render test |
| No gate "locks" | `gateStatus` has no locked state | type + test |
| Old progress survives | store reads legacy keys unchanged | unit test with legacy fixtures |
| Works offline | vite-plugin-pwa precache incl. woff2 | manual: preview, then offline reload |
| 390 / 768 / 1440 layouts | breakpoints §4.5 | impeccable screenshots per phase |
| Calm, not overwhelming | one entry per view; Index rows are one line | finish review against the direction contract |

## 7. Trade-offs

| Decision | Chosen | Alternative | Why |
|---|---|---|---|
| Router history | Hash | Browser history | Works on Pages, preview, and offline with zero rewrites. Cost: `#/` in URLs |
| State | External store + `useSyncExternalStore` | Zustand / Redux / Context | Three keys of state. No dependency, and it re-renders only subscribers |
| Styling | CSS Modules + tokens | Tailwind | Avoids rebuilding the old utility look. The tokens are the contract. Cost: more CSS files |
| Charts | Semantic table + CSS bars | Chart.js / Recharts | Two simple comparisons. Accessible by default and about 60 KB lighter |
| Content | Typed TS modules | MDX / JSON CMS | The type checker and integrity test catch broken links between entities. Cost: editing content means editing TS |
| Data router features | No loaders or actions | Loaders | Content is static. Kept simple and adoptable later |

## 8. What to revisit as it grows

- **Content cadence:** if facts change monthly, move `facts.ts` to JSON plus a small validation script, or a GitHub-issue-driven update flow.
- **Multiple devices:** sync would break "no login". Prefer manual export and import first, then an optional file in the user's own cloud drive.
- **Notes per entry:** a natural fit for the notebook (an owner's notes field). Store it in IndexedDB if it grows past a few KB.
- **Sharing:** if the roadmap is ever made public, revisit browser history + prerendered pages for SEO.

## 8a. As built (2026-11-29): deviations from this design

- **Fifth critique and third audit (2026-11-29), from the owner's note that the page looked off at 1920x1080:** from 95.5625em the shell is three zones across the window (`Shell.module.css`: top bar on the body's verticals, body capped at 1920px). The entry grid is `minmax(0, 1fr) var(--facts-w)` with the sheet centred; `Views.module.css` gives non-entry pages the same tracks (`.split`, `.main`, `.side`). From 112.5em (1800px) `tokens.css` widens `--rail-w` and `--facts-w` and steps every type token up. `matchReason` (selectors) says where a search term matched; the Index no longer prints "not matching". Reduced motion is handled where motion is authored, not by a global clamp. `html` declares `color-scheme: light` and `scrollbar-gutter: stable`. The Index table carries explicit ARIA table roles because its phone layout uses grid.
- **Fourth critique and second audit (2026-11-29):** the facts column docks from 95.5625em (1529px), where sheet plus facts fit at full width; below that the sheet is centred. `useOutOfView` observes a sentinel beside the unsigned sign-off button, so a signed entry never pins the sticky bar (WCAG 2.4.11). The rail's stamp column is a fixed 46px. `EntrySheet` hands over to the gate when a sign-off completes it, and j/k follow M01..M05, G1, M06... A build plugin in `vite.config.ts` preloads the 400 and 800 Public Sans files.
- **Third critique and first audit (2026-11-29):** the entry is one bordered `.page` on a gridded pad (`Sheet.module.css`), with the facts column docked beside it (`minmax(0, 904px) var(--facts-w)`). Breakpoints are in em. `src/prefs.ts` holds the shortcuts on/off preference (`ai_roadmap_prefs_2026`), read by the key handlers at press time (WCAG 2.1.4). The shell no longer moves focus on first load. `FactAlerts` flags retired, retiring and paywalled facts under the lede below 1200px. Index, Architecture, Dated facts, Benchmarks and Gates are lazy routes; fonts use the Latin subset only. Initial JS is 124 KB gzip.
- **Second critique round (2026-11-29):** the dated-facts column lists only an entry's own facts plus one free-compute line; `COURSE-01` and `COURSE-04` gained `affects` (the entries whose materials name those courses), while `COURSE-02` and `COURSE-03` stay unlinked because no entry lists them. `UndoSignOff` gives a one-click undo while `lastSigned` matches and a confirmation afterwards. The "Not saved" stamp opens the progress menu (Export turns primary) and hides the tally cells at every width. The sticky action bar also shows when the viewport is under 800px tall. The rail's marked legend sits in a reserved slot on its heading line. Index match codes are buttons that scroll to `#row-Mxx` and focus its link. Tests run with `fileParallelism: false`, because three workers starting together could exceed Vitest's 60s start timeout on the owner's machine under load.
- **Critique round (2026-11-29):** the Index filters by gate (`?gate=G1…G4|appendix`) instead of stage, matching the rail. Import parses first and shows a comparison before replacing. Import and reset keep the replaced progress in memory for "Undo" until the next change. Undoing a sign-off remembers its date for the session, so re-signing restores it. A fourth key, `ai_roadmap_proofs_2026`, stores a proof link per sign-off and travels in export files (optional field, so old exports still import). Keys: `/` (shell, to `/index?focus=search`), and `j`, `k` and `s` (entry and gate sheets, `useEntryKeys`). `?focus=search|vdb` is consumed and removed by the Index view, and the shell skips its focus-main step when it is present.
- **Test pool:** Vitest uses `pool: 'threads'`. The default forks pool timed out on the owner's Windows machine.
- **Test types:** tests are type-checked through `tsconfig.test.json`, which adds the jest-dom matcher types. The app config excludes `*.test.*`.
- **Benchmarks:** `BenchmarkMode` gained optional `title` and `takeaway`, because the second comparison changes both per mode.
- **API-03 (hosted fine-tuning):** set to `upcoming`. The old file filed it under "Already Sunset", but its halt date (2026-12-15) hadn't passed yet.
- **Highlighter token:** `--highlight` marks layer-selected rows, so blue stays reserved for actions and sign-offs.
- **Bundle:** the initial JS is 129 KB gzip (after the critique round), 9 KB over the 120 KB budget, almost all of it React and React Router. Revisit if it grows: lazy-load the Benchmarks and Architecture routes.
- **Route errors:** `RouteError` shows real failures. `NotFound` only handles unknown paths.
- **Known dev-only advisories:** `npm audit` reports 4 moderate advisories in glob/minimatch through workbox-build (build time only, never shipped). Re-check when vite-plugin-pwa updates.

## 9. Build order and who does what

| Step | Owner | Output |
|---|---|---|
| A. Scaffold, tokens, fonts, router, PWA, CI | lead (me) | runnable shell |
| B. Content extraction to `src/content/*` + integrity test | content agent (parallel to C) | typed data, all facts `checkedOn: null` |
| C. Progress store, selectors, Shell, Today/Entry, Stamp | lead | core loop working |
| D. Index, Gates, Architecture, Facts, Benchmarks views | lead | feature parity |
| E. Responsive, a11y, offline pass, screenshots | lead | captures at 390/768/1440 |
| F. Finish review against the direction contract | impeccable finish reviewer (fresh agent) | verdict + fixes |
| G. DESIGN.md + sidecar from the built app | impeccable documenter agent | DESIGN.md |
