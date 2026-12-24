# MOTIF

**Create systems. Experiment with possibilities. Discover outcomes you never explicitly designed.**

MOTIF is an open-source, browser-based interactive 3D experimental game platform built around experimentation, discovery, creativity, and replayability.

Players create conditions, experiment with systems, and observe outcomes that emerge from interactions they did not explicitly script. MOTIF is not a conventional browser arcade game.

## The Five Worlds

MOTIF is one platform introduced through five sequential worlds. Each world explores a different way of interacting with systems.

| Version | World | Focus | Status |
|---|---|---|---|
| 01 | **EMERGENCE** | Build conditions and observe autonomous interactions produce outcomes. | Active (playable prototype) |
| 02 | **SPATIAL** | Unusual spatial relationships, geometric connections, and changing spatial continuity. | Planned / Coming Soon |
| 03 | **ENVIRONMENT** | Indirect environmental control: manipulate conditions rather than individual objects. | Planned / Coming Soon |
| 04 | **TOPOLOGY** | Dynamic topology and changing structural relationships. | Planned / Coming Soon |
| 05 | **CONTROL** | Non-traditional approaches to control and interaction. | Planned / Coming Soon |

Worlds are introduced sequentially. World 01 is the only active implementation target; Worlds 02-05 remain visible but unavailable until their gates open.

## World 01 - EMERGENCE (Current)

The repository contains a working local browser prototype for World 01 EMERGENCE: a five-world MOTIF shell and a playable EMERGENCE sandbox.

### Available gameplay

- **World selector:** choose EMERGENCE from the MOTIF world screen (other worlds are visible, non-interactive Coming Soon entries).
- **Default experiment:** a ready-to-run populated setup with three kinds (`Seeking`, `Fleeing`, `Neutral`) and an editable directed relationship matrix.
- **Simulation controls:** Start/Pause, Reset (returns to the starting snapshot at tick 0 while preserving the edited matrix), and Step 1 tick (while paused).
- **Relationship matrix:** 3x3 directed matrix (rows act, columns are targets). Every cell is editable, including same-kind diagonals. Relationship states are `Seek`, `Flee`, and `Neutral`.
- **Population tools:** select a kind, Add 5 entities, Place entities on the simulation floor, or Remove entities. Population is capped (120 entities).
- **Observation:** real-time 3D viewport (React Three Fiber / Three.js) with status/telemetry readouts and a live status region.
- **Mobile layout:** Stage / Rules / Tools modes keep transport/status controls available and preserve simulation state across view switches.

### Approved simulation model (Phase 2 baseline)

- **Kinds (identity):** `Seeking`, `Fleeing`, `Neutral`.
- **Directed matrix authority:** behavior is driven by the matrix cell for the acting kind -> target kind pair. Kind identity does not hardcode behavior.
- **All nine cells editable:** including same-kind diagonal cells; diagonal rules apply to distinct entities of the same kind.
- **Self-interaction excluded:** an entity does not act on itself.
- **Neutral:** `Neutral` is a normal kind identity and can act/be targeted through matrix rules; the `Neutral` relationship state contributes zero force.
- **Determinism:** same build/seed/inputs produce deterministic behavior for the covered baseline (fixed-tick simulation).
- **Safe coincident handling:** distinct entities at the same position are handled deterministically and safely.

Numeric parameters (radius, force strength, timestep tuning, etc.) are provisional implementation choices, not locked product thresholds.

## Technology

Approved application stack (only):

- HTML5
- React
- React Three Fiber
- Three.js

Browser-only architecture: no backend, database, cloud infrastructure, physics engine, third-party game service, accounts, or telemetry. Development/production-preview CSP is configured; the app makes no external requests and stores no data.

## Development Status

**Current stage:** Phase 2 complete (platform foundation + MOTIF shell + first playable EMERGENCE prototype). Pre-Phase-3 UI/UX modernization baseline is implemented and visually reviewed. **Phase 3 is pending and not started.**

This repository is a local, working prototype foundation. It is not published, not production-ready, not scientifically validated, and not balance-complete.

## Development setup (Windows-first)

Verified baseline (see [ENVIRONMENT.md](ENVIRONMENT.md)):

- **Node.js v26.14.0 LTS**
- **npm 11.21.3**
- **Chromium via Playwright 1.66.0** for smoke tests (already installed in the verified environment)

Use `npm.cmd` and `npx.cmd` in PowerShell (execution policy blocks `npm.ps1`/`npx.ps1`).

### Installation

From the repository root:

