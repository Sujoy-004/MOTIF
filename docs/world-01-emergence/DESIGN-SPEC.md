---
artifact: world-01-design-spec
version: 2
date: 2026-12-20
status: PROPOSED — NOT APPROVED
owner_approval_record: ./OWNER-APPROVAL-RECORD.md
world_ownership: W01 (World 01 EMERGENCE only)
requirements: [REQ-originality-prior-art, REQ-owner-authority]
authority: >
  Root PROJECT.md, DECISIONS.md, ROADMAP.md, AGENTS.md and locked D1–D10
  remain authoritative and unchanged. This document is proposed only and
  does not override them.
---

# World 01 EMERGENCE — Design Specification (Proposed)

**Status:** PROPOSED — NOT APPROVED. Approval requires a dated owner entry in `OWNER-APPROVAL-RECORD.md`.

## 0. Document control & approval status

- **Status:** PROPOSED — NOT APPROVED. The design remains unapproved until `OWNER-APPROVAL-RECORD.md` carries a dated owner sign-off (D-17).
- **Evidence base:** `PRIOR-ART-ORIGINALITY-ASSESSMENT.md` (D-03 tiers, PA-01..PA-08), `HANDS-ON-REVIEW-LOG.md` (D-04 protocol and limitation record), `research/emergence/CONCEPT_EVALUATION.md`, `research/emergence/EMERGENCE_RESEARCH.md`, `research/emergence/PRIOR_ART_REGISTER.md`, `research/emergence/RESEARCH_SOURCES.md`, and `research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md` (D-05 corrections).
- **Authority note:** repository-root `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md` and the ten locked decisions D1–D10 remain authoritative. Where this document and a root document disagree, the root document wins.
- **Approval is per item.** `OWNER-APPROVAL-RECORD.md` lists each provisional item with an Approved / Unapproved / Deferred / Conditional status. Approval of the document does not silently approve an item the owner left Unapproved.

| Version | Date | Change | Approval state |
|---|---|---|---|
| 1 | 2026-12-19 | Skeleton and section stubs created with the planning artifacts | PROPOSED — NOT APPROVED |
| 2 | 2026-12-20 | Full section content: world-ownership register, mechanic register, acceptance criteria, deferrals, traceability | PROPOSED — NOT APPROVED |

- **Change control:** after any owner approval, a change to a W01 mechanic, an exclusion, or an acceptance criterion reopens this document to PROPOSED until re-signed. Changes are recorded as a new version row above.

## 1. Product intent and core fantasy (World 01 only)

- **Core fantasy (W01):** *create conditions, then observe what the system does with them.* The player authors relationships between kinds of things and places those things; the interesting outcome is produced by the simulation's local rules, not by a scripted event.
- **Primary mode:** Free Experiment (sandbox) — no mandatory goals, no win state, no fail state (D-06). The sandbox is built first; a challenge layer is added only afterwards (D-02, D-11).
- **Design intent for the opening minute:** the research corpus records the target that the world feels alive immediately and that a poke produces a visible consequence quickly (`research/emergence/EMERGENCE_RESEARCH.md:82-83`). This is recorded as **design intent, not a measured threshold**; any numeric criterion derived from it is `TBD — owner approval required` (D-16).
- **What World 01 is not:** it is not a resilience/stability/recovery game (D-07), not a god-powers environmental-control game (D-11, World 03 territory), not a multiplayer or account-based product (D-14), and not a sharing platform (D-10).
- **Originality posture:** differentiation is combinatorial only. Every component of this design has prior art acknowledged in `PRIOR-ART-ORIGINALITY-ASSESSMENT.md`; no claim of being the first or only system of its kind is made or permitted (D-03).

## 2. Scope, non-goals and exclusions

**In scope for the World 01 first release (D-11, proposed):** one 3D environment; a provisional cap of about three object kinds with redundant non-colour encoding; relationship-matrix authoring plus placement verbs; a real-time fixed-step simulation with run / pause / reset; Free Experiment as the primary mode plus a provisional discovery-challenge layer added after the complete sandbox; lightweight local discovery retention and locally saved experiments.

**Excluded from the World 01 first release:**

- **Resilience / stability / recovery** as a theme, marketing claim, win state, or challenge — the disturbance-recovery challenge is dropped (D-07). Research warns resilience is a property rather than a verb and is hard to observe without metrics; natural disturbance belongs to World 03 and control/feedback to World 05.
- **Worlds 02–05 mechanics** (D-15): no spatial-continuity mechanics, no environmental control / shock / terrain, no dynamic connectivity, no control-relationship / feedback / timing layer.
- **Terrain / environmental-control toolbox** (D-11) — outside World 01 ownership.
- **Multiplayer, accounts, cloud features** (D-14).
- **Sharing / export of experiments** (D-10) — not required in World 01.
- **Application implementation of any kind** — this phase is design and originality work only (D-17).

**C2 perturbations are in scope but strictly bounded:** a perturbation is a World 01-owned *system* change — add or remove one kind, or change a relationship in the matrix (D-15). A perturbation is never an environmental control (World 03) and never a sharing mechanism (D-10).

## 3. World-ownership register

