---
artifact: hands-on-review-log
artifact_version: 2
status: PARTIAL — owner-observed evidence recorded for Tidepool T1–T4 and Particle Life 2D; remaining hands-on tests NOT performed; owner accepted limitations L-01..L-06 as an explicit exception (2026-12-21)
date: 2026-12-20
updated: 2026-12-22
derived_from: 01-CONTEXT.md D-04, D-14, D-15; 01-RESEARCH.md Pattern 5
world_ownership: W01 (World 01 — Emergence) only
d04_gate: OWNER-APPROVED LIMITATION EXCEPTION RECORDED 2026-12-21 — row 15 set `Approved` for the limitation exception with owner initials `S_J_Y` and date 2026-12-21; remaining hands-on tests NOT performed; NOT a completed hands-on review; D-17 recorded APPROVED 2026-12-21 by written authorization and administratively closed 2026-12-22 via the delegated technical review
approval_record: OWNER-APPROVAL-RECORD.md row 15 — `Approved` for the explicit limitation exception, owner initials `S_J_Y`, date 2026-12-21; not a completed hands-on review; D-17 recorded APPROVED 2026-12-21 by written authorization and administratively closed 2026-12-22 via the delegated technical review
authority: repository-root PROJECT.md, DECISIONS.md, ROADMAP.md, AGENTS.md (unchanged)
---

# Hands-On Review Log — Phase 01: World 01 Design & Originality Approval

> **Status: PARTIAL — OWNER-OBSERVED EVIDENCE RECORDED 2026-12-21; REMAINING HANDS-ON TESTS NOT PERFORMED; OWNER ACCEPTED LIMITATIONS L-01–L-06 AS AN EXPLICIT EXCEPTION (2026-12-21).**
>
> This log records the D-04 hands-on evidence for Tidepool (PA-01) and the hunar4321
> Particle Life demos (PA-08). Evidence was supplied by the project owner and recorded here
> on 2026-12-21. It is kept separate from source-page / README claims.
>
> **What is covered:** Tidepool T1–T4 (owner-observed; see the observation table below) and a
> hunar4321 Particle Life **2D** demo session (owner-observed via screenshot + notes).
>
> **What is not covered:** the remaining Tidepool protocol items (T5–T11), a corroborated
> hunar4321 **3D** demo session (a separate 3D session dated 2026-12-19 was recorded in an
> earlier draft log; it is reconciled but not merged with the 2D observations), and any
> hands-on control testing of Random Rules / Symmetric Rules / Random Exploration.
>
> **D-04 disposition (2026-12-21):** the project owner explicitly accepted the documented
> limitations L-01–L-06 as an exception rather than completing the remaining hands-on tests
> (see "Owner D-04 decision" below). This is an **owner-approved limitation exception**, not
> a completed hands-on review and not evidence that the unperformed tests passed. The
> unperformed tests remain NOT performed. `OWNER-APPROVAL-RECORD.md` row 15 is set
> `Approved` for this explicit limitation exception with the owner-supplied initials
> `S_J_Y` and date `2026-12-21`; it is not a completed hands-on review and no signature is
> recorded. The D-17 design approval was recorded 2026-12-21 by written authorization; Phase 1 administrative closure was completed 2026-12-22 via the owner-accepted delegated technical review (attestation disposition in `OWNER-APPROVAL-RECORD.md` §3; no signature supplied). Source-code inspection
> is not equivalent to owner hands-on testing.

## Owner D-04 decision (2026-12-21)

The project owner made the following explicit decision in the project conversation on 2026-12-21:

> "I accept the documented D-04 hands-on review limitations as an explicit exception rather than completing the remaining hands-on tests."

- **Decision:** limitations L-01 through L-06 are accepted as an explicit owner-approved exception.
- **Owner identification:** owner initials `S_J_Y`; owner decision date 2026-12-21.
- **Not performed:** Tidepool T5–T11; hunar4321 3D (H3–H5, H7); hunar4321 controls (H2, H4). These remain unperformed and are not described as completed.
- **Scope:** this exception records the D-04 limitation disposition only. It does not itself approve the overall design specification (D-17 was recorded separately as APPROVED on 2026-12-21), any other ledger item (D-05, W01-D-08, D-16), or implementation.
- **Formal ledger:** `docs/world-01-emergence/OWNER-APPROVAL-RECORD.md` row 15 records the explicit limitation exception as `Approved` with owner initials `S_J_Y` and date 2026-12-21 — not a completed hands-on review (no signature recorded).

