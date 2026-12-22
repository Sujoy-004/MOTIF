# Phase 01: World 01 Design & Originality Approval - Research

> **Errata (2026-12-21):** this is a historical research/planning document. The planned `checks/validate-phase1.mjs` validator and its test were **never created**; actual Phase 01 validation used direct shell-based checks recorded in `01-VALIDATION-REPORT.md`. Any instruction below to run that script is a historical plan, not a record that it was executed.

**Researched:** 2026-12-19
**Domain:** Design-governance, prior-art/originality evidence, owner approval gates (document-only phase; no application implementation)
**Confidence:** HIGH for governance structure, traceability requirements, and D-05 prior-art corrections; MEDIUM for hands-on review feasibility (not yet executed); open items marked explicitly.

<user_constraints>
## User Constraints (from CONTEXT.md)

> **Verbatim source:** `.planning/phases/01-world-01-design-originality-approval/01-CONTEXT.md` lines 20–45 and 109–123. The approval-state note is preserved because it is part of the constraints: these are discussion outcomes that direct production of the design specification, **not** approval of the design.

> **Approval state:** The decisions below are discussion outcomes for the design specification, not approval of the design specification. C5+C2 and every provisional feature remain provisional and unapproved until explicit owner approval of the completed World 01 design specification (see D-17).

### Locked Decisions

#### Core mechanic direction
- **D-01:** Carry **C5 (relationship-matrix authoring core)** as the primary World 01 direction, with **C2 (cascade/discovery challenge lens)** limited to the same underlying simulation and the same player interaction vocabulary; no separate challenge simulation. Build the Free Experiment sandbox first, then add challenges. C1/C3/C4 remain research fallbacks; C6 stays closed for World 01. The comparison of C5 against C1–C4 used the owner's consistent criteria (emergent behaviour quality/clarity, player agency/experimentation, systemic depth, understandability/accessibility, originality vs prior art, technical feasibility on approved stack, scope/performance/mobile risk, replayability/long-term discovery) and is a recommendation, not approved design. — **Reversibility:** costly — changing the core simulation direction after the design specification and downstream research/plans depend on it would require re-specifying and re-planning the phase and successor phases.
- **D-02:** Challenges use a **provisional target range of 3–5 challenges**, not a mandatory minimum. A complete sandbox comes first; challenges are added only afterwards. Every challenge must reuse the same underlying simulation and player interaction vocabulary, with no new verbs or separate systems. Challenges express observable-phenomenon goals; use "not yet" feedback rather than failure-as-punishment where feasible.

#### Originality evidence & prior-art policy
- **D-03:** Adopt a strict three-tier evidence policy: **Verified** (primary/official source or working demo directly fetched/observed on a recorded date), **Reported** (secondary claim, not independently verified), **Unverified** (lead only). Only Verified evidence may support approval of a major mechanic; Reported claims may guide research questions but cannot justify approval, and Unverified leads cannot be cited as evidence. No "unprecedented / first / no other game" claims. Differentiation claims must be combinatorial, acknowledge prior art for each component, and explain what existing systems do, their limitations, and why MOTIF's combination is worth building. Do not try to prove MOTIF was first; document existing systems, overlaps, limitations and evidence uncertainty.
- **D-04:** Make **hands-on review of Tidepool and the hunar4321 Particle Life browser demonstration mandatory before final design-spec approval** (in addition to source-page verification). Clearly distinguish what was read on a source/store page from independently tested behaviour. If hands-on verification cannot be completed, record the limitation explicitly; do not present unverified behaviour as tested evidence.
- **D-05:** Correct the research/prior-art record where verification changed facts before design-spec approval. Required corrections include: (a) Particle Life DOI `10.1145/3681756.3697898` is Shiung & Hou, *"A Sentient Space Using Light Sensing with Particle Life"* (SIGGRAPH Asia 2024, pp. 1–2; Crossref) — a short application paper, not the origin/definition paper for the N×N attraction/repulsion model, and its content must be inspected before being used as mechanistic support; (b) Couzin et al. 2005 is *Nature* DOI `10.1038/nature03236`, not a PNAS citation; (c) Sebastian Lague's Particle Life project is **Unverified** (no matching public repo located; channel search did not find it) and excluded from supporting evidence until found; (d) Artificial Life Lab is Envirtech's *Second Life* virtual lab (Wayback capture 2016-10-10; page © 2011), not a browser game, with live availability unconfirmed; (e) Tidepool (mchiver, itch.io) is a store-listing-verified browser ecosystem whose behavioural claims (seeded determinism, fork/drift comparison) have not been independently play-tested; (f) unmeasured claims such as Powder Game poke-to-consequence timing and unconfirmed From Dust specifics are not evidence; (g) SimLife/Eco/Niche remain Unverified leads. Other design references are only verified at the level recorded in the prior-art register and discussion.

#### Provisional World 01 shape
- **D-06:** **Free Experiment (sandbox) mode is the primary World 01 mode.** It carries experimentation, onboarding, and the core "create conditions; observe outcomes" fantasy. A pure sandbox carries the documented no-goal boredom risk; a small shared-sim challenge layer addresses that without a second simulation.
- **D-07:** **Exclude resilience/stability/recovery as a World 01 theme, marketing claim, or win state**, and drop the disturbance-recovery challenge from the World 01 first release. Research warns resilience is a property rather than a verb, is hard to observe without metrics, and natural disturbance mechanics belong to World 03 while control/feedback belongs to World 05; C6 was rejected (47/100).
- **D-08:** **Approximately three initial object kinds is a provisional design cap, not a permanently locked count.** Finalize exact kinds and roles in the design specification based on clarity, systemic depth, and technical feasibility. Avoid chaos-soup; never encode kind identity by colour alone (use redundant shape/motion/texture cues).
- **D-09:** **Configurable interaction rules are included as the core C5 authoring verb:** relationship-matrix authoring (who seeks/flees/needs whom) plus placement verbs. Keep the rule set small and legible; keep numeric internals hidden where feasible. Any additional rule family requires a world-ownership check and explicit owner approval.
- **D-10:** **Discovery retention is included:** a lightweight discovery log plus locally saved experiments (see D-13). Experiment sharing is not required in World 01.
- **D-11:** The **recommended minimal coherent first release** to specify (not yet approved design) is: one 3D environment; ~3 object kinds with redundant shape/motion/texture encoding; relationship-matrix configurable rules + placements; real-time fixed-step simulation; run/pause/reset; Free Experiment as primary mode plus a provisional 3–5 shared-sim discovery challenges added after the complete sandbox; lightweight local discovery retention and saved experiments. **Excluded from World 01 first release:** resilience/stability/recovery theme and disturbance-recovery challenge; Worlds 02–05 mechanics; terrain/environmental-control toolbox; multiplayer, accounts or cloud features. Any C2 perturbation remains a World 01-owned system change (add/remove one kind, change a relationship), not an environmental-control tool.

#### Determinism, persistence, privacy, world ownership & acceptance policies
- **D-12:** **Determinism/reproducibility is a product requirement at defined scope:** a recorded experiment = seed + initial configuration + player actions; replaying it on the **same build/browser/device** reproduces the same simulation trajectory (tick-accurate outcomes). Do **not** promise cross-browser or cross-device bit-identical determinism without evidence; record cross-browser determinism as a verification question for later phases/prototyping. Implementation choices — PRNG/seeding algorithm, fixed-timestep size, canonical ordering/tie-breaking, float/render independence, snapshot format, cross-browser test protocol — are deferred to research/planning/implementation phases. — **Reversibility:** costly — saved experiments, challenge fairness, and debugging depend on the replay contract; changing its semantics later would affect the data model and user-facing expectations.
- **D-13:** **Local experiment saving and discovery retention are product requirements** (save, name, reopen, delete). Persistence must remain **local/on-device only** (D3). **No cloud synchronization or accounts.** Storage mechanism — localStorage vs IndexedDB vs file export, full snapshots vs seed/action log, quota/error handling, serialization — is an **implementation decision** to evaluate after data needs are understood. — **Reversibility:** costly — changing storage models later risks saved-user-data compatibility and retention behavior.
- **D-14:** **Strict browser-local data and privacy boundary:** no accounts, backend, cloud, telemetry/analytics transmission, third-party services or cookies, and no personal-data collection. All user data stays in the browser/device; users can clear/delete local data. Sharing is not required in World 01; any future sharing must be an explicit user action carrying only non-personal experiment data and requires separate approval.
- **D-15:** **Every mechanic must have explicit world ownership (World 01–05); only World 01-owned mechanics ship in World 01.** World 01 must not absorb mechanics belonging to Worlds 02–05: W02 spatial continuity, W03 environmental control/shock/terrain, W04 dynamic connectivity, W05 control relationships/feedback/timing. C2 perturbations must stay World 01-owned system changes (add/remove kind, change relationship), not environmental controls. A mandatory world-owner tag applies to mechanics, requirements, and acceptance criteria. — **Reversibility:** costly — ownership labels propagate through requirements, plans, and acceptance gates; relabeling after implementation would risk cross-world scope creep.
- **D-16:** **Measurable acceptance criteria:** every World 01 mechanic and gate in the design specification must state (a) condition/input, (b) observable outcome, and (c) validation method (automated test, scripted scenario, playtest protocol, or benchmark). Numeric thresholds are used only where research/prototype evidence supports them; otherwise record explicit open TBD with an owner approval point. Emergence design gate: macro outcome is not scripted in code, and a documented small condition change flips the qualitative regime. Never report unrun tests or audits as passed (D7).
- **D-17 [informational]:** These discussion outcomes are not final approval of the World 01 design specification. C5+C2 and the entire provisional feature package remain subject to explicit owner approval of the completed design specification. Preserve all ten locked decisions (D1–D10), the existing architecture, root-document authority, and the no-implementation boundary; do not modify authoritative root documents or begin application implementation on the basis of this discussion.

### the agent's Discretion

**None.** From `01-DISCUSSION-LOG.md:154` (verbatim): "None — the owner explicitly selected each recommendation. Implementation choices (PRNG/timestep/tie-breaking, storage engine/format, test/benchmark tooling, threshold calibration, final exact kinds/roles, exact challenge count within the provisional range) are explicitly deferred to research/planning/implementation phases." `01-CONTEXT.md:105` repeats the deferred list: "PRNG/seeding algorithm, fixed-timestep details, canonical ordering/tie-breaking, float/render independence, storage engine/format, snapshot vs action-log format, quota/error handling, test harness, benchmark tooling, threshold calibration, final exact object kinds/roles, and final challenge count within the provisional range."

### Deferred Ideas (OUT OF SCOPE)

From `01-CONTEXT.md:109-123` (verbatim):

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

</user_constraints>

## Project Constraints (from AGENTS.md)

Actionable directives extracted from repository-root `AGENTS.md` (which remains authoritative and must not be modified in Phase 1). The planner must verify every task against these:

| # | Directive (verbatim quote where it is a discrete rule) | Source line |
|---|---|---|
| AC-1 | **Stack:** "HTML5 + React + React Three Fiber + Three.js only. No other engine/framework; no backend/database/physics/service without owner-approved proposal." | `AGENTS.md:14` |
| AC-2 | **Scope:** "World 01 (Emergence) is the only implementation target until its gates pass. Worlds 02–05 are research directions, never build targets early." | `AGENTS.md:15` |
| AC-3 | **Authority:** "owner decides product, architecture, dependencies, security policy, releases. Escalate; never silently decide. GitHub auth connected ≠ authorized — no commits/pushes/PRs/releases/deploys without explicit task authorization." | `AGENTS.md:16` |
| AC-4 | **Originality:** "no \"unprecedented mechanic\" claims without prior-art evidence. Provisional ideas ≠ approved requirements." | `AGENTS.md:17` |
| AC-5 | **Smallest change / record decisions:** "Smallest reliable change; preserve functioning systems; record decisions in DECISIONS.md; update PROJECT.md/ROADMAP.md only when their subject changes." | `AGENTS.md:21` |
| AC-6 | **Security:** "Security in every significant decision; never commit secrets; minimize permissions." | `AGENTS.md:22` |
| AC-7 | **Honest reporting:** "Report honestly: completed / partial / blocked / not started / requires approval. Never claim tests, deployments or audits passed without evidence." | `AGENTS.md:23` |
| AC-8 | **Session context:** "At the beginning of a new session, read STATE.md and HANDOVER.md." / "Do not perform a full repository scan by default." / "Keep STATE.md and HANDOVER.md current after meaningful work." | `AGENTS.md:35,37,40` |
| AC-9 | **No semantic extraction:** "Never run token-consuming semantic extraction without explicit approval." | `AGENTS.md:41` |
| AC-10 | **Graphify optional:** query only if `graphify-out/graph.json` exists; verify findings against source files; "Never run semantic LLM extraction on documentation or media without explicit owner approval." | `AGENTS.md:48-50` |

Additional repository-root rules that bound Phase 01 (`PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`):

- No additional technology without a written proposal + explicit owner approval: "Any additional technology requires a written proposal (reason, alternatives, security implications, operational cost) and explicit owner approval." `[VERIFIED: PROJECT.md:51]` (also `ROADMAP.md:32` security gate).
- Locked decisions D1–D10 must be preserved unchanged `[VERIFIED: DECISIONS.md:9-18]`. Verbatim values:
  - D1: "Project name is MOTIF; local directory `MOTIF`; public GitHub repository `MOTIF` at https://github.com/Sujoy-004/MOTIF. No rename without explicit owner approval."
  - D2: "Application stack is exclusively HTML5 + React + React Three Fiber + Three.js. No other engine/framework (Unity, Unreal, Godot, Babylon.js, Phaser, PlayCanvas all excluded)."
  - D3: "Browser-only delivery; no desktop client. No backend/database/cloud/physics/service approved. Additional technology requires proposal + approval."
  - D4: "Five worlds, released sequentially: Emergence → Spatial → Environment → Topology → Control. One cohesive platform/repo. World 01 priority until its gates pass."
  - D5: "Open-source project; reviewed contributions only (no unrestricted write access)."
  - D6: "Human owner retains final authority over product, architecture, dependencies, security policy, deployment, releases, governance. Agents escalate significant decisions; connected GitHub auth is capability, not standing authorization."
  - D7: "Honesty rules: never claim tests passed without running them, deployments without verifying, or audits complete while areas remain unaudited. Report status as completed / partial / blocked / not started / requires approval."
  - D8: "Security is continuous (dependencies, supply chain, secrets, XSS/injection, CSP, CI/GitHub permissions, provenance, privacy). Never commit secrets."
  - D9: "MOTIF is licensed under the MIT License; owner approval recorded 2026-12-19."
  - D10: "Public GitHub repository created at https://github.com/Sujoy-004/MOTIF; initial commit 29a6b2b published on 2026-12-19."