**Rule (D-15):** every mechanic, requirement and acceptance criterion in this specification carries an explicit world-owner tag. Only World 01-owned mechanics ship in World 01. A tag is not decoration: a mechanic whose tag is not W01 is out of scope for this release, regardless of how easy it would be to add.

- **World 01 (this specification) — owned:** authored relationship rules between abstract kinds, placement of those kinds, fixed-step simulation with run/pause/reset, seed + initial-configuration recording, same-build replay, local discovery log and saved experiments, and system-level perturbations (add/remove a kind, change a relationship).
- **World 02 — spatial continuity:** out of scope. No spatial-continuity mechanics are specified, tagged, or implied here.
- **World 03 — environmental control / shock / terrain:** out of scope. No terrain, weather, disaster, or environmental-shock mechanic is specified here, and C2 perturbations must not be re-read as environmental controls.
- **World 04 — dynamic connectivity:** out of scope. No network / connectivity / link-restructuring mechanic is specified here.
- **World 05 — control relationships / feedback / timing:** out of scope. No control-loop, feedback, or timing-mastery mechanic is specified here.

**Enforcement:** the mechanic register in §5 and the acceptance criteria in §12 carry a `W01` tag on every row. A proposed addition without a W01 justification, or any mechanic that reads as W02–W05 territory, requires a world-ownership review and explicit owner approval before it may enter this specification (D-09, D-15).

## 4. Proposed adoption ledger for D-01..D-17 and provisional research items

Per-item status values: `proposed` (written into this spec, awaiting owner decision), `approved-by-owner(date)`, `unapproved`, `deferred`, `conditional`. **No row is `approved-by-owner` until `OWNER-APPROVAL-RECORD.md` is signed.** This ledger records what the spec *proposes*, not what the owner has approved.

| ID | Decision (as carried into this spec) | Spec section | Status |
|---|---|---|---|
| D-01 | C5 relationship-matrix authoring is the primary direction; C2 is a challenge lens on the same simulation and the same verbs; C1/C3/C4 remain research fallbacks; C6 stays closed | §1, §5.3, §6, §7 | proposed |
| D-02 | Discovery challenges use a provisional target range, not a mandatory minimum; complete sandbox first; same simulation and verbs; no new verbs | §7 | proposed |
| D-03 | Three-tier evidence policy (Verified / Reported / Unverified); combinatorial differentiation only; no first/unprecedented claims | §1, §15 | proposed |
| D-04 | Hands-on review of Tidepool and the hunar4321 3D demo is mandatory before final approval, or the limitation is recorded and explicitly accepted by the owner | §15.5 | proposed (gate OPEN — see §15.5) |
| D-05 | Verification corrections applied to the research record before approval (Particle Life attribution, Couzin Nature DOI, Lague exclusion, Artificial Life Lab description, Tidepool store-page-only status) | §15.3 | proposed |
| D-06 | Free Experiment (sandbox) is the primary World 01 mode | §1, §6 | proposed |
| D-07 | Resilience / stability / recovery excluded as theme, claim, win state and challenge | §2, §14 | proposed |
| D-08 | About three object kinds is a provisional cap, not a locked count; kind identity is never colour alone; redundant shape/motion/texture cues | §5.2, §11 | proposed |
| D-09 | Relationship-matrix authoring plus placement verbs is the core authoring verb; small legible rule set; numeric internals hidden where feasible; any additional rule family needs a world-ownership check and owner approval | §5.3 | proposed |
| D-10 | Discovery retention included (discovery log + locally saved experiments); experiment sharing not required in World 01 | §8, §14 | proposed |
| D-11 | Minimal coherent first-release package as listed in §2; the named items are excluded | §2, §5–§10 | proposed |
| D-12 | Determinism at defined scope: seed + initial configuration + player actions, replayable tick-accurately on the same build/browser/device; no cross-browser or cross-device promise without evidence; mechanisms deferred | §9 | proposed |
| D-13 | Local experiment saving and discovery retention are product requirements (save, name, reopen, delete), local/on-device only, no cloud or accounts; storage mechanism deferred | §8 | proposed |
| D-14 | Strict browser-local data and privacy boundary: no accounts, backend, cloud, telemetry/analytics transmission, third-party services or cookies; no personal-data collection; user can clear local data; sharing requires separate approval | §10 | proposed |
| D-15 | Every mechanic carries explicit world ownership; only W01 mechanics ship; C2 perturbations are W01 system changes only | §3, §5.7 | proposed |
| D-16 | Measurable acceptance criteria: condition/input, observable outcome, validation method; numeric thresholds only with evidence, otherwise explicit open TBD with an owner approval point; emergence design gate | §12 | proposed |
| D-17 | These discussion outcomes are not approval; the whole package remains provisional; root documents unchanged; no implementation before approval | §0, §14, §15.5 | proposed (informational — governs this document) |

**Provisional research items carried forward:** the C5+C2 recommendation, the ~3-kind cap, the provisional challenge range, the local-only persistence requirement, and the reproducibility contract are all *proposed* here. None is approved by being written down.

## 5. Simulation design contract

### 5.0 World 01 mechanic register

