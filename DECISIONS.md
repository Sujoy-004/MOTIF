# MOTIF — Decisions

> One home for decisions, assumptions and open questions. When direction changes, edit here (and mirror the *effect* in PROJECT.md/ROADMAP.md — never let copies conflict).

## Approved decisions

| # | Decision | Source |
|---|----------|--------|
| D1 | Project name is MOTIF; local directory `MOTIF`; public GitHub repository `MOTIF` at https://github.com/Sujoy-004/MOTIF. No rename without explicit owner approval. | Task 001 (naming); D10 (repository) |
| D2 | Application stack is exclusively HTML5 + React + React Three Fiber + Three.js. No other engine/framework (Unity, Unreal, Godot, Babylon.js, Phaser, PlayCanvas all excluded). | Task 001 |
| D3 | Browser-only delivery; no desktop client. No backend/database/cloud/physics/service approved. Additional technology requires proposal + approval. | Task 001 |
| D4 | Five worlds, released sequentially: Emergence → Spatial → Environment → Topology → Control. One cohesive platform/repo. World 01 priority until its gates pass. | Task 001 |
| D5 | Open-source project; reviewed contributions only (no unrestricted write access). | Task 001 |
| D6 | Human owner retains final authority over product, architecture, dependencies, security policy, deployment, releases, governance. Agents escalate significant decisions; connected GitHub auth is capability, not standing authorization. | Task 001 |
| D7 | Honesty rules: never claim tests passed without running them, deployments without verifying, or audits complete while areas remain unaudited. Report status as completed / partial / blocked / not started / requires approval. | Task 001 |
| D8 | Security is continuous (dependencies, supply chain, secrets, XSS/injection, CSP, CI/GitHub permissions, provenance, privacy). Never commit secrets. | Task 001 |
| D9 | MOTIF is licensed under the MIT License; owner approval recorded 2026-12-19. | Owner approval |
| D10 | Public GitHub repository created at https://github.com/Sujoy-004/MOTIF; initial commit 29a6b2b published on 2026-12-19. | Owner approval |
| D11 | Build tooling: Vite 8.4.4 + TypeScript 7.0.2 using the exact verified `ENVIRONMENT.md` pins (React 19.3.1, React-DOM 19.3.1, Three.js 0.187.0, React Three Fiber 9.8.2, Vite 8.4.4, @vitejs/plugin-react 6.3.1, Playwright Test 1.66.0, plus the verified TypeScript/type pins). Commit the package lockfile; provide working `dev`, `build` and `preview` scripts; document the `npm.cmd`/`npx.cmd` Windows workflow; preserve offline installation capability; no ESLint, Vitest, routing libraries or other dependencies without concrete need and written justification. Build tooling does not change the approved application stack (D2). | Owner approval, 2026-12-22 (Phase 2 discussion decision; recorded in `.planning/phases/02-platform-foundation-motif-shell/02-CONTEXT.md`) |
| D12 | Phase 2 outcome revised to **Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype**: browser-only foundation and DOM-first semantic five-world shell on the exclusive stack (EMERGENCE active; Worlds 02–05 visible, non-interactive, Coming Soon), with a small but genuinely playable first EMERGENCE prototype rendered through React Three Fiber/Three.js. Prototype scope: one functional sandbox; one coherent simulation model; ready-to-run populated default experiment demonstrating at least one meaningful asymmetric relationship (preferably opposing Seek/Flee responses); three kinds Seeking/Fleeing/Neutral with an authoritative directed asymmetric 3×3 relationship matrix (rows = acting kind, columns = target kind; states Seek/Flee/Neutral; all nine cells editable including same-kind diagonals; kind names/visual encodings identify types and do not hardcode behaviour; ordered entity pairs evaluated independently; self-interaction always excluded; same neighbourhood concept for Seek and Flee; Seek = attraction, Flee = repulsion, Neutral = zero interaction contribution though the entity is not stationary/inactive); configure → populate/modify → start/pause/reset → observe → change a matrix cell and rerun → observe behavioural difference; updates applied consistently per tick without arbitrary iteration-order dependence; coincident distinct entities handled deterministically and safely without NaN or instability; numeric radius, force law, strength and parameters remain open implementation choices, not locked thresholds; same-build/seed/input determinism where required by Phase 1 D-12. Includes responsive/accessible UI, restrained experimental-laboratory visual direction with compact UI spec, minimal CSP/security baseline validated against dev and production-preview builds, README contributor setup, one automated Playwright smoke test; no CI in Phase 2; no `Need` state, extra kinds or matrix expansion; Challenges mode, advanced persistence, multiplayer/accounts/online/cloud and Worlds 02–05 excluded; prototype not claimed production-ready, scientifically validated, balanced or complete. Planning/implementation require separate explicit owner authorization (not yet given). | Owner approval, 2026-12-22 (Phase 2 discussion decision; full decisions in `.planning/phases/02-platform-foundation-motif-shell/02-CONTEXT.md`) |