- Five gates that apply to every world `[VERIFIED: ROADMAP.md:29-33]`:
  1. "**Design gate** — mechanic survives prior-art/originality research (see PROJECT.md § Originality); scope small and understandable."
  2. "**Implementation gate** — only the approved stack (HTML5/React/React Three Fiber/Three.js); no unauthorized dependencies."
  3. "**Testing gate** — automated validation actually run; desktop *and* mobile browser compatibility checked on real devices/browsers before any compatibility claim."
  4. "**Security gate** — dependency/supply-chain review, no secrets in repo, CSP/XSS/injection considered, minimal CI permissions. Security is continuous, not a final phase."
  5. "**Release gate** — owner authorization; identifiable source commit; production deployment only from reviewed code (never from arbitrary unreviewed contributions); rollback path known."
- "Worlds 02–05 are **not designed or implemented** until World 01 passes its gates" `[VERIFIED: PROJECT.md:25]`.
- Originality: "Never claim a mechanic is unprecedented without evidence. Before approving a major mechanic: research existing browser/indie/game-jam/research/open-source implementations, identify overlaps, distinguish established mechanics from genuinely new combinations, document evidence and uncertainty." `[VERIFIED: PROJECT.md:55]`.
- Authority: "The project owner retains final authority over product direction, gameplay decisions, technology/architecture changes, major dependencies, security policy, deployments, releases and repository governance. Agents and contributors propose; the owner approves." `[VERIFIED: PROJECT.md:64]`.

`ENVIRONMENT.md` is an environment record, not an approval of build tooling (`[VERIFIED: DECISIONS.md:31]` unresolved item; `[VERIFIED: .planning/INGEST-CONFLICTS.md:21-23]`). Phase 1 must not create `package.json`, install packages, or scaffold.

<phase_requirements>
## Phase Requirements

| ID | Description (from `.planning/REQUIREMENTS.md`) | Research Support |
|----|-------------|------------------|
| REQ-originality-prior-art | "Concept-level differentiation matters more than visuals/branding. Never claim a mechanic is unprecedented without evidence. Before approving a major mechanic: research existing browser/indie/game-jam/research/open-source implementations, identify overlaps, distinguish established mechanics from genuinely new combinations, document evidence and uncertainty. Prior-art leads include Artificial Life Lab and Tidepool; do not blindly copy their mechanics." Acceptance: "A major mechanic is approved only after prior-art research documents existing implementations, overlaps, evidence and uncertainty." `[VERIFIED: .planning/REQUIREMENTS.md:23]` | D-03 evidence tiers + D-05 corrections are verified against primary metadata (Crossref, GitHub API, Wayback, itch.io). Concrete artifact template and required sections in Architecture Patterns §Pattern 2; D-05 correction ledger in Code Examples §3; hands-on review protocol in §Architecture Patterns §Pattern 5; banned-claim checks in Validation Architecture. |
| REQ-owner-authority | "The project owner retains final authority over product direction, gameplay decisions, technology/architecture changes, major dependencies, security policy, deployments, releases and repository governance. Agents and contributors propose; the owner approves. Connected GitHub authentication is permission capability, not standing authorization — external/irreversible operations need explicit authorization per task." `[VERIFIED: .planning/REQUIREMENTS.md:25]` | Owner approval record with per-item approved/unapproved statuses and explicit sign-off (Architecture Patterns §Pattern 1; Code Examples §6); authority register for decisions/external actions requiring explicit owner authorization; root-doc baseline hash check and no-commit rule in Validation Architecture. |

</phase_requirements>

## Summary

Phase 1 is a **document-production and owner-approval phase**, not an implementation phase. It must produce (a) a complete World 01 EMERGENCE design specification in a `PROPOSED — NOT APPROVED` state, (b) acceptance gates covering implementation, testing, security and release, (c) a corrected, tiered prior-art/originality assessment including mandatory hands-on review evidence for Tidepool and hunar4321's Particle Life demo (or an explicit recorded limitation), and (d) an explicit owner approval record that marks every provisional item approved or unapproved and lists out-of-approval decisions/external actions as requiring explicit owner authorization. Nothing in Phase 1 may create application code, scaffold a project, install dependencies, modify `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md` or `AGENTS.md`, or commit/push without explicit owner authorization.

This research re-verified the D-05 corrections directly from primary sources on 2026-12-19: Crossref confirms DOI `10.1145/3681756.3697898` is Shiung & Hou, *"A Sentient Space Using Light Sensing with Particle Life"*, SIGGRAPH Asia 2024 Posters, pp. 1–2, and its abstract describes an interactive light-sensing projection system using Particle Life algorithms (not the origin/definition paper for the N×N model); Crossref confirms Couzin et al. 2005 is *Nature* 433(7025):513–516, DOI `10.1038/nature03236`; Crossref confirms Vicsek et al. 1995 *Phys. Rev. Lett.* 75:1226–1229, DOI `10.1103/PhysRevLett.75.1226`; the GitHub API confirms `hunar4321/particle-life` is MIT, created 2022-08-10, 3,386 stars / 345 forks at fetch, with 2D and 3D browser demo links in the README. The Tidepool itch.io store page was fetched and shows the stated seeded-determinism and fork/drift claims, plus a "world is its URL" sharing behaviour and an AI-assistance disclosure; those remain **store-page claims, not hands-on tested behaviour**. Web search is unavailable in this environment (tool returned HTTP 402), so prior-art discovery is limited to direct primary/official-page fetches; absence of a web-search hit is **not** evidence of absence and the assessment must say so.

**Primary recommendation:** Plan Phase 1 as five sequential artifact waves ending in a hard owner sign-off gate: (1) D-05 research-record corrections + prior-art assessment; (2) hands-on review log (Tidepool + hunar4321 3D demo) or recorded limitation; (3) World 01 design specification with world-owner tags and evidence-based acceptance criteria; (4) acceptance gates + traceability matrix + owner approval record; (5) deterministic documentation-validation checks and a final verification report. Treat the approval record — not the validator — as the authority that moves the spec from `PROPOSED` to `APPROVED`.

## Architectural Responsibility Map

Phase 1 is document-governance work, so the "tiers" below are **authority tiers** (who may write/approve what) rather than browser/server tiers. The planner should use this to assign tasks and to reject tasks that write to the wrong tier.

| Capability | Primary Tier | Secondary Tier | Rationale / Constraint |
|------------|-------------|----------------|------------------------|
| Product identity, decisions D1–D10, release sequence/gates | Repository-root authoritative docs (`PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md`) — **owner-owned, read-only in Phase 1** | — | Root docs win on product/decision questions; Phase 1 must not modify them `[VERIFIED: 01-CONTEXT.md:11; PROJECT.md:3; AGENTS.md:16]`. |
| World 01 design specification (proposed) | New Phase 1 design artifact set, recommended `docs/world-01-emergence/` | `.planning/phases/01-.../` links to it | Durable product artifact consumed by Phases 2–5; `.planning/phases/` may be archived at milestone close, so the canonical spec should not live only there. |
| Prior-art/originality assessment and D-05 corrections | `research/emergence/` corpus + the design package's `PRIOR-ART-ORIGINALITY-ASSESSMENT.md` | Phase 1 evidence ledger | D-05 explicitly requires correcting the research/prior-art record before design-spec approval `[VERIFIED: 01-CONTEXT.md:29]`. |
| Hands-on review evidence | Design package `HANDS-ON-REVIEW-LOG.md` (observation log) | Owner sign-off | D-04 makes hands-on review mandatory before final approval; source-page verification must not be labelled hands-on `[VERIFIED: 01-CONTEXT.md:28]`. |
| Acceptance criteria and gates (implementation/testing/security/release) | Design package `ACCEPTANCE-GATES.md` | Root `ROADMAP.md` § Gates (read-only reference) | D-16 requires condition/input + observable outcome + validation method for every criterion; numeric thresholds only with evidence or open TBD `[VERIFIED: 01-CONTEXT.md:44]`. |
| Owner approval / rejection of each provisional item | **Owner only** — `OWNER-APPROVAL-RECORD.md` signed entries | — | REQ-owner-authority; "Agents and contributors propose; the owner approves" `[VERIFIED: PROJECT.md:64]`. |
| External actions (commits/pushes, installs, deployments, service calls) | **Owner explicit per-task authorization** | Agents execute only when authorized | `AGENTS.md:16`; `REQUIREMENTS.md:25`; `planning.commit_docs` is `false` `[VERIFIED: .planning/config.json:5-7]`. |
| Deterministic doc validation | Phase folder check script (`checks/validate-phase1.mjs`, no dependencies) | Human review gate | Automation verifies presence/traceability/banned claims; it does **not** replace owner sign-off. |
| Application code, scaffolding, dependencies, build tooling | **Out of scope — later phases / requires owner approval** | — | No implementation before approval `[VERIFIED: 01-CONTEXT.md:11; ROADMAP.md:22; DECISIONS.md:31]`. |
| Worlds 02–05 design/implementation | **Out of scope** | — | D4; Worlds 02–05 are research directions only `[VERIFIED: PROJECT.md:25; DECISIONS.md:12]`. |

## Standard Stack

**Not applicable — Phase 1 installs and builds nothing.** There is no package manager manifest in the repository and none may be created in Phase 1: Phase 1 is a design/documentation phase under a strict no-implementation boundary (`[VERIFIED: 01-CONTEXT.md:78]`: "No application source code exists yet; Phase 1 is design and originality work under the no-implementation boundary."). The approved application stack (HTML5 + React + React Three Fiber + Three.js) is a downstream constraint, not a Phase 1 build target.

The only tools Phase 1 needs are already present locally and verified in `ENVIRONMENT.md` (do not re-audit or re-download):

| Tool | Verified version (from `ENVIRONMENT.md`) | Phase 1 use |
|------|------------------------------------------|-------------|
| Node.js | v26.14.0 (v26 "Lithium" LTS) `[VERIFIED: ENVIRONMENT.md:24]` | Run a dependency-free doc-validation script (built-in `node:test` works; probed this session: v26.14.0) |
| npm | 11.21.3 `[VERIFIED: ENVIRONMENT.md:25]` | **Not used** — no package installs |
| Git | 2.56.1.windows.1 `[VERIFIED: ENVIRONMENT.md:149]` | Status/diff inspection only (no commit/push without authorization) |
| PowerShell | 5.1.26100.9444 (probed this session) | Shell commands; use `npm.cmd`/`npx.cmd` if ever needed (not in Phase 1) |
| ripgrep | 16.0.0 (probed at `C:\Users\KIIT\.cache\opencode\bin\ripgrep\...`) | Fast scan for banned claims / traceability IDs (optional; script can do it in Node) |
| Playwright browser builds | `chromium-1259`, `firefox-1586`, `webkit-2405` under `%LOCALAPPDATA%\ms-playwright` `[VERIFIED: ENVIRONMENT.md:72-79]` | Optional only if an authorized hands-on browser session is used for D-04; package itself lives in the cache workspace, not the repo |

**Version verification:** None performed or required — no package was added, upgraded, or recommended for install. Do not add one. If a later task believes it needs a package, that is a written proposal + owner approval event, not a Phase 1 default.

**Installation:**
```text
(none — Phase 1 does not install anything)
```

## Package Legitimacy Audit

**Not applicable — Phase 1 installs no external packages.** No `package.json`, lockfile, or `node_modules` exists or may be created. The Package Legitimacy Gate applies only to phases that install external packages.

If a plan later proposes installing anything (even a documentation linter or test runner), it must first (a) be justified as necessary, (b) pass `gsd_run query package-legitimacy check`, (c) be recorded as needing owner approval because build tooling is an unresolved owner decision `[VERIFIED: DECISIONS.md:31]`. The default Phase 1 recommendation is zero new dependencies: a ~100-line Node ESM check script uses only built-ins.

## Architecture Patterns

### System Architecture / Document Flow Diagram

```text
 Repository-root authority (READ-ONLY in Phase 1)
   PROJECT.md · DECISIONS.md · ROADMAP.md · AGENTS.md · locked D1–D10
        │ constraints & gate definitions
        ▼
 Inputs ─────────────────────────────────────────────────────────────┐
   01-CONTEXT.md (D-01..D-17)                                       │
   research/emergence/*.md (existing evidence, needs D-05 errata)    │
   Primary-source verification (Crossref, GitHub API, Wayback,     │
   itch.io page, MDN, W3C, etc.)                                    │
        │                                                          │
        ▼                                                          │
 [A] D-05 corrections / errata  ──────────────────────────────┐     │
 [B] PRIOR-ART-ORIGINALITY-ASSESSMENT (D-03 tiers)              │    │
 [C] HANDS-ON-REVIEW-LOG (D-04) ──► complete? ── no ──► limitation record + owner waiver decision
        │                              │ yes                      │
        ▼                              ▼                          │
 [D] DESIGN-SPEC.md (Status: PROPOSED — NOT APPROVED)             │
     + ACCEPTANCE-GATES.md (impl/testing/security/release)        │
     + world-owner tags + D-01..D-17 adoption ledger              │
        │                                                         │
        ▼                                                         │
 [E] Deterministic checks (presence, traceability, banned claims,  │
     thresholds, ownership tags, root-doc hash unchanged) ──fail──► revise
        │ pass
        ▼
 [F] OWNER REVIEW & SIGN-OFF (human gate, checkboxes)             │
        ├─ changes requested ──► back to [A]–[D]
        ├─ items left UNAPPROVED ──► remain provisional, outside requirements
        └─ APPROVED (signed record) ──► Phase 2 may begin
```

### Recommended Project Structure

```text
docs/
└── world-01-emergence/                     # durable, canonical Phase 1 design package
    ├── DESIGN-SPEC.md                      # PROPOSED → APPROVED (status banner, owner sign-off ref)
    ├── ACCEPTANCE-GATES.md                 # implementation / testing / security / release gates
    ├── PRIOR-ART-ORIGINALITY-ASSESSMENT.md # within doc: evidence tables, D-05 corrections, uncertainty, differentiation
    ├── HANDS-ON-REVIEW-LOG.md              # Tidepool + hunar4321 review protocol, observations, limitations
    └── OWNER-APPROVAL-RECORD.md            # per-item approved/unapproved, sign-off, authority register
research/
└── emergence/
    └── VERIFICATION-CORRECTIONS-2026-12-19.md   # consolidated D-05 errata (links to dated inline corrections)
.planning/
└── phases/
    └── 01-world-01-design-originality-approval/
        ├── 01-CONTEXT.md
        ├── 01-RESEARCH.md
        ├── 01-PLAN.md
        ├── 01-VALIDATION-REPORT.md         # results of the deterministic checks (never substitute for sign-off)
        └── checks/
            └── validate-phase1.mjs         # dependency-free Node check script
```

Notes on locations:
- Recommended durable location `docs/world-01-emergence/` is a **new directory** — creating documentation is not application scaffolding. If the owner prefers no new top-level folder, `research/emergence/` is the fallback; do not bury the canonical approved spec only under `.planning/phases/` because GSD `gsd-cleanup` archives accumulated phase directories after milestones.
- `VERIFICATION-CORRECTIONS-2026-12-19.md` records the D-05 errata. Prefer **append-only dated correction blocks** in the four existing research files plus the consolidated errata file, rather than silent rewrites that erase the audit trail. (Whether editing `research/emergence/*.md` is acceptable in Phase 1 is an open question — see Open Questions Q5, assumption A4.)