Every row is World 01-owned. Threshold column: `TBD — owner approval required` means no numeric threshold has evidence yet and none may be asserted (D-16); `n/a` means the criterion is observable/binary.

| Mechanic ID | World owner | Mechanic | Design contract | Numeric threshold |
|---|---|---|---|---|
| MECH-ENV-01 | W01 | One 3D environment | A single browser-delivered 3D environment on the approved stack (HTML5 + React + React Three Fiber + Three.js); no second scene/system | TBD — owner approval required (no evidence yet) |
| MECH-KIND-01 | W01 | Object kinds | About three initial kinds as a provisional cap, not a locked count; exact kinds and roles finalised on clarity, systemic depth and technical feasibility | TBD — owner approval required (cap is provisional, not a measured value) |
| MECH-KIND-02 | W01 | Non-colour kind encoding | Every kind carries redundant shape / motion / texture cues; kind identity is never conveyed by colour alone | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) |
| MECH-RULES-01 | W01 | Relationship-matrix authoring | The player authors who seeks / flees / needs whom across kinds; small legible rule set; numeric internals hidden where feasible | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) |
| MECH-RULES-02 | W01 | Placement verbs | The player places kinds into the environment as the second authoring verb | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) |
| MECH-LOOP-01 | W01 | Fixed-step simulation loop | Real-time simulation advanced in fixed steps and decoupled from rendering; accumulator contract, implementation values deferred | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) |
| MECH-CTRL-01 | W01 | Run / pause / reset | User-visible run, pause and reset semantics; reset returns to the initial configuration | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) |
| MECH-SEED-01 | W01 | Seed and starting configuration | A run is defined by seed + initial configuration + player actions | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) |
| MECH-PERT-01 | W01 | C2 perturbation | A perturbation is a system change: add or remove one kind, or change one relationship | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) |
| MECH-MODE-01 | W01 | Free Experiment primary | Sandbox is the primary mode with no mandatory goals | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) |
| MECH-CHAL-01 | W01 | Discovery challenges | Optional challenge layer on the same simulation and the same verbs, added after the complete sandbox | TBD — owner approval required (challenge count is a provisional range) |
| MECH-RET-01 | W01 | Discovery retention | Discovery log plus locally saved experiments with save, name, reopen and delete | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) |
| MECH-REPRO-01 | W01 | Same-build replay | A recorded run replays tick-accurately on the same build/browser/device | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) |
| MECH-PRIV-01 | W01 | Browser-local boundary | No accounts, backend, cloud, telemetry transmission, third-party services or cookies; no personal-data collection | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) |
| MECH-A11Y-01 | W01 | Accessibility encoding | Non-colour cues per kind plus a photosensitivity review before any strobe-like behaviour ships | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) |

### 5.1 Environment

One 3D environment for World 01, browser-delivered on the approved stack: HTML5 + React + React Three Fiber + Three.js. No second environment, no alternative engine, no backend service. Visual art direction, camera specifics and scene content beyond "one 3D environment" are deliberately **not** locked here.

### 5.2 Object kinds

- About three initial object kinds is a **provisional design cap**, not a permanently locked count (W01-D-08). The exact kinds and roles are **not finalised in this specification** — they remain an unresolved owner decision (W01-D-08; ROOT-D8 distinguishes root security decision from W01 kind-cap decision).
- The purpose of the cap is to avoid a chaos-soup: too many kinds makes the relationship matrix illegible and the outcomes unattributable.
- Every kind is encoded with **redundant shape, motion and texture cues**. Kind identity is never conveyed by colour alone (W01-D-08; WCAG 2.2 SC 1.4.1 — see §11).
- Final parameter values for kinds are **not** specified here; they are implementation values constrained by the contract in §9.2.
- **Unresolved owner decision**: the specific identity and number of object kinds must be determined by the owner. Three candidate sets are provided below for owner consideration, each PROPOSED and awaiting selection.

#### Candidate object-kind/role sets (PROPOSED, awaiting owner selection)

**Candidate A: Abstract behavioural kinds (3 kinds)**
- Kind 1: *Seeking kind* — entities that move toward other entities they seek
- Kind 2: *Fleeing kind* — entities that move away from other entities they flee
- Kind 3: *Neutral kind* — entities that are neither sought nor fled by the matrix
- **Rationale**: Minimal distinction that directly supports the C5 relationship-matrix authoring verb (D-01). Supports the "who seeks / flees / needs whom" dynamics. The fewest kinds, lowest cognitive load for matrix authoring.
- **Systemic implication**: Limited expressive power — only seek/flee/neutral dynamics possible. May not support complex multi-relationship scenarios. Lowest implementation burden.
- **Trade-off**: Simplicity vs. expressive range. Owner must decide if 3 behavioural roles are sufficient or if more kinds are needed.

