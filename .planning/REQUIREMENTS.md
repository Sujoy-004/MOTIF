# Requirements: MOTIF

**Defined:** 2026-12-19
**Core Value:** "Create systems. Experiment with possibilities. Discover outcomes you never explicitly designed." — experimentation, discovery, creativity and replayability.

> Derived from the ingested repository documents. Repository-root `PROJECT.md`, `DECISIONS.md` and `ROADMAP.md` remain authoritative; `.planning/` must not override them. Requirement IDs match `.planning/intel/requirements.md`.

## v1 Requirements

### Product Identity & Scope

- [ ] **REQ-product-identity**: MOTIF is a browser-based interactive 3D experimental game platform. Core philosophy: "Create systems. Experiment with possibilities. Discover outcomes you never explicitly designed." Experimentation, discovery, creativity and replayability are the product. Approachable to ordinary players; interesting to developers, designers and technically curious contributors; not a conventional browser arcade game. Distribution is open source under the MIT License (see LICENSE). *(Acceptance: absent in source.)*
- [ ] **REQ-five-worlds-sequential**: One cohesive platform and repository (not five separate apps) presents five playable world categories on a main MOTIF screen: 01 EMERGENCE (active — the only approved implementation target), 02 SPATIAL, 03 ENVIRONMENT, 04 TOPOLOGY, 05 CONTROL. Unreleased worlds may show as unavailable / coming soon. Worlds 02–05 are research directions only and are not designed or implemented until World 01 passes its gates. **Acceptance:** Worlds 02–05 are not designed or implemented until World 01 passes its gates; unreleased worlds may show as unavailable / coming soon on the main screen.
- [ ] **REQ-world01-emergence**: World 01 EMERGENCE: players construct systems from simple components and behavioural rules; components interact autonomously and may produce complex, surprising collective behaviour. "The player creates the conditions; the simulation produces the outcome." *(Acceptance: absent in source.)* **Phase 2 prototype (complete, 2026-12-24):** delivered a first playable EMERGENCE vertical slice (Free Experiment sandbox subset: three kinds and editable directed 3x3 relationship matrix, populate/modify, start/pause/reset, observe rule-driven behaviour, change a rule and rerun, basic same-build/seed/input determinism where required by Phase 1 D-12). **Deferred to Phase 3:** full owner-approved World 01 playable build beyond this slice, remaining approved design-spec interactions/modes/balance/polish, and any Phase 3-scoped acceptance gates.


### Technology & Delivery

- [ ] **REQ-approved-stack**: The application technology consists exclusively of HTML5, React, React Three Fiber and Three.js. Not approved / not to introduce silently: Unity, Unreal, Godot, Babylon.js, Phaser, PlayCanvas, any other engine or frontend framework, backend, database, cloud infrastructure, physics engine, or third-party game service. Build tooling is a separate decision and does not grant permission to change the application stack. Any additional technology requires a written proposal (reason, alternatives, security implications, operational cost) and explicit owner approval. **Acceptance:** Any additional technology has a written proposal covering reason, alternatives, security implications and operational cost plus explicit owner approval; unapproved engines, frameworks, backends, databases, cloud infrastructure, physics engines and third-party services are excluded.
- [ ] **REQ-browser-delivery-compatibility**: Runs entirely in the browser; no desktop client install. Desktop and mobile browser compatibility are product objectives. **Acceptance:** Compatibility claims require validation on real devices/browsers.

### Originality, Open Source, Authority & Working Principles

- [x] **REQ-originality-prior-art**: Concept-level differentiation matters more than visuals/branding. Never claim a mechanic is unprecedented without evidence. Before approving a major mechanic: research existing browser/indie/game-jam/research/open-source implementations, identify overlaps, distinguish established mechanics from genuinely new combinations, document evidence and uncertainty. Prior-art leads include Artificial Life Lab and Tidepool; do not blindly copy their mechanics. **Acceptance:** A major mechanic is approved only after prior-art research documents existing implementations, overlaps, evidence and uncertainty.
- [ ] **REQ-open-source-contributions**: External contributions, bug reports, world improvements, performance/compatibility work, documentation and ideas are welcome. Open source != unrestricted write access — contributions are reviewed and validated. Selecting the software license does not establish repository governance; contribution guidelines, templates, branch protection, review requirements, CI, vulnerability reporting, release management and maintainer responsibilities remain future work requiring explicit owner approval. **Acceptance:** Contributions are reviewed and validated (no unrestricted write access); governance items require explicit owner approval.
- [x] **REQ-owner-authority**: The project owner retains final authority over product direction, gameplay decisions, technology/architecture changes, major dependencies, security policy, deployments, releases and repository governance. Agents and contributors propose; the owner approves. Connected GitHub authentication is permission capability, not standing authorization — external/irreversible operations need explicit authorization per task. **Acceptance:** External/irreversible operations need explicit authorization per task; agents and contributors propose, the owner approves.
- [ ] **REQ-working-principles**: Approved stack only; never build a future world early; no unnecessary abstractions/dependencies; preserve functioning systems; security in every significant decision; automated validation where practical; never hide failures or invent results; record decisions; proportion implementation to actual scope; escalate decisions needing approval; keep the contributor experience in mind. *(Acceptance: absent in source.)*

