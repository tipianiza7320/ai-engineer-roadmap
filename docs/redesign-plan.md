# Redesign Plan: The Lab Notebook

Date: 2026-11-29. Inputs: [PRODUCT.md](../PRODUCT.md), [design-current.md](design-current.md) (the old look and the problems found in it), and the direction contract in `.impeccable/surfaces/` (the build is checked against it). Chosen sketch: [assigned.html](../.impeccable/mocks/decision/assigned.html).

## 1. What's decided

| Decision | Answer |
|---|---|
| Visual world | **The Lab Notebook.** Each milestone is a dated lab entry, signed off in blue ink as proof that feeds a gate. |
| First screen | **Next step first:** the current entry, its free materials, its procedure, and the sign-off action. The milestone and gate tally sits in the top bar. |
| Feel | An educational site that doesn't overwhelm, with full detail one step down. Not a marketing page, not gamified. |
| Scope | Vendor-neutral. "Google" in the folder name is only a label. |
| Stack | React, built in code (no image comps). Tooling and hosting are still open (§9). |
| Old look | Recorded in `docs/design-current.md` for reference only. The new `DESIGN.md` is written from the finished build. |

## 2. The world in one paragraph

A pale green computation-pad ground with near-white entry sheets, green-black ink, and fine 1px rules instead of cards. There's one blue ink, used only for actions and the owner's own sign-offs. Red marks a retired API and amber an upcoming retirement, and those colors are never used for decoration. Text is set in Public Sans, with Red Hat Mono for codes, dates, and stamps. Corners are square, with no shadows or pastel badges. Everything snaps to an 8px module, and the 24px grid is visible only behind the entry sheet. **Signature move: the sign-off stamp.** Signing off writes a dated blue stamp onto the entry and its Index row in place, and every time-sensitive fact carries a "checked on" stamp.

Rules carried over from the declined challengers:
- **Fixed rows:** Index rows keep fixed columns, and a status change restyles a row without reflowing the list.
- **One reading direction:** filters and search dim non-matching milestones in place and never reorder or hide them, so M06 is always in the same spot.
- **Real grid:** the 8px module is the actual layout grid, not a background texture.
- **Stable codes:** M01–M14, G1–G4, API-01…, LAB-01… appear in the UI, cross-links, and URLs.
- **Blue means action:** blue appears only on actions and sign-offs.
- **Map and index are one space:** choosing an architecture layer marks its milestones in the Index rail in place.

## 3. Information architecture

Today the content is one 18k-px scroll. In the redesign it becomes six views that share one shell.

| Route | View | Mode | Replaces |
|---|---|---|---|
| `/` | **Today:** the current entry with its dated facts | Operate | Marketing hero and stat tiles |
| `/m/:code` (e.g. `/m/06`) | **Entry:** any milestone as a full entry | Read + sign-off | One of 14 always-expanded cards |
| `/index` | **Index:** all entries with search, stage and certificate filters (dim in place), and the Vector DB picker | Operate | Milestone filter bar and grid |
| `/architecture` | **Architecture:** the six-layer map linked to the Index rail | Read | Layer list and detail panel |
| `/facts` | **Dated facts:** API retirements and the zero-dollar lab check, each with a source and checked-on date | Read | API tracker and lab audit |
| `/benchmarks` | **Benchmarks:** the two comparisons with source and measured-on date | Read | Chart.js panels |
| `/gates`, `/g/:n` | **Gates:** four proof projects, each with its milestone range, deliverable, and "Mark shipped" | Operate | Gate cards |

**The shell (every view):** a 56px top bar with the name, the view tabs, and the tally ("Milestones 5/14", a 14-cell bar, "Gates shipped 1/4"). Beside it, the **Index rail** (288px): M01–M14 under G1–G4, with M14 as an appendix after G4. It shows the current row, sign-off ticks, and each gate's status (Shipped / Ready to ship / In progress / Not started; never "locked", because the path is self-paced).

**"What's next" logic:** the current entry is the lowest-numbered milestone not yet signed off. Once every milestone in a gate is signed off and the gate isn't shipped yet, Today shows **that gate** as the entry, with its Result "Ship G2" as the primary action. Proof comes before more study.

**Mobile (390px):** the Index rail becomes a drawer opened from the tally. Dated facts move below the entry's Procedure section. The tabs become a horizontally scrolling tab row. The entry keeps its Objective, Materials, Procedure, and Result order. The target is a Today screen under about 2.5 viewports tall, down from about 22 today.

## 4. Entry anatomy (the core component)

Each milestone maps onto the lab-entry format without inventing anything:

| Entry section | Source field |
|---|---|
| Stamp line: `ENTRY M06 · Feeds G2 · Free certificate` | `num`, gate range, `hasCert` |
| Title and lede (Objective) | `title`, `summary` |
| Topics | `subtopics` (plain inline list, not chips) |
| Materials | `resources[]`: name (link), tag in mono, and a new `cost` note when something is freemium |
| Procedure | `action` |
| Result | sign-off stamp, or the "Sign off M06" button. For a gate: the deliverable and "Mark shipped" |
| Dated facts (side) | facts whose `affects` includes this milestone |