### Pattern 1: Approval-Gated Specification Artifact

**What:** Every design/approval artifact carries an explicit machine-checkable status block. The spec cannot claim `APPROVED` until a separate owner-owned approval record exists and is signed. States: `DRAFT` → `PROPOSED — NOT APPROVED` → `APPROVED` (or `RETURNED FOR CHANGES`).

**When to use:** On all five Phase 1 artifacts; especially `DESIGN-SPEC.md`.

**Example:**
```markdown
---
artifact: world-01-design-spec
version: 1
status: PROPOSED — NOT APPROVED    # allowed: DRAFT | PROPOSED — NOT APPROVED | APPROVED
approval_record: ./OWNER-APPROVAL-RECORD.md   # must be signed before status: APPROVED
derived_from: 01-CONTEXT.md D-01..D17
authority: repository-root PROJECT.md, DECISIONS.md, ROADMAP.md, AGENTS.md (unchanged)
---
```
Rules: no task may flip `status` to `APPROVED` without a dated owner entry in `OWNER-APPROVAL-RECORD.md`; unapproved items remain spelled out as provisional and out of requirements.

### Pattern 2: Claim-Provenance Ledger (D-03 three tiers)

**What:** Every prior-art claim is recorded with an evidence tier, source, and observation date. Only `Verified` can support approval of a major mechanic; `Reported` may only generate research questions; `Unverified` is a lead only.

**When to use:** Throughout `PRIOR-ART-ORIGINALITY-ASSESSMENT.md` and any claim in `DESIGN-SPEC.md` about existing systems.

**Required row fields:** `Claim ID | Claim (what existing system does) | Source (URL/DOI/API) | Observed on (date) | Tier (Verified/Reported/Unverified) | How observed (fetched page/API/playtest) | Overlap with W01 | Limitation/difference | Used for approval? (yes/no)`.

**Example:**
```markdown
| PA-07 | Store page states Tidepool "same seed grows the same world, step for step, every time" and describes `F` to fork with one cell changed and a drift counter. | https://mchiver.itch.io/tidepool | 2026-12-19 | Verified (store page only) | Direct page fetch | Seeded determinism + fork-and-compare overlap | Behaviour not independently play-tested; 2D-ish ecosystem; sharing via URL exists | No — supports research questions until D-04 review completes |
```
A short "Verification methods" legend must distinguish: API metadata lookup; source-page fetch; hands-on observation (with browser/device/date); reported/unverified.

### Pattern 3: Traceability Matrices

**What:** Every requirement, decision and gate maps to a design-spec section and an acceptance criterion ID; if any row cannot be mapped, it is explicitly marked `TBD — owner approval required` rather than omitted. Two matrices live in `DESIGN-SPEC.md` / `ACCEPTANCE-GATES.md`:
1. `D-01..D-17 → spec section(s) → criterion IDs → approval status`.
2. `REQ-originality-prior-art, REQ-owner-authority, Phase 1 success criteria 1–4 → evidence/artifact → validation check`.

**When to use:** Required for the Phase 1 success criteria and requirement IDs; distributes into Phases 2–5.

**Example row:**
```markdown
| D-12 | Reproducibility contract (same build/browser/device) | §9; AC-REPRO-1 | PROPOSED (awaiting owner) |
| REQ-originality-prior-art | Prior-art assessment + hands-on log + ban scan | validate:pa-* | PENDING owner sign-off |
```

### Pattern 4: Append-Only Evidence Corrections (D-05 errata)

**What:** Corrections to the research record are recorded as new dated entries: `original statement → corrected statement → evidence → date → affected files`. Original text is not silently overwritten (optionally add a dated inline pointer in the original file).

**When to use:** The seven D-05 corrections and any further verification discoveries.

### Pattern 5: Hands-On Review Log with Source/Test Separation

**What:** A protocol and log that treats hands-on review as a separate evidence class from source-page reading. Each entry records environment (date/time, OS/device, browser + version, viewport, network state), exact URL, action performed, expected/claim under test, observed result, evidence (screenshot/console/network log path or notes), verdict (`Observed as claimed` / `Observed different` / `Could not verify — reason`), and reviewer. A summary table must classify each store/README claim as **Store/README claim (not tested)** vs **Hands-on observation (date)**.