## Evidence classes (must not be conflated)

| Class | Meaning | D-03 tier | May support approval of a major mechanic? |
|---|---|---|---|
| Source-page evidence | Text read on the store page / README / repository, fetched on a recorded date | Reported (until independently observed) | No — may guide research questions only |
| Owner-observed hands-on evidence | Behaviour reported by the owner from a browser session, with the observations recorded here (screenshot or notes where stated) | Verified (owner-observed; dated when recorded) | Yes, together with the rest of the evidence package |
| Source-code inspection | Code-level reading of the demo repository reported by the owner; establishes implementation facts, not observed gameplay | Verified (inspection) for implementation facts only | Supports implementation-fact findings; not a substitute for hands-on testing |
| Secondary-source reporting | Claim taken from a secondary source (e.g. Wikipedia, press summary) rather than a fetched official page or direct observation | Reported | No |
| Unverified lead | Lead with no fetched primary source | Unverified | No |

Terminology is harmonized with the "Evidence-type disambiguation" table in `docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md`: page-description verification (source-page evidence), runtime behaviour verification (owner-observed hands-on evidence), secondary-source reporting, and source-code inspection. A page description does not independently establish runtime behaviour.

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

### Owner-observed evidence (recorded 2026-12-21)

Session date not recorded in the owner's report; browser / OS / viewport / evidence-artifact
paths were not recorded and are left explicitly blank rather than invented.

| Test | Owner-observed result |
|---|---|
| T1 — Simulation loads and runs | Passed |
| T2 — Default seed after reload | Identical initial configuration after reloading |
| T3 — Fork-and-compare | Passed; fork preserves latest state; one cell differs in fork; drift counter appears |
| T4 — Perturbation | Local change observed |

**Seed-test correction (important).** An earlier attempted experiment suggested typing
`MOTIF2026` into a seed input. The Tidepool interface does **not** provide a documented
seed-entry control, so that attempted experiment is **invalid** and is **not recorded as
evidence**. The valid T2 observation used the **default `tidepool` seed**: reloading produced
an identical initial configuration.

**Evidence limitations (must be stated whenever T1–T4 are cited):**

- T2 does **not** establish tick-by-tick determinism.
- T2 does **not** establish identical trajectories over extended periods.
- T2 does **not** establish reproducibility for arbitrary user-provided seeds.
- The drift counter's internal calculation was not inspected.
- Local perturbation during the observed T4 test does **not** prove that perturbations can never propagate.

### Source-page claims versus observations

| Claim / feature | Source-page evidence (Reported, fetched 2026-12-19 and 2026-12-21) | Owner-observed hands-on evidence (recorded 2026-12-21) | Verdict |
|---|---|---|---|
| Simulation loads and runs | Live itch.io listing | T1: passed | Observed as claimed |
| Seeded determinism | "The world is completely deterministic: the same seed grows the same world, step for step, every time." | T2: default `tidepool` seed reloaded to an identical initial configuration. Tick-by-tick determinism not tested; arbitrary seed entry not available via a documented control. | Partially observed — initial configuration only; tick-by-tick remains unverified |
| Fork-with-one-change + drift counter | `F` forks a copy with a single cell changed; a counter shows drift from the original | T3: passed — fork preserves latest state, one cell differs in fork, drift counter appears. Drift-counter internals not inspected. | Observed as claimed (visible behaviour only) |
| Perturbation | Click/keys drop things; store page describes forking as a single-cell change | T4: local change observed; does not prove perturbations never propagate | Observed locally |
| Click-to-drop + keys 1–7 | Store page describes click to drop and keys 1–7 choose what | Not performed in the recorded evidence | Not tested |
| "A world is its URL" sharing — Tidepool feature only, **NOT** a MOTIF requirement (D-14) | Store page states a world is its URL | Not performed in the recorded evidence | Not tested (and not a MOTIF requirement) |
| AI-assistance disclosure | Store page discloses the simulation code, page and text were written by Claude (Anthropic), planned and reviewed with a human; the world grows from a seed by fixed rules | Disclosure text not re-captured verbatim in a session record; limitation L-03 remains open | Reported (page-level) — runtime capture pending |

### Remaining protocol items (not performed)