### Security Assurance

- [ ] **REQ-security-assurance**: Security is continuous, not a final phase (D8; root `ROADMAP.md` security gate). Within the release scope, security assurance covers: dependency and supply-chain review of everything shipped (including transitive dependencies and tooling); no secrets committed to the repository or its configuration; Content-Security-Policy (CSP) considered and applied for the deployed browser client; XSS/injection risk assessed for any user-influenced or persisted content (including retained discoveries); and minimal CI/GitHub permissions for any automation. No security control or audit may be reported as complete while areas remain unaudited (D7). **Acceptance:** Security-gate evidence for the release scope covers dependency/supply-chain review, no committed secrets, CSP and XSS/injection considerations, and minimal CI permissions; the repository contains no secrets; any unresolved or unaudited security area is reported as partial, blocked, not started or requires approval rather than claimed as complete. **Mapped to Phase 4** (Validation, Browser Compatibility & Security Assurance).

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

- **None yet.** Worlds 02–05 (SPATIAL, ENVIRONMENT, TOPOLOGY, CONTROL) remain research directions only and are gated behind World 01 passing its design, implementation, testing, security and release gates (D4). They are not approved requirements and will not be elaborated until then.

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Worlds 02–05 design or implementation | D4: research directions only; no world starts until World 01 passes all gates |
| Other engines/frameworks (Unity, Unreal, Godot, Babylon.js, Phaser, PlayCanvas, …) | D2: exclusive approved stack |
| Backend, database, cloud infrastructure, physics engine, third-party game service | D3: not approved; requires written proposal + owner approval |
| Desktop client install | D3: browser-only delivery |
| Multiplayer, leaderboards, cloud accounts, cross-device sync | Not in initial scope; requires new infrastructure + security review |
| Deferred / provisional World 01 details (beyond Phase 2 prototype): ~3 object-kind cap, exact challenge count, storage/replay mechanisms, numeric thresholds, and any broader World 01 design details not covered by the Phase 2 prototype slice; plus excluded worlds and sharing/export | The C5+C2 direction, Free Experiment/Challenges direction, resilience exclusion, Candidate A kind-set selection and scoped first-release package were approved per item on 2026-12-21 (D-01, D-02, D-06, D-07, D-08, D-11; `docs/world-01-emergence/OWNER-APPROVAL-RECORD.md`). The 2026-12-22 Phase 2 mechanics decision resolved directed 3x3 matrix semantics (Seek/Flee/Neutral) for the Phase 2 prototype only (matrix authoritative, all nine cells editable, self-interaction excluded, `Need` excluded); numeric parameters and broader deferred World 01 details remain open/deferred (D-10, D-16). No numeric threshold is approved. |
| Phase 2 prototype exclusions: full Challenges mode, sophisticated progression, multiplayer, accounts, online features, cloud storage, advanced persistence, `Need` relationship state, extra kinds/matrix expansion, Worlds 02-05 | Phase 2 outcome revised 2026-12-22 to a small first playable EMERGENCE prototype (`02-CONTEXT.md`); Phase 2 is complete and these items remain deferred/gated (not Phase 3-started) || Phase 2 prototype exclusions: full Challenges mode, sophisticated progression, multiplayer, accounts, online features, cloud storage, advanced persistence, `Need` relationship state, extra kinds/matrix expansion, Worlds 02–05 | Phase 2 outcome revised 2026-12-22 to a small first playable EMERGENCE prototype (`02-CONTEXT.md`); those items remain deferred/gated |
| Unprecedented-mechanic claims without prior-art evidence | Root PROJECT.md § Originality; PRIOR_ART_REGISTER.md bans |
| Unapproved hosting/deployment choices, repository governance | Root DECISIONS.md unresolved items; each requires explicit owner approval. Build tooling approved 2026-12-22 (D11). Phase 3 planning/implementation remains unauthorized until explicit owner approval |