**Mandatory subjects (D-04):**
- Tidepool `https://mchiver.itch.io/tidepool` — store page claims to test where feasible: seeded determinism ("same seed grows the same world, step for step, every time"), `F` fork opens copy with one changed cell and shows a drift counter, click-to-drop items with keys 1–7, per-seed worlds, URL-as-seed/URL sharing (store page says "A world is its URL, so any fork can be bookmarked or sent to someone" — read on 2026-12-19). Note the page's disclosure: "The simulation code, the page and its text were written by Claude (Anthropic), planned and reviewed with a human. The world itself is not generated by AI: it grows from a seed by fixed rules." (page fetch 2026-12-19).
- hunar4321 Particle Life 3D demo `https://hunar4321.github.io/particle-life/particle_life_3d.html` (2D demo `.../particle_life.html`; repo `https://github.com/hunar4321/particle-life`; README fetched 2026-12-19 lists both demo links, states the project was inspired by Jeffrey Ventrella's Clusters, says the core is "less than a page", and lists a TODO for save/load). Test: does the page load and render? Is there a visible rule matrix/parameter control? Is it a simulation demo without structured goals/challenges? Any visible particle count/performance readout? Does interaction/randomization work?

**When to use:** Before final design-spec approval. If the external pages are unreachable or cannot be interacted with, the log records `NOT COMPLETED — limitation` with the reason, and the approval record must show an explicit owner decision on whether to accept the limitation; unverified behaviours must not be written as tested evidence.

### Pattern 6: Deterministic Doc Validation + Human Gate

**What:** A dependency-free script (`checks/validate-phase1.mjs`) checks structural properties (presence, status, IDs, tags, banned-claim candidates, numeric-threshold candidates, source provenance completeness, root-doc hash unchanged, no app files created). It emits a PASS/FAIL report. Human owner sign-off remains the only path to `APPROVED`.

**When to use:** After every artifact change and as the Phase 1 phase-gate check.

### Anti-Patterns to Avoid

- **Editing root authority docs to "record" Phase 1 decisions.** `PROJECT.md`/`DECISIONS.md`/`ROADMAP.md`/`AGENTS.md` are unchanged; approval is recorded in `OWNER-APPROVAL-RECORD.md`. Any future change to root docs is a separate, owner-authorized task.
- **Treating CONTEXT.md decisions as approval of the design.** D-17 is explicit; the spec starts `PROPOSED — NOT APPROVED`.
- **Burying the canonical spec in `.planning/phases/`.** GSD can archive phase folders; a durable `docs/` path keeps the approved spec findable by Phases 2–5 and contributors.
- **Silently rewriting the research corpus.** Erase-free errata preserve provenance (D-03/D-05).
- **Locking deferred implementation choices** (PRNG, timestep size, tie-breaking, storage engine/format). State them as "implementation decisions deferred" — do not recommend a specific value as if approved.
- **Inventing numeric thresholds** to make criteria look measurable. Use explicit `TBD — owner approval required` with a proposed validation method.
- **Showing only the happy path of the evidence.** Include limitations, access failures, and uncertainty in the prior-art assessment.
- **Counting a green validator as approval.** The validator cannot sign for the owner (REQ-owner-authority).

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---|---|---|---|
| Originality evidence grading | A new ad-hoc "novelty score" or informal claim list | The owner-approved **D-03 three-tier policy** (Verified / Reported / Unverified) and the register's ban list (`research/emergence/PRIOR_ART_REGISTER.md`, `01-CONTEXT.md:27`) | Consistent with owner decision; auditable; prevents "first/unique" language. |
| Accessibility criteria for object-kind encoding | A custom accessibility checklist | **WCAG 2.2 SC 1.4.1 Use of Color** (color not the only visual means; additional visual cue required) and **SC 2.3.1 Three Flashes or Below Threshold** for photosensitivity review `[CITED: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html; https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html]` | Recognized standard directly covers D-08's "never encode kind identity by colour alone" and the research caution on strobe-like swarm behaviour. |
| Fixed-timestep/determinism semantics | A new simulation loop or PRNG design | Cite **Gaffer On Games, "Fix Your Timestep!"** (fixed `dt` + accumulator, simulation decoupled from render; interpolate for rendering) as the reference concept only `[CITED: https://gafferongames.com/post/fix_your_timestep/]` | D-12 defines the product contract; implementation choices (PRNG, timestep, tie-breaking) are explicitly deferred. The article notes "exact reproducibility from one run to the next given the same inputs" requires a fully fixed delta time — useful rationale for the replay contract, not a locked design. |
| Browser storage quota/eviction behaviour | Guessed storage limits or "localStorage never evicted" assumptions | **MDN "Storage quotas and eviction criteria"**: Web Storage (localStorage/sessionStorage) limited to ~5 MiB each per origin (10 MiB total), throws `QuotaExceededError`; best-effort data can be evicted under storage pressure (LRU); IndexedDB/Cache/OPFS share a per-origin quota; private browsing deletes data on close `[CITED: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria]` | Grounds the spec's "local-only persistence with quota/error handling as an implementation decision" and prevents invented capacity numbers. Do **not** choose localStorage vs IndexedDB in Phase 1 (D-13 deferred). |
| Owner approval workflow | Agent self-approval, a majority vote, or a green CI check | **Explicit owner sign-off record** (`OWNER-APPROVAL-RECORD.md`) with dated per-item statuses | REQ-owner-authority; `PROJECT.md:64`; `AGENTS.md:16`. |
| Traceability | Memory / chat notes | Traceability matrices inside the design package (Pattern 3) | Phase 1 success criteria; downstream Phases 2–5 consume it. |
| Document validation | A test framework or npm install | Dependency-free Node script using built-ins (`node:fs`, `node:path`, maybe `node:test`) | Avoids package install/approval in a no-implementation phase. |

**Key insight:** This phase's risk is not coding difficulty — it is **claim inflation** (treating provisional research, store-page claims, or remembered citations as verified facts) and **authority leakage** (agents deciding what only the owner may approve). Reuse the existing evidence policy, accepted standards, and explicit sign-off rather than inventing new mechanisms.

## Common Pitfalls

### Pitfall 1: Treating C5+C2 or the provisional feature package as approved
**What goes wrong:** The design spec or plan says "World 01 uses C5+C2..." as decided fact, and downstream phases start.
**Why it happens:** D-01..D-16 are labelled "Implementation Decisions" in CONTEXT.md and are easy to misread as the approved design.
**How to avoid:** Start every artifact with `Status: PROPOSED — NOT APPROVED`; keep `D-17` visible; record D-01..D-16 as *proposed adoptions* in the owner approval ledger; require signed owner entries before Phase 2.
**Warning signs:** Spec lacks an approval-status banner; plan tasks say "implement C5+C2"; no `OWNER-APPROVAL-RECORD.md`; status flips without a dated owner line.

### Pitfall 2: Repeating corrected/superseded research citations
**What goes wrong:** The spec cites the Particle Life DOI as the origin paper, prints a PNAS DOI for Couzin, or cites Sebastian Lague as evidence.
**Why it happens:** The original `EMERGENCE_RESEARCH.md` / `PRIOR_ART_REGISTER.md` / `RESEARCH_SOURCES.md` text still has the old wording until D-05 errata are applied.
**How to avoid:** Apply the D-05 correction ledger (Code Examples §3) before drafting the spec; add a validation check that the corrected strings are present and the old wrong claims are gone; when in doubt, re-fetch the primary metadata.
**Warning signs:** grep hits for "PNAS", "10.1145/3681756.3697898" described as "definition", "Lague" listed as evidence, "Artificial Life Lab" described as a browser game.

### Pitfall 3: "Unprecedented/first/unique" claims and absence-of-evidence reasoning
**What goes wrong:** Marketing-style phrasing slips in; or the team argues "we couldn't find anything like this, so it's novel."
**Why it happens:** Web search is unavailable in this environment (observed HTTP 402 on 2026-12-19), and it is tempting to convert that failure into a negative finding. Also the ban list itself contains the forbidden phrases, so naive grep trips on the ban statement.
**How to avoid:** Use only combinatorial differentiation statements; explicitly state the search limitations and that a missing hit is not evidence of absence; scan only non-ban/non-quoted prose, or flag hits for human review; keep a `Banned claims / NOT claimed` section for the phrases that must never appear as assertions.
**Warning signs:** Words like "first", "only", "no other game", "unprecedented", "revolutionary" outside explicit refutations; prior-art uncertainty not stated.

### Pitfall 4: Passing off store-page or source-page claims as hands-on tested behaviour
**What goes wrong:** The prior-art assessment says Tidepool's determinism and fork/drift were "verified" without anyone actually playing it; or treats a README as behavioural proof.
**Why it happens:** The store page is detailed and persuasive; source-page verification is quick; hands-on takes actual browser time.
**How to avoid:** Two separate columns/rows: `Source-page verification (date)` vs `Hands-on observation (date, browser, device)`. The hands-on protocol requires recorded environment, actions, observations and evidence. If not performed, write `NOT COMPLETED — limitation` and leave the behavioural claim as `Reported (store page)`.
**Warning signs:** "Verified" tier used for behaviour without a hands-on log entry; no browser/version recorded; claim paraphrase contradicts the page text.

### Pitfall 5: Inventing numeric thresholds
**What goes wrong:** Criteria like "at least 60 fps on mobile", "population stays above 50% for 30 seconds", or "loads in <2 s" appear as if established.
**Why it happens:** Numbers feel rigorous; reviewers ask for measurable criteria.
**How to avoid:** D-16 requires condition/input, observable outcome, validation method; numbers only where research/prototype evidence exists, otherwise `TBD — owner approval required` with the proposed measurement method and owner decision point. Never import a number from an unverified source (e.g., no agent-count/mobile performance claims — `research/emergence/EMERGENCE_RESEARCH.md:118-119`).
**Warning signs:** Digits/units in criteria without an evidence link or TBD marker; "runs well on mobile" (explicitly banned).

### Pitfall 6: Prematurely locking deferred implementation choices
**What goes wrong:** The spec prescribes a PRNG algorithm, a fixed timestep (e.g. 1/60), tie-breaking rule, storage engine, or snapshot format.
**Why it happens:** Writing a "complete" spec invites over-specification.
**How to avoid:** Keep a "Deferred implementation decisions (not decided here)" section listing exactly the items in `01-CONTEXT.md:105` and `01-CONTEXT.md:40-41`. The spec fixes the *contract* (determinism scope, save/name/reopen/delete, local-only) and leaves mechanisms open.
**Warning signs:** Spec names a PRNG/library/storage API or a numeric tick rate as decided; D-12/D-13 contradiction.

### Pitfall 7: Scope creep into excluded features/worlds
**What goes wrong:** Sharing/export or telemetry gets added "because Tidepool has URL sharing"; terrain/pressure tools or recovery challenges creep into W01; W02–W05 mechanics appear; challenges balloon beyond the provisional 3–5 range.
**Why it happens:** Prior-art features are useful and interesting; research documents mention later-world ideas.
**How to avoid:** World-owner tag on every mechanic/criterion (W01–W05); W02–W05 tags must be marked excluded/not designed; enforce D-07 (resilience/stability/recovery excluded) and D-14 (sharing/telemetry/cloud out); validation check for excluded-keyword sections and owner tags.
**Warning signs:** "share link", "export", "analytics", "terrain", "shock", "recovery" outside an explicit exclusions list; a criterion lacks an owner tag.

### Pitfall 8: Modifying authoritative root documents or starting implementation
**What goes wrong:** Someone adds the approval to `DECISIONS.md`, edits `PROJECT.md` modes, or creates `package.json` / `src/` "to test an idea".
**Why it happens:** Root docs are the natural place to record decisions; scaffolding feels harmless.
**How to avoid:** Phase 1 tasks may create/edit only `docs/world-01-emergence/**`, `research/emergence/**` (errata only), and `.planning/phases/01-.../**`. Snapshot root doc SHA-256 hashes at Phase 1 start and verify unchanged at end; assert no `package.json`, lockfile, `node_modules`, or app source directory was created; validator fails on these.
**Warning signs:** `git diff` shows `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, or `AGENTS.md` changed during Phase 1; new code files.

### Pitfall 9: Committing/pushing without explicit owner authorization (and entangling pre-existing changes)
**What goes wrong:** The executor commits to satisfy GSD workflow defaults, or sweeps the already-modified root files into a commit.
**Why it happens:** `planning.commit_docs` is `false` `[VERIFIED: .planning/config.json:5-7]`, and GitHub auth is connected; the worktree already shows uncommitted modifications (`AGENTS.md`, `DECISIONS.md`, `HANDOVER.md`, `STATE.md` modified; `.planning/`, `.gsd-ingest-manifest.yaml` untracked — observed via `git status` 2026-12-19).
**How to avoid:** Default to **no commit/push**; if any commit is desired, record an explicit owner authorization first. If authorized, stage only the Phase 1 artifacts and never the unrelated pre-existing changes; do not revert them either.
**Warning signs:** `git log` new commit without an authorization record; commit includes root-doc diffs the agent didn't author.

### Pitfall 10: Skipping or downgrading the D-04 hands-on gate
**What goes wrong:** The plan treats D-04 as optional or substitutes a source-page fetch for play-testing, or claims hands-on done from memory.
**Why it happens:** External sites may be unreachable; the definition of "hands-on" is fuzzy.
**How to avoid:** Put D-04 in the plan as its own task with a dated observation log; define the protocol; if it cannot be done, record the limitation and require the owner to explicitly accept it or withhold final approval. Never label a page fetch as play-tested.
**Warning signs:** `HANDS-ON-REVIEW-LOG.md` absent; "observed via page text" counted as hands-on; no limitation entry when skipped.

### Pitfall 11: Not marking unapproved items as outside requirements
**What goes wrong:** The approval record lists approvals only; rejected/provisional items silently remain in the spec as requirements, or vanish without a status.
**Why it happens:** Approval recorded as a blanket yes; no per-item table.
**How to avoid:** The ledger enumerates **every** provisional item from D-01..D-16 (core direction, modes, resilience theme, ~3 kinds cap, rule authoring, discovery retention, determinism scope, local persistence, privacy boundary, world ownership, acceptance criteria, first-release shape, deferred ideas) with `Approved | Unapproved | Deferred | Conditional (conditions)`, owner/date/notes. Unapproved items are copied into an "Outside requirements / provisional only" list in the spec.
**Warning signs:** Ledger missing items; `Approved` without reasoning; spec still specifies unapproved items as requirements.

### Pitfall 12: Misreporting test/validation status; validator-as-approval
**What goes wrong:** A doc check that was not run is reported green; or a passing linter is treated as owner approval.
**Why it happens:** GSD checklists encourage status summaries; automation feels authoritative.
**How to avoid:** Record validator output verbatim in `01-VALIDATION-REPORT.md` with command, timestamp, exit code; report not-run as `not started`; keep owner sign-off as a separate mandatory field. Follow D7 honesty rules.
**Warning signs:** "All checks pass" with no command/output; approval date without owner entry.

### Pitfall 13: Losing the approved specification after milestone cleanup
**What goes wrong:** The only copy of the design spec lives in `.planning/phases/01-.../` and is archived/deleted later.
**Why it happens:** GSD phase workflow stores artifacts there by default.
**How to avoid:** Canonical durable path under `docs/world-01-emergence/` (or `research/emergence/`), with the phase folder linking to it.
**Warning signs:** No reference to the spec from Phases 2–5 planning docs; spec path only under `.planning/`.

### Pitfall 14: Missing or weak traceability
**What goes wrong:** Some of D-01..D-17, REQ-originality-prior-art, REQ-owner-authority, gate types (implementation, testing, security, release), or Phase 1 success criteria 1–4 are not addressed.
**Why it happens:** Documents grow organically; nobody runs a coverage check.
**How to avoid:** Build the traceability matrices first; validator enumerates required IDs and fails if absent.
**Warning signs:** Missing D-ID in spec; gate section without all four gate categories; requirement not mapped.

### Pitfall 15: Letting provisional root-document wording override D-07/D-11
**What goes wrong:** Because `PROJECT.md:31-38` still mentions "Challenges (B) — ... recovery from disturbance" and a resilience hypothesis, the spec reintroduces them.
**Why it happens:** Root `PROJECT.md` is authoritative on product identity and was written pre-research.
**How to avoid:** Treat that section as explicitly provisional ("provisional, not approved requirements" `[VERIFIED: PROJECT.md:36]`); the design spec follows the owner's later discussion outcomes (D-07 excludes resilience/recovery from W01 first release; D-11 defines the recommended first-release package). Record the supersession in the spec and let the owner decide later whether to mirror it in root docs. Do not edit `PROJECT.md` in Phase 1.
**Warning signs:** Recovery/disturbance challenge in the proposed first release; resilience as a theme/marketing claim.

## Code Examples

> These examples are document skeletons and a check-script outline for the Phase 1 deliverables. They are not application code and add no dependencies.

### 1. Design specification skeleton (with mandatory section checklist)

```markdown
---
artifact: world-01-design-spec
version: 1
date: 2026-12-19
status: PROPOSED — NOT APPROVED
owner_approval_record: ./OWNER-APPROVAL-RECORD.md
authority: >
  Root PROJECT.md, DECISIONS.md, ROADMAP.md, AGENTS.md and locked D1–D10
  remain authoritative and unchanged. This spec is proposed only.
---

# World 01 EMERGENCE — Design Specification (Proposed)

## 0. Document control & approval status
- Status: PROPOSED — NOT APPROVED. Approval requires a dated owner entry in OWNER-APPROVAL-RECORD.md.
- Evidence base: PRIOR-ART-ORIGINALITY-ASSESSMENT.md, HANDS-ON-REVIEW-LOG.md, research/emergence/* + errata.
- Authority note: repository-root documents remain authoritative; this document does not override them.

## 1. Product intent and core fantasy (World 01 only)
## 2. Scope, non-goals and exclusions
   (resilience/stability/recovery theme excluded; W02–W05 excluded; terrain/environmental-control
    toolbox excluded; multiplayer/accounts/cloud excluded; sharing/export excluded)
## 3. World-ownership register (mechanics and criteria carry W01–W05 owner tags)
## 4. Proposed adoption ledger for D-01..D-17 and provisional research items
   (per-item status: proposed / approved-by-owner(date) / unapproved / deferred)
## 5. Simulation design contract
   5.1 Environment (one 3D environment)
   5.2 Object kinds (~3 provisional cap; redundant shape/motion/texture; never colour alone)
   5.3 Relationship-matrix rules + placement verbs (small legible rule set)
   5.4 Simulation loop contract (real-time fixed-step) — implementation algorithms deferred
   5.5 Run / pause / reset
   5.6 Starting conditions / seed concept
## 6. Free Experiment mode (primary)
## 7. Discovery challenges (provisional 3–5 target range; shared sim + same verbs; added after complete sandbox)
## 8. Discovery retention and saved experiments (local-only; save/name/reopen/delete)
## 9. Reproducibility contract (same build/browser/device; seed + initial config + player actions; tick-accurate)
   9.1 Explicit non-promise: cross-browser / cross-device bit-identical determinism
   9.2 Deferred implementation decisions (not decided here)
## 10. Privacy and data boundary (browser-local only; no accounts/backend/cloud/telemetry/third parties/cookies; user deletion)
## 11. Accessibility and visual encoding policy (non-colour cues; photosensitivity review before strobe-like behaviour)
## 12. Acceptance criteria (condition/input · observable outcome · validation method · owner · status)
   12.1 Emergence design gate (macro outcome not scripted; documented small condition change flips regime)
   12.2 Open TBD thresholds (owner approval points)
## 13. Acceptance gates (implementation, testing, security, release) → see ACCEPTANCE-GATES.md
## 14. Out of scope / deferred / provisional only (unapproved items)
## 15. Traceability appendices (D-01..D-17, requirements, success criteria, source refs)
## 16. Open questions and owner decisions required
```

### 2. Acceptance criterion block (D-16 format)

```markdown
| Criterion ID | World owner | Mechanic | Condition / input | Observable outcome | Validation method | Threshold status | Approval status |
|---|---|---|---|---|---|---|---|
| AC-EMERGE-1 | W01 | Emergence design gate | Documented small change to an authored relationship/kind condition (exact condition + value set by the owner after prototype evidence) | Qualitative regime flips; macro outcome is not hand-scripted in code | Scripted scenario + code review for scripted outcomes + playtest protocol | TBD — owner approval required (no threshold evidence yet) | PROPOSED |
| AC-REPRO-1 | W01 | Same-build reproducibility | Record a run (seed + initial config + player actions); replay on same build/browser/device | Identical tick-accurate trajectory for the recorded run | Automated scenario test (later phase) | n/a (binary outcome) | PROPOSED |
```
Rule: if a number appears in `Observable outcome` or `Threshold status`, it must cite research/prototype evidence or be marked `TBD — owner approval required`.

### 3. D-05 correction ledger (pre-verified 2026-12-19)

```markdown
| ID | Original record (where) | Corrected finding | Evidence fetched 2026-12-19 | Action |
|---|---|---|---|---|
| PC-1 | EMERGENCE_RESEARCH.md:21-23; PRIOR_ART_REGISTER.md:13 cite DOI 10.1145/3681756.3697898 as "Particle Life (Shiung & Hou 2024)" origin | Shiung & Hou, "A Sentient Space Using Light Sensing with Particle Life", SIGGRAPH Asia 2024 Posters, pp. 1–2, DOI 10.1145/3681756.3697898, published 2024-12-02. Abstract describes a light-sensing interactive projection system using Particle Life algorithms. A short application paper, not the origin/definition paper for the N×N attraction/repulsion model. Full text not fetched (dl.acm.org fetch failed); do not use as mechanistic support beyond its abstract. | Crossref works API; Semantic Scholar paper API (abstract) | Correct attribution in research corpus; cite only as application context |
| PC-2 | RESEARCH_SOURCES.md:41-43 "guessed PNAS DOI ... 404" / Couzin full citation unverified | Couzin, Krause, Franks, Levin, "Effective leadership and decision-making in animal groups on the move", Nature 433(7025):513–516 (Feb 2005), DOI 10.1038/nature03236 | Crossref works API | Record correct Nature citation/DOI |
| PC-3 | PRIOR_ART_REGISTER.md:16 Lague "Reported only" | Unverified: no matching public repo located per D-05; GitHub API query of public repos for user `sebastianlague` returned an empty list on 2026-12-19 (observation, not proof of non-existence). Exclude from supporting evidence. | D-05; GitHub API observation | Mark Unverified; exclude |
| PC-4 | Earlier description risk (browser game / live lab) | Artificial Life Lab is Envirtech's Second Life virtual lab ("You can find us in Second Life © Envirtech Island"), page © 2011, Wayback capture 2016-10-10; Virtual Triops with proximity sensors, neural network, genotype/breeding. Not a browser game; live availability unconfirmed. | Wayback Machine capture 20161010024824 | Correct description |
| PC-5 | Tidepool prior-art entry | mchiver itch.io store listing: browser "living shore" (kelp, plankton, schooling fish, sculpins, crabs); store claims complete determinism by seed, `F` fork with one-cell change + drift counter, click/keys 1–7 to drop, word-as-seed, "A world is its URL"; desktop mouse preferred; AI-assisted code/text disclosure. Behavioural claims NOT independently play-tested. | https://mchiver.itch.io/tidepool | Mark Verified store-page only; hands-on pending (D-04) |
| PC-6 | Powder Game timing / From Dust specifics | Powder Game poke-to-consequence timing unmeasured; From Dust specifics unconfirmed — not evidence. | D-05; prior-art register | Demote to non-evidence / Reported context only |
| PC-7 | SimLife / Eco (game) / Niche | Remain Unverified leads; do not cite as evidence. | D-05 | Keep Unverified |
| PC-8 | PRIOR_ART_REGISTER.md:15 labels hunar4321 "(Unity) ... stars/licence UNVERIFIED" | GitHub API: `hunar4321/particle-life`, MIT, created 2022-08-10T07:28:09Z, 3,386 stars / 345 forks on 2026-12-19, language HTML; README lists 2D and 3D browser demos, C++/JavaScript/Python sources, says inspired by Jeffrey Ventrella's Clusters, notes four particle types fixed, TODO save/load. No evidence it is a Unity project — correct that label. | GitHub REST API; raw README | Update entry to Verified task metadata; still a simulation demo, not a structured game |
```

### 4. Prior-art assessment row and combinatorial differentiation template

```markdown
| PA-ID | System | Source | Observed on | Tier | Method | What it does | Overlap with W01 | Limitation / difference | Supports approval? |
|---|---|---|---|---|---|---|---|---|---|
| PA-01 | Tidepool (mchiver) | https://mchiver.itch.io/tidepool | 2026-12-19 | Verified (store page) + pending hands-on | Direct fetch | Seeded living-shore ecosystem; fork & drift compare; click to drop | Seeded deterministic browser ecosystem + fork/compare perturbation | Behaviour not play-tested; URL sharing exists; desktop-mouse framing; AI-assisted code/text | Not until D-04 |

## Combinatorial differentiation (template)
- Component prior art acknowledged:
  - Matrix-based particle simulation — hunar4321, HackerPoet, fnky, tom-mohr, Shiung & Hou 2024 (application) — `PA-*`.
  - Seeded deterministic browser ecosystem with fork/drift compare — Tidepool — `PA-*`.
  - Sandbox + structured challenges / rule-as-material / discovery log — prior art in register §C.
  - God-powers on autonomous actors, element sandboxes — WorldBox, Powder Toy, etc. — `PA-*`.
- Claimed combination (not any single component): authored abstract behaviour relationships + placements;
  structured discovery challenges on the same simulation and verbs; discovery-log retention/pedagogy;
  3D browser; local-first privacy.
- What existing systems do, their limits, and why the combination is worth building: <analysis>.
- Limitations of this assessment: web search unavailable (HTTP 402) 2026-12-19; hands-on review status;
  no claim of first/unique/unprecedented.
```

### 5. Hands-on review protocol checklist (D-04)

```markdown
## Session metadata
- Date/time (UTC+local): ___  OS/device: ___  Browser + version: ___  Viewport: ___
- Network state (online/offline; page reachable?): ___
- Reviewer: ___  Authorization (who asked for review): ___
- Evidence artifacts stored at: <relative paths or "notes only"; no secrets/PII>

## Tidepool — https://mchiver.itch.io/tidepool
- [ ] Page loads; record HTTP/console errors and page version if visible.
- [ ] Type a word seed; reload same seed; observe whether the same world appears (describe how compared:
      visual pattern? timing? no numeric state readout available => cannot verify "step for step" exactly).
- [ ] Run twice with same seed; note any visible difference.
- [ ] Press F to fork: verify a copy opens in a new tab, one change is described, a drift counter is visible.
- [ ] Fork with two different single changes; compare.
- [ ] Click water to drop items; test keys 1–7; note what is dropped.
- [ ] Note whether "world is its URL" sharing works (copied URL reopens world) — record as Tidepool feature,
      not a MOTIF requirement (MOTIF excludes sharing in W01 per D-14).
- [ ] Check DevTools Network for third-party requests (observation only; do not infer privacy posture beyond what is seen).
- [ ] Record AI-assistance disclosure as displayed on the page.

## hunar4321 Particle Life 3D demo — https://hunar4321.github.io/particle-life/particle_life_3d.html
- [ ] Page loads and renders a 3D scene; record console errors.
- [ ] Identify controls (rule matrix / parameters / randomize / pause) from the UI; describe what is
      visible without guessing internal code.
- [ ] Change one rule/parameter and observe qualitative behaviour change; record before/after observations.
- [ ] Note whether any goal, challenge, score, save/load or discovery-log feature is present (or absent).
- [ ] Note visible particle count / performance indicators (if any); note device/GPU observation limitations
      (headless/software WebGL is not a hardware benchmark).
- [ ] Cross-check license (MIT per GitHub repo) and demo URL against repo README.

## Outcome summary table
| Claim / feature | Source-page evidence | Hands-on observation (date/browser/device) | Verdict |
|---|---|---|---|
| Tidepool seeded determinism | store page text | ___ | Observed as claimed / Different / Not verifiable via UI |
| Tidepool fork + drift counter | store page text | ___ | ... |
| hunar4321 browser 3D demo exists and renders | README links | ___ | ... |
| hunar4321 is a sim demo without structured goals | README | ___ | ... |

## Limitation record (if any item cannot be completed)
- Item: ___  Reason: ___  Date: ___  Impact on approval: needs explicit owner decision
  (owner may accept limitation or withhold final approval).
```

### 6. Owner approval record template

```markdown
# World 01 EMERGENCE — Owner Approval Record

**Design specification under review:** ./DESIGN-SPEC.md (version ___)
**Status:** UNSIGNED — design remains PROPOSED — NOT APPROVED until signed below.

## 1. Per-item approval ledger (every provisional item must have a status)
| Item (source) | Proposed in spec section | Status (Approved / Unapproved / Deferred / Conditional) | Conditions / notes | Owner initials | Date |
|---|---|---|---|---|---|
| Core direction C5 primary + C2 shared-sim challenge lens (D-01) | §4, §6, §7 | ___ | | | |
| Challenge layer 3–5 provisional target range (D-02) | §7 | ___ | | | |
| Free Experiment as primary mode (D-06) | §6 | ___ | | | |
| Exclude resilience/stability/recovery theme & recovery challenge (D-07) | §2, §14 | ___ | | | |
| Provisional cap ~3 object kinds; redundant shape/motion/texture cues (D-08) | §5.2 | ___ | | | |
| Relationship-matrix authoring + placement verbs (D-09) | §5.3 | ___ | | | |
| Discovery retention + locally saved experiments (D-10, D-13) | §8 | ___ | | | |
| First-release package & exclusions (D-11) | §2, §5–§10 | ___ | | | |
| Determinism scope same build/browser/device (D-12) | §9 | ___ | | | |
| Local-only persistence; no accounts/cloud (D-13) | §8, §10 | ___ | | | |
| Browser-local privacy boundary (D-14) | §10 | ___ | | | |
| World-ownership tags and exclusions (D-15) | §3 | ___ | | | |
| Acceptance-criteria format & open TBD thresholds (D-16) | §12 | ___ | | | |
| D-05 corrections applied before approval | PRIOR-ART-ORIGINALITY-ASSESSMENT.md | ___ | | | |
| D-04 hands-on review completed (or limitation explicitly accepted) | HANDS-ON-REVIEW-LOG.md | ___ | | | |
| Unapproved items remain provisional and outside requirements | §14 | ___ (confirm) | | | |

## 2. Authority register — decisions / external actions requiring explicit owner authorization
| Item | Status (requires explicit owner authorization / authorized-by / not requested) | Owner initials / date |
|---|---|---|
| Commit or push Phase 1 artifacts | requires explicit owner authorization | |
| Modify root PROJECT.md / DECISIONS.md / ROADMAP.md / AGENTS.md | requires explicit owner authorization | |
| Build tooling choice (Vite/TypeScript pins exist in ENVIRONMENT.md but are not approval) | requires explicit owner authorization | |
| Hosting / deployment / CI / repository governance | requires explicit owner authorization | |
| Installing any dependency / adding package.json | requires explicit owner authorization | |
| Sharing/export, telemetry, accounts, cloud | requires explicit owner authorization (out of scope) | |

## 3. Final sign-off
- [ ] I have reviewed DESIGN-SPEC.md, ACCEPTANCE-GATES.md, PRIOR-ART-ORIGINALITY-ASSESSMENT.md,
      HANDS-ON-REVIEW-LOG.md and the validation report.
- Decision: [ ] APPROVED   [ ] APPROVED WITH CONDITIONS (list)   [ ] RETURNED FOR CHANGES
- Owner: ________________  Date: ________________  (signature/record reference: ________________)
- On APPROVED: items marked Unapproved above remain provisional and outside requirements.
```

### 7. Deterministic validation script outline (Node, zero dependencies)

```javascript
// .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs
// No dependencies. Reads files only; never writes to root docs.
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const paths = {
  spec: 'docs/world-01-emergence/DESIGN-SPEC.md',
  gates: 'docs/world-01-emergence/ACCEPTANCE-GATES.md',
  priorArt: 'docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md',
  handsOn: 'docs/world-01-emergence/HANDS-ON-REVIEW-LOG.md',
  approval: 'docs/world-01-emergence/OWNER-APPROVAL-RECORD.md',
  baseline: '.planning/phases/01-world-01-design-originality-approval/checks/root-docs.sha256.json',
};

const results = [];
const check = (name, ok, detail = '') => results.push({ name, ok, detail });

for (const [k, p] of Object.entries(paths)) {
  if (k === 'baseline') continue;
  check(`exists:${k}`, existsSync(p), p);
}

// 1) status markers: spec not APPROVED unless approval record has explicit signed approval block
const spec = existsSync(paths.spec) ? readFileSync(paths.spec, 'utf8') : '';
const approval = existsSync(paths.approval) ? readFileSync(paths.approval, 'utf8') : '';
const specSaysApproved = /^status:\s*APPROVED/m.test(spec);
const hasSignedApproval = /Decision:\s*\[[xX]\]\s*APPROVED/.test(approval) && /Owner:\s*\S+/.test(approval);
if (specSaysApproved) check('approval:signed-before-APPROVED', hasSignedApproval, 'spec status APPROVED requires signed owner record');
check('status:proposed-banner', /PROPOSED — NOT APPROVED/.test(spec) || hasSignedApproval);

// 2) required sections / IDs
const reqIds = ['REQ-originality-prior-art', 'REQ-owner-authority'];
for (const id of reqIds) check(`trace:${id}`, spec.includes(id));
for (let i = 1; i <= 17; i++) {
  const id = `D-${String(i).padStart(2, '0')}`;
  check(`trace:${id}`, spec.includes(id) || approval.includes(id));
}
for (const gate of ['implementation', 'testing', 'security', 'release']) {
  const g = existsSync(paths.gates) ? readFileSync(paths.gates, 'utf8').toLowerCase() : '';
  check(`gate:${gate}`, g.includes(gate));
}

// 3) ownership tags on criterion rows (heuristic: every table row describing a criterion has W0x tag)
const criteriaLines = spec.split(/\r?\n/).filter(l => /^\|\s*(AC-[\w-]+|MECH-[\w-]+)/.test(l.trim()));
for (const l of criteriaLines) check('owner-tag', /\bW0[1-5]\b/.test(l), l.slice(0, 80));

// 4) banned-claims scan (strip lines that explicitly refute/ban the phrase)
const BANNED = /\b(first[- ]ever|unprecedented|no other game|revolutionary mechanic|only game that|unique mechanic)\b/i;
const refusing = /(banned|not claimed|never claim|do not claim|no .* claim|prohibited|must not)/i;
for (const [label, text] of [['spec', spec], ['priorArt', existsSync(paths.priorArt) ? readFileSync(paths.priorArt,'utf8') : '']]) {
  const hits = text.split(/\r?\n/).filter(l => BANNED.test(l) && !refusing.test(l) && !/^\s*>\s*/.test(l));
  check(`banned-claims:${label}`, hits.length === 0, hits.slice(0,5).join(' | ').slice(0, 400));
}