| # | [W01] Checklist item | Source-page evidence (Reported — not tested) | Hands-on observation (date / browser / device) | Verdict |
|---|---|---|---|---|
| T5 | [W01] Click the water to drop items; test keys 1–7; note what is dropped | Click to drop things; keys 1–7 select items | ___ (not performed) | ___ |
| T6 | [W01] Note whether "world is its URL" sharing works (a copied URL reopens the world) — record it as a **Tidepool feature, NOT a MOTIF requirement** (MOTIF excludes sharing in W01 per D-14) | "A world is its URL, so any fork can be bookmarked or sent to someone" | ___ (not performed) | ___ |
| T7 | [W01] Check DevTools Network for third-party requests — observation only; do not infer privacy posture beyond what is directly seen | Not stated on the store page | ___ (not performed) | ___ |
| T8 | [W01] Record the AI-assistance disclosure exactly as displayed on the page | Page discloses that simulation code, page and text were written by Claude (Anthropic), planned and reviewed by a human; the world itself is grown from a seed by fixed rules | ___ (not performed; see L-03) | ___ |
| T9 | [W01] Record whether the page exposes any numeric simulation state readout (a tick-for-tick comparison cannot be made through the UI without one) | Not stated on the store page | ___ (not performed) | ___ |
| T10 | [W01] Record whether any goal, challenge, score or progression feature is present (comparison baseline for the C2 challenge layer) | Store page describes a sandbox ecosystem, not a goal-based game | ___ (not performed) | ___ |
| T11 | [W01] Fork twice with two different single changes; compare the two forks | Store page describes fork-with-one-change; comparing two forks is not explicitly described | ___ (not performed) | ___ |

---

## hunar4321 Particle Life — 2D and 3D demos

References: repository https://github.com/hunar4321/particle-life · 2D
https://hunar4321.github.io/particle-life/particle_life.html · 3D
https://hunar4321.github.io/particle-life/particle_life_3d.html

### Owner-observed 2D evidence (recorded 2026-12-21)

Session date not recorded in the owner's report; the evidence artefact described is a
screenshot (not committed to this repository).

- Demo loaded successfully.
- Screenshot showed four colours.
- Default configuration showed 500 atoms per colour; total 2,000 particles.
- Screenshot showed approximately 37 FPS. **This is a single screenshot's on-screen readout, not a performance benchmark.**
- Continuous movement and reorganization were observed.

### Source-code inspection (reported by the owner; implementation facts, not gameplay tests)

- Each particle has a type.
- A relationship matrix defines attraction and repulsion between types.
- An interaction radius determines the range of influence.
- Forces are calculated and particle positions are continuously updated.
- `Random Rules` generates a new interaction matrix and resets positions.
- `Symmetric Rules` makes relationships reciprocal.
- `Random Exploration` changes interaction strengths and radii.
- The 3D implementation uses Three.js.
- The interaction calculation includes nested particle-pair loops.

These are inspection findings only. **The owner did not manually test `Random Rules`
(and no evidence records manual testing of `Symmetric Rules` or `Random Exploration`).**

### Separate 3D session dated 2026-12-19 — reconciliation

An earlier draft of this log (present on public `main` at `6c3f1eb`, later replaced in
`1b22287` because its environment/observation details were not supported by any session
artefact) recorded a **separate hunar4321 3D session dated 2026-12-19**. That session is
reconciled here as follows:

- It is a distinct session from the newer 2D observations and is **not merged** with them.
- The earlier draft's specific environment details (e.g. browser/version, viewport,
  "3D scene rendered successfully", control findings) remain **unsupported** by any recorded
  evidence artefact and are **not** asserted as verified observations.
- A corroborated 3D hands-on session therefore remains **incomplete** (H1–H6 below).

### Checklist

