# Phase 1: World 01 Design & Originality Approval - Context

**Gathered:** 2026-12-19
**Status:** Ready for planning — Phase 1 discussion outcomes recorded; World 01 design specification not yet approved

<domain>
## Phase Boundary

Phase 1 delivers an owner-approved World 01 EMERGENCE design specification and acceptance gates (implementation, testing, security, release), grounded in verified prior-art and originality evidence rather than provisional recommendations (`.planning/ROADMAP.md`, Phase 1; root `ROADMAP.md`). No application implementation begins before that approval.

This CONTEXT.md records the outcomes of the Phase 1 owner discussion. They are owner decisions that direct production of the World 01 design specification — **not** final approval of the World 01 design. The C5+C2 direction and every provisional feature remain unapproved until the owner explicitly approves the completed design specification. Repository-root `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md` and `AGENTS.md` remain authoritative; all ten locked decisions D1–D10, the approved stack (HTML5 + React + React Three Fiber + Three.js) and the no-implementation boundary are unchanged. Worlds 02–05 are not designed or implemented.

The four gray areas discussed, in order, were: (1) core mechanic direction; (2) originality evidence bar; (3) provisional World 01 shape; (4) open technical policies.

</domain>

<decisions>
## Implementation Decisions

> **Approval state:** The decisions below are discussion outcomes for the design specification, not approval of the design specification. C5+C2 and every provisional feature remain provisional and unapproved until explicit owner approval of the completed World 01 design specification (see D-17).

### Core mechanic direction
- **D-01:** Carry **C5 (relationship-matrix authoring core)** as the primary World 01 direction, with **C2 (cascade/discovery challenge lens)** limited to the same underlying simulation and the same player interaction vocabulary; no separate challenge simulation. Build the Free Experiment sandbox first, then add challenges. C1/C3/C4 remain research fallbacks; C6 stays closed for World 01. The comparison of C5 against C1–C4 used the owner's consistent criteria (emergent behaviour quality/clarity, player agency/experimentation, systemic depth, understandability/accessibility, originality vs prior art, technical feasibility on approved stack, scope/performance/mobile risk, replayability/long-term discovery) and is a recommendation, not approved design. — **Reversibility:** costly — changing the core simulation direction after the design specification and downstream research/plans depend on it would require re-specifying and re-planning the phase and successor phases.
- **D-02:** Challenges use a **provisional target range of 3–5 challenges**, not a mandatory minimum. A complete sandbox comes first; challenges are added only afterwards. Every challenge must reuse the same underlying simulation and player interaction vocabulary, with no new verbs or separate systems. Challenges express observable-phenomenon goals; use "not yet" feedback rather than failure-as-punishment where feasible.

### Originality evidence & prior-art policy
- **D-03:** Adopt a strict three-tier evidence policy: **Verified** (primary/official source or working demo directly fetched/observed on a recorded date), **Reported** (secondary claim, not independently verified), **Unverified** (lead only). Only Verified evidence may support approval of a major mechanic; Reported claims may guide research questions but cannot justify approval, and Unverified leads cannot be cited as evidence. No "unprecedented / first / no other game" claims. Differentiation claims must be combinatorial, acknowledge prior art for each component, and explain what existing systems do, their limitations, and why MOTIF's combination is worth building. Do not try to prove MOTIF was first; document existing systems, overlaps, limitations and evidence uncertainty.
- **D-04:** Make **hands-on review of Tidepool and the hunar4321 Particle Life browser demonstration mandatory before final design-spec approval** (in addition to source-page verification). Clearly distinguish what was read on a source/store page from independently tested behaviour. If hands-on verification cannot be completed, record the limitation explicitly; do not present unverified behaviour as tested evidence.
- **D-05:** Correct the research/prior-art record where verification changed facts before design-spec approval. Required corrections include: (a) Particle Life DOI `10.1145/3681756.3697898` is Shiung & Hou, *"A Sentient Space Using Light Sensing with Particle Life"* (SIGGRAPH Asia 2024, pp. 1–2; Crossref) — a short application paper, not the origin/definition paper for the N×N attraction/repulsion model, and its content must be inspected before being used as mechanistic support; (b) Couzin et al. 2005 is *Nature* DOI `10.1038/nature03236`, not a PNAS citation; (c) Sebastian Lague's Particle Life project is **Unverified** (no matching public repo located; channel search did not find it) and excluded from supporting evidence until found; (d) Artificial Life Lab is Envirtech's *Second Life* virtual lab (Wayback capture 2016-10-10; page © 2011), not a browser game, with live availability unconfirmed; (e) Tidepool (mchiver, itch.io) is a store-listing-verified browser ecosystem whose behavioural claims (seeded determinism, fork/drift comparison) have not been independently play-tested; (f) unmeasured claims such as Powder Game poke-to-consequence timing and unconfirmed From Dust specifics are not evidence; (g) SimLife/Eco/Niche remain Unverified leads. Other design references are only verified at the level recorded in the prior-art register and discussion.

