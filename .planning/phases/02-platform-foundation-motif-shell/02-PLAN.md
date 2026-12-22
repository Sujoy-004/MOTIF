# Phase 2: Platform Foundation & MOTIF Shell — Execution Plan

**Authorized outcome:** Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype
**Planning date:** 2026-12-22
**Authorization status:** Planning deliverables complete — execution requires explicit owner authorization (not yet given)

---

## 1. Overview

Deliver a browser-only MOTIF platform foundation and DOM-first five-world shell on the exclusive approved stack (HTML5 + React + React Three Fiber + Three.js), with World 01 EMERGENCE as the only active world and Worlds 02–05 visible and non-interactive as Coming Soon, plus a small but genuinely playable first EMERGENCE prototype rendered through React Three Fiber / Three.js.

**Minimum user experience (9 steps):**
1. Open MOTIF locally in a browser
2. See the five-world selection screen
3. Enter EMERGENCE
4. Arrive at a working interactive simulation with a usable default experiment
5. Configure at least a small set of entity kinds and their behavioural relationships, using the approved design direction
6. Populate or modify the experiment
7. Start, pause and reset the simulation
8. Observe entities behaving according to the configured rules
9. Change a rule and run the experiment again to observe a different result

**Out of scope:** full Challenges mode, sophisticated progression, multiplayer, accounts, online features, cloud storage, advanced persistence, the proposed `Need` relationship state, additional kinds or matrix expansion, Worlds 02–05 functionality. Prototype is a playable foundation, not finished game.

---

## 2. Task Breakdown

| # | Task | Description | Estimated effort |
|---|------|-------------|------------------|
| 2.1 | Scaffold project structure | Initialize Vite + TypeScript project with exact ENVIRONMENT.md pins; commit package.json + package-lock.json; set up `dev`/`build`/`preview` scripts; document Windows `npm.cmd`/`npx.cmd` workflow | 0.5 day |
| 2.2 | Implement MOTIF five-world shell | DOM-first semantic shell with world selection screen: header, five world cards (01 EMERGENCE active; 02–05 Coming Soon non-interactive); accessible navigation; keyboard tab order; Enter EMERGENCE button transitions to gameplay screen | 1 day |
| 2.3 | Implement EMERGENCE gameplay screen | Layout: viewport (R3F Canvas), readout, experiment controls, relationship matrix, legend, prototype disclaimer; responsive: ≥1024px two-column, <1024px one-column; all UI built from plain React + tokens in `src/styles/app.css` | 1 day |
| 2.4 | Implement simulation core (ExperimentEngine) | Plain TypeScript class outside React (simulation/engine.ts): deterministic fixed-tick two-phase simulation, 3×3 directed relationship matrix, 3 kinds (Seeking/Fleeing/Neutral), mulberry32 PRNG, neighbourhood radius R=3.0, linear falloff force law, coincident entity id-hash fallback, reflective bounds, reset preserves matrix + initial positions, expose metrics via DOM data attributes | 2 days |
| 2.5 | Implement R3F rendering | `<Canvas>` with instanced meshes (one per kind, capacity 120); entity visual encoding: Seeking = octahedron, Fleeing = tetrahedron, Neutral = torus ring; non-colour cues (shape + surface); fixed camera; `useFrame` accumulator driving engine advancement; WebGL fallback panel | 1 day |
| 2.6 | Implement relationship matrix editor | Semantic `<table>` with 9 `<select>` cells (row = acting kind, column = target kind); options Seek/Flee/Neutral; `aria-label="{Acting} acting on {Target}"; data-state tint + "Rules updated" note; disabled while running; Reset preserves the current experiment's relationship matrix (edit changes apply from the next tick). | 0.5 day |
| 2.7 | Implement experiment controls | Start/Pause toggle (label swaps Start/Pause); Reset restarts the current experiment: pause the simulation, return entities to their recorded starting positions and velocities, return tick to zero, and preserve the current relationship matrix and configured population. No confirmation dialog — accessible name: `Reset experiment to starting configuration`. Matrix edits apply from the next simulation tick and raise the "Rules updated" note. Reset preserves the current experiment's starting configuration (matrix, population, seed, and positions). A new EMERGENCE session restores the default preset. Do not introduce persistence or a save system. | 0.5 day |
| 2.8 | Implement default experiment & observable metric | Chase/Flee preset: 14 Seeking / 8 Fleeing / 6 Neutral = 28, seeded deterministically; **initially paused** at tick 0; player presses Start to begin; `meanNearestSeekingFleeingDistance` metric exposed via `data-testid="metric"` alongside `data-testid="tick"`; instrument readout | 0.5 day |
| 2.9 | Implement Playwright smoke test (9 steps) | E2E test verifying: (a) homepage loads with five worlds, 02–05 "Coming Soon"; (b) Enter EMERGENCE navigates to gameplay; (c) default populated entities with tick advancing; (d) Pause/Reset controls; (e) matrix edit → observable behavioural difference (step 120 ticks, assert distance change); (f) CSP violation/console error capture; (g) dev + preview header validation; (h) Windows `npm.cmd` spawn; (i) WebGL context fallback handling | 1 day |
| 2.10 | CSP/security baseline | Production `<meta http-equiv="Content-Security-Policy">`: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'`; Dev policy adds `'unsafe-inline'`, `ws://`, `blob:`; validate zero violations with Playwright `securitypolicyviolation` listener | 0.5 day |
| 2.11 | Windows workflow documentation | Add "Development setup (Windows-first)" section to `README.md`; prerequisites (Node v26.14.0 LTS, npm 11.21.3, Chromium via Playwright); commands (`npm.cmd run dev`, `build`, `preview`, `typecheck`, `test:smoke`); prototype scope disclaimer; CSP/offline notes; no CI currently | 0.5 day |
| 2.12 | Type check & build validation | Ensure `tsc --noEmit` clean without `@types/node`; `npm.cmd run build` succeeds; `npm.cmd run preview` serves static build; verify lockfile integrity with `npm.cmd ci --offline --ignore-scripts` | 0.5 day |