## Provisional assumptions (NOT approved requirements)

- Emergence modes: Free Experiment (sandbox, no objectives) + Challenges (structured objectives). Illustrative challenges: stable formation, sustained population, target pattern, self-sustaining system, disturbance recovery.
- Resilience / stability / recovery as Emergence's distinguishing theme — a hypothesis awaiting research and refinement.
- First-release shape (~3 object types, small rule set, run/pause/reset, discovery retention) — a proposal to keep scope small, not a specification. Object types, parameters and mechanics are not finalized.
- Worlds 02–05 research directions (spatial continuity, indirect control, dynamic connectivity, relationship-based control) — subjects only, no designs.
- Multiplayer, leaderboards, cloud accounts, cross-device sync — **not** in initial scope; would need new infrastructure + security review.

## Unresolved / needs approval

- [ ] Branch protection, review requirements, CI policy, contribution guidelines, issue/PR templates, vulnerability reporting, release management and maintainer responsibilities. Repository is public; governance remains unconfigured and requires owner approval.
- [x] Build tooling choice — resolved by D11 (Vite 8.4.4 + TypeScript 7.0.2 on exact `ENVIRONMENT.md` pins; owner approval 2026-12-22).
- [ ] Hosting/deployment target and pipeline implementation (after app requirements are known).
- [ ] Emergence mechanic originality assessment vs prior art (Artificial Life Lab, Tidepool, etc.) before design approval.

## Change log

- 2026-12-22 — Phase 2 discussion decisions recorded under narrowly scoped owner authorization: added D11 (build tooling: Vite 8.4.4 + TypeScript 7.0.2 on exact `ENVIRONMENT.md` pins, committed lockfile, `dev`/`build`/`preview` scripts, `npm.cmd`/`npx.cmd` Windows workflow, offline install capability preserved, no unnecessary dependencies) and D12 (revised Phase 2 outcome: Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype — DOM-first five-world shell, functional R3F/Three.js EMERGENCE prototype, Candidate A mechanics semantics, responsive/accessible UI, restrained laboratory visual direction, CSP baseline, README contributor setup, one Playwright smoke test, no CI). Marked the build-tooling unresolved item resolved. No other protected root authority document changed.

- 2026-12-19 — D1 wording corrected so the GitHub repository is recorded as published (https://github.com/Sujoy-004/MOTIF) rather than "intended"; consistent with D10. Wording/status correction only — the decision itself is unchanged.

- 2026-12-19 — Approved MIT license and public repository; published initial commit 29a6b2b.

- 2026-12-15 — Task 001 (historical baseline): Created PROJECT.md, ROADMAP.md, DECISIONS.md and AGENTS.md. At that time, the workspace was empty, with no Git repository or remote. No implementation, commits, pushes or deployments had occurred as of that date.
