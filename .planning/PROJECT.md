# MOTIF

## What This Is

MOTIF is an open-source, browser-based interactive 3D experimental game platform where players construct systems from simple components and behavioural rules, then discover outcomes the designers never explicitly scripted. One cohesive platform presents five sequential worlds, with **World 01 EMERGENCE** as the only approved implementation target and Worlds 02–05 as gated research directions. It is not a conventional browser arcade game.

> **Authority:** This file is GSD operational context derived from the ingested repository documents. The repository-root `PROJECT.md`, `DECISIONS.md` and `ROADMAP.md` remain the authoritative product documents; `.planning/` must not override them.

## Core Value

**"Create systems. Experiment with possibilities. Discover outcomes you never explicitly designed."** — experimentation, discovery, creativity and replayability are the product. The player creates the conditions; the simulation produces the outcome.

## Requirements

### Validated

- ✓ **REQ-originality-prior-art** — Phase 1: prior-art/originality assessment PA-01..PA-12 with D-03 tiers recorded; D-05 approved 2026-12-21 with conditions/limitations preserved; no unprecedented-mechanic claim made.
- ✓ **REQ-owner-authority** — Phase 1: all 17 per-item ledger rows and the D-17 decision recorded (D-17 APPROVED 2026-12-21 by owner written authorization); Phase 1 administrative closure 2026-12-22 via owner-accepted delegated technical review (`docs/world-01-emergence/DELEGATED-TECHNICAL-REVIEW-2026-12-22.md`); external actions outside that limited authorization remain gated.

### Active

- [ ] **REQ-product-identity** — Browser-based interactive 3D experimental game platform under the MIT License, with the established philosophy, audience and non-arcade positioning.
- [ ] **REQ-five-worlds-sequential** — One cohesive platform showing five worlds on a main screen; World 01 is the only active target and Worlds 02–05 show as unavailable / coming soon and are never designed or implemented until World 01 passes its gates.
- [ ] **REQ-world01-emergence** — Players construct systems from simple components and behavioural rules that interact autonomously and may produce complex, surprising collective behaviour.
- [ ] **REQ-approved-stack** — Application technology is exclusively HTML5 + React + React Three Fiber + Three.js; any additional technology requires a written proposal and explicit owner approval.
- [ ] **REQ-browser-delivery-compatibility** — Runs entirely in the browser with no desktop install; desktop and mobile browser compatibility are objectives and require validation on real devices/browsers before any claim.
- [ ] **REQ-open-source-contributions** — Contributions are reviewed and validated (no unrestricted write access); repository governance items remain future work requiring explicit owner approval.
- [ ] **REQ-working-principles** — Approved stack only, never build future worlds early, no unnecessary abstractions/dependencies, preserve functioning systems, security in every significant decision, automated validation where practical, honest reporting, recorded decisions, right-sized implementation, escalation of approval decisions, contributor experience in mind.
- [ ] **REQ-security-assurance** — Continuous security assurance (D8; security gate): dependency/supply-chain review, no committed secrets, CSP and XSS/injection consideration, and minimal CI permissions — evidenced for the release scope in Phase 4.

Detailed v1 requirement definitions and acceptance criteria live in `.planning/REQUIREMENTS.md`.

### Out of Scope

- **Design or implementation of Worlds 02–05 (SPATIAL, ENVIRONMENT, TOPOLOGY, CONTROL)** — research directions only; gated behind World 01 passing its design, implementation, testing, security and release gates (D4; root `ROADMAP.md`).
- **Other engines/frameworks** (Unity, Unreal, Godot, Babylon.js, Phaser, PlayCanvas, etc.) — excluded by the exclusive approved stack (D2).
- **Backend, database, cloud infrastructure, physics engine, third-party game service, desktop client** — not approved; browser-only delivery (D3). Any addition requires a written proposal (reason, alternatives, security implications, operational cost) and explicit owner approval.
- **Multiplayer, leaderboards, cloud accounts, cross-device sync** — not in initial scope; would need new infrastructure and security review.
- **Approved World 01 direction vs deferred/provisional detail** — the C5 Keystone Cascade Designer + C2 Perturbation Engineer direction, Free Experiment/Challenges modes, first-release package direction and Candidate A object-kind set were approved per item on 2026-12-21 (D-01, D-02 range, D-06, D-07 exclusion, D-08, D-11). The ~3-kind cap, exact challenge count, matrix/Neutral semantics, storage/replay mechanisms and all numeric thresholds remain deferred/provisional and are **not approved**; excluded features (resilience theme, file export/sharing, Worlds 02–05 mechanics) remain unapproved. See `docs/world-01-emergence/OWNER-APPROVAL-RECORD.md` and `DESIGN-SPEC.md` §14.
- **Unprecedented-mechanic claims** — banned without prior-art evidence (root `PROJECT.md` § Originality; `research/emergence/PRIOR_ART_REGISTER.md`).
- **Unapproved build tooling, hosting/deployment choices, and repository governance** — each remains an open owner decision (root `DECISIONS.md` unresolved items).