// 5) numeric threshold candidates in criteria lines without evidence/TBD markers
const hasNumber = /\d/;
for (const l of criteriaLines) {
  if (hasNumber.test(l.replace(/AC-[\w-]+|W0[1-5]|D-\d\d/g, '')) && !/(evidence|TBD|owner approval required)/i.test(l)) {
    check('threshold-needs-evidence-or-TBD', false, l.slice(0, 120));
  }
}

// 6) D-05 corrections present / stale wrong labels absent
const pa = existsSync(paths.priorArt) ? readFileSync(paths.priorArt, 'utf8') : '';
for (const s of ['10.1038/nature03236', '10.1145/3681756.3697898', 'Second Life', 'Unverified']) {
  check(`d05:mentions:${s}`, pa.includes(s) || spec.includes(s) || existsSync('research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md'));
}
check('d05:no-pnas-for-couzin', !/Couzin[^\n]*PNAS/i.test(pa + '\n' + spec));

// 7) root-doc baseline hashes unchanged
if (existsSync(paths.baseline)) {
  const baseline = JSON.parse(readFileSync(paths.baseline, 'utf8'));
  for (const [file, hash] of Object.entries(baseline)) {
    const now = createHash('sha256').update(readFileSync(file)).digest('hex');
    check(`root-unchanged:${file}`, now === hash, 'root authority document changed during Phase 1');
  }
} else {
  check('baseline:present', false, 'snapshot root-doc hashes at Phase 1 start');
}

// 8) no application files created (directory probe; allowlist extends only as owner authorizes)
for (const forbidden of ['package.json', 'package-lock.json', 'node_modules', 'src']) {
  check(`no-implementation:${forbidden}`, !existsSync(forbidden));
}

const failed = results.filter(r => !r.ok);
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.name}${r.detail ? ' :: ' + r.detail : ''}`);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exitCode = failed.length ? 1 : 0;
```

Snapshot baseline (PowerShell, before any Phase 1 edits):
```powershell
# computes SHA-256 of the read-only authority docs and writes it under the phase checks folder
$files = 'PROJECT.md','DECISIONS.md','ROADMAP.md','AGENTS.md'
$out = @{}
foreach ($f in $files) { $out[$f] = (Get-FileHash $f -Algorithm SHA256).Hash.ToLower() }
# uncomment to write: New-Item -ItemType Directory -Force .planning\phases\01-world-01-design-originality-approval\checks | Out-Null
# $out | ConvertTo-Json | Set-Content .planning\phases\01-world-01-design-originality-approval\checks\root-docs.sha256.json
```
(Note: the current `git status` already shows uncommitted modifications to `AGENTS.md`, `DECISIONS.md`, `HANDOVER.md`, `STATE.md`; the baseline must be taken at the **start** of Phase 1 execution so those pre-existing changes are not attributed to Phase 1.)

## Design Content Requirements for the Specification

These are the design decisions the Phase 1 spec must **define** for the recommended (still unapproved) World 01 first-release shape. The planner should keep each as a required spec section and avoid prescribing implementation mechanisms that D-12/D-13 explicitly defer.