**Candidate B: Entity-type kinds (3 kinds)**
- Kind 1: *Particle* — lightweight point-like entity with attraction/repulsion rules
- Kind 2: *Aggregate* — cluster of particles that move together as a unit
- Kind 3: *Environmental marker* — static entity that defines region boundaries or conditions
- **Rationale**: Connects to prior-art hunar4321/particle-life (PA-08) and Tidepool seeded ecosystems. Supports both local rule dynamics and spatial region definition. Three kinds enable simple food-web-like interactions.
- **Systemic implication**: Enables two-level dynamics: intra-kind particle behaviour + inter-kind aggregate relationships. Supports richer emergence than Candidate A but may produce more complex outcome space.
- **W01 scope**: Particle behavior, aggregation rules, and environmental region definitions carry the W01 tag. W02 spatial continuity, W03 environmental control/shock/terrain, W04 dynamic connectivity, and W05 control/feedback/timing mechanics are excluded. C2 perturbations are limited to kind addition/removal or relationship changes within the matrix.
- **Trade-off**: Richer dynamics vs. increased complexity. Owner must assess whether the added expressive power is worth the implementation complexity, within W01-boundary mechanics only.

**Candidate C: Function-kind mapping (3 kinds)**
- Kind 1: *Attractor* — entity that increases local density/correlation
- Kind 2: *Repeller* — entity that decreases local density/correlation
- Kind 3: *Modulator* — entity that alters rule parameters without moving (e.g., changes friction, randomization)
- **Rationale**: Directly maps to the C2 perturbation direction (add/remove one kind or change one relationship W01-D-08). A 3-kind function map makes perturbations explicit: adding a Repeller kind, removing an Attractor kind, or changing a Modulator's parameter are all C2 perturbations.
- **Systemic implication**: Perturbation semantics are built into the kind definition itself. Any C2 perturbation is immediately visible as a kind addition/removal/change. Supports D-15 world-ownership enforcement by making ownership tags part of kind identity.
- **W01 scope**: Kind identities and perturbation semantics are within W01 ownership only. C2 perturbations are limited to adding/removing a kind or changing one relationship in the matrix. W02–W05 mechanic directions (spatial continuity, environmental control, dynamic connectivity, control relationships/feedback/timing) are excluded. Kind definitions must not imply environmental control or sharing mechanisms.
- **Trade-off**: Kinds are semantically tied to perturbation operations, which may constrain future design changes. Owner must decide if built-in perturbation semantics are desirable or if kinds should be more neutrally defined, within W01 boundaries.

**No candidate is approved or preferred.** All are labeled PROPOSED and awaiting owner selection. The owner may also reject all three and propose alternatives. The ~3-kind cap (W01-D-08) remains provisional in all cases.

### 5.3 Relationship-matrix rules and placement verbs

- **Authoring verb 1 — the relationship matrix:** the player sets who seeks, flees or needs whom across the kinds (D-09). This is the core C5 authoring surface (D-01).
- **Authoring verb 2 — placement:** the player places kinds into the environment.
- The rule set stays **small and legible**; numeric internals are hidden from the player where feasible (D-09). The design goal is that a player can predict the *direction* of a change even when the exact dynamics surprise them.
- **Any additional rule family** requires a world-ownership check plus explicit owner approval (D-09, D-15). Adding a rule family is not an implementation detail; it is a scope change to this specification.
- Response-function formulas, force magnitudes and optimisation details are explicitly **not** specified (deferred to implementation).

### 5.4 Simulation loop contract

- The simulation is **real-time and advanced in fixed steps, decoupled from rendering** (D-11). Run, pause and reset are user-visible controls (§5.5).
- Reference concept: Gaffer On Games, "Fix Your Timestep!" — a fixed `dt` plus an accumulator decouples simulation from rendering and is the standard route to "exact reproducibility from one run to the next given the same inputs" `[CITED: https://gafferongames.com/post/fix_your_timestep/]`. This is a **conceptual reference for the contract**, not a chosen implementation.
- **Explicitly deferred (D-12):** PRNG / seeding algorithm, fixed-timestep size, canonical ordering and tie-breaking rules, float/render independence strategy, and snapshot format. None of these is decided by this specification.

### 5.5 Run / pause / reset

- **Run:** the simulation advances continuously in fixed steps while the player observes and interacts.
- **Pause:** the simulation stops advancing; the world state is preserved and the player can inspect and edit conditions without advancing time.
- **Reset:** returns the world to its **initial configuration** for the current experiment (the starting conditions captured when the experiment was created). Reset is a design-level statement about returning to the recorded starting point, not a specification of loop internals.
- Interaction with a recorded experiment: pausing does not alter the recorded trajectory; actions taken while paused are part of the player-action record when the run is recorded (§9).

### 5.6 Starting conditions and seed concept

- An experiment's starting conditions are: **seed + initial configuration** (kinds present, their placement, and the relationship matrix as authored at the start).
- A **recorded experiment** is: seed + initial configuration + the player's actions over time (D-12).
- The seed concept is a design requirement, not an algorithm choice: two runs with the same seed and the same starting configuration must produce the same trajectory on the same build/browser/device (§9).

### 5.7 C2 perturbation implementation contract

- A C2 perturbation is a **World 01-owned system change**: add one kind, remove one kind, or change one relationship in the matrix (D-15).
- A perturbation is **not** an environmental control, terrain edit, weather event or shock (World 03 territory), and it is **not** a sharing or export mechanism (D-10). Both readings are out of scope and must be rejected in review.
- Perturbation is expressed through the same authoring verbs as the sandbox (§5.3): no new verbs, no separate system.