| # | [W01] Checklist item | Source-page evidence (Reported — not tested) | Hands-on observation (date / browser / device) | Verdict |
|---|---|---|---|---|
| H1 | [W01] 2D demo loads and renders; record visible particle kinds | README lists a 2D browser demo | 2D: loaded successfully; screenshot showed four colours; 500 atoms per colour, 2,000 total (recorded 2026-12-21; session date not recorded) | Observed as claimed (2D) |
| H2 | [W01] Identify the controls visible from the UI | README does not enumerate controls | Not performed; `Random Rules` / `Symmetric Rules` / `Random Exploration` existence comes from source-code inspection only | Source inspection only |
| H3 | [W01] 3D demo loads and renders a 3D scene; record console errors | README links a 3D browser demo; source inspection notes the 3D implementation uses Three.js | ___ (not performed; separate 2026-12-19 log entry unsupported — see reconciliation) | ___ |
| H4 | [W01] Change one rule/parameter and observe a qualitative behaviour change; record before/after observations | README describes a Particle Life simulation; no per-control behaviour is documented | Not performed; 2D observation records continuous movement and reorganization under the default configuration only | Not tested |
| H5 | [W01] Note whether any goal, challenge, score, save/load or discovery-log feature is present | README lists a save/load TODO; presents the project as a simulation demonstration rather than a structured game | Not recorded in the owner's 2D observations; 3D not performed | Not tested |
| H6 | [W01] Note visible particle count / performance indicators; record device/GPU observation limits — a screenshot readout or headless/software WebGL is **not** a hardware benchmark | Not stated in the README | 2D screenshot showed ~37 FPS and 500 atoms per colour / 2,000 particles (recorded 2026-12-21); device/GPU not recorded; not a benchmark | Observed on screenshot only — not a benchmark |
| H7 | [W01] Cross-check the license (MIT per the GitHub repository) and the demo URL against the repository README | GitHub API: MIT license, created 2022-08-10; README lists the 2D and 3D demo links (fetched 2026-12-19) | ___ (not performed) | ___ |

### Outcome summary table — hunar4321 Particle Life

| Claim / feature | Source-page evidence | Hands-on observation (date/browser/device) | Verdict |
|---|---|---|---|
| 2D browser demo exists and renders | README links + GitHub repository metadata (fetched 2026-12-19) | Recorded 2026-12-21: loaded; screenshot showed four colours; 500 atoms/colour; 2,000 total | Observed as claimed (2D) |
| 3D browser demo exists and renders | README links + repository metadata; source inspection notes Three.js | 3D: NOT PERFORMED (separate 2026-12-19 log entry unsupported) | Not verified hands-on |
| Relationship matrix / attraction-repulsion defines behaviour | README; source-code inspection (2026-12-21) | Source-code inspection only — not a gameplay test | Implementation fact (inspection) |
| Random Rules / Symmetric Rules / Random Exploration exist | Source-code inspection (2026-12-21) | Not manually tested | Implementation fact (inspection) |
| Particle Life is a simulation demo without structured goals | README (fetched 2026-12-19) | Not confirmed in recorded hands-on evidence | Reported only |
| Save/load absent | README lists a save/load TODO | Not confirmed in recorded hands-on evidence | Reported only |
| Visible performance indicator (2D) | Not stated in README | Screenshot readout ≈37 FPS (recorded 2026-12-21; device/GPU not recorded) | Observed on screenshot only — not a benchmark |

---

## Limitation record

Each limitation entry required an explicit owner decision. On 2026-12-21 the project owner explicitly accepted limitations L-01 through L-06 as an exception rather than completing the remaining hands-on tests. The owner decision is recorded below with the decision date (2026-12-21) and owner initials `S_J_Y`. The tests remain unperformed and are not described as completed. The formal approval ledger (`docs/world-01-emergence/OWNER-APPROVAL-RECORD.md` row 15) is set `Approved` for this explicit limitation exception with owner initials `S_J_Y` and date 2026-12-21; it is not a completed hands-on review, and no signature is recorded.

