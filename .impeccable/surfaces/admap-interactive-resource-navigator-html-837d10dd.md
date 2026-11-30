---
version: 1
slug: "admap-interactive-resource-navigator-html-837d10dd"
primary_target: "source/ai_engineer_roadmap_interactive_resource_navigator.html"
related_targets: ["src"]
---

# Surface brief: Navigator (Today + Index), React rebuild

Scope: the whole navigator, rebuilt in React. The first surface is the return-visit **Today** view plus the persistent **Index** rail. Mode: **Operate** for Today, the Index, and the tools (filters, the Vector DB picker, check-offs). **Read** for long entry detail, Dated Facts, and Benchmarks.

Audience and job: the owner, between study sessions on their own machine. They need to see where they are, what to do next, the free materials for it, and to sign off milestones and gates. The layout is calm and educational, with the full detail kept underneath (owner's words: "educational site layout that doesn't overwhelm the user but still has the rich information under the hood").

Constraints: zero-dollar, dated truth, proof over study, offline, no login, and existing localStorage keys preserved. The look must not read as a marketing page. There's no gamification beyond sign-offs.

Chosen direction: The Lab Notebook. Chosen sketch: `.impeccable/mocks/decision/assigned.html`.

## Direction contract

THESIS: Every milestone is a dated lab entry (Objective, Materials, Procedure, Result), and every finished one is signed off in blue ink as proof that feeds a gate. This replaces the default arrangement of a marketing hero followed by a long scroll of identical cards.

OWN-WORLD: A pale green computation-pad ground (#EDF1E4) with near-white sheets (#F8FAF3), green-black ink (#1F2A24), and pad-rule lines (#C9D6BE). Blue ink (#1F4FB8) appears only on actions and the owner's own sign-offs. Red (#C2362B) marks sunset APIs and amber (#B7791F) marks upcoming retirements. Text is set in Public Sans, with Red Hat Mono for codes, dates, and stamps. Boxed mono stamps (ENTRY M06, checked 2026-11) carry dates. Everything uses square corners and 1px rules instead of cards, and snaps to an 8px module whose 24px grid is visible only in the entry sheet.

STORY: On opening, the owner sees their tally (milestones and gates), the current entry, and its dated caveats. They open a free resource, do the procedure, and sign off. The index updates in place, and when a gate's milestones are all signed off, the gate's Result is ready to ship.

FIRST VIEWPORT: A 56px top bar (name, views: Today / Index / Architecture / Dated facts / Benchmarks / Gates, and a milestone and gate tally). Below it, three columns. Left (288px): the Index rail, M01–M14 grouped under G1–G4, showing the current row and sign-offs. Center: the entry sheet with a mono stamp, a 34px title, a lede, and Materials, Procedure, and Result sections, ending with the primary action "Sign off M06". Right (336px): dated facts for this entry, each showing a code, a status date, its successor, and checked-on and source stamps.

FORM: Lab Notebook, position 4 of 7 on the grounded list. seed:0debd741782a3bcf. Signature move: the sign-off stamp. Signing off writes a blue-ink stamp with the date onto the entry and the Index row in place, and every time-sensitive fact carries a checked-on stamp. Raises: fixed Index columns that restyle in place (split-flap); one reading direction, so filters dim and never reorder (labanotation); the visible 8px module is the real grid (Crouwel); stable codes M06 / G2 / API-03 in the UI and URLs (Saville); blue only where you act (warm app); architecture map and Index linked as one space (doujin).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Amendments during build (2026-11-29)

- Added a highlighter yellow (`--highlight`, #ECE6A6), used only to mark the Index rows of a selected architecture layer. It's notebook-native (a highlighter pen), and it keeps blue reserved for actions and sign-offs. It's never used for actions or status.
- The code stamp sits beside the entry title, not above it, because the craft floor bans eyebrow labels.
- Gates show "Not started" instead of "LOCKED", because the path is self-paced.
- The dated-facts column lists the entry's own facts, then the free-compute facts that apply to every entry. On screens narrower than 1200px it sits inline below Result, with the free-compute block reduced to one linked line.
- The Index rail uses short titles (`short` in content). A stamp column appears only on signed rows. Rows marked by an architecture layer or an Index filter use the highlighter, and the first one scrolls into view.
- A signed entry's code stamp turns to blue ink, so a signed page reads as signed in its first viewport. On phones, a sticky bar keeps "Sign off" in reach.
- Critique round (2026-11-29): entries show the gate they count toward with a cell meter; sign-offs can carry a proof link; the sticky action bar covers every width below 1200px and becomes the confirmation after signing; Index filters by gate; a fact's code sits beside its name and its status stamp joins the footer, so nothing reads as a kicker; red also marks the Not saved stamp and an invalid proof link.
- Second critique round (2026-11-29): the dated-facts column lists only the entry's own facts, then one line for free compute (the full free-compute facts live on the Dated facts page). The marked-rows legend sits on the Index heading line so no row moves. Undo is one click only while a sign-off is fresh; removing a recorded one asks first. The sticky action bar also covers screens under 800px tall, so the first viewport always holds the primary action. The Not saved stamp opens the progress menu.
- Third critique round (2026-11-29), from the owner's note that the entry box had little contrast and no padding: the grid moved off the sheet and onto the pad around it. The entry is now one sheet with a drawn 1px edge and 40 to 48px inner margins, the dated-facts column is docked beside it, and width beyond 1240px stays plain pad. Prose is full ink; both secondary inks are a step darker. This supersedes the OWN-WORLD line that the grid is "visible only in the entry sheet": it is visible only around the entry sheet.
- Fourth critique round (2026-11-29). This supersedes three earlier lines above. (1) The dated-facts column docks beside the sheet only at 1529px and wider, where sheet plus facts fit at full width; below that the facts sit inline under Result and the sheet is centred. (2) Below 1529px the sticky action bar always carries the action; at 1529px and wider it appears only while the unsigned sign-off button is out of view, never on a signed entry, and signing from it scrolls the Result section into view. (3) The Index rail reserves its stamp column on every row, so a sign-off never moves a row. Also: a sign-off that completes its gate hands over to "Next: ship G2", and j and k follow the reading order M01 to M05, G1, M06 and so on.

## Resolved (2026-11-29)

- Build tooling and hosting: Vite + React + TypeScript on GitHub Pages.
- Dated facts and benchmarks keep their "Unverified" stamps; the owner chose not to re-verify them now.
- Gates are never locked. The sketch's "LOCKED" label became "Not started", because the path is self-paced.
- M14 (Continue Learning) stays an appendix after G4, confirmed by the owner.
- The name "AI Engineer Roadmap 2026" is final.
- Fifth critique round (2026-11-29), from the owner's note that the page looked off at 1920x1080. This supersedes the earlier lines that width beyond 1240px stays plain pad and that the facts column docks directly beside the sheet. From 1529px the notebook is three zones across the window: rail on the left edge, the sheet centred on the gridded pad, and the right column on the right edge, with the top bar on the same verticals. Index and Gates put a secondary block in the right column; Dated facts, Architecture and Benchmarks run the full width. At 1800px and wider the side columns widen (320px, 400px), the sheet is 960px, and all type goes one step up. Over 1920px the notebook stays 1920px, centred. Rail rows are tighter so all fourteen entries fit a 1080p window. Index search says where a term matched and no longer labels the rows that do not.