## 6. Free Experiment mode (primary)

- Free Experiment is the **primary World 01 mode** (D-06). It carries experimentation, onboarding, and the core "create conditions; observe outcomes" fantasy.
- **No mandatory goals, no win state, no fail state.** The player chooses what to try.
- A pure sandbox carries a documented no-goal boredom risk (prior art: WorldBox-style god-powers sandboxes). The mitigation is the shared-simulation challenge layer in §7 — not a second simulation and not a scripted storyline.
- **Design intent** from the research corpus: the world should read as alive immediately and a poke should produce a visible consequence quickly (`research/emergence/EMERGENCE_RESEARCH.md:82-83`). Recorded as intent only; no numeric threshold is asserted (D-16).

## 7. Discovery challenges (provisional target range; shared simulation and verbs; added after the complete sandbox)

- **Provisional target range: three to five challenges** — a target range, **not** a mandatory minimum (D-02). The final count inside that range is `TBD — owner approval required`.
- **Shared simulation, same verbs.** Every challenge runs on the same underlying simulation and uses the same player interaction vocabulary. No new verbs, no separate systems, no challenge-only mechanics (D-02).
- **Observable-phenomenon goals.** A challenge states a phenomenon to produce or observe, not a scripted sequence to reproduce.
- **"Not yet" feedback** rather than failure-as-punishment where feasible.
- **Ordering:** challenges are added only after the complete sandbox exists (D-02, D-11).
- **Excluded challenge:** the disturbance-recovery challenge is dropped from the World 01 first release (D-07). No resilience, stability or recovery challenge is specified.
- Challenge scoring internals and explicit per-challenge specs are not approved here; they are provisional and listed in §14.

## 8. Discovery retention and saved experiments (local-only; save / name / reopen / delete)

- **Discovery log:** a lightweight record of what the player has observed or produced.
- **Saved experiments:** local save, name, reopen and delete (D-10, D-13).
- **Local / on-device only.** No cloud synchronization, no accounts (D-13; locked decision D3).
- **Storage mechanism is deferred (D-13):** localStorage vs IndexedDB vs file export; full snapshots vs seed/action log; quota and error handling; serialization format. This specification fixes the *contract* (what the player can do) and leaves the mechanism open.
- **Quota/error handling is a requirement, not a detail:** storage limits and eviction are real browser constraints (`[CITED: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria]`). A save failure must be reported to the player and must not silently lose data. How that is implemented is deferred with the mechanism.

## 9. Reproducibility contract

### 9.1 Scope of the promise

- A **recorded experiment** = seed + initial configuration + player actions (D-12).
- Replaying it on the **same build, same browser, same device** reproduces the same simulation trajectory — tick-accurate outcomes.
- **Explicit non-promise:** cross-browser and cross-device bit-identical determinism is **not** promised without evidence. It is recorded as a verification question for later phases/prototyping (D-12).
- Saved experiments, challenge fairness and debugging all depend on this contract; changing its semantics later is a costly reversal (D-12).

### 9.2 Deferred implementation decisions (not decided here)

The following are implementation decisions, explicitly deferred (D-12; `01-CONTEXT.md:40`): PRNG / seeding algorithm; fixed-timestep size; canonical ordering and tie-breaking; float/render independence; snapshot format; cross-browser test protocol. This specification constrains the *outcome* (same-build replay fidelity) and names none of the mechanisms.

## 10. Privacy and data boundary (browser-local only)

- **Strict browser-local boundary (D-14):** no accounts, no backend, no cloud, no telemetry or analytics transmission, no third-party services, no cookies, and no personal-data collection.
- **All user data stays in the browser/device.** The player can clear or delete local data, including saved experiments and the discovery log.
- **No sharing in World 01 (D-10).** Any future sharing must be an explicit user action, carry only non-personal experiment data, and requires separate owner approval and a privacy/security review (D-14).
- **Input handling requirement (recorded for later implementation):** player-entered names and discovery text are untrusted input — length-bound, treated as text, and never injected as raw markup.
- **Note on prior art:** Tidepool's "a world is its URL" is a Tidepool feature, not a MOTIF requirement. MOTIF World 01 excludes URL-based sharing (D-10, D-14).

## 11. Accessibility and visual encoding policy

- **Non-colour encoding (D-08):** every object kind is distinguishable by at least one redundant non-colour channel (shape, motion, texture/pattern) in addition to colour. WCAG 2.2 SC 1.4.1: "Color is not used as the only visual means of conveying information, identifying an action, prompting a response, or distinguishing a visual element" `[CITED: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html]`.
- **Photosensitivity:** a photosensitivity / flashing review is required **before any strobe-like swarm behaviour ships** (`research/emergence/EMERGENCE_RESEARCH.md:98-100`). WCAG 2.2 SC 2.3.1: "Web pages do not contain anything that flashes more than three times in any one second period, or the flash is below the general flash and red flash thresholds" `[CITED: https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html]`.
- Motion design choices and specific mitigation implementations are **not** locked here.

