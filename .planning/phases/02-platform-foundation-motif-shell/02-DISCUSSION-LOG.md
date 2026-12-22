# Phase 2: Platform Foundation & MOTIF Shell - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-12-22
**Phase:** 2-Platform Foundation & MOTIF Shell
**Outcome (owner-revised 2026-12-22):** Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype
**Areas discussed:** Build tooling & language baseline, Shell form & World 01 entry, Phase 2 foundation scope & guardrails, Shell UX baseline & visual direction, Mandatory scope correction (playable first EMERGENCE prototype), Prototype mechanics (Candidate A semantics)

---

## Build tooling & language baseline

| Option | Description | Selected |
|--------|-------------|----------|
| Vite 8.4.4 + TypeScript 7.0.2 on ENVIRONMENT.md pins | Exact verified pins; offline-installable; no re-audit; type safety for React/R3F/Three | ✓ |
| Vite 8.4.4 + plain JavaScript | Fewer moving parts; drops the verified TypeScript baseline | |
| Other tooling proposal | Requires written reason/alternatives/security/operational cost per REQ-approved-stack | |

**User's choice:** Option A — Vite 8.4.4 + TypeScript 7.0.2 using the exact verified versions in `ENVIRONMENT.md`; commit the package lockfile; working `dev`, `build`, `preview` scripts; document `npm.cmd` / `npx.cmd` Windows workflow; preserve offline installation capability; no ESLint, Vitest, routing libraries or other dependencies without concrete need and written justification.
**Notes:** Also authorized a narrowly scoped update to root `DECISIONS.md` to record the build-tooling decision and the revised Phase 2 outcome; no unrelated changes to protected root authority documents.

---

## Shell form & World 01 entry

| Option | Description | Selected |
|--------|-------------|----------|
| DOM-first semantic shell with functional R3F/Three.js World 01 experience | Accessible semantic DOM navigation/controls/status; functional R3F/Three.js World 01 environment (not decorative); EMERGENCE opens real playable prototype | ✓ |
| 3D-navigable R3F canvas with DOM overlay | Five worlds as 3D objects; accessible DOM overlay; W01 placeholder | |
| Pure DOM shell with 3D only later in World 01 | Lightest, but does not exercise the 3D stack in Phase 2 | |

**User's choice:** Option A — DOM-first semantic shell with a functional R3F/Three.js World 01 experience. Main screen presents all five worlds; EMERGENCE is the only active world; Worlds 02–05 visible but non-interactive, marked Coming Soon; accessible semantic DOM for navigation, controls and status; R3F/Three.js renders the actual World 01 interactive environment; selecting EMERGENCE opens the real playable prototype, not a placeholder; keep shell simple, no 3D navigation experiment for world selection.
**Notes:** Tied to the section 5 scope correction (playable prototype).

---

## Phase 2 foundation scope & guardrails

| Option | Description | Selected |
|--------|-------------|----------|
| Minimal foundation only | Scaffold + shell + build/dev scripts + .gitignore; no test harness, security policy, or CI yet | |
| Foundation with guardrails, extended to support playable prototype | Scaffold/build config, working shell, minimal CSP/security baseline validated dev + production-preview, README contributor setup, one automated Playwright smoke test, no CI, no unnecessary deps | ✓ |
| Foundation + CI | Above plus GitHub Actions workflow (requires explicit approval of a CI policy) | |

**User's choice:** Option B — Foundation with guardrails, extended to support a playable prototype. Include application scaffold/build config; working MOTIF shell; minimal appropriate CSP/security baseline validated against development and production-preview builds; contributor/development setup section in README; one automated Playwright smoke test; no CI; no unnecessary additional dependencies. The Playwright test must verify a user can enter EMERGENCE, interact with the prototype, and observe a working result — not merely homepage load.
**Notes:** No extra dev dependencies outside the approved baseline unless concrete need + written justification; no CI this phase.

---

## Shell UX baseline & visual direction

| Option | Description | Selected |
|--------|-------------|----------|
| Responsive + accessible from day one | Desktop/mobile layouts, semantic HTML, keyboard navigation, reduced-motion, non-colour-only status cues | ✓ |
| Desktop-first for Phase 2 | Functional desktop layout, simple responsive fallback, mobile/accessibility polish later | |

**User's choice:** Responsive and accessible from day one. Visual direction: restrained experimental laboratory / instrument — dark, calm, technical; curious and experimental rather than playful or childish; visually clear, strong hierarchy, restrained accent colours; focused on simulation and behaviour, not decorative UI. Do not lock every visual detail now; produce a compact UI specification for the main screen and EMERGENCE gameplay screen.
**Notes:** Compatibility/status claims still await Phase 4 real-device/browser validation; accessibility baseline is from day one.

