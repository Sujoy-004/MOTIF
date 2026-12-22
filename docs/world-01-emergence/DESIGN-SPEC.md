---
artifact: world-01-design-spec
version: 6
date: 2026-12-22
status: APPROVED 2026-12-21 (owner written authorization); Phase 1 administrative closure completed 2026-12-22 via owner-accepted delegated technical review (one attestation directly supported; three closed by transparent substitution; no signature supplied)
owner_approval_record: ./OWNER-APPROVAL-RECORD.md
world_ownership: W01 (World 01 EMERGENCE only)
requirements: [REQ-originality-prior-art, REQ-owner-authority]
authority: >
  Root PROJECT.md, DECISIONS.md, ROADMAP.md, AGENTS.md and locked D1–D10
  remain authoritative and unchanged. This document is owner-approved
  (2026-12-21) but does not override them.
---

# World 01 EMERGENCE - Design Specification (Owner-Approved 2026-12-21)

**Status:** APPROVED 2026-12-21 by explicit owner written authorization, recorded in `OWNER-APPROVAL-RECORD.md` §3. Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review (`DELEGATED-TECHNICAL-REVIEW-2026-12-22.md`): one personal attestation is directly supported and checked, three remain unchecked and are closed by transparent substitution. No handwritten/electronic signature was supplied and none was fabricated; per-item approvals and their deferrals remain as recorded.

## 0. Document control & approval status

- **Status:** APPROVED 2026-12-21 by owner written authorization (`OWNER-APPROVAL-RECORD.md` §3, D-17); administrative closure completed 2026-12-22 after the owner accepted the delegated technical review verdict (no critical design flaw requiring reversal). Attestation disposition and deferrals are recorded in `OWNER-APPROVAL-RECORD.md` §3; no signature was supplied.
- **Evidence base:** `PRIOR-ART-ORIGINALITY-ASSESSMENT.md` (W01-D-03 tiers, PA-01..PA-12), `../../HANDS-ON-REVIEW-LOG.md` (W01-D-04 protocol, partial owner-observed evidence and limitation record), `research/emergence/CONCEPT_EVALUATION.md`, `research/emergence/EMERGENCE_RESEARCH.md`, `research/emergence/PRIOR_ART_REGISTER.md`, `research/emergence/RESEARCH_SOURCES.md`, and `research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md` (W01-D-05 corrections).
- **Authority note:** repository-root `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md` and the ten locked decisions D1–D10 remain authoritative. Where this document and a root document disagree, the root document wins.
- **Approval is per item.** `OWNER-APPROVAL-RECORD.md` lists each provisional item with an Approved / Unapproved / Deferred / Conditional status. Approval of the document does not silently approve an item the owner left Unapproved.

| Version | Date | Change | Approval state |
|---|---|---|---|
| 1 | 2026-12-19 | Skeleton and section stubs created with the planning artifacts | PROPOSED — NOT APPROVED |
| 2 | 2026-12-20 | Full section content: world-ownership register, mechanic register, acceptance criteria, deferrals, traceability | PROPOSED — NOT APPROVED |
| 3 | 2026-12-21 | Scope corrections to §5.2 candidate sets (Candidate B/C bounded to W01), §5.3 relationship-authoring and placement contracts, partial D-04 evidence status (§15.5), open-decision register (§15.4), §15.6 rubric wording aligned to W01-owned C2 changes and observation-window limits, W01-D identifier clarity | PROPOSED — NOT APPROVED |
| 4 | 2026-12-21 | D-16 owner decision: §15.6 rewritten as Regime Observation Protocol v0 (S/C/U outcomes, minimum measurement framework, W01-D-08 dependency record, reproducibility protocol, Candidate A hypothetical examples); §12.1/§12.2/§12.3 aligned; all four §12.2 thresholds remain `TBD`; stale poke-latency and photosensitivity cross-references corrected | PROPOSED — NOT APPROVED |
| 5 | 2026-12-21 | Remaining per-item owner decisions recorded: D-01, D-02, D-06, D-07, D-09, D-10, D-11, D-12, D-13, D-14, D-15 and D-03 approved for their scoped definitions, plus the standing governance rule; §4 approval-status wording corrected to distinguish per-item approval from D-17 sign-off; consolidated approval record added to §14 | PROPOSED — NOT APPROVED (historical; superseded by D-17 approval recorded 2026-12-21) |
| 6 | 2026-12-22 | Current-state synchronization only (no decision changed): D-17 approval and 2026-12-22 administrative closure reflected; stale "remains PROPOSED"/"attestations outstanding" wording corrected; file export clarified as excluded (local in-browser persistence only); approved direction distinguished from provisional/deferred detail | APPROVED 2026-12-21; Phase 1 administrative closure completed 2026-12-22 |

- **Change control:** after any owner approval, a change to a W01 mechanic, an exclusion, or an acceptance criterion reopens this document to PROPOSED until re-signed. Changes are recorded as a new version row above.

## 1. Product intent and core fantasy (World 01 only)

- **Core fantasy (W01):** *create conditions, then observe what the system does with them.* The player authors relationships between kinds of things and places those things; the interesting outcome is produced by the simulation's local rules, not by a scripted event.
- **Primary mode:** Free Experiment (sandbox) — no mandatory goals, no win state, no fail state (D-06). The sandbox is built first; a challenge layer is added only afterwards (D-02, D-11).
- **Design intent for the opening minute:** the research corpus records the target that the world feels alive immediately and that a poke produces a visible consequence quickly (`research/emergence/EMERGENCE_RESEARCH.md:96`). This is recorded as **design intent, not a measured threshold**; any numeric criterion derived from it is `TBD — owner approval required` (D-16).
- **What World 01 is not:** it is not a resilience/stability/recovery game (D-07), not a god-powers environmental-control game (D-11, World 03 territory), not a multiplayer or account-based product (D-14), and not a sharing platform (D-10).
- **Originality posture:** differentiation is combinatorial only. Every component of this design has prior art acknowledged in `PRIOR-ART-ORIGINALITY-ASSESSMENT.md`; no claim of being the first or only system of its kind is made or permitted (D-03).

## 2. Scope, non-goals and exclusions

**In scope for the World 01 first release (D-11, approved 2026-12-21 for this scoped package):** one 3D environment; a provisional cap of about three object kinds with redundant non-colour encoding; relationship-matrix authoring plus placement verbs; a real-time fixed-step simulation with run / pause / reset; Free Experiment as the primary mode plus a provisional discovery-challenge layer added after the complete sandbox; lightweight local discovery retention and locally saved experiments. The approved package is provisional in its numeric details (kind cap, exact challenge count, thresholds and mechanisms deferred as recorded in §14).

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

## 4. Proposed adoption ledger for W01-D-01..W01-D-17 and provisional research items

**Identifier scope:** the identifiers `D-01`..`D-17` / `W01-D-01`..`W01-D-17` in this document are World 01 discussion decisions and are distinct from the repository-root decisions `ROOT-D1`..`ROOT-D10` in `DECISIONS.md` (for example, ROOT-D8 is continuous security; W01-D-08 is the provisional object-kind cap). The World 01 approval record carries 17 numbered ledger rows (7 columns); W01-D-01..W01-D-16 map through its decision-traceability table, W01-D-17 is represented by the separate §3 final sign-off gate, and ledger row 17 is the standing governance rule.

