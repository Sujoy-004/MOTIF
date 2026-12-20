---
artifact: hands-on-review-log
artifact_version: 1
status: PROTOCOL DRAFT — HANDS-ON NOT PERFORMED
date: 2026-12-20
derived_from: 01-CONTEXT.md D-04, D-14, D-15; 01-RESEARCH.md Pattern 5
world_ownership: W01 (World 01 — Emergence) only
d04_gate: INCOMPLETE — explicit owner decision (initials + date) required
approval_record: pending owner decision
authority: repository-root PROJECT.md, DECISIONS.md, ROADMAP.md, AGENTS.md (unchanged)
---

# Hands-On Review Log — Phase 01: World 01 Design & Originality Approval

> **Status: PROTOCOL DRAFT — HANDS-ON REVIEW NOT PERFORMED.**
> This document defines the D-04 hands-on review protocol for Tidepool and the hunar4321
> Particle Life 3D demonstration, and supplies the checklist, outcome summary table and
> limitation record to be filled during an **owner-authorized browser session**.
>
> **No hands-on session has been performed in this environment.** No behavioural claim in
> this document is labelled as having been tested hands-on. Every behaviour below remains
> **Reported (source page, fetched 2026-12-19)** until a dated hands-on entry exists for it.
>
> **D-04 gate:** hands-on review of both targets is mandatory before final design-spec
> approval. Recording a limitation does **not** complete D-04 — completion requires an
> explicit owner decision (initials + date) that either accepts the limitation or withholds
> final approval.

## Evidence classes (must not be conflated)

| Class | Meaning | D-03 tier | May support approval of a major mechanic? |
|---|---|---|---|
| Source-page evidence | Text read on the store page / README / repository, fetched on a recorded date | Reported (until independently observed) | No — may guide research questions only |
| Hands-on observation | Behaviour actually produced by a browser session, with recorded environment, actions, observations and evidence | Verified | Yes, together with the rest of the evidence package |
| Unverified lead | Lead with no fetched primary source | Unverified | No |

## World-ownership tags

Every checklist item below carries an explicit **[W01]** tag — World 01 (Emergence) only.
Mechanics owned by the later worlds are out of scope for this review and must not be
introduced by it; any item that would belong to a later world's ownership is rejected rather
than reviewed here (D-15).

## D-14 privacy boundary for the review session

Browser-local only: no account creation, no sign-in, no personal data entered, no telemetry or
analytics transmitted by the reviewer, no third-party services used beyond loading the review
target itself. The reviewer clears local browser data after the session. Any network request
observed in DevTools is recorded as an **observation about the reviewed page**, never as a
privacy verdict about the reviewed product.

---

## Tidepool — https://mchiver.itch.io/tidepool

**Session metadata (fill at session time):**
- Date/time (UTC + local): ___
- OS / device: ___
- Browser + version: ___
- Viewport: ___
- Network state: ___
- Reviewer (owner or owner-authorized): ___
- Evidence captured (screenshot / console / network log paths): ___

| # | [W01] Checklist item | Source-page evidence (Reported — not tested) | Hands-on observation (date / browser / device) | Verdict |
|---|---|---|---|---|
| T1 | [W01] Page loads; record HTTP status, console errors, and any visible page/version label | Store page is a live itch.io listing (fetched 2026-12-19) | ___ (not performed) | ___ |
| T2 | [W01] Type a word seed; reload the same seed; observe whether the same world appears — describe the comparison method (visual pattern? timing?) and note that with no numeric state readout available, "step for step" determinism cannot be verified through the UI | "Same seed grows the same world, step for step, every time" | ___ (not performed) | ___ |
| T3 | [W01] Run twice with the same seed; note any visible difference | Store page claims determinism; no run-to-run comparison claim is stated | ___ (not performed) | ___ |
| T4 | [W01] Press `F` to fork; verify a copy opens in a new tab, one change is described, and a drift counter is visible | `F` forks a copy at the same moment with one cell changed and shows a drift counter | ___ (not performed) | ___ |
| T5 | [W01] Fork twice with two different single changes; compare the two forks | Store page describes fork-with-one-change; comparing two forks is not explicitly described | ___ (not performed) | ___ |
| T6 | [W01] Click the water to drop items; test keys 1–7; note what is dropped | Click to drop things; keys 1–7 select items | ___ (not performed) | ___ |
| T7 | [W01] Note whether "world is its URL" sharing works (a copied URL reopens the world) — record it as a **Tidepool feature, NOT a MOTIF requirement** (MOTIF excludes sharing in W01 per D-14) | "A world is its URL, so any fork can be bookmarked or sent to someone" | ___ (not performed) | ___ |
| T8 | [W01] Check DevTools Network for third-party requests — observation only; do not infer privacy posture beyond what is directly seen | Not stated on the store page | ___ (not performed) | ___ |
| T9 | [W01] Record the AI-assistance disclosure exactly as displayed on the page | Page discloses that simulation code, page and text were written by Claude (Anthropic), planned and reviewed by a human; the world itself is grown from a seed by fixed rules | ___ (not performed) | ___ |
| T10 | [W01] Record whether the page exposes any numeric simulation state readout (needed to judge whether "step for step" determinism is verifiable through the UI at all) | Not stated on the store page | ___ (not performed) | ___ |
| T11 | [W01] Record whether any goal, challenge, score or progression feature is present (comparison baseline for the C2 challenge layer) | Store page describes a sandbox ecosystem, not a goal-based game | ___ (not performed) | ___ |

**Outcome summary table — Tidepool**

