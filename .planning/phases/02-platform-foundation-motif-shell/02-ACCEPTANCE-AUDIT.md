# Phase 2 Acceptance Audit (AC1–AC6)

Date: 2026-12-23 (remediation round; supersedes the 2026-12-22 audit)
Authorization: owner-approved "PHASE 2 FINAL ACCEPTANCE REMEDIATION" directive
Git HEAD: `283e32d` on `main` (no commits or pushes made; working tree only)
Scope: implementation + documentation corrections for AC1, AC3, AC4, AC5; AC2 and AC6 re-verified.

No `02-*-SUMMARY.md` files exist for this phase, so this audit is the acceptance evidence record.
`02-PLAN.md` checkboxes were not edited and `.planning/state.json` Phase 2 status was not forced.

## Result summary

| Criterion | Verdict | Primary evidence |
|---|---|---|
| AC1 Default experiment runnable | **PASS** | Playwright `AC1/AC2` + `AC1/AC5` tests; unit `default experiment` |
| AC2 Matrix edit → behavioural difference | **PASS** | Playwright digest A/B; engine probe m0/mSeek/mFlee |
| AC3 Windows workflow documented/launchable | **PASS** | README section; temp-dir offline install exit 0; dev/preview/smoke runs |
| AC4 Five-world shell | **PASS** | Playwright focus test; computed grid columns 1/2/3 |
| AC5 Accessibility & resilience | **PASS** | Playwright semantic matrix, geometry, focus, live-region tests |
| AC6 CSP baseline | **PASS** | Playwright CSP test, dev + preview |

## AC1 — Default EMERGENCE experiment

| Sub-item | Procedure | Result | Evidence |
|---|---|---|---|
| 28 entities, 14/8/6, paused at tick 0 | Playwright reads kind chips, entity count, tick; Start button visible | PASS | `tests/smoke.spec.ts` AC1/AC2 |
| Start advances tick and entities move | Start; status Running; tick > 0; scene digest changes | PASS | AC1/AC5 + AC1/AC2 |
| Asymmetric Seek/Flee observable | Unit force-direction tests; default matrix Seeking→Fleeing=Seek vs Fleeing→Seeking=Flee | PASS | `tests/simulation.test.ts` |
| Metric updates on `data-testid="metric"` | Hook present; value matches `/^\d+\.\d{6}$/`; changes after 5 ticks | PASS | AC1/AC2 test |
| Pause freezes; Reset to tick 0 | Status transitions and tick freeze asserted | PASS | AC1/AC5 test |

## AC2 — Matrix cell change and rerun

| Sub-item | Procedure | Result | Evidence |
|---|---|---|---|
| Seeking→Fleeing defaults Seek; Flee after edit | Native select value asserted before/after | PASS | AC1/AC2 test |
| 120-tick `mFlee > m0` | Engine probe | PASS | m0 = 2.026589, mFlee120 = 3.305765 (mSeek120 = 3.429329) |
| Diagonal cohesion vs dispersion | Unit Seek diagonal; probe Flee diagonal | PASS | seek vx −1.32/+1.32; flee +1.32/−1.32 |
| Smoke verifies real behaviour | Metric + Three.js scene digest | PASS | AC1/AC2 test |
| Deterministic under same inputs | Identical config repeated | PASS | identical separation and digest |
| Neutral-kind change has expected effect | Seeking→Neutral → Seek; mean nearest Seeking–Neutral distance | PASS | distance decreases vs baseline; digest differs |

## AC3 — Windows workflow

| Sub-item | Procedure | Result | Evidence |
|---|---|---|---|
| Offline clean install | Fresh temp dir with `package.json` + lockfile: `npm.cmd ci --offline --ignore-scripts` | PASS | exit 0, 47 packages, 0 vulnerabilities |
| Dev server 5173 | HTTP 200; Playwright dev project | PASS | server output + dev tests |
| Build + preview 4173 | `npm.cmd run build`; Playwright preview project | PASS | exit 0; preview tests |
| README Windows-first section | Read `README.md` | PASS | `Development setup (Windows-first)`: prerequisites, install, command table, usage, limitations |
| Smoke on Windows | `npm.cmd run test:smoke` | PASS | 10/10, exit 0 |
| No `npm.ps1` in scripts | Repo grep | PASS | only explanatory doc mentions of the PowerShell block |
| Documented commands exist | Compare README table to `package.json` scripts | PASS | dev, typecheck, test:unit, build, preview, test:smoke all exist |

## AC4 — Five-world shell

| Sub-item | Procedure | Result | Evidence |
|---|---|---|---|
| Responsive grid | Computed `grid-template-columns` at 375/800/1280 | PASS | 1 / 2 / 3 columns |
| EMERGENCE interactive | DOM probe | PASS | 1 enabled control |
| 02–05 non-interactive, Coming Soon | DOM probe | PASS | 4 badges; 0 enabled controls each |
| Tab reaches only Enter EMERGENCE; Enter activates | Keyboard probe | PASS | only the button in the tab cycle |
| Entering moves focus to gameplay heading | Keyboard test | PASS | h1 focused |
| Focus returns after Back | Keyboard test | PASS | Enter EMERGENCE button focused |

## AC5 — Accessibility and resilience