Per-item status values: `proposed` (written into this spec, awaiting owner decision), `approved-by-owner(date)`, `unapproved`, `deferred`, `conditional`. **Per-item approval is distinct from overall approval:** a row may be `approved-by-owner` while the overall D-17 decision is separate. The owner recorded the overall §3 (D-17) decision as `APPROVED` on 2026-12-21 by written authorization, and Phase 1 administrative closure was completed 2026-12-22 via the owner-accepted delegated technical review (attestations reconciled in `OWNER-APPROVAL-RECORD.md` §3). This ledger records what the spec proposes together with the per-item owner decisions applied to it; deferred details named in a row remain deferred.

| ID | Decision (as carried into this spec) | Spec section | Status |
|---|---|---|---|
| D-01 | C5 relationship-matrix authoring is the primary direction; C2 is a challenge lens on the same simulation and the same verbs; C1/C3/C4 remain research fallbacks; C6 stays closed | §1, §5.3, §6, §7 | approved-by-owner(2026-12-21) |
| D-02 | Discovery challenges use a provisional target range, not a mandatory minimum; complete sandbox first; same simulation and verbs; no new verbs | §7 | approved-by-owner(2026-12-21); exact challenge count remains deferred until the sandbox exists |
| D-03 | Three-tier evidence policy (Verified / Reported / Unverified); combinatorial differentiation only; no first/unprecedented claims | §1, §15 | approved-by-owner(2026-12-21) as the claims policy; D-05's evidence acceptance is separate (row 14) |
| D-04 | Hands-on review of Tidepool and the hunar4321 3D demo is mandatory before final approval, or the limitation is recorded and explicitly accepted by the owner | §15.5 | approved-by-owner(2026-12-21) for the limitation exception only; L-01–L-06 accepted 2026-12-21 (remaining hands-on tests NOT performed; `OWNER-APPROVAL-RECORD.md` row 15 set `Approved` for the limitation exception with owner initials `S_J_Y` and date 2026-12-21 — not a completed hands-on review — see §15.5) |
| D-05 | Verification corrections applied to the research record before approval (Particle Life attribution, Couzin Nature DOI, Lague exclusion, Artificial Life Lab description, Tidepool store-page-only status) | §15.3 | owner-approved 2026-12-21 for D-05 only (`OWNER-APPROVAL-RECORD.md` row 14 `Approved`, owner initials `S_J_Y`, date `2026-12-21`; the four conditions imposed on the earlier `Conditional` acceptance are fulfilled); the overall D-17 decision is separate and recorded APPROVED 2026-12-21 (administrative closure 2026-12-22) |
| D-06 | Free Experiment (sandbox) is the primary World 01 mode | §1, §6 | approved-by-owner(2026-12-21) |
| D-07 | Resilience / stability / recovery excluded as theme, claim, win state and challenge | §2, §14 | approved-by-owner(2026-12-21) |
| D-08 | About three object kinds is a provisional cap, not a locked count; kind identity is never colour alone; redundant shape/motion/texture cues | §5.2, §11 | approved-by-owner(2026-12-21) for the Candidate A kind-set selection (`OWNER-APPROVAL-RECORD.md` row 5 `Approved`, owner initials `S_J_Y`); the ~3-kind cap remains provisional and matrix/Neutral semantics remain unresolved; the overall D-17 decision is separate and recorded APPROVED 2026-12-21 (administrative closure 2026-12-22) |
| D-09 | Relationship-matrix authoring plus placement verbs is the core authoring verb; small legible rule set; numeric internals hidden where feasible; any additional rule family needs a world-ownership check and owner approval | §5.3 | approved-by-owner(2026-12-21) |
| D-10 | Discovery retention included (discovery log + locally saved experiments); experiment sharing not required in World 01 | §8, §14 | approved-by-owner(2026-12-21); local-only scope as defined by D-13/D-14 |
| D-11 | Minimal coherent first-release package as listed in §2; the named items are excluded | §2, §5–§10 | approved-by-owner(2026-12-21) for the scoped package; numeric details (kind cap, challenge count, thresholds, mechanisms) remain provisional/deferred as recorded in §14 |
| D-12 | Determinism at defined scope: seed + initial configuration + player actions, replayable tick-accurately on the same build/browser/device; no cross-browser or cross-device promise without evidence; mechanisms deferred | §9 | approved-by-owner(2026-12-21); same build/browser/device only, mechanisms deferred |
| D-13 | Local experiment saving and discovery retention are product requirements (save, name, reopen, delete), local/on-device only, no cloud or accounts; storage mechanism deferred | §8 | approved-by-owner(2026-12-21); storage mechanism deferred |
| D-14 | Strict browser-local data and privacy boundary: no accounts, backend, cloud, telemetry/analytics transmission, third-party services or cookies; no personal-data collection; user can clear local data; sharing requires separate approval | §10 | approved-by-owner(2026-12-21) |
| D-15 | Every mechanic carries explicit world ownership; only W01 mechanics ship; C2 perturbations are W01 system changes only | §3, §5.7 | approved-by-owner(2026-12-21) |
| D-16 | Measurable acceptance criteria: condition/input, observable outcome, validation method; numeric thresholds only with evidence, otherwise explicit open TBD with an owner approval point; emergence design gate | §12 | owner-approved 2026-12-21 for the acceptance-criteria format and the §15.6 observation method only (`OWNER-APPROVAL-RECORD.md` row 13 `Approved`, owner initials `S_J_Y`, date `2026-12-21`; recorded initially `Conditional` and promoted the same day after five conditions were fulfilled); no numeric threshold is approved and the four §12.2 values remain `TBD`; the overall D-17 decision is separate and recorded APPROVED 2026-12-21 (administrative closure 2026-12-22) |
| D-17 | Owner approval gate for this design package; records the owner's decision and overall approval state; root documents unchanged; no implementation before approval | §0, §14, §15.5 | APPROVED 2026-12-21 by owner written authorization (`OWNER-APPROVAL-RECORD.md` §3); Phase 1 administrative closure 2026-12-22 |

**Approved direction vs. provisional/deferred detail:** the C5+C2 direction (D-01), the 3–5 challenge target range (D-02), the exclusion of resilience/recovery (D-07), Candidate A seeking/fleeing/neutral kind-set selection (D-08), the scoped first-release package (D-11), local-only persistence (D-10, D-13) and the same-build reproducibility contract (D-12) were approved per item on 2026-12-21. Still deferred/provisional: the ~3-kind cap, the exact challenge count, matrix/Neutral semantics, storage and replay mechanisms, and all numeric thresholds and prototype-dependent parameters. Per-item approval is distinct from the overall §3 (D-17) decision, which the owner recorded as `APPROVED` on 2026-12-21 by written authorization (administrative closure 2026-12-22).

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

