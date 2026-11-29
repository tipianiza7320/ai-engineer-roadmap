# Current Design (Pre-Redesign Reference)

> **Status: superseded look, kept for reference only.** This records the visual system of `source/ai_engineer_roadmap_interactive_resource_navigator.html` as of 2026-11-29, captured before the React redesign. It is evidence of what the product contains and how it behaves, **not** a design to copy. Do not treat it as `DESIGN.md`. The new `DESIGN.md` is written from the redesigned build when it ships.

Captures: rendered at 1440×900 and 390×844 (full page) with the impeccable screenshot tool.

## Overview

A single long-scroll page on a warm off-white ground, with white rounded cards and Tailwind's stone/teal/amber/rose palette. It reads as a generated "interactive report": a marketing-style hero with four stat tiles, then five numbered sections (Architecture, 2026 APIs & Lab, 14 Milestones, Benchmarks, Portfolio Gates). Almost every piece of content sits in a bordered card, and most cards hold more bordered cards.

Key characteristics:

- Warm alabaster page, white cards, 1px stone borders, very soft shadows.
- One teal accent for selection, progress, links, and primary actions. Amber marks certificates, caveats, and gates. Rose marks deprecations.
- Heavy use of small (10–12px) bold or uppercase labels and pill badges.
- Emoji used as icons throughout (🧭 🎬 🤖 🗄️ 🧠 ⚡ 🛡️ 🔍 🎓 🔗 ✅).
- No web fonts: the Tailwind default sans stack, with the default mono for inline code.

## Colors

All values are Tailwind defaults except the page ground.

| Role | Value | Tailwind | Used for |
|---|---|---|---|
| Page ground | `#FAF8F5` | custom | body, sticky header (95% + blur), inset tiles, inputs |
| Surface | `#FFFFFF` | white | cards, panels, footer |
| Ink | `#1C1917` | stone-900 | headings, body ink, milestone number chip fill |
| Muted ink | `#57534E` | stone-600 | paragraphs, captions |
| Faint ink | `#78716C` / `#A8A29E` | stone-500/400 | labels, footers, "Inspect →" |
| Border | `#E7E5E4` | stone-200 | card borders, dividers (`stone-100` for inner rules) |
| Accent | `#0F766E` | teal-700 | progress bar, active filter, primary buttons, links (`teal-800`) |
| Accent deep | `#134E4A` | teal-900 | active architecture layer fill |
| Accent wash | `#F0FDFA` / `#99F6E4` | teal-50 / teal-200 | badge fills, "done" states, action callouts |
| Caution | `#D97706` → `#B45309` | amber-600/700 | certificate badges, caveat callouts, gate badges, "Early 2027" |
| Deprecation | `#BE123C` | rose-700 | "Sunset" badges, deprecation labels, reset hover |
| Chart extras | `#14B8A6`, `#0D9488`, `#0284C7`, `#1D4ED8`, `#A8A29E` | teal-500/600, sky-600, blue-700, stone-400 | Chart.js bar fills |

The colors carry meaning (teal = do / done, amber = note / proof, rose = retired), but they're applied as tinted pastel badges almost everywhere, so they lose force.

## Typography

- **Family:** Tailwind default `ui-sans-serif, system-ui, …` (Segoe UI on Windows). Mono: `ui-monospace, …` for inline tokens like `roadmap.sh`.
- **Page title (hero h2):** 30px / extrabold (800) / tight tracking (24px on mobile).
- **Section h2:** 24px / bold (700), numbered "1." to "5." (20px on mobile).
- **Card h3:** 18px / bold (16px on mobile).
- **Body:** 16px / 1.625 line height in section intros; 14px in cards; 12px in most card detail.
- **Labels:** 11–12px, bold, uppercase, `tracking-wider`, in teal, amber, rose, or stone.
- **Stat values:** 24px / extrabold, colored per stat.

Hierarchy depends on weight more than size: most of the page is 12–14px text in bold or semibold, so headings, labels, and badges compete with one another.

## Layout

- Container `max-w-7xl` (1280px) with 16/24/32px gutters; sections spaced 56px apart.
- 12-column grids split 6/6 (architecture) and 7/5 (APIs/lab); milestones and gates use 2-up grids at `lg`/`md`.
- Sticky header: brand, five anchor links (shown only at ≥1024px), and a progress pill with a Reset link.
- Mobile: everything stacks into a single column. The full page is about **18,350px tall at 390px wide** (about 8,400px at 1440px). There's no section navigation below 1024px.

## Elevation & Depth

Mostly flat. Cards use `shadow-xs` (barely visible) plus a 1px border. Segmented-control active states use `shadow-xs` on a white chip inside a stone-100 track. The active architecture layer is the only solid-filled surface (teal-900).

