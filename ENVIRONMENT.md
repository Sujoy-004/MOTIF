# MOTIF — development environment (Task 001B, verified 2026-12-15)

This file records the **tested, reusable local baseline** for MOTIF work.
It is an environment record and pin reference: product/architecture decisions remain in [DECISIONS.md](DECISIONS.md); this file wins on "what is installed and verified on this machine".

The repository now contains the pinned application manifest (package.json, package-lock.json) and a working Vite/TypeScript/Playwright setup that uses this baseline. Do not upgrade or replace these pins without explicit owner approval.

Worked examples of the baseline live **outside the repo** so the repo stays
clean:

| Workspace | Location |
|---|---|
| Isolated dependency-cache workspace | `%LOCALAPPDATA%\MOTIF\dep-cache` |
| HTML5/WebGL2 smoke test page | `%LOCALAPPDATA%\MOTIF\smoke` |
| npm cache (content store) | `%LOCALAPPDATA%\npm-cache` (`_cacache`) |
| Playwright browser builds | `%LOCALAPPDATA%\ms-playwright` |

## Verified baseline (installed and smoke-tested)

| Component | Version | Source |
|---|---|---|
| Node.js | v26.14.0 (v26 "Lithium" LTS branch) | `C:\Program Files\nodejs\node.exe` |
| npm | 11.21.3 | `npm.cmd` (see PowerShell note below) |
| React | 19.3.1 | exact pin, cache workspace |
| React-DOM | 19.3.1 | exact pin, cache workspace |
| Three.js | 0.187.0 | exact pin, cache workspace |
| React Three Fiber | 9.8.2 | exact pin, cache workspace |
| TypeScript | 7.0.2 | exact pin, cache workspace (dev) |
| @types/react / @types/react-dom / @types/three | 19.3.4 / 19.3.0 / 0.187.0 | exact pins, cache workspace (dev) |
| Vite | 8.4.4 | exact pin, cache workspace (dev) |
| @vitejs/plugin-react | 6.3.1 | exact pin, cache workspace (dev) |
| Playwright Test | 1.66.0 | exact pin, cache workspace (dev) |

Peer compatibility (npm registry, checked 2026-12-15):
`@react-three/fiber@9.8.2` requires `react >=19 <19.4`, `react-dom >=19 <19.4`,
`three >=0.156` — React 19.3.1 and Three 0.187.0 satisfy this exactly.
`vite@8.4.4` requires Node `^20.19.0 || >=22.12.0` — Node 26.14.0 satisfies it.
`@vitejs/plugin-react@6.3.1` requires `vite ^8.0.0` — satisfied.