## 12. Acceptance criteria (condition/input · observable outcome · validation method · owner · status)

Every World 01 mechanic and gate states (a) condition/input, (b) observable outcome, and (c) validation method (automated test, scripted scenario, playtest protocol, or benchmark) (D-16). Numeric thresholds appear only where research or prototype evidence supports them; otherwise the row records `TBD — owner approval required` with the proposed measurement method and the owner decision point.

### 12.1 Emergence design gate (D-16)

Both conditions must hold for the emergence gate to pass:

1. **Macro outcome is not scripted in code.** The large-scale pattern is produced by local rules; no code path hand-places, hand-times or replays the macro result. Validation: scripted scenario plus code review for scripted outcomes.
2. **A documented small condition change flips the qualitative regime.** A recorded, minimal change to one authored relationship or one kind condition produces a qualitatively different regime, not just a different intensity of the same pattern. Validation: scripted scenario plus playtest protocol; the specific condition and value are set by the owner after prototype evidence (`TBD — owner approval required`).

### 12.2 Open TBD thresholds (owner approval points)

| Open item | Why it is TBD | Proposed measurement method | Owner decision point |
|---|---|---|---|
| Poke-to-consequence latency | No measured evidence; the research figure is design intent only | Instrumented prototype timing over scripted pokes | At prototype review, before any criterion is written as a number |
| Number of object kinds | Cap is provisional (D-08) | Legibility playtest plus systemic-depth review | At specification approval |
| Challenge count within the provisional range | Range is provisional (D-02) | Sandbox-first playtest, then challenge design review | After the complete sandbox exists |
| Replay-fidelity tolerance | Binary contract asserted; tolerance for drift not measured | Automated same-build replay comparison in a later phase | Before implementation of the replay harness |

### 12.3 Acceptance criteria table

| Criterion ID | World owner | Mechanic | Condition / input | Observable outcome | Validation method | Threshold status | Approval status |
|---|---|---|---|---|---|---|---|
| AC-ENV-1 | W01 | One environment | Launch the experience | A single 3D environment is presented; no second scene or system is reachable | Scripted scenario + code review of scene entry points | TBD — owner approval required (no threshold evidence yet) | PROPOSED |
| AC-KIND-1 | W01 | Non-colour kind encoding | Inspect each kind in a greyscale rendering | Each kind remains distinguishable by shape, motion or texture without colour | Visual review protocol against WCAG 2.2 SC 1.4.1 | TBD — owner approval required (review protocol not yet calibrated) | PROPOSED |
| AC-RULES-1 | W01 | Relationship-matrix authoring | Change one relationship in the matrix | The observed behaviour of the affected kinds changes in the authored direction | Scripted scenario + playtest protocol | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) | PROPOSED |
| AC-RULES-2 | W01 | Placement verbs | Place a kind into the environment | The placed instance participates in the simulation under the authored rules | Scripted scenario | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) | PROPOSED |
| AC-LOOP-1 | W01 | Fixed-step loop | Run the simulation while varying render load | Simulation advances in fixed steps independent of frame rate | Automated test comparing simulated ticks against rendered frames | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) | PROPOSED |
| AC-CTRL-1 | W01 | Run / pause / reset | Pause, then reset during a run | Pause freezes state; reset returns to the initial configuration of the experiment | Automated test on state transitions | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) | PROPOSED |
| AC-EMERGE-1 | W01 | Emergence design gate | Apply a documented small change to one authored relationship or kind condition | A qualitatively different regime appears; the macro outcome is not scripted in code | Scripted scenario + code review for scripted outcomes + playtest protocol | TBD — owner approval required (condition and value set by owner after prototype evidence) | PROPOSED |
| AC-REPRO-1 | W01 | Same-build replay | Record a run, then replay it on the same build/browser/device | The same tick-accurate trajectory is reproduced | Automated replay comparison in a later phase | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) | PROPOSED |
| AC-RET-1 | W01 | Discovery retention | Save, name, reopen and delete a local experiment | Each operation succeeds locally and the reopened experiment matches what was saved | Automated test plus manual walkthrough | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) | PROPOSED |
| AC-CHAL-1 | W01 | Discovery challenges | Enter a challenge after the sandbox is complete | The challenge uses the same simulation and the same verbs; no new verb appears | Code review of verb surface + playtest protocol | TBD — owner approval required (challenge count remains a provisional range) | PROPOSED |
| AC-PERT-1 | W01 | C2 perturbation | Apply a perturbation to a running world | Only a system change is applied (kind added/removed, relationship changed); no environmental control is offered | Scripted scenario + scope review against §5.7 | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) | PROPOSED |
| AC-PRIV-1 | W01 | Browser-local boundary | Observe network activity across a full session | No account, backend, cloud, telemetry, third-party or cookie traffic is produced | Network inspection during a scripted session + code review | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) | PROPOSED |
| AC-A11Y-1 | W01 | Photosensitivity review | Review any strobe-like or rapid-flash behaviour before release | Flashing stays within WCAG 2.2 SC 2.3.1 limits, or the behaviour is changed | Review record against WCAG 2.2 SC 2.3.1 | TBD — owner approval required (review method not yet agreed) | PROPOSED |