### Provisional World 01 shape
- **D-06:** **Free Experiment (sandbox) mode is the primary World 01 mode.** It carries experimentation, onboarding, and the core "create conditions; observe outcomes" fantasy. A pure sandbox carries the documented no-goal boredom risk; a small shared-sim challenge layer addresses that without a second simulation.
- **D-07:** **Exclude resilience/stability/recovery as a World 01 theme, marketing claim, or win state**, and drop the disturbance-recovery challenge from the World 01 first release. Research warns resilience is a property rather than a verb, is hard to observe without metrics, and natural disturbance mechanics belong to World 03 while control/feedback belongs to World 05; C6 was rejected (47/100).
- **D-08:** **Approximately three initial object kinds is a provisional design cap, not a permanently locked count.** Finalize exact kinds and roles in the design specification based on clarity, systemic depth, and technical feasibility. Avoid chaos-soup; never encode kind identity by colour alone (use redundant shape/motion/texture cues).
- **D-09:** **Configurable interaction rules are included as the core C5 authoring verb:** relationship-matrix authoring (who seeks/flees/needs whom) plus placement verbs. Keep the rule set small and legible; keep numeric internals hidden where feasible. Any additional rule family requires a world-ownership check and explicit owner approval.
- **D-10:** **Discovery retention is included:** a lightweight discovery log plus locally saved experiments (see D-13). Experiment sharing is not required in World 01.
- **D-11:** The **recommended minimal coherent first release** to specify (not yet approved design) is: one 3D environment; ~3 object kinds with redundant shape/motion/texture encoding; relationship-matrix configurable rules + placements; real-time fixed-step simulation; run/pause/reset; Free Experiment as primary mode plus a provisional 3–5 shared-sim discovery challenges added after the complete sandbox; lightweight local discovery retention and saved experiments. **Excluded from World 01 first release:** resilience/stability/recovery theme and disturbance-recovery challenge; Worlds 02–05 mechanics; terrain/environmental-control toolbox; multiplayer, accounts or cloud features. Any C2 perturbation remains a World 01-owned system change (add/remove one kind, change a relationship), not an environmental-control tool.

### Determinism, persistence, privacy, world ownership & acceptance policies
- **D-12:** **Determinism/reproducibility is a product requirement at defined scope:** a recorded experiment = seed + initial configuration + player actions; replaying it on the **same build/browser/device** reproduces the same simulation trajectory (tick-accurate outcomes). Do **not** promise cross-browser or cross-device bit-identical determinism without evidence; record cross-browser determinism as a verification question for later phases/prototyping. Implementation choices — PRNG/seeding algorithm, fixed-timestep size, canonical ordering/tie-breaking, float/render independence, snapshot format, cross-browser test protocol — are deferred to research/planning/implementation phases. — **Reversibility:** costly — saved experiments, challenge fairness, and debugging depend on the replay contract; changing its semantics later would affect the data model and user-facing expectations.
- **D-13:** **Local experiment saving and discovery retention are product requirements** (save, name, reopen, delete). Persistence must remain **local/on-device only** (D3). **No cloud synchronization or accounts.** Storage mechanism — localStorage vs IndexedDB vs file export, full snapshots vs seed/action log, quota/error handling, serialization — is an **implementation decision** to evaluate after data needs are understood. — **Reversibility:** costly — changing storage models later risks saved-user-data compatibility and retention behavior.
- **D-14:** **Strict browser-local data and privacy boundary:** no accounts, backend, cloud, telemetry/analytics transmission, third-party services or cookies, and no personal-data collection. All user data stays in the browser/device; users can clear/delete local data. Sharing is not required in World 01; any future sharing must be an explicit user action carrying only non-personal experiment data and requires separate approval.
- **D-15:** **Every mechanic must have explicit world ownership (World 01–05); only World 01-owned mechanics ship in World 01.** World 01 must not absorb mechanics belonging to Worlds 02–05: W02 spatial continuity, W03 environmental control/shock/terrain, W04 dynamic connectivity, W05 control relationships/feedback/timing. C2 perturbations must stay World 01-owned system changes (add/remove kind, change relationship), not environmental controls. A mandatory world-owner tag applies to mechanics, requirements, and acceptance criteria. — **Reversibility:** costly — ownership labels propagate through requirements, plans, and acceptance gates; relabeling after implementation would risk cross-world scope creep.
- **D-16:** **Measurable acceptance criteria:** every World 01 mechanic and gate in the design specification must state (a) condition/input, (b) observable outcome, and (c) validation method (automated test, scripted scenario, playtest protocol, or benchmark). Numeric thresholds are used only where research/prototype evidence supports them; otherwise record explicit open TBD with an owner approval point. Emergence design gate: macro outcome is not scripted in code, and a documented small condition change flips the qualitative regime. Never report unrun tests or audits as passed (D7).
- **D-17 [informational]:** These discussion outcomes are not final approval of the World 01 design specification. C5+C2 and the entire provisional feature package remain subject to explicit owner approval of the completed design specification. Preserve all ten locked decisions (D1–D10), the existing architecture, root-document authority, and the no-implementation boundary; do not modify authoritative root documents or begin application implementation on the basis of this discussion.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Authoritative root documents (repository-root authority; do not override)
- `PROJECT.md` — product identity, five worlds, constraints, prior-art caution and originality leads.
- `DECISIONS.md` — locked D1–D10, owner authority, unresolved items requiring owner approval.
- `ROADMAP.md` — release sequence and gates; Phase 1 design/spec approval gate before implementation.
- `AGENTS.md` — working rules, authority, scope, originality and reporting constraints.
- `ENVIRONMENT.md` — verified local toolchain baseline; record for later phases, not an approval of build tooling.

