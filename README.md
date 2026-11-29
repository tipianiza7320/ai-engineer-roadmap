# AI Engineer Roadmap 2026

A personal, zero-dollar study notebook for becoming an AI engineer. Each milestone is a lab entry you sign off; four portfolio gates turn study into shipped repositories. Works offline; progress stays in your browser.

## Run it

Requires Node 22.22+ (React Router 8) — Node 24 LTS or newer recommended.

```sh
npm install
npm run dev        # http://localhost:5173
npm run check      # typecheck + lint + tests
npm run build      # production build in dist/
npm run preview    # serve dist/ at http://localhost:4173 (works offline after first load)
```

## Where things live

| Path | What |
|---|---|
| `src/content/` | All roadmap content as typed data (milestones, gates, layers, dated facts, benchmarks, vector DB picks). Edit content here, never in UI code. `content.test.ts` checks the links between them. |
| `src/progress/` | The progress store (localStorage) and pure selectors such as "what's next". |
| `src/shell/` | Top bar, tally, progress menu, notebook index rail. |
| `src/entry/` | The entry and gate sheets, and the dated-facts column. |
| `src/views/` | One file per route. |
| `src/styles/tokens.css` | The only place colours and type sizes are defined. |
| `source/` | The original single-file navigator and research PDF (reference only). |
| `docs/` | Design record, redesign plan, system design. |

## Updating a dated fact

Facts in `src/content/facts.ts` carry `source` (URL) and `checkedOn` (`"YYYY-MM"`). After re-checking a fact against its source, set both; the UI drops the "Unverified" stamp. A fact without a source must keep `checkedOn: null` (the content test enforces this).

## Progress and backups

Progress is saved under the original keys `ai_roadmap_completed_m_2026` and `ai_roadmap_completed_g_2026` (so progress from the old file carries over), plus `ai_roadmap_signoffs_2026` for sign-off dates. Use the **⋯ → Export progress** menu to keep a backup file; **Import** restores it.

## Deploy

`.github/workflows/deploy.yml` builds, checks, and publishes to GitHub Pages on every push to `main` (enable Pages → "GitHub Actions" in the repository settings). Hash routing and a relative base mean it works under any path with no rewrites.