**Rule applied to every row above:** if a number appears in the observable outcome or threshold column, it must cite evidence or carry `TBD — owner approval required`. No row asserts an unmeasured numeric threshold.

## 13. Acceptance gates (implementation, testing, security, release) → see ACCEPTANCE-GATES.md

The four gates are defined in `ACCEPTANCE-GATES.md`, each with condition, observable outcome, validation method, owner tag and status. Derived from root `ROADMAP.md:27-33`:

- **Implementation gate:** approved stack only (HTML5 + React + React Three Fiber + Three.js); no unauthorized dependencies.
- **Testing gate:** automated validation actually run — a green run must be a real run, never a claimed one; desktop **and** mobile browsers checked on real devices/browsers before any compatibility claim.
- **Security gate:** dependency / supply-chain review; no secrets in the repository; CSP / XSS / injection considered; minimal CI permissions. Security is continuous (locked decision D8).
- **Release gate:** owner authorization; identifiable source commit; production deployment only from reviewed code; rollback path known.

## 14. Out of scope / deferred / provisional only (unapproved items)

**Excluded from World 01 (decided exclusions):**

- Resilience / stability / recovery as theme, marketing claim, win state or challenge; the disturbance-recovery challenge is dropped (D-07).
- Worlds 02–05 mechanics — spatial continuity, environmental control / shock / terrain, dynamic connectivity, control relationships / feedback / timing (D-15).
- Terrain / environmental-control toolbox (D-11).
- Multiplayer, accounts, cloud features (D-14).
- Sharing / export of experiments (D-10).
- C1 / C3 / C4 alternative mechanic directions — research fallbacks only, not selected for World 01; C6 stays closed (D-01).

**Deferred (decision exists, mechanism does not):**

- PRNG / seeding algorithm, fixed-timestep size, canonical ordering and tie-breaking, float/render independence, snapshot format (D-12).
- Persistence mechanism and data format: localStorage vs IndexedDB vs file export; full snapshots vs seed/action log; quota handling; serialization (D-13).
- Cross-browser / cross-device determinism verification protocol (D-12).
- Build tooling, hosting / deployment and repository governance — require explicit owner approval in later phases; **no implementation decision is made here** (D-17).
- Test harness, benchmark tooling and threshold calibration.

**Provisional only (written here, not approved):**

- The C5+C2 direction itself (D-01), the ~3-kind cap (D-08), the provisional challenge range (D-02), and every acceptance threshold marked `TBD — owner approval required` (D-16).

## 15. Traceability appendices and open owner decisions

### 15.1 Requirement coverage

- **REQ-originality-prior-art** — supported by `PRIOR-ART-ORIGINALITY-ASSESSMENT.md` (PA-01..PA-08, D-03 tiers, combinatorial differentiation, banned-claims section) and by §1 and §15.3 here. Acceptance for the requirement: a major mechanic is approved only after prior-art research documents existing implementations, overlaps, evidence and uncertainty.
- **REQ-owner-authority** — supported by `OWNER-APPROVAL-RECORD.md` (per-item statuses, authority register, dated sign-off) and by the PROPOSED status of this document (D-17).

### 15.2 Decision traceability (D-01..D-17)

| Decision | Where carried | Status |
|---|---|---|
| D-01 | §1, §5.3, §6, §7, §14 | proposed |
| D-02 | §7, §12.2, §14 | proposed |
| D-03 | §1, §15.3 | proposed |
| D-04 | §15.5 | gate OPEN |
| D-05 | §15.3 | proposed (corrections applied) |
| D-06 | §1, §6 | proposed |
| D-07 | §2, §14 | proposed |
| D-08 | §5.2, §11 | proposed |
| D-09 | §5.3 | proposed |
| D-10 | §8, §14 | proposed |
| D-11 | §2, §5, §6, §7, §8, §9, §10 | proposed |
| D-12 | §9, §14 | proposed |
| D-13 | §8, §14 | proposed |
| D-14 | §10, §14 | proposed |
| D-15 | §3, §5.7, §12.3 | proposed |
| D-16 | §12 | proposed |
| D-17 | §0, §14, §15.5 | informational (governs this document) |

### 15.3 Source references

- Prior art and evidence tiers: `docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md`.
- Verification corrections (D-05): `research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md` — Particle Life DOI `10.1145/3681756.3697898` is Shiung & Hou's SIGGRAPH Asia 2024 *application poster*, not the origin paper for the N×N model; Couzin et al. 2005 is *Nature* `10.1038/nature03236`, not PNAS; Sebastian Lague's project is **Unverified** and excluded; Artificial Life Lab is Envirtech's Second Life virtual lab (page © 2011), not a browser game; Tidepool is store-page-verified only, behaviour not play-tested.
- Conceptual references: Gaffer On Games, "Fix Your Timestep!" `[CITED: https://gafferongames.com/post/fix_your_timestep/]`; MDN storage quotas and eviction criteria `[CITED: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria]`; WCAG 2.2 SC 1.4.1 `[CITED: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html]`; WCAG 2.2 SC 2.3.1 `[CITED: https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html]`.
- **Originality limit:** no component of this design is unprecedented and no first/only claim is made. Differentiation is combinatorial: authored abstract behaviour relationships + placements, structured non-scripted discovery challenges on the same simulation and verbs, and discovery-log retention with a local-first privacy boundary.