### GSD planning documents
- `.planning/PROJECT.md` — project constraints and provisional research state.
- `.planning/REQUIREMENTS.md` — v1 requirements, including `REQ-originality-prior-art`, `REQ-owner-authority`, `REQ-working-principles`, `REQ-security-assurance`; out-of-scope constraints.
- `.planning/ROADMAP.md` — Phase 1 goal/success criteria and Phase 2–5 dependent boundaries.
- `.planning/STATE.md` — operational GSD state only; root docs remain authoritative.

### Emergence research corpus
- `research/emergence/CONCEPT_EVALUATION.md` — C1–C6 concept scores/weights and the provisional C5+C2 recommendation; pre-build needs.
- `research/emergence/EMERGENCE_RESEARCH.md` — emergence design gate, failure modes, leverage points, resilience/ownership caution, technical feasibility rules, and undecided owner-level policies.
- `research/emergence/PRIOR_ART_REGISTER.md` — prior-art evidence labels (Verified/Reported/Unverified), overlaps, originality bans and combinatorial differentiation rules.
- `research/emergence/RESEARCH_SOURCES.md` — verification log legend, source statuses, and citations requiring correction (see D-05).

</canonical_refs>

<code_context>
## Existing Code Insights

No application source code exists yet; Phase 1 is design and originality work under the no-implementation boundary. There are no reusable application components, hooks, utilities, established code patterns, or integration points to build on. The repository currently holds authoritative project documents, the emergence research corpus, and GSD planning artifacts. No `.planning/codebase/` maps exist. Phase 2 creates the platform foundation on the exclusive approved stack (HTML5 + React + React Three Fiber + Three.js) only after Phase 1's design specification is owner-approved.

### Reusable Assets
- None — greenfield; no application code.

### Established Patterns
- Repository-root docs and ten locked decisions govern all downstream work; `.planning/` must not override them.
- Findings must be reported as verified/partial/blocked/not started/requires approval; never claim unrun tests or unaudited checks passed.

### Integration Points
- Phase 1 design specification and acceptance gates feed Phase 2 (platform foundation) and Phase 3 (World 01 playable build).
- Phase 4 validation/security and Phase 5 release gates consume acceptance criteria and evidence requirements defined in Phase 1.

</code_context>

<specifics>
## Specific Ideas

- **Hands-on verification targets required before final design-spec approval (D-04):** Tidepool at `https://mchiver.itch.io/tidepool` and the hunar4321 Particle Life 3D browser demonstration at `https://hunar4321.github.io/particle-life/particle_life_3d.html` (2D demo: `https://hunar4321.github.io/particle-life/particle_life.html`; repository: `https://github.com/hunar4321/particle-life`). Source-page verification on 2026-12-19 must not be described as hands-on testing.
- **Verified source-page observations (not independently play-tested):**
  - Tidepool (mchiver, itch.io): HTML5 "living shore" ecosystem (kelp, plankton, schooling fish, sculpins, crabs); store page states worlds are completely deterministic, `F` forks a copy at the same moment with one cell changed and shows a drift counter; click to drop things; desktop mouse focus; free; developer disclosure states code/text AI-assisted. This directly overlaps seeded determinism, fork-and-compare perturbation, and browser ecosystem sandboxes.
  - hunar4321/particle-life: MIT, created 2022-08-10, 3,386 stars and 345 forks as of 2026-12-19; README confirms 2D and 3D browser demos and a core simulation under one page; it is a simulation demonstration rather than a structured game. Earlier/parallel Particle Life implementations exist (e.g. `HackerPoet/Particle-Life`, `fnky/particle-life`, `tom-mohr/particle-life-app`).
  - Artificial Life Lab: archived Envirtech page (`http://www.envirtech.com/artificial-life-lab.html`, Wayback capture `20161010024824`, page © 2011) describes a Second Life virtual lab with evolving "Virtual Triops" using sensors, neural nets, genotypes, breeding and natural selection; not a browser game; live availability unconfirmed.