---

## Mandatory scope correction: Phase 2 must end with a playable game

| Option | Description | Selected |
|--------|-------------|----------|
| Owner-issued scope correction | Rename/clarify Phase 2 outcome to Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype; deliver small genuinely playable vertical slice | ✓ |

**User's choice:** Owner-issued scope correction replacing the original "shell only" scope. Phase 2 must deliver the 9-step minimum user experience (open MOTIF → five-world selection → enter EMERGENCE → working interactive simulation with ready-to-run default experiment → configure kinds/relationships → populate/modify → start/pause/reset → observe rule-driven behaviour → change rule and rerun to observe different result). Actual working simulation rendered through R3F/Three.js; static scene, animated background, decorative controls or placeholder screen do not qualify. Keep first slice small: one functional sandbox, one coherent simulation model, manageable number of kinds, basic experiment loop, basic deterministic behaviour under same build/seed/inputs where required by approved replay requirements. Out of scope: full Challenges mode, progression, multiplayer, accounts, online features, cloud storage, advanced persistence, Worlds 02–05.
**Notes:** Prototype is a playable foundation, not finished game; do not claim production-ready, scientifically validated, fully balanced or complete.

---

## Prototype mechanics: unresolved details (Candidate A semantics)

| Option | Description | Selected |
|--------|-------------|----------|
| Recommended model with owner clarifications | Directed asymmetric 3×3 matrix; three kinds Seeking/Fleeing/Neutral; three states Seek/Flee/Neutral; all nine cells editable; matrix authoritative; diagonal same-kind cells; self excluded; consistent per-tick updates; safe coincident entities; asymmetric default experiment; no `Need` | ✓ |
| Symmetric matrix | One entry per unordered pair; simpler to read but loses asymmetric chase/flee dynamics | |
| No same-kind diagonal | Cross-kind cells only; simpler but loses same-kind cohesion/dispersion | |
| Other | Free-text amendments | |

**User's choice:** Option 1 APPROVED with clarifications. Three kinds (Seeking, Fleeing, Neutral); three relationship states (Seek, Flee, Neutral); directed asymmetric 3×3 matrix with all nine cells editable; rows acting kind, columns target kind; matrix authoritative for interaction behaviour, kind names/visual encodings identify entity types and must not hardcode behaviour; diagonal cells govern interactions between distinct entities of the same kind; self-interaction always excluded; Seek = attraction toward nearby target-kind entities; Flee = repulsion away from nearby target-kind entities; Neutral = zero interaction contribution (not stationary/inactive entity).
**Additional clarifications:** (1) evaluate ordered entity pairs independently (A→B and B→A use respective matrix cells, may differ); (2) same simulation neighbourhood concept for Seek and Flee, exact radius/force law/strength/numerical parameters remain implementation choices, not locked thresholds; (3) simulation updates applied consistently per tick, no arbitrary entity-iteration-order influence; (4) coincident distinct entities handled deterministically and safely, no NaN/unstable behaviour; (5) default experiment demonstrates at least one meaningful asymmetric relationship, preferably opposing Seek/Flee responses, populated and immediately runnable; (6) changing a matrix cell must produce observable behavioural difference on rerun.
**Scope boundary:** Do not introduce the proposed fourth relationship state `Need`; do not expand the matrix or add more kinds; preserve approved Candidate A direction. Keep unresolved numerical parameters open for implementation and subsequent experimentation. Do not begin scaffolding or implementation yet.

---

## Agent's Discretion

- Exact default experiment preset, population, placement/seed (must satisfy the approved asymmetric-relationship/runnable requirements).
- Numeric simulation parameters: interaction radius/neighbourhood, force law, strength, fixed timestep/integration, PRNG/seeding algorithm, snapshot/replay mechanism — open implementation/research choices, not approved numeric thresholds.
- File/folder structure, component decomposition, build config details, styling tokens/typography specifics within the approved visual direction, and the compact UI specification content.
- CSP/security policy specifics and Playwright smoke-test implementation details, subject to stated validation and coverage requirements.
- World-card copy/descriptions preserving the five-world statuses and no Worlds 02–05 features.

## Deferred Ideas

- Full Challenges mode, sophisticated progression, advanced persistence, multiplayer, accounts, online/cloud features, Worlds 02–05 functionality.
- `Need` relationship state, additional kinds, matrix expansion, additional rule families.
- CI/CD, hosting/deployment, repository governance (separate owner approval).
- Experiment sharing/export; numeric thresholds/calibration; detailed visual polish beyond compact UI spec.
