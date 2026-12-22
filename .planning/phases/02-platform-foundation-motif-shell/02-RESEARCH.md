---
phase: 02
slug: platform-foundation-motif-shell
status: ready
created: 2026-12-22
sources:
  - .planning/phases/02-platform-foundation-motif-shell/02-CONTEXT.md (D-01..D-12, authoritative)
  - ENVIRONMENT.md (verified pins, offline install, npm.cmd/npx.cmd, WebGL2 SwiftShader)
  - DECISIONS.md (D1-D12), PROJECT.md, AGENTS.md
  - .planning/REQUIREMENTS.md, .planning/ROADMAP.md, .planning/config.json
  - docs/world-01-emergence/DESIGN-SPEC.md (§5.2-5.6, §6, §11, §12)
  - "Context7: /vitejs/vite@8.4.4, /pmndrs/react-three-fiber@9.8.2, /microsoft/playwright@1.66.0, /microsoft/typescript-website"
  - "Installed-package source (read-only): @vitejs/plugin-react@6.3.1/dist/index.js, @react-three/fiber@9.8.2/package.json, typescript@7.0.2"
  - "Local probe: Node v26.14.0 native TS type-stripping + node --test"
  - "gsd-tools query package-legitimacy check --ecosystem npm (run 2026-12-22)"
---

# Phase 2: Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype — Research

## Summary

Phase 2 is a small, greenfield (no `package.json`/`src/` exists) Vite 8.4.4 + TypeScript 7.0.2 + React 19.3.1 + R3F 9.8.2 app on the exact `ENVIRONMENT.md` pins. It delivers a DOM-first five-world shell (only 01 EMERGENCE active; 02–05 non-interactive "Coming Soon") and one genuinely playable EMERGENCE sandbox: a pure-TypeScript fixed-timestep simulation core, a 3×3 editable directed relationship matrix, deterministic seeded default experiment (28 entities: 14 Seeking, 8 Fleeing, 6 Neutral, chase/flee asymmetry), R3F instanced rendering, DOM controls/instrument readout, strict production CSP, and one Playwright smoke test that proves real behaviour change after editing a matrix cell.

**Primary recommendation:** keep the simulation core framework-free and deterministic (mulberry32 PRNG, 1/60 s fixed tick with two-phase acceleration/integration, radius neighbourhood with linear falloff, antiphase id-hash fallback for coincident entities, reflective bounded XZ arena), put all mutable state in one plain `ExperimentEngine` class outside React, drive it from a single R3F `useFrame` accumulator + instanced meshes, expose an exact numeric metric via DOM data attributes, and gate everything with `tsc --noEmit`, `node --test` (Node 26 native TS, zero new deps), `vite build`, and a Playwright preview smoke test. No new dependencies beyond the pinned 11; everything numeric is a **provisional implementation choice**, not an approved threshold.

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| REQ-product-identity | MOTIF browser identity, philosophy, MIT, not an arcade game | Main-screen header/tagline/copy, README section, prototype disclaimer |
| REQ-five-worlds-sequential | One platform, five worlds, 01 active, 02–05 visible Coming Soon | `worlds.ts` data + semantic list; smoke asserts non-interactive 02–05 |
| REQ-approved-stack | HTML5 + React + R3F + Three.js only; no extra tech | Exact pin baseline, `npm.cmd ls --depth=0`, no new deps/orbitcontrols/router/store lib |
| REQ-working-principles | Approved stack, no premature worlds, no unnecessary abstractions/deps, security, honest reporting, record decisions | Small module layout, CSP baseline, no CI, README limitations, verification gate |
| REQ-world01-emergence | First playable slice: 3 kinds, directed 3×3 matrix, populate, run/pause/reset, rule change → observable difference, same-build determinism | Simulation model, default experiment, deterministic metric, node unit tests + Playwright smoke |
| Guardrails (D-03/D-04/D-05/D-06) | CSP dev+preview, one Playwright smoke, responsive/a11y/reduced motion, lab visual direction, README, no secrets | CSP policies, smoke + CSP tests, UI/tokens, README, validation commands |

Locked decisions D-01..D-12 in `02-CONTEXT.md` are authoritative and are **not** reopened here.

## Recommended Stack Baseline

Exact pins only (do not change versions or add packages) `[CITED: ENVIRONMENT.md:26-34]`: react/react-dom `19.3.1`, three `0.187.0`, @react-three/fiber `9.8.2` (peer `react >=19 <19.4`, `three >=0.156` — satisfied; `[VERIFIED: @react-three/fiber@9.8.2/package.json]`), vite `8.4.4`, @vitejs/plugin-react `6.3.1`, typescript `7.0.2`, @types/react `19.3.4`, @types/react-dom `19.3.0`, @types/three `0.187.0`, @playwright/test `1.66.0`.