- **Prior-art positioning to carry into the design specification:** Tidepool occupies deterministic seeded browser ecosystem + fork/compare; hunar4321 and other Particle Life implementations occupy browser matrix simulation; Powder Game/Powder Toy occupy element/rule sandboxes; WorldBox occupies god-powers sandbox with a documented no-goal boredom risk. MOTIF's defensible differentiation must remain combinatorial: authored abstract behaviour relationships + structured non-scripted cascade/discovery challenges + discovery-log pedagogy. No component is unprecedented and no "first/unique" claim is defensible.
- **Verified reference anchors from the 2026-12-19 check:** Reynolds Boids (1986 model/1987 paper; separation, alignment, cohesion); Vicsek et al., *Phys. Rev. Lett.* 75, 1226 (1995), DOI `10.1103/PhysRevLett.75.1226`; Couzin et al., *Nature* (2005), DOI `10.1038/nature03236`; Particle Life paper DOI `10.1145/3681756.3697898` (corrected attribution per D-05); Dan-Ball Powder Game official page `https://dan-ball.jp/en/javagame/dust/`; From Dust (2011 god game) and other design references (Opus Magnum, Human Resource Machine, Townscaper, Mini Motorways, Baba Is You, The Witness, Terra Nil, Noita, Spore, Creatures, Rain World, WorldBox, The Powder Toy) verified only at basic existence/description level; lesson statements about them are analytical interpretation, not tested findings.
- **Unverified leads excluded from supporting evidence:** Sebastian Lague Particle Life project; SimLife; Eco; Niche. Web search APIs were unavailable (HTTP 402/429; DuckDuckGo bot-blocked); verification relied on direct primary/official-page fetches and metadata APIs (GitHub, Crossref, Wikipedia API, itch.io, Wayback Machine, Dan-Ball).
- **Comparison criteria used for C5 vs C1–C4 (D-01):** emergent behaviour quality/clarity; player agency/experimentation; systemic depth; understandability/accessibility; originality vs prior art; technical feasibility on the approved stack; scope/performance/mobile risk; replayability/long-term discovery. Sandbox-first with C2 as shared-sim challenge layer was compared against sandbox-only, C2 standalone, and C1/C3/C4 primary structures.
- **Exact implementation choices deferred:** PRNG/seeding algorithm, fixed-timestep details, canonical ordering/tie-breaking, float/render independence, storage engine/format, snapshot vs action-log format, quota/error handling, test harness, benchmark tooling, threshold calibration, final exact object kinds/roles, and final challenge count within the provisional range.

</specifics>

<deferred>
## Deferred Ideas

- **Experiment sharing/export in World 01:** Not required; any user-initiated sharing/export of an experiment would require explicit owner approval and privacy/security review.
- **Cross-browser/cross-device bit-identical deterministic replay:** Not promised; verification question for later phases/prototyping requiring evidence before any claim.
- **Persistence storage mechanism and data format:** localStorage vs IndexedDB vs file export; snapshots vs seed/action log; quota/error handling — implementation decision deferred.
- **Expanded challenge set:** 3–5 is a provisional target range, not a mandatory minimum; anything beyond that awaits later owner approval.
- **Resilience/stability/recovery as a World 01 theme or challenge:** Excluded from W01 first release; only revisit with metric research and explicit ownership boundary resolution (W03/W05 territory).
- **Additional object kinds or rule families beyond the provisional cap/package:** require clarity, feasibility and world-ownership review plus owner approval.
- **C1/C3/C4 alternative mechanic directions:** remain research fallbacks, not selected for World 01; C6 remains closed for World 01.
- **Optional telemetry/analytics, cloud sync, accounts, third-party services:** excluded from World 01; separate privacy/security approval required for any future change.
- **Worlds 02–05 mechanics:** research directions only; out of scope until World 01 passes all gates (D4).
- **Build tooling, hosting/deployment and repository governance:** require explicit owner approval in later phases; no implementation decision is made here.

</deferred>

---

*Phase: 1-World 01 Design & Originality Approval*
*Context gathered: 2026-12-19*