- About three initial object kinds is a **provisional design cap**, not a permanently locked count (W01-D-08). The owner selected **Candidate A — Abstract behavioural kinds** on 2026-12-21 (`OWNER-APPROVAL-RECORD.md` row 5 `Approved`, owner initials `S_J_Y`, date `2026-12-21`); the cap remains provisional, and exact details (kind identity versus editable matrix behaviour; Neutral semantics; relationship states; reverse-pair independence) remain unresolved design details (W01-D-08; ROOT-D8 distinguishes root security decision from W01 kind-cap decision).
- The purpose of the cap is to avoid a chaos-soup: too many kinds makes the relationship matrix illegible and the outcomes unattributable.
- Every kind is encoded with **redundant shape, motion and texture cues**. Kind identity is never conveyed by colour alone (W01-D-08; WCAG 2.2 SC 1.4.1 — see §11).
- Final parameter values for kinds are **not** specified here; they are implementation values constrained by the contract in §9.2.
- **Owner decision recorded 2026-12-21:** the owner selected **Candidate A** (`OWNER-APPROVAL-RECORD.md` row 5 `Approved`, owner initials `S_J_Y`, date `2026-12-21`). The three candidate sets are retained below as the historical proposal record; Candidates B and C were not selected.

#### Candidate object-kind/role sets (historical proposal record; Candidate A selected by owner 2026-12-21)

**Candidate A: Abstract behavioural kinds (3 kinds) — SELECTED by owner 2026-12-21**
- Kind 1: *Seeking kind* — entities that move toward other entities they seek
- Kind 2: *Fleeing kind* — entities that move away from other entities they flee
- Kind 3: *Neutral kind* — entities that are neither sought nor fled by the matrix
- **Rationale**: Minimal distinction that directly supports the C5 relationship-matrix authoring verb (D-01). Supports the "who seeks / flees / needs whom" dynamics. The fewest kinds, lowest cognitive load for matrix authoring.
- **Systemic implication**: Limited expressive power — only seek/flee/neutral dynamics possible. May not support complex multi-relationship scenarios. Lowest implementation burden.
- **Trade-off**: Simplicity vs. expressive range. Owner must decide if 3 behavioural roles are sufficient or if more kinds are needed.

**Candidate B: Entity-type kinds (3 kinds)**
- Kind 1: *Particle* — lightweight point-like entity with attraction/repulsion rules
- Kind 2: *Aggregate* — cluster of particles that move together as a unit
- Kind 3: *Passive element* — an ordinary entity whose behaviour is defined solely by its entries in the relationship matrix; it has no special environmental, terrain or region-boundary role
- **Rationale**: Connects to prior-art hunar4321/particle-life (PA-08) and Tidepool seeded ecosystems (PA-01). Supports local rule dynamics and inter-kind aggregate relationships. Three kinds enable simple multi-kind interactions.
- **Systemic implication**: Enables two-level dynamics: intra-kind particle behaviour + inter-kind aggregate relationships. Supports richer emergence than Candidate A but may produce a more complex outcome space.
- **W01 scope**: Particle behaviour, aggregation rules and matrix-defined behaviour of the Passive element carry the W01 tag. **No kind defines environmental conditions, environmental-condition manipulation, terrain modification, region boundaries or spatial-continuity mechanics** — those belong to W02/W03 and are excluded. C2 perturbations are limited to adding/removing one kind or changing one relationship in the matrix; the Passive element has no special perturbation or parameter-control role.
- **Trade-off**: Richer dynamics vs. increased complexity. Owner must assess whether the added expressive power is worth the implementation complexity, within W01-boundary mechanics only.

**Candidate C: Function-kind mapping (3 kinds)**
- Kind 1: *Attractor* — a kind whose matrix entries trend toward local association/density relative to other kinds
- Kind 2: *Repeller* — a kind whose matrix entries trend away from local association/density relative to other kinds
- Kind 3: *Modulator* — a third kind whose influence is expressed **only through ordinary relationship-matrix entries** (who seeks / flees / needs whom); it does **not** alter global rule parameters, friction, randomization, timestep or other simulation settings
- **Rationale**: Directly maps to the C2 perturbation direction (add/remove one kind or change one relationship, W01-D-08). A 3-kind function map makes perturbations explicit: adding or removing any one of the three kinds, or changing one relationship in the matrix, are the only C2 perturbations. Changing a Modulator's matrix relationships is a relationship change — not an arbitrary parameter edit.
- **Systemic implication**: Perturbation semantics are expressed through the same kind/relationship vocabulary as the sandbox. Supports D-15 world-ownership enforcement by keeping all kind effects inside World 01-owned matrix relationships.
- **W01 scope**: Kind identities and perturbation semantics are within W01 ownership only. C2 perturbations are **restricted to adding/removing a kind or changing one relationship in the matrix**; Modulator does **not** expand C2 into friction, randomization or arbitrary global-parameter manipulation. Environmental-condition manipulation, terrain modification, spatial-continuity mechanics and other W02–W05 mechanic directions are excluded.
- **Trade-off**: Kinds are semantically tied to perturbation operations, which may constrain future design changes. Owner must decide if built-in perturbation semantics are desirable or if kinds should be more neutrally defined, within W01 boundaries.

**Owner decision 2026-12-21: Candidate A selected** (`OWNER-APPROVAL-RECORD.md` row 5 `Approved`, owner initials `S_J_Y`, date `2026-12-21`). Candidates B and C were not selected; the three definitions above are retained as the historical proposal record. The ~3-kind cap (W01-D-08) remains provisional.

**Selected working kind set (owner decision 2026-12-21):**

1. **Seeking kind** — entities that move toward other entities they seek.
2. **Fleeing kind** — entities that move away from other entities they flee.
3. **Neutral kind** — entities that are neither sought nor fled by the matrix.

Design boundaries and unresolved details (not conditions that invalidate the selection): the approximately three-kind cap remains provisional, not permanently locked; the relationship matrix remains central to player-authored interactions; no additional simulation rule families are introduced; kind identity versus editable matrix behaviour requires further precise design definition; exact Neutral semantics, relationship states and reverse-pair independence remain unresolved where specified; every kind must use redundant shape, motion and texture cues, and colour alone must never convey identity; implementation parameters and numerical thresholds remain subject to their respective decisions. The selection does not itself approve the overall design; the overall §3 (D-17) decision was recorded separately as APPROVED on 2026-12-21 by written authorization.

### 5.3 Relationship-matrix rules and placement verbs

**How the relationship matrix is authored (PROPOSED contract; exact UI and encoding are OWNER DECISION REQUIRED):**

- **Authoring verb 1 — the relationship matrix:** the player sets who seeks, flees or needs whom across the kinds (D-09). This is the core C5 authoring surface (D-01).
- The matrix is a small kind-by-kind table over the object kinds in play (at most the provisional ~3-kind cap; W01-D-08). Each editable cell expresses a *relationship intent* from one kind toward another — the proposed vocabulary is **seek / flee / need / neutral**, with the exact labels, number of states and whether reverse pairs are independent left to owner decision. Cells are authored at the kind level, not per individual entity.
- Matrix editing is available while paused and between runs (consistent with §5.5); an edit to one relationship is the bounded C2 perturbation operation (§5.7). No cell edits environmental conditions, terrain, region boundaries or global simulation parameters.
- **Visibility & legibility:** the authored matrix is visible to the player as the experiment's conditions; exact visual representation (grid, tokens, icons) is deferred to design/implementation. The design goal is that a player can predict the *direction* of a relationship change even when the exact dynamics surprise them.
- **Defaults / presets:** a starting matrix must be explicitly authored or chosen; whether presets are provided (`e.g.` symmetric/random) is not decided here — no preset is approved, and no preset may imply parameter manipulation outside matrix relationships. Numeric force law and response-function details are unspecified and deferred.