## Context

- **Status (2026-12-22):** Public GitHub repository https://github.com/Sujoy-004/MOTIF, branch `main`, initial commit `29a6b2b`. MIT License approved (D9) and public repository published (D10). Four Emergence research documents exist under `research/emergence/`. Verified local environment baseline is recorded in `ENVIRONMENT.md`. Application implementation has not started; no playable build exists. Phase 1 (World 01 Design & Originality Approval) is complete: D-17 design baseline APPROVED 2026-12-21 by written authorization; UAT 6/6 and verification passed through GSD on 2026-12-22; administrative closure via owner-accepted delegated technical review (`docs/world-01-emergence/DELEGATED-TECHNICAL-REVIEW-2026-12-22.md`).
- **Developer-facing success metric (owner-supplied):** World 01 EMERGENCE passes all gates (design, implementation, testing, security, release) with a playable browser build.
- **Target runtime (owner-supplied):** browser-only — desktop and mobile browsers — on HTML5 + React + React Three Fiber + Three.js.
- **Current next step:** Phase 2 (Platform Foundation & MOTIF Shell) is ready to plan in GSD but NOT started; any implementation/scaffolding requires explicit owner authorization and the separate build-tooling decision.
- **Design approval state (2026-12-22):** the owner-approved World 01 design specification (`docs/world-01-emergence/DESIGN-SPEC.md` v6) is the baseline. C5+C2 direction, Free Experiment primary mode, resilience exclusion, object-kind Candidate A and the first-release package direction are approved per item; the ~3-kind cap, exact challenge count, matrix/Neutral semantics, storage/replay mechanisms and all numeric §12.2 thresholds remain deferred; resilience theme and file export/sharing are excluded; D-04 is an owner-approved limitation exception (Tidepool T5–T11 and hunar4321 3D/controls NOT performed); D-05 conditions/limitations and D-16 five corrections stand; no runtime, security, performance or novelty guarantee is established.
- **Prior-art caution:** `PRIOR_ART_REGISTER.md` distinguishes Verified / Reported / Unverified entries; do not cite Unverified items (including the full Couzin et al. 2005 citation/DOI) until re-verified. Banned until re-verified: "first/no other game does X", "resilience makes us different", "emergence is intuitive", "runs well on mobile", "two modes complement each other". Every mechanic should be tagged with its owning world in design docs.
- **Environment:** `ENVIRONMENT.md` records the verified baseline (Node v26.14.0 LTS, npm 11.21.3, React 19.3.1, React-DOM 19.3.1, Three.js 0.187.0, React Three Fiber 9.8.2, TypeScript 7.0.2, Vite 8.4.4, @vitejs/plugin-react 6.3.1, Playwright Test 1.66.0) and browser smoke-test results; consult and reuse it rather than re-auditing. Build tooling choice is a separate unresolved owner decision — the recorded dev pins are environment baseline, not approval of build tooling. Use `npm.cmd` / `npx.cmd` (PowerShell blocks `npm.ps1`). Its "no git repository / no license" lines describe the earlier 2026-12-15 state and are superseded by D9/D10; its stack citation to "D1" is a label defect for D2 (see `.planning/INGEST-CONFLICTS.md`).
- **Optional Graphify tooling:** local-only developer tool, not part of MOTIF runtime or contributor requirements; graph generation is optional and code-only; never run semantic LLM extraction without explicit owner approval (root `AGENTS.md`).
- **Conflict report:** `.planning/INGEST-CONFLICTS.md` — 0 blockers, 0 warnings, 5 auto-resolved INFO entries.

## Constraints