| Spec must define | Required content (grounded in owner decisions & references) | Must NOT lock (deferred) |
|---|---|---|
| Environment | One 3D environment for World 01; browser-delivered on the approved stack (HTML5 + React + React Three Fiber + Three.js) `[VERIFIED: PROJECT.md:40-51]`. | Visual art direction, camera specifics, scene content beyond "one 3D environment". |
| Object kinds | ~3 object kinds as a **provisional cap**; final exact kinds and roles finalized in the spec on clarity, systemic depth, technical feasibility (D-08). Every kind encoded with redundant shape/motion/texture cues — **never colour alone** (`01-CONTEXT.md:34`). WCAG 2.2 SC 1.4.1: "Color is not used as the only visual means of conveying information, identifying an action, prompting a response, or distinguishing a visual element." `[CITED: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html]` | A permanently locked count above/below the provisional cap; colour-only schemes; final parameter values. |
| Relationship-matrix rules + placement verbs | Who seeks / flees / needs whom (matrix authoring) plus placement verbs; small, legible rule set; numeric internals hidden where feasible (D-09). Any additional rule family requires world-ownership check + explicit owner approval. | Response-function formulas, force magnitudes, optimisation details. |
| Real-time fixed-step simulation | Contract: real-time simulation advanced in fixed steps, decoupled from rendering; run/pause/reset controls. Reference concept: Gaffer On Games "Fix Your Timestep!" — fixed `dt` + accumulator decouples simulation from render and is required for "exact reproducibility from one run to the next given the same inputs" as it notes `[CITED: https://gafferongames.com/post/fix_your_timestep/]`. | PRNG/seeding algorithm, fixed-timestep size, canonical ordering/tie-breaking, float/render independence, snapshot format — explicitly deferred (D-12; `01-CONTEXT.md:40`). |
| Run / pause / reset | User-visible semantics of run, pause, reset and how they interact with a recorded experiment; reset returns to the initial configuration (design-level meaning). | Internal loop / scheduler implementation. |
| Free Experiment mode | Primary mode; no mandatory goals; experimentation/onboarding/"create conditions; observe outcomes" (D-06); sandbox built first (D-02). Research design language: "world is alive in the first 10 seconds; a poke produces a visible consequence in <1–2 s" (`research/emergence/EMERGENCE_RESEARCH.md:82-83`) — treat as **design intent**, not a measured threshold. | Any numeric latency threshold without prototype evidence (must be TBD + owner approval point if used as a criterion). |
| Discovery challenges | Provisional target range **3–5**, not a mandatory minimum (D-02); shared simulation + same player interaction vocabulary; no new verbs/separate systems; observable-phenomenon goals; "not yet" feedback rather than failure-as-punishment where feasible; added only after the complete sandbox; exclude the disturbance-recovery challenge (D-07). | Final exact challenge count within 3–5; challenge scoring internals; explicit challenge specs if not approved. |
| Discovery retention & saved experiments | Lightweight discovery log + locally saved experiments with save, name, reopen, delete (D-10, D-13). Local/on-device only; no cloud/accounts (D-13; D3). | Storage mechanism (localStorage vs IndexedDB vs file export), full snapshot vs seed/action log, quota/error handling, serialization (D-13; `01-CONTEXT.md:41`). |
| Reproducibility contract | Recorded experiment = seed + initial configuration + player actions; replay on the **same build/browser/device** reproduces the same simulation trajectory (tick-accurate) (D-12). Explicit non-promise: no cross-browser/cross-device bit-identical determinism without evidence. | PRNG, timestep, ordering/tie-breaking, snapshot format, cross-browser protocol (D-12). |
| Privacy & data boundary | Strict browser-local: no accounts, backend, cloud, telemetry/analytics transmission, third-party services or cookies; no personal-data collection; all user data stays in browser/device; users can clear/delete local data; sharing not required (D-14). | Storage implementation; future sharing design (requires separate approval). |
| World ownership | Every mechanic, requirement and acceptance criterion carries an explicit world-owner tag (W01–W05); only W01-owned mechanics ship (D-15). Boundaries: W02 spatial continuity; W03 environmental control/shock/terrain; W04 dynamic connectivity; W05 control relationships/feedback/timing. C2 perturbations are W01-owned system changes only: add/remove one kind, change a relationship (`01-CONTEXT.md:37,43`). | Any W02–W05 mechanics; terrain/environmental-control toolbox; C2 environmental-control interpretation. |
| Accessibility & photosensitivity | Non-colour redundant cues per kind (D-08; WCAG SC 1.4.1). Photosensitivity/flashing review required before any strobe-like swarm behaviour ships (`research/emergence/EMERGENCE_RESEARCH.md:98-100`); reference WCAG 2.2 SC 2.3.1: "Web pages do not contain anything that flashes more than three times in any one second period, or the flash is below the general flash and red flash thresholds." `[CITED: https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html]` | Motion design choices; specific mitigation implementation. |
| Measurable acceptance criteria | Every mechanic/gate states (a) condition/input, (b) observable outcome, (c) validation method (automated test, scripted scenario, playtest protocol, or benchmark) (D-16). Numeric thresholds only where research/prototype evidence supports; otherwise explicit open `TBD — owner approval required`. Emergence design gate: macro outcome not scripted in code + a documented small condition change flips the qualitative regime. | Threshold values without evidence. |
| Acceptance gates (implementation / testing / security / release) | Derived from root `ROADMAP.md:27-33` with evidence required and validation method for each: **Implementation** — approved stack only, no unauthorized dependencies; **Testing** — automated validation actually run, desktop *and* mobile browser checked on real devices/browsers before any compatibility claim; **Security** — dependency/supply-chain review, no secrets in repo, CSP/XSS/injection considered, minimal CI permissions; **Release** — owner authorization, identifiable source commit, production deployment only from reviewed code, rollback path known. Security is continuous (D8). | Specific CI/service tooling (later owner decisions). |
| Explicit deferrals & exclusions | List every deferred item (from CONTEXT `<deferred>`) and every excluded W01 feature (resilience/stability/recovery theme & recovery challenge; W02–W05 mechanics; terrain/environmental-control toolbox; multiplayer/accounts/cloud) in the spec (D-07, D-11, D-14). | — |