## Traceability

Which phases cover which requirements. Updated during roadmap creation and reconciled after Phase 2 closure.

| Requirement | Phase | Status |
|-------------|-------|--------|
| REQ-originality-prior-art | Phase 1 | Complete ? D-17 APPROVED 2026-12-21; Phase 1 closed 2026-12-22 via owner-accepted delegated technical review |
| REQ-owner-authority | Phase 1 | Complete ? D-17 APPROVED 2026-12-21; Phase 1 closed 2026-12-22 via owner-accepted delegated technical review |
| REQ-product-identity | Phase 2 | Complete (prototype baseline) ? browser-only MOTIF identity/shell present in local prototype; ongoing product claims remain bounded by unreleased/non-production status |
| REQ-five-worlds-sequential | Phase 2 | Complete (prototype baseline) ? five-world shell shows EMERGENCE active and Worlds 02-05 visible/non-interactive Coming Soon; no future-world implementation started |
| REQ-approved-stack | Phase 2 | Complete (prototype baseline) ? app uses only approved HTML5 + React + R3F + Three.js with approved Vite/TS tooling; no unauthorized runtime deps/services added |
| REQ-working-principles | Phase 2 | Complete (prototype baseline) ? scope kept to approved slice, decisions recorded, validation run, no future worlds started; continues as an ongoing principle |
| REQ-world01-emergence | Phase 2 (first playable prototype) + Phase 3 (full build) | **Partial** ? Phase 2 delivered first playable EMERGENCE prototype slice; larger approved-design build, remaining interactions/modes/polish, and Phase 3 acceptance remain deferred to Phase 3 (not started) |
| REQ-browser-delivery-compatibility | Phase 4 | Deferred ? browser-only prototype exists, but real-device/browser compatibility validation and any compatibility claim remain Phase 4 work |
| REQ-security-assurance | Phase 4 | Deferred ? baseline CSP/no-secrets/local checks exist, but full release-scope security assurance evidence remains Phase 4 work |
| REQ-open-source-contributions | Phase 5 | Deferred ? MIT/public repo/review posture exists; governance/release-management controls remain Phase 5 / owner-approval work |

**Coverage:**
- v1 requirements: 10 total
- Mapped to phases: 10
- Unmapped: 0 ✓

**Phase 1 status note (2026-12-22):** `REQ-originality-prior-art` and `REQ-owner-authority` are covered by the Phase 1 plan set. The owner recorded the D-17 §3 decision as **APPROVED** on 2026-12-21 by written authorization and on 2026-12-22 accepted the completed delegated technical review as the Phase 1 administrative closure basis (`docs/world-01-emergence/DELEGATED-TECHNICAL-REVIEW-2026-12-22.md`; outcome: no critical design flaw requiring reversal). Attestation disposition is recorded in `OWNER-APPROVAL-RECORD.md` §3: attestation 1 checked as directly supported by the owner's written statement, attestations 2–4 visibly unchecked and closed by transparent owner-accepted delegated-review substitution; no signature supplied. Phase 1 UAT and verification closed through the GSD workflow on 2026-12-22. Qualifications preserved: D-04 limitation exception is not a completed hands-on review; D-05 conditions and limitations stand; D-16 five corrections and four §12.2 TBD thresholds stand; provisional/deferred details remain deferred; no runtime, security, performance or novelty guarantee is established.

**Phase 2 scope note (historical context, 2026-12-22; Phase 2 complete 2026-12-24):** the owner revised the Phase 2 outcome to **Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype** and approved build tooling (Vite 8.4.4 + TypeScript 7.0.2 on exact `ENVIRONMENT.md` pins; `DECISIONS.md` D11/D12). Decisions were recorded in `.planning/phases/02-platform-foundation-motif-shell/02-CONTEXT.md`. Phase 2 delivered a small playable prototype slice of `REQ-world01-emergence` alongside `REQ-product-identity`, `REQ-five-worlds-sequential`, `REQ-approved-stack` and `REQ-working-principles`; full approved-design build remains Phase 3. The "not authorized/started" statement from 2026-12-22 is historical and no longer current status. Worlds 02-05 remain out of scope; no numeric thresholds approved.

*Requirements defined: 2026-12-19*
*Last updated: 2026-12-24 ? reconciled after Phase 2 completion: traceability distinguishes completed Phase 2 prototype slice from deferred Phase 3/4/5 work; historical 2026-12-22 context preserved*
