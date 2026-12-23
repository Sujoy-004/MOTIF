# Roadmap: MOTIF

## Overview

This roadmap covers the first milestone: releasing **World 01 EMERGENCE** as a playable browser build on the approved stack after it passes the design, implementation, testing, security and release gates defined in repository-root `ROADMAP.md`. Repository-root `PROJECT.md`, `DECISIONS.md` and `ROADMAP.md` remain authoritative; this file is GSD operational planning and does not override them. Worlds 02–05 (SPATIAL, ENVIRONMENT, TOPOLOGY, CONTROL) are not phases here — they remain research directions and cannot begin until World 01 is released (D4). The existing research corpus and verified environment baseline are complete inputs, not phases. No application implementation has started; Phase 1 produces the owner-approved design specification that unblocks implementation, and each later phase depends on the prior gate. On 2026-12-22 the owner revised the Phase 2 outcome to **Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype** (D11/D12; `.planning/phases/02-platform-foundation-motif-shell/02-CONTEXT.md`): Phase 2 includes a small genuinely playable first EMERGENCE slice, not only the shell. Phase 2 planning/implementation still require explicit owner authorization.

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (1.1, 1.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

## Phases

- [x] **Phase 1: World 01 Design & Originality Approval** - Owner-approved World 01 design specification and acceptance gates backed by prior-art evidence (completed 2026-12-22)
- [x] **Phase 2: Platform Foundation & MOTIF Shell** - Browser-only platform foundation and DOM-first five-world shell with World 01 EMERGENCE active, plus a small genuinely playable first EMERGENCE prototype (outcome revised 2026-12-22: Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype) (completed 2026-12-23)
- [ ] **Phase 3: World 01 EMERGENCE Playable Build** - Playable browser build implementing the owner-approved World 01 design specification
- [ ] **Phase 4: Validation, Browser Compatibility & Security Assurance** - Testing and security gates evidenced with real-device/browser validation
- [ ] **Phase 5: Release Gate & Open-Source Readiness** - Released from a reviewed commit with owner authorization, rollback path and reviewed-contribution posture

## Phase Details

### Phase 1: World 01 Design & Originality Approval
**Goal**: Produce an owner-approved World 01 EMERGENCE design specification and acceptance gates, grounded in verified prior-art/originality evidence rather than provisional recommendations.
**Depends on**: Nothing (first phase)
**Requirements**: REQ-originality-prior-art, REQ-owner-authority
**Success Criteria** (what must be TRUE):
  1. An owner-approved World 01 EMERGENCE design specification exists with acceptance gates covering implementation, testing, security and release; no application implementation begins before this approval.
  2. A prior-art/originality assessment for the chosen core mechanic is documented with existing implementations, overlaps, evidence and uncertainty; no mechanic is approved without it and no "unprecedented" claim is made without evidence.
  3. Every provisional research item considered for World 01 (C5+C2 direction, modes, resilience/stability/recovery theme, first-release shape) is explicitly marked approved or unapproved by the owner; unapproved items remain provisional and outside requirements.
  4. Any decision or external action outside recorded owner approval is recorded as requiring explicit owner authorization.
**Plans**: 5/5 plans complete (execution complete; D-17 owner decision recorded 2026-12-21; UAT 6/6 and verification passed 2026-12-22; Phase 1 complete 2026-12-22)
- [x] 01-01-PLAN.md
- [x] 01-02-PLAN.md
- [x] 01-03-PLAN.md
- [x] 01-04-PLAN.md
- [x] 01-05-PLAN.md
### Phase 2: Platform Foundation & MOTIF Shell
**Outcome (revised 2026-12-22 by owner): Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype.**
**Goal**: A browser-only MOTIF platform foundation on the exclusive approved stack, presenting five worlds with World 01 EMERGENCE active and Worlds 02–05 shown as unavailable / coming soon, plus a small but genuinely playable first EMERGENCE prototype rendered through React Three Fiber / Three.js in the approved Candidate A direction. (Owner decisions: `DECISIONS.md` D11/D12; `.planning/phases/02-platform-foundation-motif-shell/02-CONTEXT.md`.)
**Depends on**: Phase 1
**Requirements**: REQ-product-identity, REQ-five-worlds-sequential, REQ-approved-stack, REQ-working-principles, REQ-world01-emergence (first playable slice)
**Success Criteria** (what must be TRUE):
  1. The platform builds and runs entirely in a desktop browser using only HTML5 + React + React Three Fiber + Three.js; no backend, database, cloud infrastructure, physics engine, third-party game service, unapproved engine/framework or desktop client is introduced. Build tooling is the owner-approved **Vite 8.4.4 + TypeScript 7.0.2** on the exact verified `ENVIRONMENT.md` pins (D11, 2026-12-22): package lockfile committed; working `dev`, `build` and `preview` scripts; `npm.cmd`/`npx.cmd` Windows workflow documented; offline installation capability preserved; no ESLint, Vitest, routing libraries or other dependencies without concrete need and written justification.
  2. The MOTIF main screen is a DOM-first semantic shell presenting all five worlds, marking World 01 EMERGENCE as the only active target, and showing Worlds 02–05 as visible non-interactive Coming Soon entries; accessible semantic DOM for navigation, controls and status; no World 02–05 features are designed or built; the world-selection screen is not a 3D navigation experiment.
  3. Selecting EMERGENCE opens the real playable prototype at a working interactive R3F/Three.js simulation (not a placeholder, static scene, animated background or decorative controls): a ready-to-run populated default experiment demonstrates at least one meaningful asymmetric relationship (preferably opposing Seek/Flee responses); the player can configure the three kinds Seeking, Fleeing, Neutral and their editable directed 3×3 relationship matrix (Seek/Flee/Neutral; rows act, columns target; reverse pairs independent; matrix authoritative and not hardcoded by kind identity; diagonal same-kind cells apply to distinct entities of the same kind; self-interaction excluded), populate or modify the experiment, start/pause/reset, observe entities behaving according to the configured rules, and change a matrix cell and rerun to observe a behavioural difference. Ordered pairs are evaluated independently; Seek/Flee use the same neighbourhood concept; updates are applied consistently per tick; coincident distinct entities are handled deterministically and safely; same-build/seed/input deterministic behaviour is preserved where required by Phase 1 D-12. Numeric radius, force law, strength, timestep and parameters remain open implementation choices, not locked thresholds. The `Need` state, extra kinds and matrix expansion are not introduced.
  4. Foundation guardrails are in place: responsive and accessible from day one (desktop and mobile layouts, semantic HTML, keyboard navigation, reduced-motion support, status indicators not relying on colour alone); restrained experimental-laboratory visual direction (dark, calm, technical; clear hierarchy; restrained accent colours; focused on simulation and behaviour) with a compact UI specification for the main screen and EMERGENCE gameplay screen; minimal appropriate CSP/security baseline validated against development and production-preview builds; contributor/development setup section in README; one automated Playwright smoke test that enters EMERGENCE, interacts with the prototype and observes a working result; no CI in this phase; no secrets committed.
  5. Scope boundaries and working principles are respected: no full Challenges mode, sophisticated progression, multiplayer, accounts, online features, cloud storage, advanced persistence or Worlds 02–05 functionality; the prototype is not claimed production-ready, scientifically validated, fully balanced or complete; no unnecessary abstractions/dependencies; decisions recorded; honest status reporting.
**Plans**: TBD
**UI hint**: yes

### Phase 3: World 01 EMERGENCE Playable Build
**Goal**: A playable browser build of World 01 EMERGENCE that builds on the Phase 2 first playable prototype to implement the owner-approved design specification, letting players construct systems whose autonomous interactions produce outcomes they did not explicitly script.
**Depends on**: Phase 2
**Requirements**: REQ-world01-emergence
**Success Criteria** (what must be TRUE):
  1. In the browser, a player can construct a system from simple components and behavioural rules, start the simulation, and observe autonomous component interactions produce collective behaviour matching the owner-approved World 01 design specification.
  2. Every core interaction and mode promised by the owner-approved design specification is playable in the build; no feature beyond that specification — and no World 02–05 feature — is implemented.
  3. The build satisfies the emergence design gate recorded at Phase 1: macro outcomes are not scripted canned results, and the defined small change in conditions produces the qualitative behaviour change required by the approved specification.
  4. The playable 3D interface exposes the controls and feedback defined in the approved design specification and runs on the approved stack only, with no unauthorized dependency.
**Plans**: TBD
**UI hint**: yes

### Phase 4: Validation, Browser Compatibility & Security Assurance
**Goal**: Testing and security gates are evidenced for World 01: automated validation has actually run, desktop and mobile browser compatibility is checked on real devices/browsers, and continuous security review is complete for the release scope.
**Depends on**: Phase 3
**Requirements**: REQ-browser-delivery-compatibility, REQ-security-assurance
**Success Criteria** (what must be TRUE):
  1. Automated validation within the approved stack has actually been executed and recorded; no test, build or audit is reported as passed without evidence, and any failures or unverified areas are reported as partial, blocked, not started or requires approval.
  2. Desktop and mobile browser compatibility has been exercised on real devices/browsers before any compatibility claim; any unsupported device/browser or limitation is documented.
  3. Security gate evidence exists for the release scope: dependency/supply-chain review, no secrets in the repository, CSP/XSS/injection considerations, and minimal CI permissions.
  4. World 01 remains a browser-only application with no backend, database, cloud infrastructure, physics engine or third-party service introduced; any new dependency or technology has a written proposal and explicit owner approval.
**Plans**: TBD

### Phase 5: Release Gate & Open-Source Readiness
**Goal**: World 01 EMERGENCE is released from a reviewed source commit with explicit owner authorization, a known rollback path, and a reviewed-contribution posture in which contributions are reviewed and validated while unapproved governance controls remain unconfigured and pending owner approval.
**Depends on**: Phase 4
**Requirements**: REQ-open-source-contributions
**Success Criteria** (what must be TRUE):
  1. World 01 EMERGENCE is publicly playable in a browser from the release build, with an identifiable source commit and deployment made only from reviewed code.
  2. Explicit owner authorization for the release/deployment is recorded before release, and a rollback path is documented and known.
  3. Contributions are reviewed and validated with no unrestricted write access, and the repository remains public under the MIT License; review is required for every contribution and is not claimed to be automated or enforced by controls that have not been approved.
  4. Unapproved governance controls are not represented as already configured or enforced: branch protection, review requirements, CI policy, contribution guidelines, issue/PR templates, vulnerability reporting, release management and maintainer responsibilities remain explicitly marked as requiring owner approval. Repository-level review is a posture/requirement only until the owner approves the specific governance controls that would enforce it.
**Plans**: TBD

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. World 01 Design & Originality Approval | 5/5 | Complete — D-17 approved 2026-12-21; UAT 6/6 + verification passed 2026-12-22 | 2026-12-22 |
| 2. Platform Foundation & MOTIF Shell | 1/1 | Complete — context gathered 2026-12-22 (scope revised to include first playable EMERGENCE prototype); planning/execution require explicit owner authorization | 2026-12-23 |
| 3. World 01 EMERGENCE Playable Build | 0/TBD | Not started | - |
| 4. Validation, Browser Compatibility & Security Assurance | 0/TBD | Not started | - |
| 5. Release Gate & Open-Source Readiness | 0/TBD | Not started | - |

### Phase 1 Complete — World 01 Design & Originality Approval (closed 2026-12-22)
- All 5 plans (01-01 through 01-05) executed sequentially on main working tree; all task-output commits landed
- All plan artifacts created; validation report re-verified 2026-12-20 15:05 IST (root-doc SHA-256 4/4, D-traceability 17/17, REQ coverage 2/2)
- 2026-12-21 maintenance reconciliation: DESIGN-SPEC v3 (Candidate B/C scoped to W01, §5.3 relationship/placement contracts, §15.6 rubric wording aligned to W01-owned C2 changes and observation-window limits), prior-art PA-01..PA-12 with partial owner-observed evidence, stale validator references corrected, validation report re-verified with actual shell checks
- D-04 gate: owner limitation exception recorded 2026-12-21 — owner accepted L-01–L-06 as an explicit exception; remaining Tidepool T5–T11 and hunar4321 3D/controls NOT performed; `OWNER-APPROVAL-RECORD.md` row 15 set `Approved` for the limitation exception with owner initials S_J_Y and date 2026-12-21 — not a completed hands-on review
- D-05 gate: owner approval recorded 2026-12-21 — `OWNER-APPROVAL-RECORD.md` row 14 set `Approved` with owner initials S_J_Y and date 2026-12-21 after the four conditions on the earlier same-day `Conditional` acceptance were fulfilled through documented changes (PA-11 evidence reclassified `Reported`; evidence tiers harmonized; Couzin citation and PA-07 classification corrected with history retained; HackerPoet/Particle-Life, fnky/particle-life and tom-mohr/particle-life-app explicitly excluded pending documentation); the historical conditional entry is preserved; approval is not a certification of exhaustive research, originality/uniqueness or feasibility and is not approval of any mechanic or the design
- D-16 gate: owner approval recorded 2026-12-21 — `OWNER-APPROVAL-RECORD.md` row 13 set `Approved` with owner initials S_J_Y and date 2026-12-21 after the five conditions on the earlier same-day `Conditional` decision were fulfilled (§15.6 S/C/U classification and measurement framework; Candidate A hypothetical examples; W01-D-08 dependency record; reproducibility protocol; four §12.2 thresholds kept TBD with ownership and stale cross-references corrected); the historical conditional entry is preserved; approval is not of any numeric threshold, mechanic or the design
- Per-item ledger: all 17 rows `Approved` as of 2026-12-21 (rows 1–4, 6–12, 16 and 17 recorded with owner initials S_J_Y under explicit owner delegation; rows 5, 13, 14 and 15 retain earlier conditions)
- Owner decision: final sign-off (§3, D-17) is **recorded APPROVED 2026-12-21 by written authorization**; on 2026-12-22 the owner accepted the completed delegated technical review (`docs/world-01-emergence/DELEGATED-TECHNICAL-REVIEW-2026-12-22.md`; reviewer ChatGPT; no critical design flaw requiring reversal) as the Phase 1 administrative closure basis. Attestation disposition: 1 checked as directly supported; 2–4 visibly unchecked and closed by owner-accepted delegated-review substitution; no signature supplied or fabricated. Commit/push authorization for Phase 1 closeout recorded in `OWNER-APPROVAL-RECORD.md` §2 (limited to Phase 1 closeout).
- W01-D-08 gate: owner selection recorded 2026-12-21 — `OWNER-APPROVAL-RECORD.md` row 5 set `Approved` with owner initials S_J_Y and date 2026-12-21; Candidate A (Abstract behavioural kinds: Seeking, Fleeing, Neutral) selected; the ~3-kind cap remains provisional and matrix/Neutral semantics remain unresolved; the selection approves the kind set only.
- Closure evidence: UAT 6/6 passed (status `complete`), `01-VERIFICATION.md` status `passed` (18/18 must-haves verified, covered digest `v4:sha256:ae830f01f219731d2c29c663fd1a6735f3baf4043215b1d07dfa55e84d2980b5`), validator 14/14 and tests 10/10 pass, `01-SECURITY.md` 10/10 threats closed (`threats_open: 0`).
- Phase status: design baseline **OWNER-APPROVED 2026-12-21** (D-17 written authorization); **Phase 1 complete 2026-12-22**. Qualifications preserved: D-04 limitation exception (Tidepool T5–T11, hunar4321 3D/controls NOT performed); D-05 conditions/limitations; D-16 five corrections and four §12.2 thresholds remain `TBD`; deferred details remain deferred; no runtime/security/performance proof or novelty guarantee. No implementation or Phase 2 work started. Phase 2 context gathered 2026-12-22 (scope revised to include first playable EMERGENCE prototype; owner decisions in `.planning/phases/02-platform-foundation-motif-shell/02-CONTEXT.md`); planning/scaffolding/implementation still require explicit owner authorization.
