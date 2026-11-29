# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (owner's choice: chosen because it is one of the most widely used frameworks, so building in it is also practice).

Decided 2026-11-29: a client-only Vite + React + TypeScript app with no backend, hosted free on GitHub Pages (hash routing, installable and offline). Engineering detail lives in `docs/system-design.md`.

The original single-file HTML version (`source/ai_engineer_roadmap_interactive_resource_navigator.html`) is kept as the content and behavior reference only.

## Users

One primary user: the owner, teaching themselves AI engineering at their own pace. They return to the navigator between study sessions to see where they are, pick the next milestone, find a free resource for it, and check off completed milestones and portfolio gates.

No other audiences are confirmed. Public sharing, cohorts, or mentees are not current goals.

## Product Purpose

A personal study companion for becoming an AI engineer in 2026 without spending money. It turns a flat roadmap into a navigable plan: how production AI systems are layered, which APIs and courses have changed or gone behind paywalls in 2026, a 14-milestone resource path with progress tracking, benchmark and cost comparisons that inform engineering choices, and a 4-gate portfolio plan that turns study into GitHub evidence.

Success means the owner keeps moving through milestones, never hits a retired API or an unexpected paywall, and finishes with four shipped portfolio projects rather than a list of completed courses.

## Positioning

Unlike a static roadmap or a link list, this one is built around three things a generic roadmap does not promise:

- **Zero-dollar:** every recommended resource, lab, and sandbox is free, and paywalled options are flagged rather than recommended.
- **Kept current for 2026:** API deprecations, model names, quotas, and benchmarks are tracked as of 2026, so stale guidance counts as a defect.
- **Proof over study:** progress ends in portfolio gates (shipped, evaluated projects), not course completion.

## Operating Context

- Used on the owner's own machine in a browser, in between study sessions; it's a companion to external courses, docs, and notebooks it links out to.
- Progress (completed milestones and gates) is saved in browser storage. The current file uses `localStorage` keys `ai_roadmap_completed_m_2026` and `ai_roadmap_completed_g_2026`.
- Free compute and sandboxes the plan relies on include Kaggle Notebooks, Ollama (local), Google AI Studio (Gemini API free tier), and free vector database tiers or open-source options.

## Capabilities and Constraints

Current capabilities (from the existing HTML):

1. **Layered production architecture explorer:** six layers of a real AI system (software foundation & security guardrails; frontier & open-weight model routing; prompt & context engineering; embeddings, vector search & hybrid RAG; agentic workflows, tool loops & MCP; multimodal & developer tooling). Selecting a layer shows its milestones and data flow and filters the roadmap.
2. **2026 API lifecycle tracker and zero-dollar lab setup:** roadmap APIs replaced in 2026–2027, plus a check of which sandboxes and courses are truly free.
3. **14-milestone resource explorer:** searchable, filterable by category and free-certificate availability, with completion checkboxes and a vector database picker.
4. **Benchmarks and engineering economics:** SWE-Bench Verified cost vs. accuracy, and RAG chunking strategy recall, with switchable metrics (currently Chart.js).
5. **4-gate portfolio verification plan:** Multi-Model Cost-Tracked API Service; Hardened Open-Weights App with Red-Team Audit; Evaluated Hybrid RAG Engine; Observable Multimodal MCP Agent.
6. **Progress tracking:** milestone and gate completion shown in a sticky header.

Firm constraints:

- **Zero-dollar only.** No recommendation may require payment. Freemium items must say exactly what is free and when a paywall applies.
- **Current as of 2026.** Deprecations, model names, quotas, prices, and benchmark figures must reflect 2026. Anything that can't be verified is marked as unverified, not presented as fact.
- **Proof over study.** Milestones lead to portfolio gates, and the gates are the measure of completion.
- **Works offline with no login.** No accounts and no backend. Progress lives in the browser. Moving to React must keep existing progress (keep the existing storage keys or migrate from them).

Open decisions:

- Resolved 2026-11-29: build tooling and hosting (see Stack).
- Resolved 2026-11-29: "Google" in the folder name `google-ai-engineer-roadmap` is only a label. The content stays vendor-neutral.
- Resolved 2026-11-29: content is stored as typed TypeScript modules in `src/content/`, edited in code.
- Resolved 2026-11-29: M14 (Continue Learning) stays an appendix after Gate 4.
- Resolved 2026-11-29: dated facts and benchmarks are not being re-verified for now; they keep their "Unverified" stamp until the owner checks a source.

## Brand Commitments

- Current working name: "AI Engineer Roadmap 2026", subtitle "Zero-Dollar Resource & Architecture Navigator". Confirmed final by the owner on 2026-11-29.
- Vendors, courses, and institutions (Google, OpenAI, Anthropic, Hugging Face, Harvard, MIT, Stanford, and others) are linked as sources only. The product must not borrow their branding or imply it is affiliated with them.
- No other voice or visual commitments have been made.

## Evidence on Hand

- `source/ai_engineer_roadmap_interactive_resource_navigator.html`: the full current content (milestones, resources, deprecations, benchmark data, gates) and behavior.
- `source/AI Engineer Roadmap  Free Resources and Milestone Checks.pdf`: the research document behind the navigator.
- Benchmark and cost figures in the HTML are only as trustworthy as their cited sources. Re-check them before relying on them; never add numbers that aren't from a source.
- No testimonials, users, or completed portfolio projects exist yet. Do not invent any.

## Product Principles

1. **Free or flagged.** If a path costs money, say so plainly and offer the free alternative.
2. **Dated truth.** Every time-sensitive fact can be traced to 2026 and to a source. When unsure, say so instead of sounding confident.
3. **Next step first.** On every visit the owner should see where they are and what to do next, before browsing.
4. **Ship proof.** Every milestone points toward a portfolio gate. Learning that produces no artifact is unfinished.
5. **Mine, local, durable.** Progress belongs to the owner, works offline, and survives rebuilds.
