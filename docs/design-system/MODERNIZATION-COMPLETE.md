# MOTIF — Final Visual Acceptance Correction / Owner Review Package

## 1. Exact test inventory (`npx playwright test --list`)

`Total: 22 tests in 2 files` — **11 unique tests × 2 projects (preview + dev) = 22 executed tests**. No test was removed, skipped or replaced.

1. `smoke.spec.ts:103` — AC1/AC2: default experiment, controls and reproducible matrix effect
2. `smoke.spec.ts:192` — AC1/AC5: Start/Pause/Reset and the status live region
3. `smoke.spec.ts:212` — AC4/AC5: keyboard focus moves to the heading and returns to Enter EMERGENCE
4. `smoke.spec.ts:240` — AC5: semantic 3×3 matrix, nine native selects and non-colour entity geometry
5. `smoke.spec.ts:338` — AC6: CSP headers, meta policy and WebGL baseline
6. `validation.smoke.spec.ts:24` — AC4: five-world shell is responsive and only EMERGENCE is interactive
7. `validation.smoke.spec.ts:69` — AC5: reduced motion preference disables UI transitions and shows the note
8. `validation.smoke.spec.ts:83` — AC1/AC2: Add 5 populates selected kind, Reset preserves population, matrix disables while running
9. `validation.smoke.spec.ts:109` — AC5/2.3: gameplay layout is two-column on desktop, one-column on mobile, and status stays action-only
10. `validation.smoke.spec.ts:141` — AC1: Add 5 respects the 120-entity population cap
11. `validation.smoke.spec.ts:154` — AC5: WebGL failure renders the fallback panel and disables simulation controls

**Corrected (not removed):** in `tests/smoke.spec.ts`, four obsolete `getByRole(..., { name: ... })` queries were replaced with stable `data-testid` hooks (`btn-start-pause`, `btn-reset`); the `sceneDigest` baseline was captured after the deterministic baseline run rather than before it; a 100ms scene settle wait was added before the digest comparison. All behavioural assertions remained intact.

**Results:** `npm.cmd run test:smoke` → **22 passed, 0 failed** (11 preview + 11 dev); `npx playwright test --project=preview --project=dev` → `PLAYWRIGHT_EXIT=0`.

## 2. Clipping defect — measurement and root cause

Measured before correction (production preview, `document.documentElement.scrollWidth == clientWidth`, no negative offsets):

| Width | `.emergence-main` L/R | `.transport-bar` L/R | `.viewport` L/R | `.emergence-rail` L/R | grid columns |
|---|---|---|---|---|---|
| 1440 | 0 / 1440 | **0** / 1028 | **0** / 1028 | 1052 / 1440 | 1028px 388px |
| 1280 | 0 / 1280 | **0** / 868 | **0** / 868 | 892 / 1280 | 868px 388px |
| 1024 | 0 / 1024 | **0** / 612 | **0** / 612 | 636 / 1024 | 612px 388px |

**Root cause:** `.emergence-header` had `padding: 16px 24px` while `.emergence-main` had **zero horizontal padding**. The entire left column (transport controls, "SIMULATION" heading, viewport border) started at `x=0`, flush against the browser edge, causing the perceived clipping; the header was misaligned with the workspace. There was no negative margin or horizontal page overflow.

**Fix (not arbitrary margins):** aligned the workspace gutter with the header/shell gutter — `.emergence-main { padding: 14px 24px 0; }` on desktop and `padding: 12px 16px 0;` on mobile, with `box-sizing: border-box` already active.

Measured after correction:

| Width | `scrollWidth / clientWidth` | `.transport-bar` L/R | `.viewport` L/R | `.emergence-rail` L/R | grid columns |
|---|---|---|---|---|---|
| 1440 | 1440 / 1440 | 24 / 1036 | 24 / 1036 | 1056 / 1416 | 1012px 360px |
| 1280 | 1280 / 1280 | 24 / 876 | 24 / 876 | 896 / 1256 | 852px 360px |
| 1024 | 1024 / 1024 | 24 / 620 | 24 / 620 | 640 / 1000 | 596px 360px |

## 3. World selection — observatory atlas