Node LTS note: v26 is on the **Lithium LTS** branch (even-numbered LTS policy,
[nodejs.org/dist/index.json](https://nodejs.org/dist/index.json)). The
installed v26.14.0 is one security patch behind v26.15.0 (2026-12-07, npm
11.21.3); updating is optional and not blocking. **Do not install a non-LTS
Node.**

## Web platform smoke test (verified)

Static page served over `http://127.0.0.1:8931/` and loaded in all four
engines (Playwright-bundled Chromium 160.0.8195.19, Firefox 162.0, WebKit 27.2,
and system Chrome 159.0.8154.59 via `channel: 'chrome'`). All engines passed:
ES-module import, Canvas2D pixel readback, **WebGL 2.0 context + clear +
readPixels**, `requestAnimationFrame`, `localStorage`, IndexedDB
round-trip, and `PointerEvent` availability. Zero console errors (except one
benign favicon 404 in system Chrome).

WebGL2 renderer notes (headless):

- Playwright Chromium: SwiftShader (software) — works, exercises WebGL2 code
  paths but not GPU performance.
- System Chrome: Intel Iris Xe (hardware) — real GPU path, max texture 16384.
- Firefox 162.0: Intel HD Graphics via ANGLE/D3D11, max texture 16384.
- WebKit 27.2: `Apple GPU` string (masked), max texture 16384.

WebKit-only limitation: Playwright's Windows WebKit build has **no
`AudioContext` constructor** — a known build limitation, irrelevant to MOTIF
(audio is not in the approved baseline in [DECISIONS.md](DECISIONS.md) D1).

## Browsers installed for automated testing

Downloaded by `@playwright/test@1.66.0` (`npx playwright install`):

| Engine | Playwright build | Size |
|---|---|---|
| Chromium | chromium-1259 (160.0.8195.19) + headless shell 1259 | 681.4 MB + 291.8 MB |
| Firefox | firefox-1586 (162.0) | 358.3 MB |
| WebKit | webkit-2405 (27.2) | 176.6 MB |

Older builds from earlier tooling also remain under
`%LOCALAPPDATA%\ms-playwright` (chromium-1255, headless shells 1208/1255).
System browsers (not automated by default): Chrome 159.0.8154.59, Edge
159.0.4402.55, Firefox 153.0.4.

## Offline installs (verified)

A disposable workspace containing only `package.json` + `package-lock.json`
from the cache workspace installed the full pinned tree with:

```powershell
npm.cmd ci --offline --ignore-scripts
```

Exit code 0, 47 packages, resolved entirely from
`%LOCALAPPDATA%\npm-cache`. Network was still up during the test, but
`--offline` guarantees no registry contact occurred. The disposable workspace
was deleted afterwards.

## How to reuse this cache in a future task

When working in this repository, use the committed manifest pair:

```powershell
npm.cmd ci --offline --ignore-scripts   # guaranteed cache-only (verified baseline)
npm.cmd ci --ignore-scripts             # normal; cache is consulted first
```

For a safe offline reproducibility check without touching the working `node_modules/`, copy `package.json` and `package-lock.json` to a temporary directory outside the repository and run `npm.cmd ci --offline --ignore-scripts` there.

Playwright browsers for the pinned version (already downloaded in the verified environment):

```powershell
npx.cmd playwright install chromium
```

Dependencies were installed with `--ignore-scripts`: the baseline packages need no postinstall scripts (Playwright browsers were fetched separately and explicitly). Future tasks needing a package **with** a postinstall script must decide that deliberately, not by default.

## Windows PowerShell command guidance

- Use `npm.cmd`, `npx.cmd`, and `node.exe` in PowerShell.
- Do **not** use `npm`/`npx` PowerShell shims if execution policy blocks `npm.ps1`/`npx.ps1`.
- Do **not** change the machine execution policy for this project.

## What this is NOT

- No backend, database, cloud infrastructure, physics library, or extra UI framework was installed. The approved stack remains HTML5 + React + R3F + Three.js only ([DECISIONS.md](DECISIONS.md)).
- No CI/CD, hosting, deploy, or background service was configured.
- No secrets, tokens, or credentials are stored in the repository.
- GitHub login state on a machine is **capability only**, not authorization (see [AGENTS.md](AGENTS.md)).

## Machine facts (audit baseline, 2026-12-15)

- Windows 11 Home Single Language, build 22621 (Home edition does not support WSL2 - the native Windows toolchain above is the baseline; no Docker/WSL assumption should be made for future tasks).
- npm cache and Playwright browser builds were present/verified in the local environment at the time of Task 001B.
- Already present before this task (reused, not reinstalled): Node, npm, Git, GitHub CLI, VS Code, Python, Chrome/Edge/Firefox, and existing npm/Playwright caches.

## Known runtime limitations

- WebGL2 software rendering (SwiftShader) is slower than hardware rendering; Playwright smoke runs can take longer under software WebGL.
- Playwright's Windows WebKit build has no `AudioContext` constructor (known Playwright limitation; MOTIF does not depend on audio).
- `npm.cmd`/`npx.cmd` must be used in PowerShell due execution-policy blocking of `.ps1` shims.
- Offline `npm.cmd ci --offline --ignore-scripts` requires the previously verified local npm cache/package state.

## Open items (not blockers)

1. Optional: update Node v26.14.0 -> v26.15.0 (security patch) only with explicit owner approval before touching the machine toolchain.
2. Deployment/hosting, CI, and repository governance remain owner-approved decisions; not configured.