- **[Tech stack]** Application technology is exclusively HTML5 + React + React Three Fiber + Three.js (D2); build tooling is a separate, still-unresolved owner decision; any additional technology requires a written proposal and explicit owner approval.
- **[Delivery]** Browser-only on desktop and mobile browsers; no desktop client install; no backend, database, cloud infrastructure, physics engine or third-party game service is approved (D3).
- **[Scope & release sequence]** One cohesive platform; five worlds released sequentially (Emergence → Spatial → Environment → Topology → Control); World 01 has priority until its gates pass; no world starts early (D4).
- **[Gates — every world]** Design gate: mechanic survives prior-art/originality research and scope is small and understandable. Implementation gate: approved stack only, no unauthorized dependencies. Testing gate: automated validation actually run; desktop and mobile compatibility checked on real devices/browsers before any compatibility claim. Security gate: dependency/supply-chain review, no secrets in repo, CSP/XSS/injection considered, minimal CI permissions — security is continuous, not a final phase. Release gate: owner authorization, identifiable source commit, production deployment only from reviewed code, rollback path known.
- **[Pipeline expectations]** Future work, not yet built: PR validation, automated builds, unit/integration tests, browser end-to-end tests, static analysis, dependency auditing, security scanning, artifact verification, main-branch protection, controlled production deployments, release tagging, rollback. Hosting/deployment infrastructure is chosen after real application requirements are known; a browser-only client needs no backend by default; do not overengineer for hypothetical traffic.
- **[Authority]** The owner retains final authority over product direction, gameplay decisions, technology/architecture changes, major dependencies, security policy, deployments, releases and repository governance. Agents and contributors propose; the owner approves. Connected GitHub authentication is capability, not standing authorization; external/irreversible operations need explicit per-task authorization (D6).
- **[Originality]** Concept-level differentiation matters more than visuals/branding; prior-art research must document evidence and uncertainty before a major mechanic is approved; no unprecedented-mechanic claims without evidence.
- **[Open source]** MIT License (D9); public repository (D10); contributions reviewed and validated with no unrestricted write access; repository governance is unconfigured and requires explicit owner approval (D5).
- **[Honesty]** Never claim tests passed without running them, deployments without verifying, or audits complete while areas remain unaudited; report status as completed / partial / blocked / not started / requires approval (D7).
- **[Security]** Security is continuous across dependencies, supply chain, secrets, XSS/injection, CSP, CI/GitHub permissions, provenance and privacy; never commit secrets (D8).

## Key Decisions

Locked ADR decisions from root `DECISIONS.md` (approved D1–D10). Root `DECISIONS.md` is authoritative; changes are mirrored here only to reflect their effect.

<decisions>
D1 (locked) — Project name is MOTIF; local directory `MOTIF`; public GitHub repository `MOTIF` at https://github.com/Sujoy-004/MOTIF. No rename without explicit owner approval.
D2 (locked) — Approved application stack is exclusive: HTML5 + React + React Three Fiber + Three.js. No other engine/framework (Unity, Unreal, Godot, Babylon.js, Phaser, PlayCanvas all excluded).
D3 (locked) — Browser-only delivery; no desktop client. No backend/database/cloud/physics/third-party game service approved. Additional technology requires proposal + approval.
D4 (locked) — Five worlds, released sequentially: Emergence → Spatial → Environment → Topology → Control. One cohesive platform/repo. World 01 priority until its gates pass; no world starts early.
D5 (locked) — Open-source project; reviewed contributions only (no unrestricted write access).
D6 (locked) — Human owner retains final authority over product, architecture, dependencies, security policy, deployment, releases, governance. Agents escalate significant decisions; connected GitHub auth is capability, not standing authorization.
D7 (locked) — Honesty rules: never claim tests passed without running them, deployments without verifying, or audits complete while areas remain unaudited. Report status as completed / partial / blocked / not started / requires approval.
D8 (locked) — Security is continuous (dependencies, supply chain, secrets, XSS/injection, CSP, CI/GitHub permissions, provenance, privacy). Never commit secrets.
D9 (locked) — MOTIF is licensed under the MIT License; owner approval recorded 2026-12-19.
D10 (locked) — Public GitHub repository created at https://github.com/Sujoy-004/MOTIF; initial commit `29a6b2b` published on 2026-12-19.
</decisions>

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| D1 — Project name is MOTIF | Stable identity; owner decision, no rename without approval | Locked (Task 001) |
| D2 — Exclusive application stack (HTML5 + React + R3F + Three.js) | Constrains architecture and dependency choices | Locked (Task 001) |
| D3 — Browser-only; no backend/database/cloud/physics/service | Delivery model and security boundary | Locked (Task 001) |
| D4 — Five worlds released sequentially; World 01 priority | Roadmap ordering; prevents premature world work | Locked (Task 001) |
| D5 — Open source with reviewed contributions only | Contribution governance posture | Locked (Task 001) |
| D6 — Owner retains final authority | Human approval gate for all significant/external actions | Locked (Task 001) |
| D7 — Honesty rules for status reporting | Prevents unverified success claims | Locked (Task 001) |
| D8 — Security is continuous | Security owned in every significant decision | Locked (Task 001) |
| D9 — MIT License | Approved license | Locked (owner approval 2026-12-19) |
| D10 — Public GitHub repository | Approved public repository and initial commit | Locked (owner approval 2026-12-19) |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone**:
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-12-22 after Phase 1 — Phase 1 validated requirements moved; design approval state and deferred items synchronized; no implementation started*