## Shapes

- Cards and panels: 16px radius (`rounded-2xl`).
- Inset tiles, callouts, inputs, and layer buttons: 12px (`rounded-xl`).
- Buttons, chips, and resource rows: 6–8px (`rounded-md`/`rounded-lg`).
- Status badges and the progress pill: fully rounded.

There are four different radii in use, often nested three deep (card → tile → chip).

## Components

- **Header progress pill:** white pill with "Progress:", a 2px-high teal bar, and an `n/14` count. It counts **milestones only**; gates aren't shown.
- **Hero:** a badge reading "Verified Late-2026 Edition • 100% Free Curriculum", an 800-weight headline, an intro paragraph that refers to "your uploaded roadmap.sh diagram", and four stat tiles (14 Milestones, $0 Required, 5 Sunset APIs, 4 Build Gates).
- **Segmented controls:** a stone-100 track holding small text buttons; the active one is a white chip. Used for API filter, lab tabs, and both chart modes. They have no tab or `aria-pressed` semantics.
- **Architecture layer list + detail panel:** six full-width buttons (emoji, uppercase "Layer n • Milestone…", title, "Inspect →"). The active button fills teal-900. The panel shows the summary, a 2×2 grid of stack items, an amber "2026 Engineering Guardrail" callout, and an "Explore Milestones ↓" button. That button sets the search box to the first sub-topic of the layer's first milestone instead of filtering to the layer's milestones.
- **API retirement rows:** a bold name, a rose or amber date badge, a milestone badge, and a "2026 Active Successor" line.
- **Lab audit tiles:** name, a teal allowance line, and a gray caveat.
- **Milestone card (×14):** a black "Milestone n" chip, an optional amber "🎓 Free Cert Option" badge, the title, a "Complete/Done" checkbox pill, sub-topic chips, a summary, a "Vetted Free Resources" list of bordered rows (🔗 link plus a tag), and a teal "✅ How to Hit Milestone n" callout. When complete, it gets a teal border and ring.
- **Filter bar:** a search input with a 🔍 glyph, four stage filter buttons (active fills teal-700), a "🎓 Free Certs Only" checkbox, and a Vector DB picker `<select>` that shows a teal recommendation box.
- **Charts:** two Chart.js horizontal bar charts in 310–350px containers, with mode toggles, captions, and "Takeaway" footers.
- **Gate card (×4):** an amber pill badge, a "Mark Shipped/Shipped" checkbox pill, the title, stack chips, and the deliverable text.

## Problems Observed (Input to the Redesign)

1. **The first screen sells instead of orienting.** It opens with a sales-style headline and stat tiles. PRODUCT.md's "Next step first" principle isn't met: on a return visit there's no current milestone, next action, or resume point.
2. **Progress is incomplete.** The header counts milestones only, though gates are the measure of completion ("Proof over study").
3. **Everything is shown at once.** All 14 milestone cards are fully expanded, about 18k px of scrolling on a phone. Detail never steps back.
4. **Cards nested in cards.** The hero holds stat tiles, milestone cards hold resource rows, and the architecture panel holds a stack grid. Four radii and constant tinted badges flatten the hierarchy.
5. **Leftover copy from generation.** Phrases like "your uploaded roadmap.sh diagram", "your study guide", and "Verified Late-2026 Edition" describe how the page was generated, not the product.
6. **Dated facts lack dates and sources.** Deprecation dates, quotas, and benchmark numbers appear without a per-fact source link or "checked on" date, which falls short of the "Dated truth" principle.
7. **Mobile gaps.** There's no navigation below 1024px, a stat value ("14 Milestones") overflows its tile at 390px, and segmented controls wrap awkwardly.
8. **Accessibility.** Emoji act as icons without labels. Tabs and toggles have no ARIA state. Small 10–11px text appears in many places. Focus styles exist only on the search and select fields.
9. **The architecture-to-milestones jump** doesn't filter by layer as its label promises.
10. **Data and markup are mixed.** All content lives in inline JS arrays with HTML template strings, so updating content means editing render code.

## Behavior to Preserve

- localStorage keys `ai_roadmap_completed_m_2026` (array of milestone numbers) and `ai_roadmap_completed_g_2026` (array of gate ids), plus Reset.
- Search over milestone number, title, summary, action, sub-topics, and resource names and tags.
- Filters by stage group (M1–4, M5–7, M8–10, M11–14) and by free certificate.
- Vector DB picker (8 options mapped to a recommendation and link).
- API retirement filter (all / retired / upcoming) and lab tabs (compute / courses).
- Two benchmark views with mode switches.
- Architecture layer → milestones mapping.
- Completion state for 14 milestones and 4 gates.