| ID | Item | Reason | Date recorded | Impact on approval | Owner decision (initials / date) |
|---|---|---|---|---|---|
| L-01 | Remaining hands-on items: Tidepool T5–T11; hunar4321 3D (H3–H5, H7); hunar4321 control tests (H2, H4) | Partial owner-observed evidence exists (Tidepool T1–T4; Particle Life 2D). The remaining items have not been performed; the separate 2026-12-19 3D log entry is unsupported. | 2026-12-21 | Owner accepted the remaining limitation as an explicit exception on 2026-12-21; the remaining items stay unperformed and are not described as completed. | **ACCEPTED AS EXPLICIT EXCEPTION — 2026-12-21** (owner decision; owner initials: S_J_Y) |
| L-02 | Tidepool "step for step" determinism (T2, T9) | T2 observed an identical **initial configuration** after reloading the default `tidepool` seed. It does not establish tick-by-tick determinism, identical trajectories over extended periods, or reproducibility for arbitrary seeds; the interface has no documented seed-entry control and no numeric state readout was recorded; drift-counter internals were not inspected. | 2026-12-21 | The claim stays unverified beyond initial configuration; it must not be upgraded by visual similarity alone | **ACCEPTED AS EXPLICIT EXCEPTION — 2026-12-21** (owner decision; owner initials: S_J_Y) |
| L-03 | Tidepool AI-assistance disclosure (T8) | The disclosure text must be captured verbatim at session time; the wording recorded is the 2026-12-19/21 store-page fetch and may change. | 2026-12-21 | Any change in disclosure wording requires a re-record before it is cited | **ACCEPTED AS EXPLICIT EXCEPTION — 2026-12-21** (owner decision; owner initials: S_J_Y) |
| L-04 | hunar4321 performance observation (H6) | A screenshot FPS readout (~37 FPS) is not a hardware benchmark; device/GPU were not recorded; headless/software WebGL is not a benchmark. | 2026-12-21 | Performance stays unmeasured; no mobile/agent-count claim (D-16) | **ACCEPTED AS EXPLICIT EXCEPTION — 2026-12-21** (owner decision; owner initials: S_J_Y) |
| L-05 | Invalid `MOTIF2026` seed attempt | The Tidepool interface does not provide a documented seed-entry control; the attempted experiment is invalid and excluded from evidence. The valid T2 used the default `tidepool` seed. | 2026-12-21 | None on approval — excluded from the evidence record | **ACCEPTED AS EXPLICIT EXCEPTION — 2026-12-21** (owner decision; owner initials: S_J_Y) |
| L-06 | Tidepool perturbation propagation (T4) | A local change was observed during the recorded test; this does not prove that perturbations can never propagate. Drift-counter internals were not inspected. | 2026-12-21 | Must not be stated as a general non-propagation property | **ACCEPTED AS EXPLICIT EXCEPTION — 2026-12-21** (owner decision; owner initials: S_J_Y) |

**D-04 gate statement:** this log contains partial owner-observed evidence only. On 2026-12-21 the project owner explicitly accepted the recorded limitations L-01–L-06 as an exception rather than completing the remaining hands-on tests (verbatim: "I accept the documented D-04 hands-on review limitations as an explicit exception rather than completing the remaining hands-on tests."). The unperformed items remain unperformed and are not described as completed. This is an **owner-approved limitation exception**, not a completed hands-on review. `OWNER-APPROVAL-RECORD.md` row 15 is set `Approved` for this explicit limitation exception with owner initials `S_J_Y` and date `2026-12-21` (not a completed hands-on review; no signature recorded). The §3 D-17 decision was recorded APPROVED on 2026-12-21 by written authorization; Phase 1 administrative closure was completed 2026-12-22 via the owner-accepted delegated technical review, with attestation disposition recorded in `OWNER-APPROVAL-RECORD.md` §3 (one directly supported and checked; three closed by transparent substitution; no signature supplied).

## Claims that must NOT be made from this document

- That the remaining hands-on items (Tidepool T5–T11; hunar4321 3D H3–H5, H7; hunar4321 controls H2, H4) were performed or completed — the owner accepted the limitations as an exception, and the tests remain unperformed.
- That the owner supplied a signature for row 15 or signed §3 (D-17) — owner initials `S_J_Y` are recorded for the limitation exception and the D-17 decision was recorded APPROVED on 2026-12-21 (administrative closure 2026-12-22), but no handwritten or electronic signature was supplied.
- That Tidepool's tick-by-tick determinism, arbitrary-seed reproducibility, or extended-run
  trajectory identity were **tested** — only an identical initial configuration on the default
  seed after reload was observed.
- That any `MOTIF2026` seed experiment is evidence — it is invalid (no documented seed-entry control).
- That perturbations in Tidepool can never propagate, or that the drift counter's internals were inspected.
- That hunar4321 Random Rules / Symmetric Rules / Random Exploration were **manually tested** —
  they were established by source-code inspection only.
- That the 2026-12-19 hunar4321 3D session's environment details or observations are verified —
  they are unsupported and not merged with the 2D observations.
- That the ~37 FPS screenshot readout is a performance benchmark.
- That "world is its URL" is a MOTIF World 01 requirement — it is a Tidepool feature; MOTIF
  excludes sharing in W01 (D-14).
- That any World 02–05 mechanic is in scope for this review (D-15).

---

*Phase: 01-world-01-design-originality-approval*
*Protocol drafted: 2026-12-20 — partial owner-observed evidence recorded 2026-12-21 — limitations L-01–L-06 accepted by owner as explicit exception 2026-12-21 (remaining tests NOT performed; owner initials S_J_Y recorded in OWNER-APPROVAL-RECORD.md row 15; not a completed hands-on review)*