**Install / lockfile procedure (Windows):** copy the pinned manifest pair from `%LOCALAPPDATA%\MOTIF\dep-cache\package.json` and `package-lock.json` into the repo, edit only project metadata/scripts (`name: "motif"`, `private: true`, `type: "module"`, `version: "0.1.0"`, optional `engines.node: ">=22.12.0"`), then run `npm.cmd install --offline --ignore-scripts` once to sync the lockfile `packages[""]` metadata, and prove `npm.cmd ci --offline --ignore-scripts` succeeds from a clean `node_modules`. Never add a package with a postinstall script; all pins have none. Commit `package.json` + `package-lock.json` `[CITED: ENVIRONMENT.md:85-120]`.

**Scripts (`package.json`):**
```json
"dev": "vite",
"build": "tsc --noEmit && vite build",
"typecheck": "tsc --noEmit",
"preview": "vite preview --host 127.0.0.1 --port 4173 --strictPort",
"test:unit": "node --test tests/simulation.test.ts",
"test:smoke": "npm run build && playwright test",
"test:smoke:only": "playwright test"
```
(`npm run` inside npm scripts runs in npm's Windows `cmd.exe` shell and resolves `npm.cmd`; direct PowerShell invocations must use `npm.cmd`/`npx.cmd` `[CITED: ENVIRONMENT.md:122-124]`.)

**Vite 8 config baseline (`vite.config.ts`):** `plugins: [react(), cspMetaPlugin()]`; `server: { host: '127.0.0.1', port: 5173, strictPort: true, headers: DEV_HEADERS }`; `preview: { host: '127.0.0.1', port: 4173, strictPort: true, headers: PROD_HEADERS }`. Do not override `build.target` (default `'baseline-widely-available'` = chrome111/edge111/firefox114/safari16.4/ios16.4) `[CITED: vite.dev/config/build-options]`. Production output is `<script type="module" crossorigin src=...>` + modulepreload links + extracted CSS; modulepreload polyfill is bundled, not an inline HTML script `[CITED: vite.dev/config/build-options; /vitejs/vite html.ts]`.

**TypeScript 7.0.2 config (`tsconfig.json`)** — TS 7 is the native compiler; `types` now defaults to `[]` and TS 6-deprecated options (`baseUrl`, `moduleResolution: node`, `target: es5`, etc.) are removed `[CITED: typescriptlang.org TS 6.0 release notes "Preparing for TypeScript 7.0"]`. Use one app tsconfig with `include: ["src"]` only (avoids needing unpinned `@types/node` for config/test files):
```json
{
  "compilerOptions": {
    "target": "ES2023", "lib": ["ES2023", "DOM", "DOM.Iterable"],
    "module": "ESNext", "moduleResolution": "bundler", "moduleDetection": "force",
    "jsx": "react-jsx", "types": ["vite/client"],
    "strict": true, "noEmit": true, "skipLibCheck": true,
    "allowImportingTsExtensions": true, "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true, "noUnusedLocals": true, "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
```
`src/vite-env.d.ts` holds `/// <reference types="vite/client" />`. Simulation modules use explicit `.ts` relative import extensions so both Vite and Node 26's native type-stripping test runner load them unchanged. Node v26.14.0 ran a TypeScript `node:test` file with no flags in a local probe `[VERIFIED: local Node v26.14.0 probe: "tests 1 / pass 1"]`; `erasableSyntaxOnly` keeps source compatible (no enums/namespaces/parameter properties). Vite/Playwright configs are not in `tsc` include (both loaders transpile them); avoid Node APIs (`process`, `node:*`) in them so no `@types/node` is needed.

### Package Legitimacy Audit

Ran `gsd-tools query package-legitimacy check --ecosystem npm` for all 11 pins on 2026-12-22 `[VERIFIED: gsd-tools query package-legitimacy check]`. All exist, have official source repos, huge weekly downloads, and no postinstall scripts. The `SUS` verdicts are **only** the seam's `too-new` publish-recency heuristic on the latest package publish dates, not slopsquat/typosquat signals.

| Package | Registry | Verdict | Signals (weekly downloads; seam reason) | Disposition |
|---|---|---|---|---|
| react | npm | OK | 296.9M; — | Approved (D-01 pin) |
| react-dom | npm | OK | 281.3M; — | Approved |
| @react-three/fiber | npm | OK | 9.6M; — | Approved |
| @types/react-dom | npm | OK | 227.0M; — | Approved |
| three | npm | SUS | 45.1M; too-new | Approved — exact pin in D-01/ENVIRONMENT.md; no checkpoint |
| vite | npm | SUS | 321.9M; too-new | Approved — exact pin in D-01 |
| @vitejs/plugin-react | npm | SUS | 156.8M; too-new | Approved — exact pin in D-01 |
| typescript | npm | SUS | 491.8M; too-new | Approved — exact pin in D-01 |
| @playwright/test | npm | SUS | 131.8M; too-new | Approved — exact pin in D-01 |
| @types/react | npm | SUS | 272.3M; too-new | Approved — exact pin in D-01 |
| @types/three | npm | SUS | 28.7M; too-new | Approved — exact pin in D-01 |

**Packages removed due to SLOP:** none. **Flagged suspicious:** none requiring a new checkpoint — the exact pins are owner-approved (D-01) and already verified in `ENVIRONMENT.md` (47-package lockfile tree). Any change to a pin or any new dependency needs written justification + owner approval.

## Architecture & File Layout

```text
index.html                 # <link rel="stylesheet" href="/src/styles/app.css">, root div, meta CSP injected at build
public/favicon.svg         # local only; avoids 404, no external asset
src/
  main.tsx                 # createRoot, imports styles/app.css (or HTML link only)
  App.tsx                  # view state: 'worlds' | 'emergence' (no router)
  worlds.ts                # five-world metadata; EMERGENCE active, 02-05 coming-soon
  shell/WorldSelect.tsx    # DOM-first main screen
  emergence/EmergenceScreen.tsx   # owns one ExperimentEngine; layout + controls + canvas
  emergence/Scene.tsx             # Canvas, camera fit, arena, instanced entities, useFrame
  emergence/MatrixEditor.tsx      # semantic <table> of 9 <select> cells
  emergence/Instrument.tsx        # readouts (tick, counts, metric, status) + live region
  simulation/types.ts             # KindId, RelationshipState, RelationshipMatrix, SimParams
  simulation/rng.ts               # mulberry32(seed) -> () => number
  simulation/defaults.ts          # provisional params, default matrix, default population
  simulation/engine.ts            # createWorld, stepWorld, reset, metrics, ExperimentEngine
  styles.css                      # tokens, responsive layout, focus, reduced-motion
tests/
  simulation.test.ts       # node:test unit checks of pure core
  smoke.spec.ts            # one E2E smoke test + CSP validation
vite.config.ts             # react + CSP meta plugin, server/preview headers
playwright.config.ts       # webServer dev+preview, chromium headless, list reporter
tsconfig.json
package.json / package-lock.json
README.md                  # add contributor/development section + honest scope
```
Add `test-results/`, `playwright-report/`, `blob-report/` to `.gitignore`.

**Don't hand-roll / don't add:** no physics engine, no state library (plain engine + `useSyncExternalStore`), no router, no CSS framework, no OrbitControls/`three/addons`, no spatial grid yet (n≤120 pair scan is <1 ms), no custom PRNG library, no extra test framework. Engine/UI split keeps the simulation core importable by Node tests with zero DOM/React/Three imports.

## Simulation Model & Provisional Parameters

**Data model (pure TS, SoA arrays, ids ascending = canonical order):**
- `KindId = 'seeking' | 'fleeing' | 'neutral'` (`KIND_IDS` fixed order); `RelationshipState = 'seek' | 'flee' | 'neutral'`; `RelationshipMatrix = Record<KindId, Record<KindId, RelationshipState>>` (row = acting kind, column = target kind). All 9 cells mutable including diagonals; `[CITED: 02-CONTEXT.md:57-65]` "**Three kinds:** Seeking, Fleeing, Neutral." "**Directed, asymmetric 3×3 matrix with all nine cells editable.**"
- World state: `tick`, `nextId`, `ids: number[]`, `kinds: Uint8Array` (index into `KIND_IDS`), `x/z/vx/vz: number[]`, `matrix`, reused scratch accel buffers. Entities live on the XZ plane at `y=0` inside the 3D scene (provisional: planar motion satisfies one 3D environment; Phase 3 may extend).
- **PRNG:** mulberry32 over `uint32` seed (`Math.imul` + shifts only; identical across JS engines). Seed drives initial positions/direction and any placement jitter; no `Math.random`, `Date.now`, or `performance.now` inside the core.
- **Tick (two-phase, no iteration-order influence):** (1) for each acting entity `i` in ascending array/id order, scan every `j != i` (ascending id) within radius `R`; look up `matrix[kindOf(i)][kindOf(j)]` — the matrix is the sole authority, no kind-name branches; skip `neutral` and `i === j` (self-interaction always excluded); accumulate accel. (2) Integrate every entity from frozen accelerations. Ordered pairs are independent (A→B uses row A col B; B→A row B col A).
- **Neighbourhood & force law:** single radius `R` for Seek and Flee (same neighbourhood concept). Direction `u = (p_j - p_i)/d`; magnitude `A * (1 - d/R)` linear falloff for `d ≤ R` (bounded, smooth at R, no singularity at d→0); `seek` adds `+u*mag`, `flee` adds `-u*mag`. Accel magnitude clamped to `MAX_ACCEL`. No extra rule families; no minimum-separation term.
- **Coincident/near-coincident entities:** when `d < 1e-6`, use deterministic unit direction from ordered id pair (hash `(lo id, hi id)` → angle; negate for `i>j` so A→B and B→A are opposite). Magnitude stays `A` (finite); no division by zero, no NaN. Tested explicitly.
- **Integration:** semi-implicit Euler: `v = (v + a*dt) * dampingPerTick`; clamp speed `> maxSpeed`; `p += v*dt`; reflective bounds (`p > H → p = H, v = -v` per axis). Deterministic, bounded, visually legible; no torus seam.
- **Reset / placement semantics:** engine keeps `initialEntities` (seeded default + user placements, each with placement position) and current `matrix`. `reset()` rebuilds live state from `initialEntities` with `tick=0` while **keeping the current matrix** — so edit cell → Reset → rerun starts from identical positions for a clean A/B comparison. Placement appends a new ascending id (≤ `MAX_ENTITIES`, else reject with status message); pointer placement uses plane intersection, keyboard placement uses a seeded offset near centre.

**Provisional parameters — implementation choices, NOT approved thresholds** (calibrate during execution if behaviour is poor; DESIGN-SPEC §12.2 TBDs stay TBD):

| Parameter | Provisional default |
|---|---|
| `dt` / max frame delta / max steps per frame | `1/60 s` / `0.1 s` / `5` (spiral-of-death guard) |
| interaction radius `R` | `3.0` world units |
| accel scale `A` / max accel | `4.0 units/s²` per neighbour at d→0 / `20 units/s²` |
| velocity damping / max speed | `0.99` per tick / `4.0 units/s` |
| arena | square 16×16 on XZ (`arenaHalf = 8`), reflective bounds |
| coincident epsilon | `1e-6` |
| PRNG / default seed | mulberry32 / `1337` |
| default population / max entities | `28` (14 Seeking, 8 Fleeing, 6 Neutral) / `120` |
| initial speed | `0.8 units/s`, seeded direction |
| snapshot notify cadence | every 6 ticks (~10 Hz) while running + immediately on any action/pause |

## Default Experiment & Observable Behaviour Metric

Default matrix (row acts → column target): **Seeking** `[Seek, Seek, Neutral]`; **Fleeing** `[Flee, Flee, Neutral]`; **Neutral** `[Neutral, Neutral, Neutral]`. This gives opposing chase/flee (`Seeking→Fleeing = Seek` vs `Fleeing→Seeking = Flee`), same-kind diagonal behaviour (cohesion/dispersion), and a genuinely neutral kind; every cell stays editable. Neutral cells contribute zero acceleration and never zero an entity's velocity or integration (`[CITED: 02-CONTEXT.md:65]` "**Neutral** means zero interaction contribution. It does not mean the entity itself is stationary or inactive."); seeded initial velocity keeps Neutral entities coasting until damped. Default experiment auto-runs on entering EMERGENCE (populated and alive immediately; Pause/Reset always available).

**Primary observable metric:** `meanNearestSeekingFleeingDistance` — for each Seeking entity, the distance to its nearest Fleeing entity, averaged over Seeking entities (`null` if either kind is absent; instrument shows "—"). Expose on the visible instrument readout (`data-testid="metric"`, `data-metric-value={value.toFixed(4)}`) alongside `data-tick`, per-kind counts, entity total, and Running/Paused status. DOM data attributes are sufficient — no `window` debug object needed in production.

**A/B behavioural check:** same seed, same starting snapshot and identical tick count under two matrix configurations. (A) default matrix → record metric `m0` at tick 0; step 120 ticks → record `mSeek` (entity positions/state digest). (B) Pause; change `Seeking→Fleeing` select from `Seek` to `Flee` while simulation is Reset; rerun 120 ticks with identical initial snapshot → record `mFlee` (entity positions/state digest). Repeating the same matrix configuration must reproduce the same result (deterministic replay). Changing `Seeking→Fleeing` from `Seek` to `Flee` must produce a demonstrably different simulation state, verified through entity positions or a deterministic state digest. The metric `meanNearestSeekingFleeingDistance` must remain visible and numerically valid. No fixed acceptance minimum difference is required or invented; record measured values without tuning to an arbitrary threshold. Because the sim is tick-exact, the test steps deterministically through the UI `Step` control instead of wall-clock waits, so results never depend on SwiftShader frame rate.

## Rendering & Interaction

- **Canvas (`Scene.tsx`):** `<Canvas frameloop="always" dpr={[1, 2]} gl={{ antialias: true }} camera={{ fov: 45, near: 0.1, far: 100 }} fallback={<div role="status">3D rendering is unavailable in this browser.</div>}>`. `frameloop` `always`; one `useFrame((_, delta) => { engine.advance(delta); syncInstances(); })` drives both simulation and visuals. `engine.advance` clamps delta to max frame delta, runs the fixed-step accumulator (pauses accumulation when not playing or `document.hidden`; reset accumulator on `visibilitychange`), and never touches React state per frame. `Canvas fallback` is a documented R3F prop `[CITED: r3f v9.8.2 API/canvas.mdx]`. On `onCreated`, attach `webglcontextlost` (preventDefault + status notice) / `webglcontextrestored` listeners as minimal robustness.
- **Scene:** dark background `#0a0e12`, low-key ambient + directional light, square arena plane + `gridHelper` (no external textures), fixed camera ~`[0, 15, 15]` looking at origin with a tiny fit effect using `useThree(s => s.size)` to scale distance on portrait aspect ratios. **No OrbitControls / no `three/addons` import** (fixed camera avoids placement/pointer conflicts and extra surface).
- **Entities:** three `InstancedMesh` (one per kind, capacity `MAX_ENTITIES = 120`, `args={[null, null, MAX_ENTITIES]}`, `.count = kindCount` each frame, dummy `Object3D` → `setMatrixAt`, `instanceMatrix.needsUpdate = true`; `raycast={() => null}` so clicks pass to the plane). Runtime entities are driven entirely from engine arrays; no per-tick React render. **Non-colour cues (shape primary, colour secondary):** Seeking = octahedron, colour `--kind-seeking`, Fleeing = tetrahedron, colour `--kind-fleeing`, Neutral = torus ring, colour `--kind-neutral`, all flat-shaded standard material with modest emissive. DOM legend/matrix headers repeat text label + shape glyph so colour is never the only cue (`[CITED: DESIGN-SPEC §11]`). Colours are secondary cues; the matrix is authoritative for interaction behaviour. No kind may receive hardcoded behavioural movement merely because of its identity.
- **Placement:** pointer click/down on arena plane (`event.point.x/z` clamped to bounds) places the selected kind; DOM keyboard alternative always available: kind radio group + "Place at centre" button (seeded jitter near centre). Disabled with a status message at `MAX_ENTITIES`. Selecting a kind is a labelled radio group (not colour-only). No camera drag, so no click-vs-drag ambiguity.
- **Compact UI direction (produce a short UI-spec artifact or plan Design section from this):** restrained dark laboratory/instrument look — tokens `--bg #0a0e12`, `--surface #111820`, `--border #22303c`, `--text #e8eef3`, `--muted #93a4b1`, accents as above; system UI + monospace for numeric readouts (no web fonts/network). Main screen: header MOTIF + tagline, one-line intro, responsive 5-card world grid (01 EMERGENCE with primary "Enter EMERGENCE" button; 02–05 as non-interactive list items with visible "Coming Soon" badge), concise footer. EMERGENCE screen: top bar (Back to worlds, 01 EMERGENCE, Running/Paused), desktop two-column (canvas ~2/3, instrument/controls panel ~1/3 min 320px), mobile stacked (canvas then panel); panel sections: Experiment controls (Start, Pause, Reset, Step), Instrument (tick, counts, metric), Relationship matrix (`<table>` with caption, row/column headers, 9 labelled `<select>`s, disabled while running with inline "Pause to edit rules" message), Placement, Legend, and an honest prototype disclaimer (parameters provisional; not production-ready/scientifically validated/balanced/complete; Worlds 02–05 not implemented).

## State & Accessibility

- **One engine instance per EMERGENCE visit:** `ExperimentEngine` (plain class in `simulation/engine.ts`) owns world + initial entities + matrix + playing/accumulator + cached snapshot. Created via `useState(() => new ExperimentEngine(...))` in `EmergenceScreen`; passed as a prop into `<Canvas><Scene engine={engine}/></Canvas>` (no context-bridge reliance across R3F). Returning to the world screen unmounts the engine (fresh default experiment on next entry; no persistence in scope).
- **React binding:** `useSyncExternalStore(engine.subscribe, engine.getSnapshot)` for the HUD/controls; snapshot is a cached immutable object replaced on actions and every 6 ticks (~10 Hz), so React re-renders are bounded and never per frame. No stale closures: controls call engine methods; `useFrame` closes over the stable engine prop.
- **Accessibility/responsive:** semantic landmarks/headings, native `<button>`/`<select>`/`<input type="radio">`, visible focus rings, real `<table>` matrix with scoped headers + accessible select labels (`"Seeking toward Fleeing"`), skip/back control, polite `role="status"` live region announcing only state transitions/actions (never per-tick values), responsive layout down to 320 px, `@media (prefers-reduced-motion: reduce)` disables CSS transitions/animations, no auto-moving camera or strobe effects. Canvas gets a concise `aria-label`/description; all essential state is also in DOM text.

## CSP & Security Baseline

Delivered via `server.headers` (dev) and `preview.headers` (preview), plus a small `apply: 'build'` Vite `transformIndexHtml` plugin injecting a production `<meta http-equiv="Content-Security-Policy">` so the static build carries its own policy. Vite applies `server.headers` to HTML and transformed module/CSS responses, and `preview.headers` defaults to `server.headers` and is applied to static assets `[CITED: vite.dev/config/server-options; preview-options; /vitejs/vite middlewares]`.

**Why dev differs:** `@vitejs/plugin-react@6.3.1` injects an inline module preamble in dev via `transformIndexHtml` (`[VERIFIED: @vitejs/plugin-react@6.3.1/dist/index.js:184-190]`): `transformIndexHtml() { if (!skipFastRefresh && !isBundledDev) return [{ tag: "script", attrs: { type: "module" }, children: getPreambleCode(base) }]; }`. Vite dev HMR client opens a WebSocket and creates a `SharedWorker` from a `blob:` URL (requires `worker-src blob:`) `[CITED: vite.dev/guide/features#content-security-policy-csp; vite client.ts]`; JS-imported CSS injects `<style>` tags in dev. Production build emits external module scripts + linked CSS and no inline preamble, so `'unsafe-inline'` and `ws:` are not needed there.

- **Production header:** `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'`
- **Production build `<meta>`:** same minus `frame-ancestors` (ignored in meta and logs a console warning).
- **Dev header:** `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' ws://127.0.0.1:* ws://localhost:*; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'`
- **No `'unsafe-eval'` in either policy** (expected: Three/React/R3F need no eval; verify dev with violation capture — if an HMR-only eval appears, relax dev only and document). **Extra headers** on dev+preview: `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`. If a library sets an inline `style` attribute in a way CSP blocks, fallback is `style-src 'self' 'unsafe-inline'` in prod only (never script-src); validate before deciding.
- **Validation method:** Playwright `addInitScript` registers `securitypolicyviolation` listener before load; assert zero violations + zero console errors/pageerrors, navigation response CSP header contains `script-src 'self'` and (prod) no `unsafe-eval`/`unsafe-inline`, `x-content-type-options: nosniff`. Run against both preview (4173) and dev (5173). No external fonts/assets/CDNs, no telemetry/cookies/network calls, no secrets/env files.

## Automated Smoke Test

`playwright.config.ts`: `testDir: './tests'`, `timeout: 30_000`, `reporter: 'list'`, `use: { baseURL: 'http://127.0.0.1:4173' }` (Chromium headless default; no projects needed), `webServer` array:
- `{ command: 'npm.cmd run preview', url: 'http://127.0.0.1:4173', reuseExistingServer: false, timeout: 60_000 }`
- `{ command: 'npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort', url: 'http://127.0.0.1:5173', reuseExistingServer: false, timeout: 60_000 }`

(`webServer` accepts an array and a shell command; `reuseExistingServer: false` avoids testing a stale build; fallback if `npm.cmd` spawning misbehaves is `npx.cmd vite ...` `[CITED: playwright.dev/docs/test-webserver; /docs/api/class-testconfig]`.) `npm.cmd run test:smoke` runs `build` then `playwright test`. No CI config.

**One smoke test (`tests/smoke.spec.ts`):**
1. Capture console errors, pageerrors, CSP violations across the session.
2. Goto `/` → see heading MOTIF and all five worlds; 02–05 show "Coming Soon" and contain no enabled links/buttons; click "Enter EMERGENCE".
3. Canvas visible; default populated: entity total 60, counts 24/18/18; tick advances while auto-running (`expect.poll` tick > 0).
4. Click Pause → tick unchanged after a short wait; Reset → tick 0.
5. Edit `Seeking→Fleeing` is disabled while running (assert), enable pause; placement: select a kind, click "Place at centre" → total 61; Reset preserves 61.
6. Record `m0` at tick 0; step exactly 120 ticks via the UI Step button (loop `button.click()` in `page.evaluate` for speed; each click advances one tick synchronously), read `mSeek`; assert `mSeek < m0`.
7. Pause; change `Seeking→Fleeing` select to `Flee`; Reset → step 120; read `mFlee`; assert `mFlee > m0` and `mFlee - mSeek > 0.5` (calibrate/record actual numbers during execution). Also verify a diagonal cell is editable and reflected in engine snapshot.
8. Assert global pause/step behaviour, zero console errors/pageerrors/CSP violations.
9. Second `test()` block: CSP baseline check on preview and dev origins (headers + zero `securitypolicyviolation` events; headings render).
Headless WebGL: `ENVIRONMENT.md` verified Playwright Chromium SwiftShader supports WebGL2 with no special flags `[CITED: ENVIRONMENT.md:50-64]`; no pixel/screenshot assertions. Fallback if WebGL context fails: Canvas `fallback` notice renders, but the smoke test must still require WebGL (fail honestly) — do not skip.

## README & Windows Workflow

Add a concise **Development setup (Windows-first)** section to `README.md`: prerequisites (Node v26.14.0 LTS, npm 11.21.3, Chromium via Playwright, `npm.cmd`/`npx.cmd` because PowerShell blocks `npm.ps1`); install (`npm.cmd ci --ignore-scripts`, or `npm.cmd ci --offline --ignore-scripts` when the npm cache is primed; `npx.cmd playwright install chromium`); commands (`npm.cmd run dev`, `build`, `preview`, `typecheck`, `test:unit`, `test:smoke`); what the prototype is and is not (first playable EMERGENCE sandbox slice; numeric parameters provisional; not production-ready, scientifically validated, balanced or complete; Worlds 02–05 not implemented); CSP/offline notes (dev vs production-preview policies; static build carries meta CSP; no external assets/telemetry/cookies/secrets); no CI currently. Update the existing "Development Status" wording only to honestly reflect the prototype existing; do not modify authority docs (`PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md`, `ENVIRONMENT.md`).

## Validation Architecture

`workflow.nyquist_validation` is absent from `.planning/config.json` → enabled. Framework: **Playwright Test 1.66.0** (E2E, no config gaps) plus **Node 26 built-in `node:test`** with native TS stripping for the pure simulation core (zero new dependencies). No Vitest/ESLint.

| Requirement / behaviour | Test type | Automated command | File exists? |
|---|---|---|---|
| Type safety, strict TS 7 config | static | `npm.cmd run typecheck` | ❌ create with scaffold |
| Approved pins only, no extra deps | inventory | `npm.cmd ls --depth=0`; inspect `package.json` | ❌ (package.json) |
| Production build succeeds | build | `npm.cmd run build` | ❌ |
| Sim determinism, self-exclusion, ordered pairs, all 9 cells, Neutral zero, coincident finite, bounds, reset, placement, metric null case | unit (Node) | `npm.cmd run test:unit` (`node --test tests/simulation.test.ts`) | ❌ Wave 0 |
| Enter EMERGENCE, populated default, run/pause/reset, placement, matrix edit → measurable behaviour change | E2E | `npm.cmd run test:smoke` (Playwright preview) | ❌ Wave 0 |
| CSP + security headers for dev and preview build | E2E | included in `npm.cmd run test:smoke` (preview 4173 + dev 5173 violation capture) | ❌ Wave 0 |
| No secrets committed | scan | `git grep -nE "(-----BEGIN [A-Z ]*PRIVATE KEY-----|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{36})"` (no matches); `git status --short` shows no `.env*` | ✅ (run at gate) |
| README contributor section present | doc check | `Select-String -Path README.md -Pattern "npm.cmd run dev","npm.cmd run test:smoke","not production-ready"` | ❌ |

**Sampling rate:** per task commit → `npm.cmd run typecheck` (+ `test:unit` after core exists); per wave → `npm.cmd run build`; phase gate → `npm.cmd run test:smoke` green + all commands above + manual dev-browser check (keyboard tab order, reduced-motion, both viewport sizes). **Wave 0 gaps:** `playwright.config.ts`, `tests/simulation.test.ts`, `tests/smoke.spec.ts`, `vite.config.ts` CSP constants, `tsconfig.json`. No framework install needed (Playwright browsers already present under `%LOCALAPPDATA%\ms-playwright`, chromium-1259).

## Risks & Pitfalls

1. **Dev CSP vs Vite/React HMR:** inline React preamble (`script-src 'unsafe-inline'` dev), CSS `<style>` injection (`style-src 'unsafe-inline'` dev), HMR WebSocket (`connect-src ws://127.0.0.1:*`), SharedWorker blob (`worker-src blob:`); keep prod strict and verify with live `securitypolicyviolation` capture. Meta CSP ignores `frame-ancestors` (omit from meta).
2. **Non-determinism from wall clock/frame rate:** no `Math.random`/`Date` in core; fixed dt + accumulator with clamped delta and max-steps guard; reset clock/accumulator on tab visibility change; tests use Reset + exact Step ticks, never timing-based metric assertions.
3. **React/R3F per-frame pitfalls:** never `setState` in `useFrame`; mutate instanced matrices and engine only; snapshot notifications throttled (~10 Hz); stable engine reference avoids stale closures; pass engine by prop into Canvas; R3F v9 removed `MeshProps`-style types — use `ThreeElements['mesh']` or direct refs `[CITED: r3f v9.8.2 migration guide]`.
4. **TS 7 config traps:** `types` defaults to `[]` (must list `vite/client`); removed deprecated options; no `@types/node` in pins — keep Node APIs out of `vite.config.ts`/`playwright.config.ts` and exclude them from `tsc` include; `verbatimModuleSyntax` requires `import type`; `erasableSyntaxOnly` required for Node TS test loading.
5. **Coincident entities / NaN:** zero-distance normalisation yields NaN; deterministic id-hash fallback direction + linear falloff bounded magnitude; unit test coincident pair after N ticks (all finite, identical on repeat) and single-entity isolation.
6. **Offline lockfile drift:** regenerating lockfile after package.json metadata edits must keep exact pins; verify with clean `npm.cmd ci --offline --ignore-scripts`; never drop `--ignore-scripts` casually; no postinstall packages in the tree.
7. **Windows shell quirks:** `npm.ps1` blocked in PowerShell → always `npm.cmd`/`npx.cmd`; in `playwright.config.ts` use `npm.cmd ...`; inside npm scripts `npm run ...` is fine; PowerShell `curl` is an alias (`Invoke-WebRequest`) — use `curl.exe` or Playwright request.
8. **Headless WebGL & context loss:** SwiftShader verified working; use `Canvas fallback`, handle `webglcontextlost`, cap dpr `[1,2]`, avoid shadows/heavy AA, 3 instanced draw calls; never rely on screenshot pixels; test reads DOM data attributes only.
9. **Playwright stale server/test flakiness:** `reuseExistingServer: false` + `strictPort`; preview requires prior build (`test:smoke` builds first); stepping via DOM click loop avoids slow actionability checks; second test for dev CSP reuses the started dev server; `.gitignore` Playwright output dirs.
10. **Scope creep / hardcoded kinds:** matrix cells are the only behaviour authority (no `if (kind === 'seeking')` in force code); no `Need`, extra kinds, OrbitControls, router, state lib, CSS framework, CI; reset preserves matrix and initial entity layout; honest README wording.

## Open Items (non-blocking — verify during execution)

- Confirm `npm.cmd ci --offline --ignore-scripts` after metadata edit + lockfile sync; confirm `tsc --noEmit` clean without `@types/node` (fallback: keep configs outside tsconfig include as planned).
- Confirm dev CSP produces zero violations with HMR (if an HMR-only directive is missing, adjust dev policy only; prod stays strict).
- Confirm Playwright `webServer` spawns `npm.cmd` on this Windows box (fallback `npx.cmd`).
- Empirically record `m0`/`mSeek`/`mFlee` at 120 ticks and confirm the directional margin; adjust tick count/margin only if needed and record values.
- Confirm no prod `style-src` violation from R3F/Three style attributes (fallback documented above).