**Total estimated effort:** ~10 days (proportionate to phase scope; no CI, no unnecessary deps)

---

## 3. Dependencies

### Technical dependencies (already approved, from ENVIRONMENT.md and D-01):
- Vite 8.4.4 + TypeScript 7.0.2
- React 19.3.1 + React-DOM 19.3.1
- Three.js 0.187.0
- React Three Fiber 9.8.2
- @vitejs/plugin-react 6.3.1
- @types/react 19.3.4, @types/react-dom 19.3.0, @types/three 0.187.0
- Playwright Test 1.66.0
- Vite CSP meta plugin
- mulberry32 PRNG (algorithm only, no library dependency)
- ms-playwright browsers (already downloaded per ENVIRONMENT.md)

### Authorization dependencies:
- **Explicit owner authorization required before any scaffolding begins** — `/gsd-plan-phase 2` planning deliverables must be reviewed and approved; no commits, pushes, or deployment until authorization given.
- Build tooling (Vite/TypeScript pins) already authorized via D-11 in root `DECISIONS.md`; Phase 2 outcome revision already authorized via D-12.

### Out-of-scope dependencies (explicitly excluded):
- No physics engine (no matter.js, p2, cannon, etc.)
- No state library (no XState, zustand, etc. — plain engine + useSyncExternalStore)
- No router (no React Router, wouter, etc. — single-page app with view state)
- No CSS framework (no Tailwind, Bootstrap, etc. — hand-authored tokens only)
- No OrbitControls or three/addons
- No router, no CSS framework, no custom PRNG library, no extra test framework
- No CI/CD pipeline
- No backend, database, cloud infrastructure

---

## 4. Acceptance Criteria

### AC1: Default EMERGENCE experiment immediately runnable and visibly demonstrates meaningful entity interactions
- [ ] Upon entering EMERGENCE, the default Chase/Flee preset: 28 entities (14 Seeking, 8 Fleeing, 6 Neutral) seeded deterministically, **initially paused at tick 0**
- [ ] Player presses Start to begin simulation; tick advances visibly; entities move under rule-driven behaviour
- [ ] At least one meaningful asymmetric relationship is observable (Seeking→Fleeing = Seek chase, Fleeing→Seeking = Flee escape)
- [ ] `meanNearestSeekingFleeingDistance` metric updates on the instrument readout (`data-testid="metric"`)
- [ ] Pause freezes tick; Reset returns to tick 0 with current experiment configuration

### AC2: Changing a relationship matrix cell and rerunning produces observable behavioural difference
- [ ] Matrix cell `Seeking→Fleeing` defaults to `Seek`; changing to `Flee` and resetting → entities repel instead of attract
- [ ] Smoke test (Step 7): edit `Seeking→Fleeing` from `Seek` to `Flee`, Reset, step 120 ticks via UI Step control, read `mFlee`; assert `mFlee > m0` (increased mean distance)
- [ ] Diagonal cell `Seeking→Seeking = Seek` is editable; changing it produces cohesion vs dispersion difference observable in entity distribution
- [ ] Smoke test verifies **actual simulation behaviour** (tick-accurate metric change), not just navigation or button-click assertions
- [ ] Behavioural difference is deterministic under same build, seed, and inputs (Phase 1 D-12). No fixed acceptance margin is required; record measured values in verification output.

### AC3: Finished prototype locally launchable through documented Windows workflow
- [ ] `npm.cmd ci --offline --ignore-scripts` succeeds from clean state (verified against `%LOCALAPPDATA%\MOTIF\dep-cache` manifest pair)
- [ ] `npm.cmd run dev` starts Vite dev server at `http://127.0.0.1:5173`; browser opens; MOTIF main screen visible
- [ ] `npm.cmd run build` produces static build; `npm.cmd run preview` serves at `http://127.0.0.1:4173`
- [ ] README Windows-first section documents: prerequisites (Node v26.14.0 LTS, npm 11.21.3, Chromium via Playwright), `npm.cmd`/`npx.cmd` usage (PowerShell blocks `npm.ps1`), install, dev/build/preview/test commands, prototype scope disclaimer
- [ ] Playwright smoke test runs end-to-end on Windows via `npm.cmd run test:smoke`
- [ ] No `npm.ps1` references anywhere in the project; all scripts use `npm.cmd` or `npx.cmd`

