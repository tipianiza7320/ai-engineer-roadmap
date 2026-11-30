---
name: AI Engineer Roadmap 2026
description: A personal lab notebook for a zero-dollar, dated, proof-over-study AI engineering path.
colors:
  pad: "#edf1e4"
  sheet: "#f8faf3"
  ink: "#1f2a24"
  ink-2: "#3d4a41"
  ink-3: "#4a574d"
  rule: "#c9d6be"
  edge: "#b4c4a6"
  control: "#718375"
  grid: "#dde6d3"
  blue: "#1f4fb8"
  blue-deep: "#173d8f"
  blue-wash: "#e3e9f6"
  highlight: "#ece6a6"
  red: "#b3261e"
  amber: "#8a5a00"
  amber-line: "#b7791f"
  scrim: "rgb(31 42 36 / 0.4)"
typography:
  display:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body-lg:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  small:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.35
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.08em"
  stamp:
    fontFamily: "Red Hat Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.04em"
  code:
    fontFamily: "Red Hat Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  none: "0px"
spacing:
  u: "8px"
  u2: "16px"
  u3: "24px"
  u4: "32px"
  u6: "48px"
  topbar-h: "56px"
  rail-w: "288px"
  facts-w: "336px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.blue-deep}"
    textColor: "{colors.sheet}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  button-ghost-hover:
    backgroundColor: "{colors.blue-wash}"
    textColor: "{colors.blue}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  button-quiet-hover:
    textColor: "{colors.ink}"
  stamp-code:
    textColor: "{colors.ink}"
    typography: "{typography.stamp}"
    rounded: "{rounded.none}"
    padding: "4px 7px 3px"
  stamp-signoff:
    textColor: "{colors.blue}"
    typography: "{typography.stamp}"
    rounded: "{rounded.none}"
    padding: "4px 7px 3px"
  stamp-retired:
    textColor: "{colors.red}"
    typography: "{typography.stamp}"
    padding: "4px 7px 3px"
  stamp-upcoming:
    textColor: "{colors.amber}"
    typography: "{typography.stamp}"
    padding: "4px 7px 3px"
  stamp-checked:
    textColor: "{colors.ink-2}"
    typography: "{typography.stamp}"
    padding: "4px 7px 3px"
  stamp-unverified:
    textColor: "{colors.ink-3}"
    typography: "{typography.stamp}"
    padding: "4px 7px 3px"
  index-row:
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    padding: "4px 24px"
    height: "32px"
  index-row-hover:
    backgroundColor: "{colors.sheet}"
  index-row-now:
    backgroundColor: "{colors.sheet}"
  index-row-marked:
    backgroundColor: "{colors.highlight}"
  entry-sheet:
    backgroundColor: "{colors.sheet}"
    padding: "40px 48px 48px"
    width: "856px"
  seg-tab:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "36px"
  seg-tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  fact-item:
    textColor: "{colors.ink}"
    padding: "16px 0"
  sticky-action-bar:
    backgroundColor: "{colors.sheet}"
    padding: "12px 16px"
---

# Design System: AI Engineer Roadmap 2026

## Overview

**Creative North Star: "The Lab Notebook"**

Every milestone is a dated lab entry (Objective, Materials, Procedure, Result) written on a near-white sheet that lies on a pale green computation pad. The interface reads like a working notebook: green-black ink, hairline pad rules, boxed monospace stamps that carry codes and dates, and one colour of ink, blue, that belongs to the owner's hand. Blue appears where the owner acts and where they have signed something off. A signed entry carries a dated blue stamp on the sheet and on its Index row, and that stamp is the system's signature.

Density is calm but complete. The Index rail, the entry sheet, and the dated-facts column sit side by side on desktop so nothing is hidden, and the layout collapses to a single readable column on phones without dropping any content. Structure comes from 1px rules, column alignment, and an 8px module, never from cards, shadows, or rounded panels. Nothing reorders under the owner's hand: filters dim and highlight rows in place, and selections restyle fixed positions.

This file supersedes `docs/design-current.md`, which records the old Tailwind and Chart.js look and must not be used as a design source.