```powershell
npm.cmd ci --offline --ignore-scripts
```

This installs exact pinned dependencies from `package-lock.json` without running package scripts. The offline form requires the previously verified local npm cache/package state; without a primed cache use `npm.cmd ci --ignore-scripts`.

Offline verification (safe, no changes to the working `node_modules`): copy `package.json` and `package-lock.json` to a temporary directory outside the repository and run `npm.cmd ci --offline --ignore-scripts` there.

### Commands

| Command | Purpose |
|---|---|
| `npm.cmd run dev` | Start the Vite dev server at `http://127.0.0.1:5173` |
| `npm.cmd run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm.cmd run test:unit` | Simulation/validation unit tests via Node's native test runner |
| `npm.cmd run build` | Type-check and build the static production bundle |
| `npm.cmd run preview` | Serve the production build at `http://127.0.0.1:4173` |
| `npm.cmd run test:smoke` | Build, then run the Playwright smoke/acceptance suite |
| `npm.cmd run test:smoke:only` | Run Playwright smoke/acceptance suite (assumes build already exists) |

### Using the prototype

1. Run `npm.cmd run dev` and open `http://127.0.0.1:5173`.
2. On the five-world screen, select **Enter EMERGENCE** (World 01 is the only active world).
3. Press **Start** to run the default experiment; press **Pause** to freeze it.
4. Edit any cell in the 3x3 relationship matrix (rows act on columns; all nine cells are editable). Changes apply from the next tick.
5. Choose a kind and press **Add 5**, or arm **Place** / **Remove** and click the simulation floor.
6. Keyboard viewport controls: arrow keys move the reticle, Enter/Space applies the active tool, Home recenters, Escape disarms placement/removal.
7. Press **Step 1 tick** while paused to advance exactly one fixed tick.
8. Press **Reset** to restore the starting snapshot at tick 0 (edited matrix is preserved).

Development and production-preview builds use different CSP headers (development allows Vite's inline HMR preamble; production is strict and also carries the policy as a `<meta>` tag). There is no CI pipeline in this phase.

## Known limitations

- Local prototype only; no deployment, hosting, CI/CD, backend, accounts, or cloud storage.
- Phase 3 (World 01 EMERGENCE playable build expansion) is not started.
- Worlds 02-05 are not implemented.
- Numeric simulation parameters are provisional and not balance/science claims.
- Mobile/desktop browser compatibility is an objective; claims require validation on real devices/browsers.
- Three.js `Clock` deprecation warning is upstream (React Three Fiber 9.8.2); stack pins are preserved.
- Playwright software-WebGL (SwiftShader) runs are slower than hardware-accelerated runs.

## Project Documentation

| Document | Purpose |
|---|---|
| [PROJECT.md](PROJECT.md) | Project identity, philosophy, constraints, and authority |
| [ROADMAP.md](ROADMAP.md) | Sequential world release plan and development gates |
| [DECISIONS.md](DECISIONS.md) | Approved decisions, provisional assumptions, and unresolved questions |
| [ENVIRONMENT.md](ENVIRONMENT.md) | Verified development environment and setup notes |
| [STATE.md](STATE.md) | Current project state and working priorities |
| [HANDOVER.md](HANDOVER.md) | Session continuity and handover instructions |
| [AGENTS.md](AGENTS.md) | Instructions and constraints for coding agents |
| [docs/design-system/MOTIF-DESIGN-SYSTEM-v1.md](docs/design-system/MOTIF-DESIGN-SYSTEM-v1.md) | MOTIF visual design contract (Living Observatory) |
| [docs/design-system/MOTIF-UI-MODERNIZATION-PLAN.md](docs/design-system/MOTIF-UI-MODERNIZATION-PLAN.md) | UI modernization plan and implementation status |
| [docs/design-system/MOTIF-SKILLS-PROVENANCE.md](docs/design-system/MOTIF-SKILLS-PROVENANCE.md) | Project-local skill provenance and install/update notes |
| [docs/design-system/screenshots/INDEX.md](docs/design-system/screenshots/INDEX.md) | Canonical screenshot index |
| [research/emergence/](research/emergence/) | EMERGENCE research, prior-art register, concept evaluation, and sources |

## Contributing

MOTIF is an open-source project under active, gated development.

Before proposing implementation changes, review the project documentation and open an issue to discuss the proposed direction. Contributions must respect the approved technology stack, sequential release plan, documented decisions, and the Phase 3 authorization boundary.

## License

MOTIF is licensed under the [MIT License](LICENSE).

Application dependencies retain their respective licenses and required notices.
