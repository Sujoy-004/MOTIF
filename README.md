# MOTIF

**Create systems. Experiment with possibilities. Discover outcomes you never explicitly designed.**

MOTIF is an open-source, browser-based interactive 3D experimental game platform built around experimentation, discovery, creativity, and replayability.

It is designed to let players create conditions, experiment with systems, and observe outcomes that emerge from interactions they did not explicitly script.

MOTIF is not intended to be a conventional browser arcade game.

## The Five Worlds

MOTIF is one platform introduced through five sequential worlds. Each world explores a different way of interacting with systems.

| Version | World | Focus | Status |
|---|---|---|---|
| 01 | **EMERGENCE** | Build conditions and observe autonomous interactions produce outcomes. | Active development target |
| 02 | **SPATIAL** | Unusual spatial relationships, geometric connections, and changing spatial continuity. | Planned |
| 03 | **ENVIRONMENT** | Indirect environmental control: manipulate conditions rather than individual objects. | Planned |
| 04 | **TOPOLOGY** | Dynamic topology and changing structural relationships. | Planned |
| 05 | **CONTROL** | Non-traditional approaches to control and interaction. | Planned |

The worlds will be introduced sequentially. Each subsequent world depends on the release of the preceding one. Unreleased worlds are intended to remain unavailable or marked as coming soon.

## World 01 — EMERGENCE

EMERGENCE is the only approved implementation target at this stage.

Its central idea is to let players assemble systems from simple components and behavioural rules, establish conditions, and observe the resulting autonomous interactions.

Research currently explores:
- Experimental systems built from simple components.
- Configurable interaction and behavioural rules.
- Outcomes that emerge from system interactions.
- Experimentation, discovery, and replayability.

The first-release shape discussed in the project roadmap is provisional, not an approved implementation specification. Research and design decisions must be reviewed before implementation begins.

## Technology

The approved application technology stack is deliberately constrained:

- HTML5
- React
- React Three Fiber
- Three.js

MOTIF is intended to run entirely in the browser, without requiring a desktop client installation.

Desktop and mobile browser compatibility are product objectives. Compatibility claims will require validation on actual browsers and devices.

The technology constraints are documented in [PROJECT.md](PROJECT.md). Alternative engines, frontend frameworks, backends, databases, cloud infrastructure, physics engines, and third-party game services are not approved by default.

## Development Status

**Current stage: first playable EMERGENCE prototype (Phase 2), local only.**

The repository now contains a working browser prototype: the MOTIF five-world shell and a playable EMERGENCE sandbox. It is not a published game, and Worlds 02–05 remain Coming Soon.

The prototype is a foundation slice, not a finished game: numeric simulation parameters are provisional, and it is not production-ready, scientifically validated, balanced or complete. See the [Development setup](#development-setup-windows-first) section for how to run it.

## Development setup (Windows-first)

The verified development environment is Windows with PowerShell. Prerequisites:

- **Node.js v26.14.0 LTS** and **npm 11.21.3** (the verified baseline; see [ENVIRONMENT.md](ENVIRONMENT.md)).
- **Chromium via Playwright** for the smoke tests (`npx.cmd playwright install chromium`; already present in the verified environment).
- Use `npm.cmd` and `npx.cmd` in PowerShell: the execution policy blocks `npm.ps1`/`npx.ps1`.

### Installation

From the repository root:

```powershell
npm.cmd ci --offline --ignore-scripts
```

This installs the exact pinned dependencies from `package-lock.json` without running package scripts. The offline form requires the previously verified local npm cache and package manifest; without a primed cache use `npm.cmd ci --ignore-scripts` instead.

### Commands

| Command | Purpose |
|---|---|
| `npm.cmd run dev` | Start the Vite dev server at `http://127.0.0.1:5173` |
| `npm.cmd run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm.cmd run test:unit` | Simulation unit tests via Node's native test runner |
| `npm.cmd run build` | Type-check and build the static production bundle |
| `npm.cmd run preview` | Serve the production build at `http://127.0.0.1:4173` |
| `npm.cmd run test:smoke` | Build, then run the Playwright smoke/acceptance suite |

### Using the prototype

1. Launch MOTIF locally with `npm.cmd run dev` and open `http://127.0.0.1:5173`.
2. On the five-world screen, activate **Enter EMERGENCE** (World 01 is the only active world).
3. Press **Start** to run the default Chase/Flee experiment and **Pause** to freeze it.
4. Edit any cell of the 3×3 relationship matrix with the native selectors (rows act on columns; every cell, including same-kind diagonals, is editable). Rules apply from the next tick.
5. Choose a kind and press **Add 5** to add entities, or arm **Place** / **Remove** and click the simulation floor. The viewport is keyboard-operable: arrow keys move the reticle, Enter/Space applies the active tool, Home recentres and Escape disarms it.
6. Press **Step 1 tick** while paused to advance exactly one fixed tick.
7. Press **Reset** to return the current experiment to its starting snapshot at tick 0 (the edited matrix is preserved).

Development and production-preview builds use different Content-Security-Policy headers (development allows Vite's inline HMR preamble; the production build is strict and also carries the policy as a `<meta>` tag). The app makes no external requests and stores no data. There is no CI pipeline in this phase.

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
| [research/emergence/](research/emergence/) | EMERGENCE research, prior-art register, concept evaluation, and sources |

## Development Principles

MOTIF follows a few important principles:

- Experimentation and discovery take priority over scripted outcomes.
- The five worlds are part of one coherent product.
- Future worlds do not begin implementation ahead of their release gates.
- Approved architectural and technology decisions must be respected.
- Provisional research findings must not silently become requirements.
- Product claims and compatibility claims must be supported by validation.

## Contributing

MOTIF is intended to be developed as an open-source project.

The project is currently in its research and design stage. Before proposing implementation changes, please review the project documentation and open an issue to discuss the proposed direction.

Contributions must respect the approved technology stack, sequential release plan, and documented project decisions.

## License

MOTIF is licensed under the [MIT License](LICENSE).

Application dependencies introduced in future releases will retain their respective licenses and required notices.

---

**MOTIF — Create systems. Discover outcomes.**