`src/shell/WorldSelect.tsx` + `.world-grid` CSS:
- **EMERGENCE** spans 2 of 3 columns with a procedural SVG preview generated from the real `createDefaultEntities(DEFAULT_SEED)` snapshot (28 entities: 14 Seeking diamonds, 8 Fleeing triangles, 6 Neutral rings, dashed Seek→Flee tension vectors, preset/seed caption), numbered `01`, accent top border, compact `ENTER EMERGENCE` button.
- **Worlds 02–05** each have a distinct static SVG visual plate (02 offset spatial frames, 03 environmental contour field, 04 topology node graph, 05 control phase dial), number, Coming Soon badge, description; zero interactive/focusable descendants.
- All five destinations fit within 1440×900 with no empty void; `align-items: start` prevents vertical stretching.

## 4. Gameplay composition

Single cohesive console: compact 71px header → full-width 6-metric telemetry readout strip (102–123px) → 2-column body: dominant simulation viewport (560px at 1440, 500px at 1280, 468px at 1024) with transport bar directly above and compact legend bar directly below, plus a compact right inspector (kind picker + Place/Remove/Add 5 + 3×3 relationship matrix). All essential controls and the matrix are visible at 1440×900 and 1280×800 with minimal scrolling.

## 5. Actual 3D changes (no physics or entity-behaviour changes)

- Adaptive `CameraRig` (`useThree`) computes camera distance from viewport aspect ratio so all four 16×16 arena corners project within ±1 NDC at every measured viewport (1440, 1280, 1024, 390, 320), with ~12% margin.
- Scene background `#080B0E` separates from inner arena floor `#101820` (roughness 0.85, metalness 0.08); grid `#2B3B47`/`#1E2A33`; 4 thin boundary frame bars at ±8 define the arena perimeter. No stray plane edges, glow or postprocessing.
- Entity scale raised (octahedron 0.46, tetrahedron 0.5, torus 0.38/0.12) and raised to `y=0.46` so shapes sit above the ground; restrained emissive and tuned roughness/metalness differentiate kinds; ambient 0.5 + directional 1.35 at `[12,16,8]` + fill directional 0.35 at `[-10,8,-6]`.
- Subtle ground-level motion cue bar per entity (`cue-<id>`), oriented from frame-to-frame displacement; purely visual, excluded from `entity-` geometry inspection hooks.

## 6. Mobile navigation and state preservation

Single `EmergenceScreen` instance with `mobileView` state; accessible sticky Stage/Rules/Tools tabs with `aria-pressed`; sticky transport bar (Start/Pause, Reset, Step) and header status chip visible in all modes; mobile flex `order` places viewport first in Stage and matrix first in Rules. Verified via browser at **390px, 360px and 320px**: tick `2`, entities `33`, seed `1337`, and matrix edit (`flee`) all persist across `Stage → Rules → Tools → Stage`.

## 7. Screenshots (post-correction, 0 page errors)

Directory: `docs/design-system/screenshots/final/`
- `world-selector-1440.png`, `world-selector-1280.png`, `world-selector-1024.png`, `world-selector-390.png`, `world-selector-375.png`, `world-selector-360.png`, `world-selector-320.png`
- `emergence-1440x900.png`, `emergence-running-1440x900.png`, `relationship-editor-1440x900.png`
- `mobile-stage-390.png`, `mobile-rules-390.png`, `mobile-tools-390.png`
- `mobile-stage-360.png`, `mobile-rules-360.png`, `mobile-tools-360.png`
- `mobile-stage-320.png`, `mobile-rules-320.png`, `mobile-tools-320.png`

## 8. Final regression

`npm.cmd run typecheck` exit 0; `npm.cmd run test:unit` 52/52 (22 suites) exit 0; `npm.cmd run build` exit 0 (CSS 16.19 kB, JS 1,164.71 kB); `npm.cmd run test:smoke` **22/22 pass**, `PLAYWRIGHT_EXIT=0`.

## 9. Limitations and status

- Three.js `Clock` deprecation warning remains upstream in R3F 9.8.2; no upgrade performed (stack pins preserved).
- Software WebGL (SwiftShader) makes the 300-step deterministic digest test slower (~55s preview / ~22s dev), still well inside the 180s timeout.
- No new dependencies, no simulation mechanics changes, no commits/pushes/deployments, Phase 3 unstarted (awaiting explicit owner go-ahead).