Additional reference notes for later implementation phases (do **not** turn into Phase 1 decisions):
- **Determinism:** Gaffer On Games (2004) "Fix Your Timestep!" supports fixed-dt simulation decoupled from rendering and notes floating-point differences from fractional remainder steps undermine exact same-input reproducibility; this is a conceptual reference for the later replay contract, not a chosen implementation `[CITED: https://gafferongames.com/post/fix_your_timestep/]`.
- **Local storage limits (background only):** MDN documents Web Storage is limited to ~5 MiB per origin each for localStorage/sessionStorage (10 MiB total), throws `QuotaExceededError`, and best-effort storage can be evicted under storage pressure; IndexedDB/Cache/OPFS share a browser-managed per-origin quota; private browsing data is usually deleted when the session ends `[CITED: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria]`. The spec should state that quota errors must be handled gracefully as a requirement for the later storage decision, without selecting localStorage/IndexedDB now (D-13 deferred).
- **Canonical prior-art anchors for the matrix simulation:** Particle Life is a demonstrated matrix-based particle simulation family (hunar4321 repo README 2026-12-19 describes attraction/repulsion rules; its README says inspired by Jeffrey Ventrella's Clusters) — the applicant must not describe N×N matrix interaction as new; only the combination is claimed (see Prior-Art section below).
- **Do not copy Tidepool's sharing:** the Tidepool store page states "A world is its URL, so any fork can be bookmarked or sent to someone" (fetched 2026-12-19); MOTIF W01 excludes sharing/export (D-10, D-14). Note it as a prior-art feature and a scope decision, not a MOTIF requirement.

## Prior-Art Verification Results (2026-12-19, primary sources fetched this session)

> These results are the evidence base for the D-05 corrections and the assessment. They complement (not replace) the existing `research/emergence` register; each row records how it was observed. This is **not** a complete prior-art sweep: web search is unavailable (HTTP 402 observed via the web-search tool this session), so discovery is limited to direct fetches of known/primary URLs and registry APIs. Missing search hits are **not** evidence of absence.

| Work / source | Evidence fetched 2026-12-19 | What it establishes | Status after verification | Overlap / limitation for MOTIF W01 |
|---|---|---|---|---|
| Shiung & Hou 2024, DOI 10.1145/3681756.3697898 | Crossref works API (`api.crossref.org/works/10.1145/3681756.3697898`); Semantic Scholar paper API (`api.semanticscholar.org/graph/v1/paper/DOI:10.1145/3681756.3697898`). Crossref: title "A Sentient Space Using Light Sensing with Particle Life"; authors Pan-Pan Shiung, June-Hao Hou; container "SIGGRAPH Asia 2024 Posters"; pages 1–2; publisher ACM; published 2024-12-02. Semantic Scholar abstract: "lightweight real-time interactive projection system that utilizes Particle Life algorithms and grid computing to enable spatial awareness..." | An application/short poster paper using Particle Life algorithms for a light-sensing interactive projection space — **not** the origin/definition paper for the N×N attraction/repulsion model. Full text not accessed (dl.acm.org fetch failed; Semantic Scholar lists bronze PDF at ACM). | Verified metadata + abstract; full content unread | Use only as evidence that "Particle Life algorithms" are used applied/interactive contexts; do not cite as the matrix model's definition. |
| Couzin et al. 2005 | Crossref works API 10.1038/nature03236: "Effective leadership and decision-making in animal groups on the move", *Nature* 433, issue 7025, pp. 513–516 (Feb 2005); authors Iain D. Couzin, Jens Krause, Nigel R. Franks, Simon A. Levin; DOI 10.1038/nature03236. | Correct citation is *Nature*, not PNAS. | Verified | Conceptual background (leaders-without-leaders); not a mechanic claim. |
| Vicsek et al. 1995 | Crossref works API 10.1103/PhysRevLett.75.1226: "Novel Type of Phase Transition in a System of Self-Driven Particles", *Phys. Rev. Lett.* 75(6):1226–1229 (published 1995-08-07); authors Tamás Vicsek, András Czirók, Eshel Ben-Jacob, Inon Cohen, Ofer Shochet. | Confirms the phase-transition reference (order emerges past noise/order transition). | Verified | Grounds the qualitative-regime ("small condition change flips regime") design gate as a recognized phenomenon, not a new discovery. |
| Reynolds Boids | `https://www.red3d.com/cwr/boids/` (fetched 2026-12-19): "In 1986 I made a computer model of coordinated animal motion... I called the generic simulated flocking creatures boids"; three steering behaviours: Separation ("steer to avoid crowding local flockmates"), Alignment ("steer towards the average heading of local flockmates"), Cohesion ("steer to move toward the average position of local flockmates"); technical paper published at SIGGRAPH '87. | Boids/separation-alignment-cohesion is long-established prior art. | Verified (author's official page) | Local rule interaction prior art; MOTIF must not claim flocking/emergence as novel. |
| hunar4321/particle-life | GitHub REST API `api.github.com/repos/hunar4321/particle-life` and raw README (`raw.githubusercontent.com/hunar4321/particle-life/main/README.md`): MIT; created 2022-08-10T07:28:09Z; pushed_at 2024-08-29; 3,386 stars, 345 forks (2026-12-19); language HTML; README lists 2D demo `https://hunar4321.github.io/particle-life/particle_life.html` and 3D demo `https://hunar4321.github.io/particle-life/particle_life_3d.html`; "simulate primitive Artificial Life using simple rules of attraction or repulsion among atom-like particles"; inspired by Jeffrey Ventrella's Clusters; says "currently it is fixed to four particle types" in TODOs; TODO add ability to save/load parameters; "never-seen-before patterns" is the author's phrase, not verified. | Confirms browser 2D/3D demos, MIT license, popularity, and that it is a simulation demo (no goals/challenges in README; author's TODOs include save/load). There is no evidence it is a Unity project despite the old register label. | Verified repo metadata & README; **hands-on demo still pending (D-04)** | Direct prior art for browser matrix/attraction-repulsion particle simulation; no structured challenge/goal layer shown. |
| HackerPoet/Particle-Life | GitHub API: MIT; created 2018-10-25T23:03:13Z; 373 stars, 49 forks; language C++. description "A game of life with particles". | Earlier parallel Particle Life implementation exists. | Verified repo metadata | Prior art for matrix particle simulation (C++). |
| fnky/particle-life | GitHub API: MIT; created 2018-11-01T07:01:27Z; 306 stars, 32 forks; language JavaScript; homepage `https://fnky.github.io/particle-life`. description "Game of life with particles". | Earlier web (JavaScript) implementation exists. | Verified repo metadata | Prior art for browser JavaScript particle-life simulation. |
| tom-mohr/particle-life-app | GitHub API: GPL-3.0; created 2022-02-08T22:22:58Z; 1,039 stars, 100 forks; language Java; homepage `http://particle-life.com`. description "Simulator for a particle system showing life-like behaviour." | Parallel Particle Life app exists. | Verified repo metadata | Prior art for Particle Life application/simulator; not browser-3D-game evidence. |
| Tidepool (mchiver, itch.io) | `https://mchiver.itch.io/tidepool` fetched 2026-12-19 (text). Store description: "small living shore that runs in your browser"; elements kelp, plankton, schooling fish, sculpins, crabs; "Nothing is scripted. Every pattern you see comes from simple local rules."; "The world is completely deterministic: the same seed grows the same world, step for step, every time."; "Press F to fork. A copy of the world opens in a new tab with a single cell changed (a pinch of plankton, one extra fish, one rock) and a counter shows how far the copy has drifted from the original."; "click the water to drop something in (keys 1 to 7 choose what)"; "Type any word as a seed and grow a different shore."; "A world is its URL, so any fork can be bookmarked or sent to someone."; "Best in a desktop browser with a mouse."; disclosure: "The simulation code, the page and its text were written by Claude (Anthropic), planned and reviewed with a human."; page shows "Published 16 days ago" / "Updated 16 days ago". | Store-page claims confirmed as **claims**; behaviour not independently tested. Overlaps seeded determinism, fork-and-compare perturbation, browser ecosystem sandbox. Sharing via URL is a Tidepool feature (excluded in MOTIF W01). | Verified store page only; **hands-on mandatory before final approval (D-04)** | Closest neighbour for deterministic seeded browser ecosystem + fork/compare; MOTIF must acknowledge it and cannot claim seeded determinism or fork-compare as novel. |
| Artificial Life Lab (Envirtech) | Wayback capture `https://web.archive.org/web/20161010024824/http://www.envirtech.com/artificial-life-lab.html` (fetched 2026-12-19): "The Artificial Life Lab is a virtual Lab. You can find us in Second Life © Envirtech Island."; describes "Virtual Triops" with 3 proximity sensors, unsupervised neural network, genotype/offspring with error, natural selection; "At present, after about 240 generations..."; footer "(C) 2011 Envirtech S.p.A."; Wayback header "42 captures 23 Aug 2010 - 06 Dec 2022". | Archived Second Life virtual lab, not a browser game; page © 2011; live availability unconfirmed. | Verified archived page; live status unverified | Prior-art lead only at concept level (artificial life/evolution); not a browser experience overlap; do not blind-copy. |
| Powder Game (Dan-Ball), From Dust, SimLife, Eco, Niche, Lague | Not re-fetched/verified this session. D-05: Powder Game timing and From Dust specifics are not evidence; SimLife/Eco/Niche remain Unverified; Lague Unverified. (An exploratory GitHub API request for public repos of user `sebastianlague` returned `[]` on 2026-12-19 — an observation only; not proof the project doesn't exist.) | Keep statuses as recorded in D-05 and the existing register. | Unverified/Reported leads | Must not support approval or be cited as evidence. |

**What the assessment must still say (uncertainty):**
- The search was not exhaustive (no web search API: HTTP 402). It covered known primary pages and repository metadata only.
- Hands-on review (D-04) is not yet complete; Tidepool behavioural claims and the hunar4321 demo's actual interaction remain unverified until observed.
- Several long-standing references (Powder Game timing, From Dust, Terra Nil, Opus Magnum/HRM, Townscaper, Mini Motorways, Baba Is You, The Witness, etc.) were only verified previously at basic existence/description level; lesson statements about them are analytical interpretation, not tested findings (`01-CONTEXT.md:102`).
- No claim of first/unprecedented is made or supported.

## State of the Art

| Old approach | Current approach (2026 baseline) | When changed / source | Impact on Phase 1 |
|---|---|---|---|
| Informal design docs asserting novelty | Evidence-tiered prior-art assessment (Verified/Reported/Unverified) with combinatorial differentiation and dated fetches | D-03 (2026-12-19) | Spec approval requires visible evidence tiers, overlaps, limitations, uncertainty. |
| Variable-frame-delta simulation loops | Fixed-timestep accumulator decoupling simulation from rendering; used when exact same-input replay is desired | Gaffer On Games article (Jun 10, 2004) — still the standard explanation | Design contract states fixed-step real-time simulation; implementation values remain deferred (D-12). |
| Treating localStorage as unlimited/permanent | Explicit storage quota/eviction awareness: ~5 MiB per origin for localStorage (10 MiB localStorage+sessionStorage), `QuotaExceededError`, best-effort eviction, IndexedDB/Cache/OPFS per-origin quotas | MDN Storage quotas and eviction criteria (page last modified Jan 5, 2026) | Spec requires graceful quota/error handling at a requirements level; storage choice deferred (D-13). |
| Colour-only category coding / unexamined flashing | WCAG 2.2 SC 1.4.1 requires non-colour cues; SC 2.3.1 limits flashes (>3/sec or above thresholds) | W3C WCAG 2.2 Understanding docs (updated 16 Nov 2026; 17 Sep 2025) | Spec must require redundant shape/motion/texture cues and a photosensitivity review before strobe-like behaviour. |
| "Particle Life paper = the origin of the N×N matrix" | DOI 10.1145/3681756.3697898 is an application poster (light-sensing projection) by Shiung & Hou (SIGGRAPH Asia 2024) | Crossref + Semantic Scholar (fetched 2026-12-19) | Citation correction required (D-05a); no unsupported origin claim. |

**Deprecated/outdated:**
- The old `PRIOR_ART_REGISTER.md` "(Unity)" label for hunar4321 and its "UNVERIFIED stars/licence" status; old PNAS-guess wording for Couzin; old "Particle Life (Shiung & Hou 2024)" definition framing; Artificial Life Lab described as if a browser game — all superseded by D-05 and the 2026-12-19 fetches above.
- `ENVIRONMENT.md`'s no-git/no-license statements and its "D1" stack citation are known stale labels superseded by D9/D10 and D2 (recorded in `.planning/INGEST-CONFLICTS.md:13-23`) — do not propagate them into Phase 1 artifacts.

## Assumptions Log

| # | Claim | Section | Risk if wrong |
|---|---|---|---|
| A1 | The owner's approval can be recorded as a signed markdown record (`OWNER-APPROVAL-RECORD.md`) in the repository | Architecture Patterns; Code Examples §6 | Re-work of approval artifact; approval channel needs owner confirmation (Q3). |
| A2 | `docs/world-01-emergence/` is an acceptable durable location for the canonical design package (new top-level docs directory is permitted documentation, not application scaffolding) | Recommended Project Structure | If owner objects to a new directory, relocate package to `research/emergence/`; links must update. |
| A3 | An authorized agent or the owner can conduct the D-04 hands-on review in a real browser (Chrome/Playwright available); external sites remain reachable | D-04; Hands-On protocol | If sites are unreachable or the owner requires personal review, the task becomes an owner action or a recorded limitation requiring an explicit owner waiver decision. |
| A4 | D-05 corrections may be applied as an errata file plus dated inline corrections in `research/emergence/*.md` rather than silent rewrites | Architecture Patterns Pattern 4; Open Questions Q5 | If editing research corpus files is disallowed, put all corrections in the new assessment + errata only; traceability still holds. |
| A5 | The pre-existing uncommitted modifications to `AGENTS.md`, `DECISIONS.md`, `HANDOVER.md`, `STATE.md` are from the prior session and must neither be reverted nor bundled into a Phase 1 commit | Common Pitfalls 8–9; baseline hash snippet | If they are not intended, that's a separate owner-authorized cleanup, not a Phase 1 action. |
| A6 | No new dependency is needed for Phase 1 validation; Node built-ins suffice | Standard Stack; Validation Architecture | If a dependency is later desired it needs owner approval + legitimacy gate; no default install. |
| A7 | The owner will accept `TBD — owner approval required` thresholds instead of numbers at this stage (D-16 explicitly allows this) | Design Content Requirements; Pitfalls 5 | If owner wants provisional numeric targets, they must be clearly labled unvalidated and still not presented as verified thresholds. |
| A8 | The owner's legal/display name is not known; approval signed with an "Owner" identifier + date is acceptable for the record | Code Examples §6 | If a specific identity/signature format is required, adjust the record template. |
| A9 | Standard web input-handling controls (treat user-entered names/discovery text as untrusted; length-bound and render as text/escape on output; never inject as raw HTML) are appropriate requirements to record for the future app | Security Domain (V5, threat table) | If future implementation uses different patterns, controls map to implementation requirements rather than specific library/API choices; no Phase 1 code affected. |
| A10 | No cryptographic feature is required in World 01, and a simulation PRNG would not be suitable for security purposes | Security Domain (V6) | If a security-relevant randomness need appears later, it requires its own design/approval; simulation determinism contract unaffected. |
| A11 | A CSP restricting inline and third-party script is a desirable later implementation requirement consistent with the local-only privacy boundary | Security Domain (threat table) | Exact CSP directive set is an implementation/deployment decision for later phases and may need owner approval with hosting; not a Phase 1 deliverable. |


## Open Questions

1. **Where should the canonical design package live?**
   - What we know: the phase directory exists and `.planning/` can be archived; root docs cannot be edited.
   - Unclear: whether the owner wants a new `docs/` tree or content under `research/emergence/`.
   - Recommendation: canonical package under `docs/world-01-emergence/`; phase folder keeps plans/validation report and links to it. Confirm during planning or at owner sign-off.

2. **Who performs and authorizes the D-04 hands-on review, and is an agent-run browser session acceptable as "hands-on"?**
   - What we know: D-04 requires hands-on review of Tidepool and the hunar4321 3D demo before final spec approval; environment has Chrome/Edge and Playwright builds; direct interactive sessions were not executed this session (only page fetches).
   - Unclear: whether the owner wants to do it personally or accepts an agent's dated browser-observation log as the review evidence.
   - Recommendation: plan a review task producing `HANDS-ON-REVIEW-LOG.md` with browser/device/date/evidence; require an explicit owner statement accepting agent-run evidence, or owner-run review. If neither is possible, record the limitation and make the approval decision explicit.

3. **What is the owner's approval mechanism/channel, and is any Phase 1 commit/push authorized?**
   - What we know: `planning.commit_docs` is `false`; `REQ-owner-authority` requires explicit per-task authorization for external/irreversible operations; GitHub auth is capability only.
   - Unclear: whether the owner will sign in-repo, via chat message quoted into the record, or another way; whether commits are authorized.
   - Recommendation: default no commit/push; record approval as signed owner entry in `OWNER-APPROVAL-RECORD.md` copied from the owner's explicit statement; ask for explicit commit authorization separately.

4. **Should `STATE.md` / `HANDOVER.md` be updated at the end of Phase 1, and by whom?**
   - What we know: `AGENTS.md:40` says "Keep STATE.md and HANDOVER.md current after meaningful work"; the prompt's no-modify list names `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md` (not STATE/HANDOVER).
   - Unclear: whether Phase 1 execution should update root STATE/HANDOVER as operational docs, or leave them for owner.
   - Recommendation: treat updates to root `STATE.md`/`HANDOVER.md` as optional, only with owner authorization; the Phase 1 validation report is the primary status record.

5. **May `research/emergence/*.md` be edited directly for D-05 corrections, or only an addendum?**
   - What we know: D-05 requires correcting the research/prior-art record; the corpus is not in the root-authority no-modify list; existing research docs carry a "fetched this session" note dated 2026-12-15/16.
   - Unclear: owner preference on preserving original text vs editing in place.
   - Recommendation: append dated correction blocks + a consolidated `VERIFICATION-CORRECTIONS-2026-12-19.md`; avoid silently deleting original wording.

6. **Can the Particle Life model's origin/definition publication be identified (if needed)?**
   - What we know: DOI 10.1145/3681756.3697898 is not the origin paper; hunar4321 README credits Jeffrey Ventrella's Clusters as inspiration; Ventrella's page was not fetched this session.
   - Unclear: whether the design spec needs a primary model citation at all (it may avoid claiming a canonical formulation).
   - Recommendation: cite the model family via hunar4321 + the existing register with explicit uncertainty; do not claim an origin paper; optionally fetch Ventrella's Clusters page in a later evidence task and record tier/date.

7. **Will any numeric threshold be approved at spec time, or all left `TBD — owner approval required`?**
   - What we know: D-16 forbids invented numbers; research has no benchmark/threshold evidence; mobile/agent-count claims are explicitly banned without real-hardware benchmarks.
   - Recommendation: no numeric threshold in the proposed spec; list candidate metrics + TBD owner approval points; revisit after Phase 3 prototyping evidence.

## Environment Availability

Probed on 2026-12-19 in the workspace (PowerShell 5.1). This is a documentation phase, so most tools are optional; the key blockers would be the owner approval and D-04 hands-on review.

| Dependency | Required By | Available | Version / location | Fallback |
|---|---|---|---|---|
| Node.js | Validation script (`checks/validate-phase1.mjs`) | ✓ | v26.14.0 `node` (probed) | Plain PowerShell/ripgrep equivalent if Node unavailable (not needed) |
| npm | Not needed (no installs) | ✓ | 11.21.3 via `npm.cmd` (probed) | Do not use; no installs permitted |
| Git | Status/diff/baseline checks | ✓ | 2.56.1.windows.1 (probed) | File hashing + manual status |
| PowerShell | Shell tasks | ✓ | 5.1.26100.9444 (probed) | — |
| ripgrep | Banned-claim/text scans (optional) | ✓ | 16.0.0 at `C:\Users\KIIT\.cache\opencode\bin\ripgrep\...` (probed) | Node string searches |
| Python | Optional scripting | ✓ | 3.13.18 (probed) | Node |
| Google Chrome / Edge | Optional interactive hands-on review | ✓ | Chrome installed at `C:\Program Files\Google\Chrome\Application\chrome.exe`; Edge present (probed) | Playwright Chromium |
| Playwright browser builds | Optional automated browser review | ✓ | `chromium-1259`, `firefox-1586`, `webkit-2405` in `%LOCALAPPDATA%\ms-playwright` (probed); `@playwright/test` 1.66.0 only in cache workspace `%LOCALAPPDATA%\MOTIF\dep-cache`, not repo | Manual review in Chrome/Edge; do not install Playwright into repo |
| Direct web fetch of primary pages/APIs | Prior-art evidence & D-05 verification | ✓ | Worked this session: Crossref API, Semantic Scholar API, GitHub API, raw GitHub, itch.io store page, Wayback, MDN, W3C, Gaffer, red3d | Record page-fetch failure as limitation, do not turn into negative evidence |
| Web search provider | Exhaustive prior-art discovery | ✗ | Tool returned "OpenCode Web Search requires payment (HTTP 402)" (probed this session) | Direct URL/API fetches only; state non-exhaustiveness in assessment; do not infer absence from missing hits |
| ACM DL full text (DOI 10.1145/3681756.3697898) | Inspect paper content per D-05(a) | ✗ | `dl.acm.org` fetch failed (2026-12-19) | Crossref + Semantic Scholar abstract; record full text unread; owner/institutional access if needed |
| GitHub search API for user repos | Negative check for Lague | ✗ | `api.github.com/search/repositories?...` fetch failed; users repos endpoint returned `[]` | Leave per D-05 Unverified; no claim of existence/non-existence |
| Interactive access to Tidepool & hunar4321 demos | D-04 mandatory hands-on review | Not tested interactively; pages listed | URLs recorded; browser tools available | Owner manual review or authorized agent browser session; if impossible, explicit limitation + owner decision |

**Missing dependencies with no fallback:**
- None block **document production**.
- **D-04 hands-on review** requires an interactive browser session and reachable external sites; if neither can be achieved, final design-spec approval cannot proceed without an explicit recorded owner decision accepting the limitation. This is a **gate dependency to plan for**, not a reason to skip the task.

**Missing dependencies with fallback:**
- Web search (HTTP 402) → direct primary fetches + explicit non-exhaustive caveat.
- ACM full text → Crossref/Semantic Scholar metadata/abstract + record "full text unread".
- Playwright not in repo → use installed system browser or cache workspace externally; never install into repo in Phase 1.

## Validation Architecture

> Included because `.planning/config.json` does not set `workflow.nyquist_validation: false` (the key is absent → enabled). Phase 1 has no application code; validation here means **deterministic documentation/traceability checks plus mandatory human review gates**. Automation can prove artifacts exist, carry required status/IDs/tags, and that root authority files are untouched. Automation **cannot** prove originality, approve the design, or substitute for the D-04 hands-on review — those are human gate checks.

### Test Framework
| Property | Value |
|---|---|
| Framework | Node.js built-ins: `node:test` + `node:assert/strict` (Node v26.14.0 probed 2026-12-19; no install needed) |
| Config file | None — runner script under `checks/` is created in Wave 0 (see below) |
| Quick run command | `node .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` |
| Full suite command | `node .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs; node --test ".planning/phases/01-world-01-design-originality-approval/checks/*.test.mjs"` |

The check script scans repository files read-only (see Code Examples §7) and prints one PASS/FAIL line per check with a final `N/N checks passed` line and non-zero exit on failure. The test file exercises the scanner's own logic (banned-claim filter, threshold-marker regex, traceability enumerator) so a green run is trustworthy. Neither file adds dependencies or touches root docs.

### Phase Requirements → Test Map
| Req / Criterion | Behavior to verify | Test Type | Automated Command / Human Check | File Exists? |
|---|---|---|---|---|
| REQ-originality-prior-art | Prior-art/originality assessment exists; every claim has a tier (`Verified`/`Reported`/`Unverified`), source, observation date, overlap, limitation; D-05 corrections recorded; no "first/unprecedented" assertions | deterministic doc scan + human review | `validate-phase1.mjs` checks `d05:*`, evidence-row structure, `banned-claims:*`; analyst/owner reviews evidence quality | ❌ Wave 0 (assessment + script) |
| REQ-owner-authority | Owner approval record contains per-item status for every provisional item + authority register for out-of-approval actions; no approval claimed without dated owner entry | deterministic presence/field check + **human-only approval gate** | `validate-phase1.mjs` checks approval record fields and `status: APPROVED` gate; owner signs | ❌ Wave 0 |
| Phase 1 SC1 | Owner-approved design spec + acceptance gates (implementation, testing, security, release) exist; no application implementation before approval | deterministic doc scan + filesystem guard + **human-only owner sign-off** | `validate-phase1.mjs` checks five artifacts, four gate categories, absence of `package.json`/`src`/`node_modules`; owner sign-off | ❌ Wave 0 |
| Phase 1 SC2 | Prior-art assessment covers existing implementations, overlaps, evidence and uncertainty | deterministic structure scan + human review | `validate-phase1.mjs`; human review of sources | ❌ Wave 0 |
| Phase 1 SC3 | Every provisional World 01 item (C5+C2 direction, modes, resilience/stability/recovery theme, first-release shape) explicitly approved or unapproved by owner; unapproved items outside requirements | deterministic item-coverage check + **human-only decision** | `validate-phase1.mjs` checks ledger contains required item rows; owner marks each | ❌ Wave 0 |
| Phase 1 SC4 | Decisions/external actions outside recorded owner approval recorded as requiring explicit owner authorization | deterministic register presence check | `validate-phase1.mjs` checks authority register entries (commit/push, root-doc edits, build tooling, installs, deployment) | ❌ Wave 0 |
| D-01..D-17 traceability | Each owner decision maps to a spec section/criterion or explicit "not applicable/owner decided" note | deterministic coverage scan | `validate-phase1.mjs` iterates `D-01`..`D-17` and fails on missing IDs | ❌ Wave 0 |
| D-04 hands-on review | Tidepool + hunar4321 3D demo hands-on observation recorded with environment/date/actions/verdict, or explicit limitation + owner decision | **manual-only / observational** (external live sites; subjective interaction; cannot be unit-tested) | Human/authorized-browser session fills `HANDS-ON-REVIEW-LOG.md`; owner reviews; if not completed, owner must record explicit decision on limitation | ❌ Wave 0 |
| Acceptance-criteria quality (D-16) | Criteria carry condition/input, observable outcome, validation method; no unsupported numeric thresholds; emergence gate defined | deterministic heuristic scan + human review | `validate-phase1.mjs` `threshold-needs-evidence-or-TBD` + `owner-tag` checks; reviewer checks semantics | ❌ Wave 0 |
| World ownership (D-15) | Every mechanic/criterion row carries `W01`–`W05` owner tag; no W02–W05 mechanics included; no excluded themes presented as W01 requirements | deterministic tag/scoped-keyword scan + human review | `validate-phase1.mjs`; reviewer reads the exclusion sections | ❌ Wave 0 |
| Safety/accessibility spec | Object kinds use redundant non-colour cues; photosensitivity review required before strobe-like behaviour; privacy boundary stated | deterministic keyword/section presence + human review | `validate-phase1.mjs` section checks; human review against WCAG 2.2 SC 1.4.1 / 2.3.1 references | ❌ Wave 0 |
| Root authority unchanged | `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md` identical to Phase 1-start hashes; no commits/pushes made without authorization | deterministic hash check + git check | `validate-phase1.mjs` `root-unchanged:*`; `git status`/`git log` inspection | ❌ Wave 0 (`root-docs.sha256.json` captured at start) |

**Manual-only justification:** originality judgement, evidence-tier assignment for ambiguous sources, D-04 hands-on observation, and owner approval are inherently human/observational decisions. The script flags structure and suspicious patterns; it must never be documented as approving the design.

### Sampling Rate
- **Per artifact edit / task completion:** `node .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs`
- **Per wave merge:** full suite (`validate-phase1.mjs` + `node --test .../*.test.mjs`) — run and paste verbatim output into `01-VALIDATION-REPORT.md`; if not run, record "not started".
- **Phase gate:** full suite green + D-04 hands-on log complete (or limitation explicitly decided by owner) + signed `OWNER-APPROVAL-RECORD.md` + no unauthorized commit/push. Any missing sign-off = **not approved**, regardless of validator green.

### Wave 0 Gaps
- [ ] `.planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` — dependency-free documentation validator (Code Examples §7) covering REQ-originality-prior-art, REQ-owner-authority, SC1–SC4, D-01..D-17, owner tags, banned claims, thresholds, root-doc hashes, no-implementation guard.
- [ ] `.planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.test.mjs` — `node:test` checks for the validator's regex/filter logic (banned-claim exemptions for quoted/ban-list lines, criterion-row parsing).
- [ ] `.planning/phases/01-world-01-design-originality-approval/checks/root-docs.sha256.json` — SHA-256 baseline of `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md` taken **at Phase 1 execution start** (current tree already has uncommitted pre-existing modifications; baseline must not attribute them to Phase 1 and must not revert them).
- [ ] `docs/world-01-emergence/` — five Phase 1 artifacts: `DESIGN-SPEC.md`, `ACCEPTANCE-GATES.md`, `PRIOR-ART-ORIGINALITY-ASSESSMENT.md`, `HANDS-ON-REVIEW-LOG.md`, `OWNER-APPROVAL-RECORD.md` (location per Open Question Q1; fallback `research/emergence/`).
- [ ] `research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md` — D-05 correction ledger applied before the assessment/spec are drafted.
- [ ] `.planning/phases/01-world-01-design-originality-approval/01-VALIDATION-REPORT.md` — verbatim command outputs, exit codes, date, operator; must not claim unrun checks passed.
- [ ] D-04 hands-on session evidence (screenshots/notes/console logs or a recorded limitation) — cannot be generated by a unit test.
- **Framework install:** none — Node built-ins available (probed `node:test` ok on Node v26.14.0). Do not install test packages in Phase 1.

## Security Domain

> `security_enforcement` is absent in `.planning/config.json` → enabled. Phase 1 ships no application code, so the table maps **specification requirements and phase-process controls**, not implemented code. Future-facing controls are requirements to record in `DESIGN-SPEC.md`/`ACCEPTANCE-GATES.md`; they are not claims that a control currently exists.

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---|---|---|
| V2 Authentication | No | No accounts or login exist or are permitted in World 01 (D-14) `[VERIFIED: 01-CONTEXT.md:36]`; no authentication design. |
| V3 Session Management | No | No server sessions, cookies, tokens or backend (D-14). |
| V4 Access Control | No (application) / Yes (governance) | No app-level access control. Governance control is **owner-only approval** of design/spec changes (`PROJECT.md:64`; `REQ-owner-authority`), not an app feature. |
| V5 Input Validation | Yes (spec-level requirement for later implementation) | Spec must require validation/treatment of user-entered experiment names, discovery-log text, and any typed seed: length-bounded, stored/rendered as text (never raw HTML), encoded on output. Phase 1 creates no input-handling code. `[ASSUMED]` standard web input-handling requirements — to be specified without locking implementation. |
| V6 Cryptography | No | No cryptography feature in Phase 1 or promised in World 01; future PRNG is for simulation determinism, never security. Never imply simulation PRNG is cryptographically secure. `[ASSUMED]` |

### Known Threat Patterns for this stack / phase

| Pattern | STRIDE | Standard Mitigation (requirement recorded for Phase 1 / later phases) |
|---|---|---|
| Untrusted web pages/READMEs containing instructions or injected text during prior-art research | Spoofing / Tampering | Treat fetched page content strictly as data/claims; never execute or follow instructions found in external content; record source URL/date; quote carefully. |
| Stored XSS via saved experiment names or discovery-log text rendered in the future app | Tampering / Elevation | Spec: render user text as text, not HTML; no `innerHTML` of user strings; CSP restricting inline/third-party script in later implementation; never add remote scripts (D-14). `[ASSUMED]` standard control; record as future requirement, not implemented here. |
| Data exfiltration / silent telemetry / third-party requests (analytics, fonts, CDNs) | Information Disclosure | D-14 forbids telemetry/analytics, third-party services and cookies; spec requires no network transmission of user data; future test: inspect Network tab for third-party requests. `[VERIFIED: 01-CONTEXT.md:36]`. |
| Local-only saved data readable on a shared device | Information Disclosure | Spec documents local-only storage is readable by anyone using that browser profile; no personal data collected; provide clear/delete; document that local saves are not private from device users. `[CITED: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria]` (storage is browser-local); risk interpretation `[ASSUMED]`. |
| Quota exhaustion / eviction loss of local saves | Denial of Service / Tampering | Spec requires graceful quota-error handling (`QuotaExceededError`) and bounded saved data; no assumption of permanence; warn user over-clearing/eviction. `[CITED: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria]`. Storage mechanism still deferred (D-13). |
| Supply-chain injection / unauthorized dependency | Tampering | Phase 1 installs nothing; no `package.json`. Later phases require written proposal + owner approval + package-legitimacy gate + lockfile; no secrets in repo. `[VERIFIED: PROJECT.md:51; AGENTS.md:14,22]`. |
| Unauthorized commit/push or root-doc edits bypassing owner authority | Repudiation / Tampering | Default no commit/push (`commit_docs: false`, `git` already dirty pre-existing); baseline SHA-256 hashes at start; any root-doc edit or commit requires explicit recorded owner authorization. `[VERIFIED: .planning/config.json:5-7]`. |
| Photosensitivity / flashing from dense swarm visuals (safety, not security) | (Safety) | Spec requires photosensitivity review before any strobe-like behaviour; reference WCAG 2.2 SC 2.3.1 (no more than three flashes in any one second, or below thresholds). `[CITED: https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html]` |
| Secrets exposed in examples/approval records | Information Disclosure | Never commit secrets or personal data; owner identifier in approval record is owner-chosen; example templates use no real credentials. `[VERIFIED: AGENTS.md:22]`. |

No security audit is claimed as performed or passed in Phase 1; this is a risk/requirement mapping for the spec. Actual security assurance (CSP, dependency/supply-chain review, injection testing) belongs to Phase 4 per `.planning/ROADMAP.md:58-67` and must be run before being reported.

## Sources

### Primary (HIGH confidence — fetched/verified directly this session 2026-12-19)
- Crossref REST API — `https://api.crossref.org/works/10.1145/3681756.3697898` (Shiung & Hou, SIGGRAPH Asia 2024 Posters, pp. 1–2, DOI `10.1145/3681756.3697898`) — title/authors/venue/date.
- Crossref REST API — `https://api.crossref.org/works/10.1038/nature03236` (Couzin, Krause, Franks, Levin, *Nature* 433(7025):513–516, 2005) — correct citation/DOI.
- Crossref REST API — `https://api.crossref.org/works/10.1103/PhysRevLett.75.1226` (Vicsek et al., *Phys. Rev. Lett.* 75(6):1226–1229, 1995).
- Semantic Scholar Graph API — `https://api.semanticscholar.org/graph/v1/paper/DOI:10.1145/3681756.3697898` — abstract confirming light-sensing projection application paper.
- GitHub REST API — `https://api.github.com/repos/hunar4321/particle-life`, `.../HackerPoet/Particle-Life`, `.../fnky/particle-life`, `.../tom-mohr/particle-life-app` — licenses, dates, stars/forks, languages, descriptions.
- GitHub raw README — `https://raw.githubusercontent.com/hunar4321/particle-life/main/README.md` — demo links, Ventrella Clusters inspiration, four particle types TODO, save/load TODO.
- itch.io store page — `https://mchiver.itch.io/tidepool` (fetched 2026-12-19) — store listing claims (seeded determinism, `F` fork/drift counter, click/keys 1–7, URL sharing, desktop-mouse framing, AI-assisted code/text disclosure). **Store-page only; not playtested.**
- Internet Archive Wayback Machine — `https://web.archive.org/web/20161010024824/http://www.envirtech.com/artificial-life-lab.html` (42 captures, 2010-08-23 to 2022-12-06; page © 2011) — Envirtech Second Life virtual lab, Virtual Triops.
- MDN — `https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria` (page last modified Jan 5, 2026) — storage quota, eviction, `QuotaExceededError`, private browsing.
- Gaffer On Games — `https://gafferongames.com/post/fix_your_timestep/` (Glenn Fiedler, Jun 10, 2004) — fixed timestep, accumulator, interpolation, spiral of death, exact reproducibility rationale.
- W3C WAI — `https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html` (WCAG 2.2 SC 1.4.1) and `https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html` (SC 2.3.1).
- Craig Reynolds — `https://www.red3d.com/cwr/boids/` — boids (1986 model; SIGGRAPH '87 paper; separation/alignment/cohesion).
- In-repo authoritative and planning files read this session: `AGENTS.md`, `PROJECT.md`, `DECISIONS.md`, `ENVIRONMENT.md`, `.planning/ROADMAP.md`, `.planning/REQUIREMENTS.md`, `.planning/config.json`, `.planning/phases/01-world-01-design-originality-approval/01-CONTEXT.md` and `01-DISCUSSION-LOG.md`.
- Local environment probes (2026-12-19): `node --version` → v26.14.0; `npm.cmd --version` → 11.21.3; `git --version` → 2.56.1.windows.1; Chrome/Edge paths; Playwright browser folders; `node:test` availability.

### Secondary (MEDIUM confidence)
- Existing `research/emergence/` corpus (`EMERGENCE_RESEARCH.md`, `CONCEPT_EVALUATION.md`, `PRIOR_ART_REGISTER.md`, `RESEARCH_SOURCES.md`) — fetched 2026-12-15/16 per its own method note; used for design intent and candidate framing, **subject to D-05 corrections** recorded above.
- `.planning/intel/SYNTHESIS.md` and `.planning/INGEST-CONFLICTS.md` — internal reconciliation notes (ENVIRONMENT stale status, D1 vs D2 stack citation).
- Store-page-derived claims about Tidepool behaviour remain **Reported/Verified-store-page only** pending D-04 hands-on review (not upgraded to tested evidence).

### Tertiary (LOW confidence — leads only, do not cite as evidence)
- Web-search-based prior-art discovery unavailable (`websearch` tool returned `OpenCode Web Search requires payment (HTTP 402)` on 2026-12-19); no exhaustive search performed; absence of a hit is not evidence of absence.
- Powder Game poke-to-consequence timing (unmeasured); From Dust specifics (unconfirmed); SimLife/Eco/Niche (Unverified leads); Sebastian Lague Particle Life (Unverified; GitHub users repos probe returned `[]`, observation only); Particle Life paper full text (dl.acm.org fetch failed — abstract/metadata only).
- `.planning/ROADMAP.md` Phase 2–5 details and `research/emergence` design-reference lessons (e.g., Townscaper/Baba Is You/Opus Magnum interpretations) not re-verified this session beyond prior register levels.

## Metadata

**Confidence breakdown:**
- **Standard stack / environment:** HIGH — Phase 1 needs no packages; local tool versions and availability probed directly (Node v26.14.0, npm, git, browsers, Playwright cache). Zero installs.
- **Architecture & governance patterns:** HIGH — derived directly from owner decisions in `01-CONTEXT.md`, `REQUIREMENTS.md`, repository-root authority docs, and `.planning/config.json` (`commit_docs: false`). Recommended artifact locations/format are design proposals flagged in Assumptions Log (A1–A2).
- **Prior-art verification:** HIGH for the primary metadata/API/page facts fetched 2026-12-19 (Crossref, Semantic Scholar, GitHub API/README, Wayback, MDN, W3C, Gaffer, red3d); MEDIUM/LOW for non-exhaustive discovery (web search unavailable) and Tidepool/hunar4321 interactive behaviour (D-04 hands-on not completed). No "first/unprecedented" claim is made or verifiable.
- **Pitfalls:** HIGH for governance/traceability pitfalls grounded in explicit constraints and observed repo state; MEDIUM for security/accessibility requirement framing (future-facing, not implemented/tested).
- **Validation architecture:** HIGH for what is deterministically checkable in documents/files; the hands-on review and owner sign-off are explicitly manual/human gates.

**Research date:** 2026-12-19
**Valid until:** 2027-01-18 for stable in-repo governance decisions; re-fetch live external pages/API metadata (itch.io Tidepool, hunar4321 demo/README, Wayback, MDN/W3C if cited) **immediately before the D-04 hands-on review and before owner sign-off**, since external pages and store-listing claims can change. Re-run primary metadata checks before any public originality statement.