| Sub-item | Procedure | Result | Evidence |
|---|---|---|---|
| Semantic matrix `<table>`/`<select>` with scoped headers | Playwright role/DOM assertions | PASS | 1 table, caption, 3 `scope=col`, 3 `scope=row`, 9 selects |
| Nine independently editable selects with explicit names | `Seeking acting on Fleeing` etc.; options seek/flee/neutral | PASS | AC5 test; edits update the engine |
| Keyboard navigation + visible focus | Tab to `data-testid="focus-ring"`; computed outline | PASS | 2px solid rgb(126, 230, 220) |
| Reduced motion | `emulateMedia` + computed style | PASS | transition 0s, animation none; note rendered when matched |
| Non-colour identity | Live Three.js scene geometry per kind; DOM legend names shapes | PASS | Octahedron 14, Tetrahedron 8, Torus 6; legend lists octahedron/tetrahedron/torus ring |
| `role="status"` live region, no per-tick noise | Status text transitions only | PASS | Paused → Running → Paused → Reset to tick 0 |

## AC6 — CSP baseline

| Sub-item | Procedure | Result | Evidence |
|---|---|---|---|
| Production meta CSP, zero violations/errors | Playwright preview project with `securitypolicyviolation` listener | PASS | zero violations, zero console/page errors |
| Dev inline preamble/styles allowed; prod strict | Header + meta assertions | PASS | dev `'unsafe-inline'`; preview strict |
| Dev and preview origins | Two Playwright projects | PASS | 5173 and 4173 |

## Repository integrity

| Check | Result | Evidence |
|---|---|---|
| Exact dependency pins | PASS | `package.json` + `npm ls --depth=0` match `ENVIRONMENT.md` (11 packages) |
| No unauthorized packages | PASS | none installed |
| No secret files | PASS | no `.env`/keys/certs; only a dummy fixture key in gitignored local skill tooling |
| No unnecessary duplicate modules | PASS | `src/emergence/` holds only `EmergenceScreen.tsx` |
| README instructions work | PASS | commands executed this session |
| No changes to approved requirements/root authority docs | PASS | no tracked-file modifications; HEAD unchanged |
| Lockfile with exact pins | PARTIAL | `package-lock.json` present and exact; uncommitted (no commit authorization) |

## Execution totals (2026-12-23)

| Command | Result |
|---|---|
| `npm.cmd run typecheck` | exit 0 |
| `npm.cmd run test:unit` | 52 tests, 52 pass, 0 fail, 22 suites — exit 0 |
| `npm.cmd run build` | exit 0 (chunk-size advisory only) |
| `npm.cmd run test:smoke` | 22/22 passed (11 tests × dev/preview) — exit 0 |

## Post-verification remediation (2026-12-23)

The first GSD verification (14/16) found two gaps, both corrected in the existing architecture:

1. **Camera framing (BLOCKER).** The R3F `<Canvas>` used R3F's default camera and viewed the
   `y = 0` simulation plane edge-on. Fixed with an explicit fixed camera
   `position [0, 18, 16]`, `fov 55`, `lookAt(0,0,0)`. `tests/smoke.spec.ts` now projects every
   entity mesh through the live camera and asserts none is outside the NDC frustum at both
   desktop (1280×900) and mobile (375×800) viewports.
2. **UI-SPEC conformance.** Restored the binding contract in `EmergenceScreen.tsx` and
   `WorldSelect.tsx`: `Active prototype` badge and main scope note; `Preset: Chase / Flee`;
   semantic matrix `<table>`/`<figcaption>`/scoped headers/nine native selects; status
   `role="status"` live region; `data-testid="focus-ring"` on the Back control; octahedron /
   tetrahedron / torus entity geometry (verified from the live Three.js scene); placement
   `Place`/`Remove` tools with pointer placement and a keyboard reticle; empty-population and
   120-cap copy and disabling; WebGL failure boundary that disables Start/Pause/Place/Remove/Add 5;
   exact copy strings; documented `data-testid` hooks; no inline `style` attributes; card classes
   wired in the shell. Matrix edits now apply from the next tick through
   `ExperimentEngine.setMatrix()` and survive Reset (UI-SPEC semantics).

Known remaining limitations: Playwright Chromium + SwiftShader is the only browser validated; the
Three.js `THREE.Clock` deprecation warning comes from R3F internals; the 1.15 MB bundle triggers the
chunk-size advisory; the lockfile and all application files remain uncommitted (no commit
authorization).

## GSD status

- Verification: `02-VERIFICATION.md` regenerated 2026-12-23 on the final code after the post-audit
  fixes (see the verification report for the final status and digest).
- UAT: `02-UAT.md` **complete, 15/15 passed, 0 issues** (owner-answered checkpoints; Test 1 was a
  delegated evidence-based acceptance). `uat complete-session` recorded `status: complete`
  (`committed: false`, `skipped_commit_docs_false`).
- Security: `02-SECURITY.md` **verified**, retroactive STRIDE at ASVS L1, 20 threats registered,
  18 closed, 2 low-severity items accepted and documented, **`threats_open: 0`**.
- Nyquist/validation: `02-VALIDATION.md` **`status: validated`, `nyquist_compliant: true`**,
  `wave_0_complete: true`; 22/22 automatable behaviours covered, 12 manual-only items documented,
  0 missing.
- UI review: `02-UI-REVIEW.md` re-audit after remediation: **17/24, no blocking findings** (all six
  previous blockers resolved); remaining warnings are recorded in the report.
- Phase status: awaits the final re-verification and the GSD completion command; it is not forced
  by hand (see `.planning/state.json` for the recorded state).