| Claim / feature | Source-page evidence | Hands-on observation (date/browser/device) | Verdict |
|---|---|---|---|
| Tidepool seeded determinism | Store page text (fetched 2026-12-19) | NOT PERFORMED | Not verifiable via UI / Observed as claimed / Different |
| Tidepool fork + drift counter | Store page text (fetched 2026-12-19) | NOT PERFORMED | Not verifiable via UI / Observed as claimed / Different |
| Tidepool click-to-drop + keys 1–7 | Store page text (fetched 2026-12-19) | NOT PERFORMED | Not verifiable via UI / Observed as claimed / Different |
| Tidepool "world is its URL" sharing — Tidepool feature only, NOT a MOTIF requirement (D-14) | Store page text (fetched 2026-12-19) | NOT PERFORMED | Not verifiable via UI / Observed as claimed / Different |

---

## hunar4321 Particle Life 3D demo — https://hunar4321.github.io/particle-life/particle_life_3d.html

**Session metadata (fill at session time):**
- Date/time (UTC + local): ___
- OS / device: ___
- Browser + version: ___
- Viewport: ___
- Network state: ___
- Reviewer (owner or owner-authorized): ___
- Evidence captured (screenshot / console / network log paths): ___

| # | [W01] Checklist item | Source-page evidence (Reported — not tested) | Hands-on observation (date / browser / device) | Verdict |
|---|---|---|---|---|
| H1 | [W01] Page loads and renders a 3D scene; record console errors | README (fetched 2026-12-19) links a 3D browser demo | ___ (not performed) | ___ |
| H2 | [W01] Identify the controls (rule matrix / parameters / randomize / pause) from the UI; describe what is visible without guessing internal code | README states the core simulation fits in less than one page; control list not enumerated | ___ (not performed) | ___ |
| H3 | [W01] Change one rule/parameter and observe a qualitative behaviour change; record before/after observations | README describes a Particle Life simulation; no per-control behaviour is documented | ___ (not performed) | ___ |
| H4 | [W01] Note whether any goal, challenge, score, save/load or discovery-log feature is present (or absent) | README lists a save/load TODO; presents the project as a simulation demonstration rather than a structured game | ___ (not performed) | ___ |
| H5 | [W01] Note visible particle count / performance indicators (if any); record device/GPU observation limits — headless or software WebGL is **not** a hardware benchmark | Not stated in the README | ___ (not performed) | ___ |
| H6 | [W01] Cross-check the license (MIT per the GitHub repository) and the demo URL against the repository README | GitHub API: MIT license, created 2022-08-10; README lists the 2D and 3D demo links (fetched 2026-12-19) | ___ (not performed) | ___ |

**Outcome summary table — hunar4321 Particle Life 3D**

| Claim / feature | Source-page evidence | Hands-on observation (date/browser/device) | Verdict |
|---|---|---|---|
| hunar4321 browser 3D demo exists and renders | README links + GitHub repository metadata (fetched 2026-12-19) | NOT PERFORMED | Not verifiable via UI / Observed as claimed / Different |
| hunar4321 is a simulation demo without structured goals | README (fetched 2026-12-19) | NOT PERFORMED | Not verifiable via UI / Observed as claimed / Different |
| hunar4321 exposes a rule matrix / parameter controls | README (control list not enumerated) | NOT PERFORMED | Not verifiable via UI / Observed as claimed / Different |
| hunar4321 has no save/load or discovery log | README lists a save/load TODO | NOT PERFORMED | Not verifiable via UI / Observed as claimed / Different |

---

## Limitation record

Each limitation entry requires an explicit owner decision. Until an owner initials/date entry
exists, the limitation is **recorded but not accepted**, and D-04 is **not complete**.

| ID | Item | Reason | Date recorded | Impact on approval | Owner decision (initials / date) |
|---|---|---|---|---|---|
| L-01 | All hands-on items T1–T11 and H1–H6 | No owner-authorized browser session has been performed in this environment; Wave 2 produced the protocol draft only | 2026-12-20 | Needs explicit owner decision — the owner may accept the limitation or withhold final approval | **PENDING** |
| L-02 | Tidepool "step for step" determinism (T2, T10) | Even in a performed session, a visual UI with no numeric state readout cannot confirm tick-accurate determinism; only visible pattern agreement can be recorded | 2026-12-20 | The claim stays Reported; it must not be upgraded to Verified by visual similarity alone | **PENDING** |
| L-03 | Tidepool AI-assistance disclosure (T9) | The disclosure text must be captured verbatim at session time; the wording above is the 2026-12-19 store-page fetch and may change | 2026-12-20 | Any change in disclosure wording requires a re-record before it is cited | **PENDING** |
| L-04 | hunar4321 performance observation (H5) | Headless/software WebGL is not a hardware benchmark; no performance or particle-count claim may be made from a non-representative device | 2026-12-20 | Performance stays unmeasured; no mobile/agent-count claim (D-16) | **PENDING** |

**D-04 gate statement:** limitation recording alone does **not** satisfy D-04 and does **not**
complete the hands-on review gate. Completion requires an explicit owner sign-off with initials
and date on each open limitation, or an owner decision to withhold final design-spec approval
(D-04, D-17).

## Claims that must NOT be made from this document

- That Tidepool's seeded determinism, fork-with-one-change or drift counter were **tested** —
  they are store-page claims only until T2–T5 are performed and recorded.
- That the hunar4321 3D demo renders, exposes controls, or lacks goals **as observed** — those
  are README/repository claims only until H1–H4 are performed and recorded.
- That "world is its URL" is a MOTIF World 01 requirement — it is a Tidepool feature; MOTIF
  excludes sharing in W01 (D-14).
- That any World 02–05 mechanic is in scope for this review (D-15).

---

*Phase: 01-world-01-design-originality-approval*
*Protocol drafted: 2026-12-20 — hands-on session not performed*