**How entities are placed (PROPOSED contract; exact placement UI is OWNER DECISION REQUIRED):**

- **Authoring verb 2 — placement:** the player places instances of the chosen kinds into the single 3D environment as the second authoring verb (MECH-RULES-02). Placement is an ordinary world state edit: an entity's kind, position and any orientation/initial state are part of the initial configuration recorded per §5.6 and §9.2.
- **Proposed interaction loop:** select a kind (from the ≤3 kinds in play), then place one or a small batch at a pointer-chosen location on the environment surface; the player may remove/re-place entities before or during a run (while paused or running) as part of the action record. Batch size, placement limits, snapping/grid, initial count range and default camera are `TBD — owner approval required` (D-16); no numeric threshold is asserted.
- **W01 boundary:** placement places abstract entities only. It does **not** paint terrain, alter environmental conditions, define regions/boundaries, edit connectivity links or establish control/timing relationships (Worlds 02–05). Every placed entity is rendered with redundant non-colour cues per §11.
- **Relationship to the matrix:** placement never bypasses the matrix — an entity's behaviour is whatever the authored kind relationships produce. Placement cannot create a new rule family.

**General constraints:**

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
- **Design intent** from the research corpus: the world should read as alive immediately and a poke should produce a visible consequence quickly (`research/emergence/EMERGENCE_RESEARCH.md:96`). Recorded as intent only; no numeric threshold is asserted (D-16).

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
- **Storage mechanism is deferred (D-13):** localStorage vs IndexedDB (local in-browser persistence); full snapshots vs seed/action log; quota and error handling; serialization format. This specification fixes the *contract* (what the player can do) and leaves the mechanism open. File export / sharing of experiments is not an approved World 01 capability (D-10; see §2 and §14) and would require separate owner authorization.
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
- **Photosensitivity:** a photosensitivity / flashing review is required **before any strobe-like swarm behaviour ships** (`research/emergence/EMERGENCE_RESEARCH.md:111-113`). WCAG 2.2 SC 2.3.1: "Web pages do not contain anything that flashes more than three times in any one second period, or the flash is below the general flash and red flash thresholds" `[CITED: https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html]`.
- Motion design choices and specific mitigation implementations are **not** locked here.

## 12. Acceptance criteria (condition/input · observable outcome · validation method · owner · status)

Every World 01 mechanic and gate states (a) condition/input, (b) observable outcome, and (c) validation method (automated test, scripted scenario, playtest protocol, or benchmark) (D-16). Numeric thresholds appear only where research or prototype evidence supports them; otherwise the row records `TBD — owner approval required` with the proposed measurement method and the owner decision point.

### 12.1 Emergence design gate (D-16)

Both conditions must hold for the emergence gate to pass:

1. **Macro outcome is not scripted in code.** The large-scale pattern is produced by local rules; no code path hand-places, hand-times or replays the macro result. Validation: scripted scenario plus code review for scripted outcomes.
2. **A documented small condition change flips the qualitative regime.** A recorded, single World 01-owned C2 change — one authored relationship changed, or one kind added/removed — produces a qualitatively different regime, not just a different intensity of the same pattern. Validation: scripted scenario plus playtest protocol; the specific change and value are set by the owner after prototype evidence (`TBD — owner approval required`). Regime classification follows the §15.6 protocol (S / C / U); a `U` (inconclusive) outcome never counts as a regime flip.

### 12.2 Open TBD thresholds (owner approval points)

| Open item | Why it is TBD | Proposed measurement method | Owner decision point |
|---|---|---|---|
| Poke-to-consequence latency (`TBD`) | No measured evidence; the research figure is design intent only | Instrumented prototype timing over scripted pokes | At prototype review, before any criterion is written as a number (value owned by prototype review; D-16 sets only the method) |
| Number of object kinds (`TBD`) | Cap is provisional (D-08) | Legibility playtest plus systemic-depth review | At specification approval (cap owned by W01-D-08) |
| Challenge count within the provisional range (`TBD`) | Range is provisional (D-02) | Sandbox-first playtest, then challenge design review | After the complete sandbox exists (count owned by D-02) |
| Replay-fidelity tolerance (`TBD`) | Binary contract asserted; tolerance for drift not measured | Automated same-build replay comparison in a later phase | Before implementation of the replay harness (implementation and fidelity owned by D-12) |

All four values remain `TBD` after the D-16 owner decision of 2026-12-21; approving the observation method does not set any of them, and no benchmark result or unsupported number is recorded here. The method numbers embedded in §15.6 (three same-seed repetitions, at least three seeds) are method instructions, not §12.2 thresholds.

### 12.3 Acceptance criteria table

| Criterion ID | World owner | Mechanic | Condition / input | Observable outcome | Validation method | Threshold status | Approval status |
|---|---|---|---|---|---|---|---|
| AC-ENV-1 | W01 | One environment | Launch the experience | A single 3D environment is presented; no second scene or system is reachable | Scripted scenario + code review of scene entry points | TBD — owner approval required (no threshold evidence yet) | PROPOSED |
| AC-KIND-1 | W01 | Non-colour kind encoding | Inspect each kind in a greyscale rendering | Each kind remains distinguishable by shape, motion or texture without colour | Visual review protocol against WCAG 2.2 SC 1.4.1 | TBD — owner approval required (review protocol not yet calibrated) | PROPOSED |
| AC-RULES-1 | W01 | Relationship-matrix authoring | Change one relationship in the matrix | The observed behaviour of the affected kinds changes in the authored direction | Scripted scenario + playtest protocol | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) | PROPOSED |
| AC-RULES-2 | W01 | Placement verbs | Place a kind into the environment | The placed instance participates in the simulation under the authored rules | Scripted scenario | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) | PROPOSED |
| AC-LOOP-1 | W01 | Fixed-step loop | Run the simulation while varying render load | Simulation advances in fixed steps independent of frame rate | Automated test comparing simulated ticks against rendered frames | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) | PROPOSED |
| AC-CTRL-1 | W01 | Run / pause / reset | Pause, then reset during a run | Pause freezes state; reset returns to the initial configuration of the experiment | Automated test on state transitions | n/a — observable/binary (no numeric threshold; no threshold evidence claimed) | PROPOSED |
| AC-EMERGE-1 | W01 | Emergence design gate | Apply a documented single C2 change (one authored relationship changed, or one kind added/removed) | A qualitatively different regime appears; the macro outcome is not scripted in code | Scripted scenario + code review for scripted outcomes + playtest protocol | TBD — owner approval required (condition and value set by owner after prototype evidence; regime classified per §15.6 as S/C/U, with `U` never counted as a flip) | PROPOSED |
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
- Persistence mechanism and data format: localStorage vs IndexedDB (local in-browser persistence); full snapshots vs seed/action log; quota handling; serialization (D-13). Sharing/export of experiments remains excluded (D-10); file export is not an approved World 01 capability unless separately authorized.
- Cross-browser / cross-device determinism verification protocol (D-12).
- Build tooling, hosting / deployment and repository governance — require explicit owner approval in later phases; **no implementation decision is made here** (D-17).
- Test harness, benchmark tooling and threshold calibration.