**Key Characteristics:**
- Pad ground, sheet surface, green-black ink, 1px pad rules.
- Square corners everywhere; borders and rules instead of cards.
- Blue ink only on actions and the owner's sign-offs.
- Boxed mono stamps carry codes, statuses, and dates.
- The 24px pad grid is visible only behind the entry sheet, and only above phone width.
- Stable codes (M06, G2, LAB-01) appear in the UI as first-class labels.

## Colors

A low-chroma green notebook palette with one blue ink, one highlighter, and two warning inks reserved for dated truth.

### Primary
- **Owner's Blue Ink** (blue): fills the primary button, outlines ghost buttons, draws sign-off stamps, shipped gate statuses, filled tally cells, the focus ring, the text caret, and material-link hover. Nothing decorative is ever blue.
- **Pressed Blue Ink** (blue-deep): the primary button's hover fill and border.
- **Blue Wash** (blue-wash): ghost-button hover fill and the text selection background.

### Secondary
- **Highlighter Yellow** (highlight): marks Index rows that belong to a selected architecture layer and, on the Index page, the titles of rows matching an active filter. It never marks an action or a status.

### Tertiary
- **Retired Red** (red): retired APIs in fact stamps, and the destructive reset action in the progress menu.
- **Upcoming Amber** (amber): text-safe amber for upcoming retirements, paywalled facts, and cost notes on materials.
- **Amber Rule** (amber-line): the 1px border of architecture caveat boxes. Not for text.

### Neutral
- **Computation Pad** (pad): the page ground behind everything, the drawer ground, bar-chart tracks, and hover on sheet-coloured controls.
- **Entry Sheet** (sheet): the top bar, the entry sheet, panels, the Index row hover and current-row fill, and button text on blue.
- **Green-Black Ink** (ink): body text, headings, strong 1px borders (inputs, segmented tabs, architecture stack, popover), selected segmented tabs and architecture layers (filled ink with sheet text), and benchmark bars.
- **Secondary Ink** (ink-2): meta lines, section labels, mono tags, Index codes, stamp default, quiet-button text. Prose the owner reads (ledes, topics, procedure, result notes) is always full ink.
- **Tertiary Ink** (ink-3): dimmed non-matching rows, placeholders, unverified stamps, gate "Not started" statuses, external-link glyphs. Kept at 6.6:1 on the pad and 6.0:1 on the highlighter so dimmed and marked rows stay readable.
- **Pad Rule** (rule): 1px dividers on the pad, the rail and column borders, empty tally cells, scrollbar thumb.
- **Sheet Edge** (edge): the entry sheet's drawn border and the section rules inside it.
- **Control Outline** (control): the 1px outline of quiet buttons, the menu and drawer buttons, and key hints. It is 3.5:1 on the pad, so a control's shape is visible without its label.
- **Pad Grid** (grid): the 24px grid lines behind the entry sheet. Used nowhere else.
- **Scrim** (scrim): the backdrop behind the Index drawer on narrow screens.