### 15.4 Open questions and owner decisions required

1. **D-04 hands-on review** — perform the Tidepool and hunar4321 3D session, or explicitly accept the recorded limitation (§15.5).
2. **Approval channel** — sign `OWNER-APPROVAL-RECORD.md` in-repo, or quote an explicit owner statement into it (the record must be reproducible from the owner's own words).
3. **Canonical package location** — confirm `docs/world-01-emergence/` as the durable home for the design package.
4. **Provisional values** — decide the object-kind count at approval and the challenge count after the sandbox exists.
5. **Commit / push authorization** — external and irreversible operations require explicit per-task owner authorization (REQ-owner-authority).

### 15.5 D-04 gate status (open)

- `HANDS-ON-REVIEW-LOG.md` records the D-04 protocol for Tidepool and the hunar4321 Particle Life 3D demonstration, with the limitation record for the session that has **not** been performed.
- **The D-04 gate is NOT satisfied.** Recording a limitation does not complete D-04. Final design-spec approval is blocked until the owner either performs/authorizes the hands-on session or explicitly accepts the recorded limitation with initials and date in `OWNER-APPROVAL-RECORD.md`.
- No behaviour is presented in this specification as hands-on tested.

### 15.6 Emergence observation rubric (proposed)

**Purpose:** This rubric proposes a method for evaluating whether a small initial-condition or rule change causes a genuine qualitative regime change rather than merely a change in intensity or appearance. This criterion (D-16, §12.1) requires that a reviewer can distinguish qualitatively different regimes through controlled observation.

**Two qualitatively different system regimes:**
1. **Regime S (stable/periodic):** The system settles into a stable pattern or periodic cycle. Observed behaviour: patterns repeat, no long-term drift, bounded state space. Example: particle system reaches equilibrium where attraction/repulsion forces balance.
2. **Regime C (complex/aperiodic):** The system exhibits sustained complexity — non-repeating patterns, apparent chaos, or slow drift. Observed behaviour: patterns do not repeat over observation window, the system explores a noticeably larger set of configurations over the same window with no configuration repeating, and sensitive dependence on initial conditions.

**Observable behaviour distinguishing Regime S from Regime C:**
- **Pattern repetition:** In Regime S, the same configuration reappears within the observation window. In Regime C, no configuration repeats (or repeats only after a window far exceeding practical observation time).
- **State‑space coverage:** In Regime S, the system's configuration remains within a bounded, repeating subset observable within the observation window. In Regime C, the system explores a noticeably larger set of configurations over the same window, with no configuration repeating. Both assessments are based on what is observable in practice, not on claims about the total extent of state space.
- **Sensitivity to initial conditions:** In Regime S, small perturbations return the system to the same regime. In Regime C, small perturbations can push the system into the other regime (regime boundary).

**How a reviewer determines qualitative change vs. intensity change:**
- Run the system with condition C₀ (baseline) and record the regime (S or C).
- Run the system with a documented small change ΔC (one authored relationship changed, one kind condition altered) and record the regime.
- If the regime changes (S → C or C → S), the change is qualitative.
- If the regime stays the same but the pattern, density, or speed changes, the change is quantitative/intensity‑only.
- The key test: does the change flip the *kind* of behaviour, or just the *degree* of the same kind of behaviour?

**Evaluation through controlled experiments and repeatable observations:**
1. **Baseline experiment:** Record the regime with the initial authored relationship matrix and kind conditions. Repeat 3 times with the same seed to confirm reproducibility.
2. **Perturbation experiment:** Apply exactly one documented small change (one relationship changed, or one kind condition parameter altered by a minimal amount). Record the regime. Repeat with the same perturbation to confirm consistency.
3. **Regime boundary mapping:** Systematically vary the perturbation parameter from "minimal" to "maximal" in small steps, recording the regime at each step. The point where the regime flips is the boundary parameter value.
4. **Cross-seed verification:** Perform the above experiments with at least 3 different seeds. If the regime flip occurs consistently across seeds, the criterion is validated (not a seed‑specific artifact).

**Illustrative regime examples (proposals, not validated):**
- *Regime S example:* A 3‑kind system where all pairs are set to neutral (neither seek nor flee). The system quickly settles into a static configuration. Changing one relationship from neutral to "seek" flips the system into Regime C (spiral patterns emerge).
- *Regime C example:* A 3‑kind system with one Attractor and two Repellers (Candidate C from §5.2). The system exhibits sustained swirling patterns that never repeat. Changing the single Repeller to Neutral flips the system into Regime S (particles drift apart, static final state).

**All above is PROPOSED and awaiting owner selection.** The emergence design gate (D-16, §12.1) requires that this observation rubric be approved by the owner before the design can move toward approval. Owner may accept, reject, or modify the rubric.

---

*Document: World 01 EMERGENCE design specification · Version 2 · 2026-12-20 · PROPOSED — NOT APPROVED*