- **Provisional only (written here, not approved):**

- The ~3-kind cap (D-08; the owner selected Candidate A for the kind set on 2026-12-21, `OWNER-APPROVAL-RECORD.md` row 5, while the cap remains provisional and not permanently locked), the exact challenge count (D-02; only the 3–5 target range is approved), matrix/Neutral semantics, all deferred mechanisms, and every acceptance threshold or prototype-dependent parameter marked `TBD — owner approval required` (D-16). The C5+C2 direction itself (D-01), the 3–5 challenge target range (D-02), the resilience exclusion (D-07), Candidate A kind-set selection (D-08), and the scoped first-release package (D-11) were approved per item on 2026-12-21.

**D-05 owner approval (owner initials `S_J_Y`, 2026-12-21; copied from `OWNER-APPROVAL-RECORD.md` row 14):**

- D-05 is `Approved`. After the four conditions below were fulfilled through documented changes, the owner explicitly authorized promotion from `Conditional` to `Approved`. This does not certify exhaustive research, global originality/uniqueness or technical feasibility, and it approves no mechanic and not the overall design.
- Closure records for the four conditions:
  1. **PA-11:** the Wikipedia-only evidence for Rain World: Downpour's Safari and Challenge modes is reclassified to `Reported` in `PRIOR-ART-ORIGINALITY-ASSESSMENT.md` (PA-11 row), `research/emergence/RESEARCH_SOURCES.md` and `research/emergence/PRIOR_ART_REGISTER.md`; the official product-page fetch failure is retained.
  2. **Evidence tiers:** page-description verification, runtime behaviour verification, secondary-source reporting and source-code inspection are distinguished in the "Evidence-type disambiguation" section of `PRIOR-ART-ORIGINALITY-ASSESSMENT.md` and harmonized with the evidence-class table in `HANDS-ON-REVIEW-LOG.md`.
  3. **Stale records:** the Couzin citation in `RESEARCH_SOURCES.md` is marked `Superseded per PC-2` with the verified *Nature* 433(7025):513–516, DOI `10.1038/nature03236`; PA-07 in `PRIOR_ART_REGISTER.md` is corrected to `Unverified (leads only)`; the original statements are retained, not deleted.
  4. **Additional matrix repositories:** HackerPoet/Particle-Life, fnky/particle-life and tom-mohr/particle-life-app are explicitly excluded from the D-05 supporting argument until individual evidence records with URLs and limitations are documented.
- **Approval limitations:** D-05 approval does NOT mean PA-11 has primary-source verification, the three excluded repositories have been independently researched, D-03 has been approved, prior-art research is globally exhaustive, or MOTIF's global originality or technical feasibility has been proven.
- **Historical record:** the superseded `Conditional` entry, including the four conditions as originally worded, is preserved verbatim in `OWNER-APPROVAL-RECORD.md` row 14 and §4. (The later D-17 decision is recorded in §3: APPROVED 2026-12-21 by written authorization; Phase 1 administrative closure 2026-12-22.)

**D-08 owner approval (owner initials `S_J_Y`, 2026-12-21; copied from `OWNER-APPROVAL-RECORD.md` row 5):**

- D-08 is `Approved` for the object-kind selection: **Candidate A — Abstract behavioural kinds** (Seeking, Fleeing, Neutral).
- The approximately three-kind cap remains **provisional, not permanently locked**; the relationship matrix remains central to player-authored interactions; no additional simulation rule family is introduced.
- **Unresolved details (not conditions that invalidate the selection):** kind identity versus editable matrix behaviour requires further precise design definition; exact Neutral semantics, relationship states and reverse-pair independence remain unresolved where specified; every kind must use redundant shape, motion and texture cues and colour alone must never convey identity; implementation parameters and numerical thresholds remain subject to their respective decisions.
- This selection does not itself approve the overall design; the overall §3 (D-17) decision is separate and was recorded as APPROVED on 2026-12-21 by written authorization, with Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review (attestations reconciled in `OWNER-APPROVAL-RECORD.md` §3).

**D-16 owner approval (owner initials `S_J_Y`, 2026-12-21; copied from `OWNER-APPROVAL-RECORD.md` row 13):**

- D-16 is `Approved` for the acceptance-criteria format, the two-part emergence gate (§12.1) and the §15.6 observation method (S / C / U). It was recorded initially as `Conditional` on 2026-12-21 and promoted to `Approved` the same day after five conditions were implemented and validated in a separate post-edit pass (agent validation, not independent third-party review): (1) operational S/C/U classification and a minimum measurement framework; (2) Candidate A consistency of the illustrative example; (3) W01-D-08 dependencies recorded; (4) reproducibility methodology adopted; (5) all four §12.2 thresholds kept `TBD` with their decision ownership preserved and stale research cross-references corrected.
- **Not approved:** any numeric threshold (all four §12.2 values remain `TBD`), any specific perturbation, window, stride or tolerance, any mechanic, and the overall design. The kind cap remains with W01-D-08, the challenge count with D-02, replay implementation and fidelity with D-12, and poke latency with prototype review.
- **Historical record:** the superseded `Conditional` entry is preserved verbatim in `OWNER-APPROVAL-RECORD.md` row 13 and §4 of that record. (The later D-17 decision is recorded in §3: APPROVED 2026-12-21 by written authorization; Phase 1 administrative closure 2026-12-22.)

**Remaining per-item owner decisions (owner initials `S_J_Y`, 2026-12-21; copied from `OWNER-APPROVAL-RECORD.md` §1 rows 1–4, 6–12 and 16–17):**