### AC4: Five-world shell functional
- [ ] Main screen presents five world cards in responsive grid (mobile <640px, tablet 640–1023px, desktop ≥1024px)
- [ ] 01 EMERGENCE card is interactive (Enter EMERGENCE button)
- [ ] 02–05 SPATIAL/ENVIRONMENT/TOPOLOGY/CONTROL cards are non-interactive with "Coming Soon" badge; contain no enabled links/buttons
- [ ] Tab order: reaches only Enter EMERGENCE; Enter/Space activates; focus returns on returning to main screen

### AC5: Accessibility and resilience
- [ ] Semantic HTML: `<header>`, `<main>`, `<button>`, `<select>`, `<table>` with scoped headers
- [ ] Keyboard navigation: Tab reaches all interactive elements; visible focus rings (`data-testid="focus-ring"`)
- [ ] `@media (prefers-reduced-motion: reduce)`: CSS transitions/animations disabled; Neutral ring self-rotation off; simulation motion unchanged
- [ ] Colour never sole identity cue: kind labels + shape glyphs + motion characters redundant; matrix state tints distinct from kind colours
- [ ] `role="status"` live region announces only state transitions/actions, not per-tick values

### AC6: CSP baseline validated
- [ ] Production build `<meta>` CSP: zero `securitypolicyviolation` events in Playwright; zero console errors/pageerrors
- [ ] Dev policy captures HMR inline preamble (`script-src 'unsafe-inline'`) and CSS `<style>` injection (`style-src 'unsafe-inline'`); prod stays strict
- [ ] Playwright smoke test runs against both dev (5173) and preview (4173) origins

---

## 5. Definition of Done for Phase 2

All acceptance criteria (AC1–AC6) are met and verified:
- Playwright smoke test green on both dev and preview builds
- `npm.cmd run typecheck` clean (no errors)
- `npm.cmd run build` succeeds
- `npm.cmd run dev` launches and all 9-step UX flows work
- Windows workflow documented in README
- No new dependencies beyond the 11 pinned packages
- No secrets committed; CSP validated; accessibility baseline met
- All source code in repository; `package-lock.json` committed with exact pins
- Ready for explicit owner authorization to proceed to implementation

**Not part of Phase 2:** full Challenges mode, multiplayer, advanced persistence, Worlds 02–05 functionality, numeric threshold calibration, CI/CD pipeline, hosting/deployment, repository governance.

---

## 6. Blocking Technical Questions (for owner review)

The following items are identified as technical questions that should be resolved during execution, but do not require reopening already-recorded decisions:

| # | Question | Status | Note |
|---|----------|--------|------|
| T1 | **Default experiment population count**: 60 vs 28 entities for immediate runnable prototype | Pending — provisional default of 28 in UI-spec; can adjust during execution |
| T2 | **Interaction radius R = 3.0**: whether this yields visible chase/flee on SwiftShader | Pending — empirically record m0/mSeek/mFlee at 120 ticks during smoke test execution |
| T3 | **Deterministic coincidence handling**: id-hash fallback direction under SwiftShader WebGL2 | Pending — test explicit unit test after N ticks (all finite, identical on repeat) |
| T4 | **Playwright `npm.cmd` spawn on this Windows box** | Pending — confirm `webServer` command works; fallback `npx.cmd` available |
| T5 | **Dev CSP HMR compatibility**: whether `@vitejs/plugin-react@6.3.1` preamble covers all dev requirements | Pending — verify zero `securitypolicyviolation` with live capture; adjust dev policy only if needed |
| T6 | **Entity placement deterministic spread for Add 5**: exact positions for non-pointer path | Pending — implement keyboard reticle path first; Add 5 uses deterministic spread near centre |

---

## 7. Phase Boundary & Authority

- **Planning deliverables** (this plan): complete — for owner final review
- **Scaffolding, dependency installation, and implementation**: NOT YET AUTHORIZED — requires explicit owner authorization after this plan review
- **Commit and push**: NOT YET AUTHORIZED — no changes to root authority documents (`PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md`, `ENVIRONMENT.md`) without explicit task authorization
- **Scope guardrails**: D-07–D-11 are authoritative and must not be reopened; D-12 informational only

---

*Plan generated 2026-12-22 for Phase 2 execution. Keep proportionate: this deliverable is ~4 pages, not the documentation-heavy process from Phase 1. All decisions reference already-recorded context in `02-CONTEXT.md`, `02-UI-SPEC.md`, `02-RESEARCH.md`, and root authority documents.*