## 5. Content model (move data out of render code)

Move the inline JS arrays into typed data modules (`src/content/*.ts`, or JSON with TS types) so content edits never touch UI code:

- `milestones.ts`: `{ code, num, title, summary, subtopics, stage, gate, hasCert, resources[{ name, url, tag, cost? }], action }`
- `gates.ts`: `{ code, title, milestones: [1..5], stack, deliverable }`
- `layers.ts`: `{ code, title, summary, components, caveat, milestones }`
- `facts.ts` (**new structure**): `{ code, kind: "api"|"lab"|"course", name, status: "retired"|"upcoming"|"free"|"freemium", date?, successor?, affects: [milestoneNums], source: url, checkedOn: "YYYY-MM" | null }`
- `benchmarks.ts`: `{ id, title, metric, unit, rows[{ label, value }], source, measuredOn, caveat }`

**Dated-truth rule:** a fact or benchmark with `checkedOn: null` renders a visible "unverified" stamp. The rebuild starts with every value set to `null` until each one is checked against its source and the research PDF. No number is carried forward without a source. The dates in the sketch are samples.

## 6. Progress and storage

- Keep reading and writing `ai_roadmap_completed_m_2026` (array of numbers) and `ai_roadmap_completed_g_2026` (array of gate ids). Existing progress survives as is.
- Add `ai_roadmap_signoffs_2026`: `{ "M06": "2026-11-29", "G2": "…" }` for stamp dates. Completions made before this key existed show "signed off (date not recorded)".
- Add **Export / Import progress** (a JSON file) under the tally menu, in line with "Mine, local, durable".
- Move Reset into that menu with a confirmation step. Today it's a bare link next to the progress bar.
- Count gates in the tally. Today only milestones are counted.

## 7. Fixes from the audit (design-current.md §Problems)

| # | Problem | Fix in the redesign |
|---|---|---|
| 1 | First screen sells instead of orienting | Today view replaces the hero |
| 2 | Gates missing from progress | Tally shows both; gate status in the Index rail |
| 3 | Everything expanded at once | One entry per view; the Index is a compact list |
| 4 | Cards nested in cards, four radii | Rules and sections, square corners, no nested cards |
| 5 | Generator copy ("your uploaded…", "Verified Late-2026 Edition") | Rewrite in plain owner-facing language; no edition claims |
| 6 | Undated facts | `checkedOn` and `source` on every time-sensitive fact, with an "unverified" stamp otherwise |
| 7 | No mobile navigation, overflow | Drawer Index, scrolling tabs, tested at 390px |
| 8 | Emoji icons, no ARIA, 10–11px text | No emoji. Real `<a>`, `<button>`, `role="tablist"`, `aria-pressed`, `aria-current`; 12px minimum (mono stamps), 15px body; visible focus rings in blue ink |
| 9 | Layer jump fills the search box | Selecting a layer marks its milestones in the Index rail (one shared space) |
| 10 | Data mixed with markup | Content modules (§5) |

## 8. Build phases

| Phase | Work | Done when |
|---|---|---|
| 0. Scaffold | Vite + React + TypeScript; routes; fonts self-hosted for offline use | App runs; owner confirms tooling and hosting |
| 1. Content | Extract data into §5 modules; add `facts`/`benchmarks` with source and `checkedOn`; re-verify against the PDF and sources | Type-checked content; unverified items visibly marked |
| 2. Shell and Today | Top bar, tally, Index rail, entry sheet, sign-off stamp, "what's next" logic, storage (§6) | Old localStorage progress loads correctly; sign-off updates entry and rail in place |
| 3. Entries and Gates | `/m/:code`, `/gates`, `/g/:n`, gate "ready to ship" flow | Every milestone and gate reachable by code URL |
| 4. Index, Architecture, Facts, Benchmarks | Search and filters (dim in place), Vector DB picker, layer map ↔ rail link, facts list, benchmark bars as HTML/SVG in the palette (Chart.js removed) | Feature parity with the old file's "Behavior to Preserve" list |
| 5. Responsive, a11y, offline | 390 / 768 / 1440 checks, keyboard pass, reduced motion, offline (service worker or single-file build) | Works with the network off |
| 6. Finish | Impeccable finish review against the direction contract and sketch; then the documenter writes `DESIGN.md` and `.impeccable/design.json` | Review verdict "ship"; DESIGN.md generated from the build |

Motion stays minimal: the stamp presses in (about 150ms scale and opacity), and the rail row restyles without moving. Nothing animates on page load. Everything respects `prefers-reduced-motion`.

## 9. Open questions for you

1. **Tooling and hosting:** is Vite + React + TypeScript, served locally or on a free static host (GitHub Pages / Cloudflare Pages), OK? Do you need the app to open as a plain local file with no server? That would mean a single-file build.
2. **Fact verification:** should Phase 1 include a research pass that re-checks every deprecation date, quota, and benchmark against its source, or will you supply the checked values?
3. **M14 (Continue Learning):** keep it as an appendix after G4, or fold it into the Index as reference reading?
4. **Name:** "AI Engineer Roadmap 2026" is still a working name. Keep it for the build?