- The owner recorded `Approved` for D-01, D-02, D-06, D-07, D-09, D-10, D-11, D-12, D-13, D-14, D-15, D-03 and the standing governance rule, for their scoped definitions only.
- **Qualifications preserved:** the challenge count stays deferred until the sandbox exists (D-02); the object-kind cap remains provisional with unresolved matrix/Neutral semantics (W01-D-08); replay mechanisms and fidelity stay with D-12; the four §12.2 thresholds and the §15.6 calibration parameters remain `TBD` (D-16); the storage mechanism remains deferred (D-13); cross-browser/cross-device determinism is not promised (D-12).
- **D-03 is the claims policy only.** It does not certify exhaustive prior-art research or prove originality/feasibility, and it is separate from D-05's acceptance of the evidence record (row 14). Root `DECISIONS.md:33` remains a protected root record that lists the originality assessment as unresolved; no root document was changed.
- These per-item approvals are distinct from the D-17 decision, which the owner recorded in §3 of `OWNER-APPROVAL-RECORD.md` as APPROVED on 2026-12-21 by written authorization; Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review (attestations reconciled in that record's §3).

## 15. Traceability appendices and open owner decisions

### 15.1 Requirement coverage

- **REQ-originality-prior-art** — supported by `PRIOR-ART-ORIGINALITY-ASSESSMENT.md` (PA-01..PA-12, D-03 tiers, combinatorial differentiation, banned-claims section) and by §1 and §15.3 here. Acceptance for the requirement: a major mechanic is approved only after prior-art research documents existing implementations, overlaps, evidence and uncertainty.
- **REQ-owner-authority** — supported by `OWNER-APPROVAL-RECORD.md` (per-item statuses, authority register, dated D-17 written-authorization decision) and by the recorded APPROVED status of this document (D-17, 2026-12-21; Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review, with attestation disposition recorded in `OWNER-APPROVAL-RECORD.md` §3).

### 15.2 Decision traceability (D-01..D-17)

| Decision | Where carried | Status |
|---|---|---|
| D-01 | §1, §5.3, §6, §7, §14 | approved-by-owner 2026-12-21 |
| D-02 | §7, §12.2, §14 | approved-by-owner 2026-12-21; exact challenge count deferred |
| D-03 | §1, §15.3 | approved-by-owner 2026-12-21 (claims policy; D-05 evidence acceptance is separate) |
| D-04 | §15.5 | owner limitation exception recorded 2026-12-21 (remaining tests NOT performed; `OWNER-APPROVAL-RECORD.md` row 15 `Approved` for the exception, owner initials `S_J_Y`, date 2026-12-21 — not a completed hands-on review) |
| D-05 | §15.3 | owner-approved 2026-12-21 for D-05 only (`OWNER-APPROVAL-RECORD.md` row 14 `Approved`, owner initials `S_J_Y`, date `2026-12-21`); the four conditions imposed on the earlier `Conditional` acceptance are fulfilled (see §14); the overall D-17 decision is separate and recorded APPROVED 2026-12-21 (written authorization; administrative closure 2026-12-22) |
| D-06 | §1, §6 | approved-by-owner 2026-12-21 |
| D-07 | §2, §14 | approved-by-owner 2026-12-21 |
| D-08 | §5.2, §11 | approved-by-owner 2026-12-21 for the Candidate A kind-set selection (`OWNER-APPROVAL-RECORD.md` row 5 `Approved`, owner initials `S_J_Y`, date `2026-12-21`); the ~3-kind cap remains provisional; the overall D-17 decision is separate and recorded APPROVED 2026-12-21 (written authorization; administrative closure 2026-12-22) |
| D-09 | §5.3 | approved-by-owner 2026-12-21 |
| D-10 | §8, §14 | approved-by-owner 2026-12-21; local-only scope |
| D-11 | §2, §5, §6, §7, §8, §9, §10 | approved-by-owner 2026-12-21 for the scoped package; numeric details and deferred mechanisms remain provisional/deferred (see §14) |
| D-12 | §9, §14 | approved-by-owner 2026-12-21; same build/browser/device only, mechanisms deferred |
| D-13 | §8, §14 | approved-by-owner 2026-12-21; storage mechanism deferred |
| D-14 | §10, §14 | approved-by-owner 2026-12-21 |
| D-15 | §3, §5.7, §12.3 | approved-by-owner 2026-12-21 |
| D-16 | §12 | owner-approved 2026-12-21 for the acceptance-criteria format and §15.6 observation method only (`OWNER-APPROVAL-RECORD.md` row 13 `Approved`, owner initials `S_J_Y`, date `2026-12-21`; the initial same-day `Conditional` entry is preserved); all four §12.2 thresholds remain `TBD`; the overall D-17 decision is separate and recorded APPROVED 2026-12-21 (written authorization; administrative closure 2026-12-22) |
| D-17 | §0, §14, §15.5 | APPROVED 2026-12-21 by owner written authorization (`OWNER-APPROVAL-RECORD.md` §3); Phase 1 administrative closure completed 2026-12-22 via owner-accepted delegated technical review — informational row, the decision lives in the record |

### 15.3 Source references

- Prior art and evidence tiers: `docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md` (PA-01..PA-12: Tidepool, Boids, Vicsek et al. 1995, Couzin et al. 2005, Shiung & Hou 2024, Powder Game / From Dust, SimLife / Eco / Niche leads, hunar4321 Particle Life, RenderQueue Particle Life, ALIEN, Rain World: Downpour, The Powder Toy).
- Hands-on evidence and limitations: `../../HANDS-ON-REVIEW-LOG.md` — partial owner-observed evidence recorded 2026-12-21 for Tidepool T1–T4 and the hunar4321 2D demo; the owner accepted limitations L-01–L-06 as an explicit exception on 2026-12-21 (remaining hands-on tests T5–T11, 3D/controls NOT performed; `OWNER-APPROVAL-RECORD.md` row 15 `Approved` for the limitation exception with owner initials `S_J_Y` and date 2026-12-21 — not a completed hands-on review).
- Verification corrections (D-05): `research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md` — Particle Life DOI `10.1145/3681756.3697898` is Shiung & Hou's SIGGRAPH Asia 2024 *application poster*, not the origin paper for the N×N model; Couzin et al. 2005 is *Nature* `10.1038/nature03236`, not PNAS; Sebastian Lague's project is **Unverified** and excluded; Artificial Life Lab is Envirtech's Second Life virtual lab (page © 2011), not a browser game; Tidepool is store-page-verified with partial owner-observed T1–T4 evidence (2026-12-21) — tick-by-tick/extended-run determinism and remaining protocol items remain untested. **D-05 owner decision (2026-12-21):** recorded `Conditional` in `OWNER-APPROVAL-RECORD.md` row 14 with owner initials `S_J_Y` and date `2026-12-21`; at that stage the four conditions listed in row 14 and §14 were OPEN (historical — subsequently fulfilled). **D-05 owner approval (2026-12-21):** row 14 was subsequently set `Approved` by the owner after the four conditions were fulfilled; the approval does not upgrade PA-11's evidence tier, document the three excluded repositories, or certify exhaustive research, global originality/uniqueness or technical feasibility.
- Conceptual references: Gaffer On Games, "Fix Your Timestep!" `[CITED: https://gafferongames.com/post/fix_your_timestep/]`; MDN storage quotas and eviction criteria `[CITED: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria]`; WCAG 2.2 SC 1.4.1 `[CITED: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html]`; WCAG 2.2 SC 2.3.1 `[CITED: https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html]`.
- **Originality limit:** no component of this design is unprecedented and no first/only claim is made. Differentiation is combinatorial: authored abstract behaviour relationships + placements, structured non-scripted discovery challenges on the same simulation and verbs, and discovery-log retention with a local-first privacy boundary.
- **Defensible product-level framing (proposed, not proof of global originality):** "MOTIF investigates the combination of player-authored relationships, spatial placement, collective emergent behaviour, shared-simulation discovery challenges, and locally retained experiments in an accessible browser-based 3D experience."

### 15.4 Open questions and owner decisions required

1. **D-04 hands-on review** — owner accepted the recorded limitations L-01–L-06 as an explicit exception on 2026-12-21 rather than performing the remaining hands-on items (Tidepool T5–T11, hunar4321 3D / controls). The remaining tests are NOT performed; the limitation exception is recorded as `Approved` in `OWNER-APPROVAL-RECORD.md` row 15 with owner initials `S_J_Y` and date 2026-12-21 — not a completed hands-on review (§15.5).
2. **D-05 corrections review** — the owner first recorded `Conditional` acceptance of the 2026-12-19 verification corrections (PC-1..PC-8) and the 2026-12-21 evidence update in `OWNER-APPROVAL-RECORD.md` row 14 (owner initials `S_J_Y`, date `2026-12-21`); after the four conditions were fulfilled through documented changes, the owner explicitly authorized promotion to `Approved` (row 14 `Approved`, same initials and date). Approval does not mean PA-11 has primary-source verification, the three excluded matrix repositories have been independently researched, D-03 has been approved, prior-art research is globally exhaustive, or MOTIF's global originality or technical feasibility has been proven, and it does not by itself approve any mechanic or the overall design (the overall D-17 decision is separate: APPROVED 2026-12-21; administrative closure 2026-12-22).
3. **W01-D-08 object-kind selection** — **recorded 2026-12-21:** the owner selected **Candidate A** (`OWNER-APPROVAL-RECORD.md` row 5 `Approved`, owner initials `S_J_Y`, date `2026-12-21`). The ~3-kind cap remains provisional; remaining details (kind identity versus editable matrix behaviour, Neutral semantics, relationship states, reverse-pair independence) stay unresolved design details.
4. **D-16 emergence rubric approval** — **recorded 2026-12-21:** the owner first recorded `Conditional` and, after the five conditions were implemented and validated in a separate post-edit pass (agent validation, not independent third-party review), `Approved` (`OWNER-APPROVAL-RECORD.md` row 13, owner initials `S_J_Y`, date `2026-12-21`). This approves the acceptance-criteria format, the §12.1 gate and the §15.6 observation method only; prototype-dependent parameters and all four §12.2 thresholds remain `TBD` (see §15.6).
5. **D-17 final sign-off** - **recorded 2026-12-21 as APPROVED** by owner written authorization in `OWNER-APPROVAL-RECORD.md` §3; Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review (`DELEGATED-TECHNICAL-REVIEW-2026-12-22.md`): attestation 1 is checked as directly supported, attestations 2–4 remain unchecked and are closed by owner-accepted delegated-review substitution; no signature was supplied or fabricated.
6. **Approval channel** — sign `OWNER-APPROVAL-RECORD.md` in-repo, or quote an explicit owner statement into it (the record must be reproducible from the owner's own words).
7. **Canonical package location** — confirm `docs/world-01-emergence/` as the durable home for the design package.
8. **Provisional values** — decide the object-kind count at approval and the challenge count after the sandbox exists.
9. **Commit / push authorization** — external and irreversible operations require explicit per-task owner authorization (REQ-owner-authority). For Phase 1 closeout the owner authorized the documentation synchronization, local checks, commits and a non-force push to `origin/main` on 2026-12-22 (`OWNER-APPROVAL-RECORD.md` §2); that authorization is limited to Phase 1 closeout and does not authorize Phase 2, implementation, dependency installation, deployment or external services.

**Status 2026-12-22:** all 17 per-item ledger rows are `Approved` (items 1–4 above are resolved; D-03 and the standing governance rule were recorded last) and the owner recorded item 5 (D-17) as `APPROVED` by written authorization on 2026-12-21. Phase 1 administrative closure was completed on 2026-12-22 via the owner-accepted delegated technical review: one personal attestation was checked as directly supported and three were closed by transparent substitution; no signature was supplied. Remaining open items: item 8's provisional/deferred values and all parameters marked `TBD`; future commits/pushes or other external actions require explicit per-task authorization.

### 15.5 D-04 disposition (owner-approved limitation exception recorded 2026-12-21; partial owner-observed evidence)

- `../../HANDS-ON-REVIEW-LOG.md` records the D-04 protocol, partial owner-observed evidence recorded 2026-12-21 (Tidepool T1–T4; hunar4321 2D demo session and source-code inspection), the limitation record, and the owner's D-04 decision.
- **Owner-approved limitation exception (2026-12-21).** The owner explicitly accepted limitations L-01–L-06 as an exception rather than completing the remaining hands-on tests, quoting: "I accept the documented D-04 hands-on review limitations as an explicit exception rather than completing the remaining hands-on tests." The unperformed items (Tidepool T5–T11; hunar4321 3D H3–H5, H7; hunar4321 controls H2, H4) remain **NOT performed** and are not described as completed. This is an owner-approved limitation exception, not a completed hands-on review.
- **Formal ledger status:** `OWNER-APPROVAL-RECORD.md` row 15 records the explicit limitation exception with status `Approved`, owner initials `S_J_Y` and date 2026-12-21. It is not a completed hands-on review, and no signature is recorded. The §3 D-17 decision was recorded APPROVED on 2026-12-21 by written authorization; Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review (see `DELEGATED-TECHNICAL-REVIEW-2026-12-22.md`).
- What is claimed: Tidepool T1–T4 and hunar4321 2D observations as recorded (T2 covers only an identical initial configuration on the default `tidepool` seed after reload; the earlier `MOTIF2026` seed attempt is invalid and excluded; the ~37 FPS screenshot readout is not a benchmark; source-code inspection is not hands-on testing; the separate 2026-12-19 3D log entry is unsupported and not merged with 2D). No other behaviour in this specification is presented as hands-on tested.

### 15.6 Emergence observation rubric (D-16; Regime Observation Protocol v0)

**Owner decision (D-16, 2026-12-21):** recorded initially as `Conditional` (owner initials `S_J_Y`, date `2026-12-21`) and promoted to `Approved` the same day after the five conditions were implemented and validated in a separate post-edit pass (agent validation, not independent third-party review). Ledger entry, conditions and history: `OWNER-APPROVAL-RECORD.md` row 13 and §14 here. The approval covers the observation method and the acceptance-criteria format only; it sets no numeric threshold and approves no mechanic or the overall design (superseded for the overall gate: D-17 was recorded APPROVED 2026-12-21 by written authorization in §3; Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review).

**Purpose:** This rubric defines a method for evaluating whether a small initial-condition or rule change causes a genuine qualitative regime change rather than merely a change in intensity or appearance. It serves the emergence design gate (D-16, §12.1) and requires that a reviewer can distinguish qualitatively different regimes through controlled, repeatable observation.

**Scope and limits of the claim.** S, C and U are MOTIF design labels for this gate, not a standard dynamical-systems taxonomy and not a measurement of "emergence" as a scientific quantity. This rubric does **not** prove chaos, does **not** prove that the state space is bounded or unbounded, and does **not** establish scientific emergence. Finite observation cannot prove any of those; the rubric describes only what is observed within the window.

**Three observation outcomes (D-16):**

| Outcome | Operational meaning |
|---|---|
| **S** (stable/recurring) | After warm-up, within the observation window, the coarse-grained state recurs within tolerance `ε` and the visited set remains a small repeating subset within that window. |
| **C** (complex/non-recurrent) | After warm-up, within the window, no recurrence within `ε` occurs and the visited-set spread keeps growing or plateaus at a high value. |
| **U** (inconclusive) | The observation is insufficient to decide: window not completed, too few samples, warm-up not settled, recurrence distance borderline around `ε`, or replay drift between paired runs. `U` is reported as inconclusive and is **never** counted as S, as C, or as a regime flip. |

**Minimum measurement framework (D-16).** Every element below is required before a run may be classified. Parameters marked `TBD` are prototype-dependent and are calibrated with prototype evidence; **no numeric value is asserted here**.

| Element | Definition | Status |
|---|---|---|
| Canonical coarse-grained state | Deterministic, order-independent digest of the simulation state at a sampled tick: per-kind population counts plus per-kind positions quantized to grid cells and coarse velocity-direction bins, canonically ordered by kind and cell index. It must not depend on rendering, camera or frame rate. Full float state is retained only for the optional divergence aid. | Field list and quantization `TBD` |
| Warm-up `W₀` | Fixed simulation ticks discarded before observation so that startup transients are not classified. | `TBD` |
| Observation window `W` | Fixed simulation ticks observed after warm-up. | `TBD` |
| Sampling stride `k` | Every `k`-th fixed simulation tick is recorded (fixed-step loop, §5.4). | `TBD` |
| Recurrence tolerance `ε` | Distance threshold on the coarse digest at which two sampled states count as "the same configuration"; it is defined together with the digest metric. | `TBD` |
| Deterministic classification procedure | The fixed decision rule below; the same digest series, `W`, `k` and `ε` must always produce the same label (S, C or U). | Rule fixed; parameters `TBD` |
| Inconclusive handling | `U` is reported per run and per seed; it blocks a flip claim for that seed and triggers more observation or a parameter review. | Fixed |

**Deterministic classification procedure (fixed order; ties resolve to `U`):**

1. If the window is incomplete, fewer than the minimum sample count were recorded, or warm-up did not complete → **`U`**.
2. Compute pairwise distances between post-warm-up samples under the digest metric.
3. If a later sample recurs within `ε` of an earlier sample and the visited set stays within the recurrence cluster → **S**.
4. If no sample recurs within `ε` and the visited-set spread is non-decreasing or plateaus at a high value → **C**.
5. Otherwise (recurrence distance borderline around `ε`, conflicting signals, or a non-stationary transient) → **`U`**.

The rule is applied mechanically; a reviewer may not re-bin a run by impression, and any disagreement is resolved by more observation, not by preference. The minimum sample count and the spread metric are part of the `TBD` calibration.

**How a reviewer determines qualitative change vs. intensity change (all perturbations are W01-owned C2 operations):**
- Run condition C₀ (baseline: initial authored matrix and initial configuration) on a seed and classify it.
- Apply exactly one documented C2 change ΔC — one authored relationship changed, or one kind added/removed (§5.7) — and classify the paired run on the same seed.
- If the paired labels change S → C or C → S, the change is qualitative.
- If the label stays the same but the pattern, density or speed changes, the change is quantitative/intensity-only.
- If either run is `U`, no flip is claimed for that seed.

**Evaluation through controlled experiments and repeatable observations:**

1. **Baseline:** classify C₀ and repeat three times with the same seed. The three same-seed repetitions are a determinism check: identical labels are expected, and a mismatch indicates replay drift or nondeterminism and must be reported, not averaged.
2. **Perturbation:** apply exactly one documented W01-owned C2 change ΔC and classify. Each perturbation run is paired with its baseline run on the same seed. (No friction, randomization or global-parameter manipulation.)
3. **Boundary mapping:** sweep one relationship slice at a time through its allowed authored states, recording the label at each step and bisecting once a flip is bracketed. The full matrix is not swept; feasibility depends on the W01-D-08 details recorded below.
4. **Cross-seed verification:** repeat steps 1–3 on at least three independently selected seeds and report each seed separately. Unanimity is the initial acceptance criterion; no aggregate replaces the per-seed record.

**Initial reproducibility protocol (D-16).** This is an initial engineering validation protocol, not statistical proof of generality.

- Three same-seed baseline repetitions (determinism check).
- At least three independently selected seeds, reported separately.
- Paired baseline/perturbation comparisons on each seed.
- Initial acceptance criterion for a demonstrated flip: agreement across all three seeds (unanimity). A larger seed set must be pre-registered if unanimity is not required.
- Any `U` result prevents claiming a demonstrated regime flip for that seed.
- Pre-register before testing: ΔC, the seed list, `W₀`, `W`, `k`, `ε`, the digest version and the classification version.
- Replay scope remains same-build / same-browser / same-device (§9.1, D-12). Cross-browser determinism is not promised, and no replay-fidelity tolerance is set by this rubric (D-12).

**Dependencies on unresolved W01-D-08 matrix details (recorded, not resolved here; Candidate A remains approved and W01-D-08 is not reopened):**

| W01-D-08 detail | Effect on this rubric |
|---|---|
| Relationship-state definitions | Defines the boundary-mapping domain and what "one relationship changed" means. |
| Directed vs. symmetric relationships | Changes the parameter count (directed pairs vs. one value per unordered pair) and therefore the sweep and the pairing. |
| Neutral semantics | Defines the baseline meaning of a neutral entry. No semantics (zero force, no interaction, etc.) is assumed here. |
| Self-pair interactions | Whether a kind can relate to itself changes the matrix dimension and the stability of the baseline. |
| Kind identity vs. editable matrix behaviour | Determines whether a kind label carries fixed behaviour or all behaviour is authored in the matrix. |
| Structural kind addition/removal vs. relationship change | Adding or removing a kind changes the state-space dimension; changing an entry moves a parameter. They are recorded as distinct perturbation classes and may not be equivalent. |

**Supporting observation, not a gate input.** Sensitivity to initial conditions is recorded as a separate stability/basin question, not as a single-run observable of this rubric: it requires two nearby runs and a distance measure. It may support a label but never decides the gate.

**Illustrative regime examples (hypothetical, using the selected Candidate A vocabulary; not validated or measured):**
- *Regime S example (hypothetical):* A 3-kind system (Seeking, Fleeing, Neutral) whose authored matrix produces a state that settles into a repeating configuration within the window. Changing one directed relationship entry is the hypothetical perturbation that would flip it to Regime C.
- *Regime C example (hypothetical):* A 3-kind system (Seeking, Fleeing, Neutral) whose authored directed entries produce sustained non-repeating motion. Changing one directed entry back toward the baseline is the hypothetical perturbation that would flip it to Regime S.

These examples illustrate vocabulary only. They assume nothing about the final semantics of Neutral, the number of relationship states, directedness or the force law; those remain unresolved W01-D-08 details.

**Explicitly out of scope for this rubric:** Lyapunov exponents, correlation dimension, entropy estimation and surrogate-data tests. They add cost and irreproducibility without improving a design gate.

**Status:** the observation method is owner-approved (D-16, row 13); its prototype-dependent parameters and every numeric threshold remain `TBD` and unapproved. The overall design was approved by the owner in D-17 §3 on 2026-12-21 by written authorization; Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review (attestation disposition in `OWNER-APPROVAL-RECORD.md` §3); this section's parameters remain separate open items.

---

*Document: World 01 EMERGENCE design specification · Version 6 · 2026-12-22 · APPROVED 2026-12-21 by owner written authorization; Phase 1 administrative closure 2026-12-22 (one attestation directly supported; three closed by transparent substitution; no signature)*