The built red (#b3261e) is darker than the direction contract's #C2362B, and amber splits into a text-safe amber (#8a5a00) and the contract's #B7791F, kept for lines only. The build is authoritative.

### Named Rules
**The Blue Ink Rule.** Blue is the owner's pen: it appears only on things you can act on and on sign-offs you have made (signed stamps, shipped gates, filled tally cells). Secondary, non-committal actions such as undo and clear use ink, not blue.

**The Highlighter Rule.** The highlighter marks rows, never actions. It shows membership (this layer's milestones, this filter's hits) on rows that stay where they are.

**The Dated Truth Rule.** Red and amber are reserved for time-sensitive facts (retired, retiring, paywalled, cost caveats). Red also marks the things that can lose the owner's work or input: the destructive reset, removing a recorded sign-off, the "Not saved" stamp, and an invalid proof link. They never decorate.

## Typography

**Display Font:** Public Sans (with system-ui, sans-serif), self-hosted, weights 400 to 800
**Body Font:** Public Sans
**Label/Mono Font:** Red Hat Mono (with ui-monospace, monospace), weights 500 and 600

**Character:** A sturdy, civic grotesque for reading and headings, set heavy (800) for titles and tight in tracking, paired with a squared mono that behaves like a rubber stamp or a ledger column. Numbers are tabular throughout.

### Hierarchy
- **Display** (800, 34px, 1.15, -0.02em): entry and page titles; drops to 24px under 768px.
- **Headline** (800, 24px, 1.2): the architecture detail title.
- **Title** (700, 20px, 1.3): section headings (h2), gate titles, the vector-DB pick.
- **Body large** (400, 16px, 1.55, max 64 to 68ch): ledes and the Procedure paragraph.
- **Body** (400, 15px, 1.55): default text, buttons (600), navigation (600), fact names (700).
- **Small** (13px): Index rail rows, meta lines, fact bodies, table sub-lines, notes.
- **Label** (700, 12px, 0.08em, uppercase): section labels such as Topics, Materials, Procedure, Result, the rail's "Index" heading, column headers, and dated-facts headings. These label their own block; they never sit above a heading as a kicker.
- **Stamp** (mono 600, 12px, 0.04em, uppercase): stamps and status words.
- **Code** (mono 500, 13px): milestone codes in rows, material tags, match counts.

### Named Rules
**The Mono Means Record Rule.** Red Hat Mono is only for codes, dates, stamps, status words, tags, and counted or measured figures (tally counts, benchmark values, match counts). Prose, titles, and buttons are always Public Sans.

## Layout

An 8px module (8, 16, 24, 32, 48). On desktop the shell is a sticky 56px top bar over the body. From 1529px the body is three zones that fill the window: the Index rail on the left edge (288px; sticky, full height, 1px rule on its right), the page in the middle, and a right column on the right edge (336px, 1px rule on its left). On an entry the middle zone is the gridded pad with the sheet centred on it (856px wide at most) and the right column is the dated facts. Index and Gates use the same split: their main content in the middle and a secondary block in the right column (the vector database picker; "How a gate ships"). Dated facts, Architecture and Benchmarks run across both zones. The top bar stands on the same verticals: brand over the rail's text (24px), view links over the page's text, the tally ending on the page's right edge (24px from the window edge).

Desk monitors (1800px and wider) get more of everything that was short: the rail is 320px, the right column 400px, the sheet 960px with 64px side margins and a 144px label column, and all type goes one step up (12 to 13, 13 to 14, 15 to 16, 16 to 18, 20 to 22, 34 to 40px). The sizes quoted elsewhere in this file are the base sizes. Over 1920px the notebook stays 1920px wide, centred, with a 1px rule on each side. Page titles sit on one line across page types (64px below the top bar; 72px on desk monitors), and the right column's heading sits 32px below the top bar on every page. The scrollbar's space is always reserved, so the top bar never shifts between long and short pages.

The entry area is the pad with its 24px grid (1px pad-grid lines) and one grid cell (24px) of margin. On it sits one sheet: sheet colour, a 1px sheet-edge border, and inner padding of 40px top and 48px sides and bottom (40px sides from 1529px to 1599px; 48px top and 64px sides and bottom from 1800px; 32px all round under 1529px; 24px by 16px with no border or grid on phones). Nothing in the sheet touches its edge or the grid. Entry sections are a 120px label column plus content, separated by 1px rules with 24px vertical padding.

Responsive steps, as built:
Breakpoints are written in em (1em = 16px), so the layout follows the reader's text size: at doubled text the app steps down to the next narrower layout and never clips. Buttons, material links, search and selects are at least 44px tall on touch widths.

- **Under 1320px:** the tally drops its progress cells and shortens "Gates shipped" to "Gates", and top-bar gaps tighten to 16px, so all six view links fit in the 56px bar down to 1024px.
- **Under 1529px:** the sheet and the docked facts column cannot both fit at full width, so the dated facts move inline below Result and the sheet (still 856px, 32px padding) is centred in its column on the gridded pad; the Result button gives way to the sticky action bar.
- **Under 1200px:** the architecture view stacks, and choosing a layer scrolls its detail into view and focuses it.
- **At 1529px and wider** the Result button stays in the sheet, and the sticky action bar appears only while the unsigned sign-off button is scrolled out of view, so the first viewport always holds the primary action whatever the screen height. A signed entry never pins the bar there, so it cannot cover the proof field or a confirmation.
- **Under 1024px:** the Index rail becomes a left drawer (up to 340px, ink right edge, scrim backdrop) opened from a 40px square button; the top bar wraps into brand, tally, and a 44px scrolling view row whose trailing edge fades while more links are hidden. Touch targets (menu button, rail rows, segmented buttons, proof buttons) grow to 44px.
- **Under 768px:** the top bar stops being sticky so it scrolls away; the pad grid is dropped; titles go to 24px; sections stack their label above content; Index table rows become a three-column grid.
- **Under 420px:** the tally's progress cells are hidden; the counts stay.

### Named Rules
**The Grid Behind The Sheet Rule.** The grid is drawn on the pad around the entry sheet, never on the sheet itself and never under text. It appears only on entry and gate pages, and is dropped on phones.

**The Fixed Columns Rule.** Filters dim in place and never reorder or hide rows; selections restyle rows where they are. Reading order is stable.

## Elevation & Depth

The system is flat. Depth is conveyed by the pad-to-sheet tone step, 1px rules, and 1px ink borders on anything interactive or floating. There are exactly two depth devices, both for things that float over the page.

### Shadow Vocabulary
- **Pop** (`box-shadow: 0 12px 32px -12px rgb(31 42 36 / 0.35)`): only on the progress menu popover, which also carries a 1px ink border.
- **Scrim** (scrim colour): only behind the modal Index drawer.

### Named Rules
**The Flat Sheet Rule.** Nothing that sits in the page flow has a shadow. A shadow means the element floats above the notebook and can be dismissed.

## Shapes

Every corner is square (0px): buttons, inputs, selects, stamps, tabs, panels, popovers, drawers, progress cells. Borders are 1px for structure (rules, inputs, tabs, panels) and 1.5px for things that are marked or pressed (buttons, stamps, the active Index row's inset outline). Unverified stamps switch to a dashed border. Icons are an authored 20px set drawn with a 1.5px square-capped stroke in currentColor.

### Named Rules
**The Rules Not Cards Rule.** Square corners and 1px rules replace cards. Group with a rule, a border, or a tone step from pad to sheet; never with a rounded, shadowed container.

## Components

### Buttons
Firm, square, and ink-coloured by intent.
- **Shape:** square (0px), 40px minimum height, 16px horizontal padding, 1.5px border, Public Sans 600 at 15px, optional 16px icon with an 8px gap.
- **Primary:** blue fill, sheet text, blue border. Used for the one committing action on a surface (Sign off M06, Ship G2).
- **Ghost:** transparent with blue text and border; hover fills with blue wash. Used for secondary actions that still do something (export and import progress).
- **Quiet:** transparent with ink-2 text, a control-outline border, and weight 500; hover darkens text and border to ink. Used for undo, clear, and cancel.
- **Hover / Focus:** 120ms colour transitions on the ease-out curve; focus is a 2px blue outline offset 2px. Disabled drops to 50% opacity.

### Stamps
The signature component. Inline mono label, uppercase, 12px, 600, 1.5px border in currentColor, square, `4px 7px 3px` padding.
- **Code:** ink. The milestone code beside the entry title, aligned to the title's first line.
- **Sign-off:** blue. Written onto the entry's Result section and its Index row when signed, with the date; a signed entry's code stamp also turns blue. When it first appears it presses in (180ms, from 1.12 scale and -2deg rotation).
- **Retired:** red. **Upcoming:** amber, also used for paywalled facts.
- **Checked:** ink-2, carries the checked-on or measured-on date.
- **Unverified:** ink-3 with a dashed border.
- **Plain:** borderless, no inline padding, for neutral statuses such as Free.

### Index Rail Row
A fixed three-column row (40px code, title, and a 46px stamp column that is reserved on every row, so a sign-off never re-wraps a title or moves a row) at 28px minimum height on pointer widths (44px in the touch drawer), 13px text, 24px side padding, tight enough that all fourteen entries fit a 950px-tall window at 1920px with no second scrollbar, grouped under gate headers separated by 1px rules.
- **Default:** mono ink-2 code, ink title. Hover fills with sheet.
- **Now:** sheet fill, bold, with a mono "NOW" label.
- **Active (the page you are on):** a 1.5px ink outline inset on the row, sheet fill.
- **Done:** title drops to ink-2; a small blue stamp shows the month-day, full date in its tooltip.
- **Marked:** highlighter fill for rows in the selected architecture layer or matching the Index filters. A mono legend ("L4 · 2 MARKED", "3 MARKED", "NO MATCHES") with a 12px highlighter swatch as its key sits on the "Index" heading line in a reserved 20px slot, so marking never moves a row.
- **Gate header:** the gate's own page gets the same inset 1.5px ink outline as an active row.
- **Gate header statuses:** mono uppercase; "Not started" and "In progress" in ink-3, "Ready to ship" boxed in a 1.5px ink stamp (the payoff state), "Shipped" in blue.

### Entry Sheet
The lab entry. Header: code stamp plus 34px title, the gate meter, optional meta lines (free certificate; on Today, "Your last sign-off: M05 on 2026-11-14 (15 days ago)."), and a 16px lede. Then labelled sections, each a 120px label column and content above a 1px rule: Topics, Materials (link with external glyph on the left, mono tag right-aligned, amber cost note below; the first of several carries a 1px ink "START HERE" mono mark on its own line), Procedure (16px, 64ch), and Result (note, then either the primary sign-off button with a quiet "or press s" hint, or the blue signed stamp, the proof field, the next link, and the undo control). Dated facts sit after Result when inline.

Undo is one click only while the sign-off is fresh: a 40px quiet "Undo sign-off" on the same row as the signed stamp, so it is in view the moment the stamp lands. Once it is part of the record it becomes a smaller 32px quiet "Remove sign-off…" that opens a pad-filled, ink-framed confirmation in place ("Remove the sign-off from 2026-11-14? …") with a red-outlined "Remove sign-off" and a focused "Keep it". Gates use the same control ("Undo shipped", "Mark not shipped…"). The ship action is labelled "Ship G2" everywhere. When a sign-off completes its gate, the next link becomes "Next: ship G2 …" in the Result section and in the bar. The j and k keys follow the reading order M01 to M05, G1, M06 and so on.

Under 1529px the dated facts sit below Result, so an entry or gate with anything retired, retiring or paywalled shows a stamp row under its lede ("API-02 · RETIRED 2026-08-26") with a "See dated facts" jump.

After a sign-off or ship, focus moves to the new stamp (or to the sticky bar when it is showing) and a visually hidden status line announces it ("M06 signed off 2026-11-29."). Undo returns focus to the sign-off button. Keys: j and k open the next and previous entry (or gate), s signs off (or ships) the open one, and / jumps to the Index search from anywhere.

### Segmented Tabs
Square tab groups for tablists and radio groups. A 1px ink frame with 1px ink dividers, 36px tall, 13px weight 600. Hover fills with sheet; the selected tab fills with ink and uses sheet text. One tab stop with roving focus: arrow keys, Home and End move the selection, and selection follows focus. The group wraps instead of scrolling; buttons grow to 44px on touch widths.

### Dated Fact Item
One time-sensitive fact, separated by a 1px top rule with 16px vertical padding: the fact code in 12px mono beside the name in 15px bold (never above it), a 13px body that leads with a bold "Use instead:" when a successor exists, and a footer with the status stamp (status word and date; red when retired, amber when retiring or paywalled), a Checked or Unverified stamp, and a "Source" link with an external glyph. A fact with no source link says so in its stamp ("UNVERIFIED · NO SOURCE"); a missing source is never left silent.

The dated-facts column on an entry or gate lists only the facts that apply to it, then one 13px line naming the free-compute options with a "See limits" link. It never repeats the free-compute facts in full. When nothing applies, it says only what the tracker knows ("None of the 13 tracked dated facts names this entry."), never an all-clear.

### Architecture Layer Detail
A ruled section beside the six-layer stack (below it under 1200px, where choosing a layer scrolls to it and focuses it). Layer buttons list their entry codes and "n/m signed off" in mono. The detail holds a summary, a two-column "Core stack" list, a "Keep in mind" note in a 1px amber frame, and the layer's entries with a mono "SIGNED OFF 11-02" (blue) or "OPEN" (ink-3). The note is a dated claim too, so its footer carries a Checked or Unverified stamp and links the codes of the dated facts it restates ("Dated facts: API-01, API-04, API-05").

### Navigation
The top bar is sheet-coloured with a 1px rule below. View links are 15px weight 600 in ink-2; hover goes to ink; the current view is ink with a 2px ink underline that sits on the bar's rule. The tally sits right: mono counts and 7x12px cells, pad-rule when empty and blue when signed.

Under 1024px the Index opens from a 40px square drawer button (44px on touch widths; 1px control-outline border, transparent; hover fills with sheet and darkens the border to ink). In the rail, rows marked by a layer or filter scroll into view only when the first marked row is outside the rail's visible area, so the "Marked:" note never jumps away.

### Inputs
Search and select are 40px, sheet-filled, with a 1px ink border and square corners. The search field shares its border with a square icon cell. Checkboxes use ink as the accent colour. Focus uses the global blue outline (offset 0 on the search field).

### Sticky Action Bar
Under 1529px wide the Result button is replaced by a bar pinned to the bottom of the sheet (entries and gates): sheet fill, a 1px ink top border, 12px padding by the sheet's side padding plus the safe-area inset. Before sign-off: a mono 12px note on the left ("M01 · 5 free resources", or "G2 · 2 of 3 signed off") and the sign-off or ship button on the right. After: the blue signed stamp with the month-day and a "Next: M07 →" link, plus a quiet Undo while the sign-off is fresh. It is the focus target after signing at these widths. At 1529px and wider the same bar appears only while the unsigned sign-off button is out of view. A newly opened proof editor or remove confirmation scrolls itself clear of the bar.

### Gate Meter
One line under an entry title: "Counts toward gate G2 Hardened Open-Weights App …" (the gate link in ink, weight 600), then one 7x12px cell per milestone of that gate (pad-rule when open, blue when signed, a 1.5px inset ink outline for the entry you are on) and a mono uppercase count ("1 OF 3 SIGNED OFF", or "READY TO SHIP" / "SHIPPED").

### Proof Field
The proof behind a sign-off, under the signed stamp. Empty: a quiet "Add proof link" button and a 13px ink-2 hint. Editing: a mono label, a 40px square url input with a 1px ink border, a ghost Save and a quiet Cancel; an invalid link turns the border red and shows a red 13px message. Filled: a mono "PROOF" label, the link in 13px mono without the protocol plus an external glyph, and a quiet Edit. Esc cancels an edit, and closing the editor returns focus to the button that opened it.

### Progress Menu
The "…" popover (360px, 1px ink border, the pop shadow). Export and Import are ghost buttons; Export becomes the primary button while the browser is not saving. Choosing a file shows a pad-filled, ink-framed comparison ("file.json, exported 2026-10-02, has 6 milestones and 1 gate. It replaces your current 9 milestones and 2 gates.") with "Replace with file" and "Keep mine" (focused). After an import or reset, a quiet "Undo import" or "Undo reset" sits beside the status line until the next change. A ruled footer holds a "Keyboard shortcuts" checkbox (remembered between visits; off disables every single-key shortcut and hides the hints) and, when on, the keys in mono kbd boxes, each key kept on one line with its label. The footer is hidden on touch-only devices. When storage writes fail (checked on load and on every write), a red mono "NOT SAVED" stamp-button takes the tally cells' slot in the top bar at every width and opens this menu, whose note turns red.

## Do's and Don'ts

### Do:
- **Do** keep blue for actions and the owner's sign-offs; use quiet ink buttons for undo, clear, and cancel.
- **Do** separate content with 1px pad rules (rule) and frame interactive groups with 1px ink borders.
- **Do** carry every code and date in a boxed mono stamp (12px, 600, uppercase, 1.5px currentColor border).
- **Do** dim non-matching rows to ink-3 and highlight matches in place; keep row order fixed.
- **Do** snap spacing to the 8px module (8, 16, 24, 32, 48).
- **Do** keep the pad grid behind the entry sheet only, and drop it under 768px.
- **Do** show the stable code (M06, G2, LAB-01) next to every milestone, gate, and fact.

### Don't:
- **Don't** round corners or wrap content in shadowed cards.
- **Don't** use blue for decoration, status colour, or emphasis that is not an action or a sign-off.
- **Don't** use the highlighter on buttons, links-as-actions, or statuses.
- **Don't** set prose, titles, or action buttons in Red Hat Mono. A code or stamp that is itself clickable (a matched code that jumps to its row, the Not saved stamp) stays mono.
- **Don't** reorder, hide, or animate rows away when a filter or layer is selected.
- **Don't** put small uppercase kickers above headings; codes sit beside titles as stamps.
- **Don't** add shadows to anything in the page flow; the pop shadow is for the floating menu only.
