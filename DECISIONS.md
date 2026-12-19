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

## Provisional assumptions (NOT approved requirements)

- Emergence modes: Free Experiment (sandbox, no objectives) + Challenges (structured objectives). Illustrative challenges: stable formation, sustained population, target pattern, self-sustaining system, disturbance recovery.
- Resilience / stability / recovery as Emergence's distinguishing theme — a hypothesis awaiting research and refinement.
- First-release shape (~3 object types, small rule set, run/pause/reset, discovery retention) — a proposal to keep scope small, not a specification. Object types, parameters and mechanics are not finalized.
- Worlds 02–05 research directions (spatial continuity, indirect control, dynamic connectivity, relationship-based control) — subjects only, no designs.
- Multiplayer, leaderboards, cloud accounts, cross-device sync — **not** in initial scope; would need new infrastructure + security review.

## Unresolved / needs approval

- [ ] Branch protection, review requirements, CI policy, contribution guidelines, issue/PR templates, vulnerability reporting, release management and maintainer responsibilities. Repository is public; governance remains unconfigured and requires owner approval.
- [ ] Build tooling choice (separate from the approved app stack).
- [ ] Hosting/deployment target and pipeline implementation (after app requirements are known).
- [ ] Emergence mechanic originality assessment vs prior art (Artificial Life Lab, Tidepool, etc.) before design approval.

## Change log

- 2026-12-19 — D1 wording corrected so the GitHub repository is recorded as published (https://github.com/Sujoy-004/MOTIF) rather than "intended"; consistent with D10. Wording/status correction only — the decision itself is unchanged.

- 2026-12-19 — Approved MIT license and public repository; published initial commit 29a6b2b.

- 2026-12-15 — Task 001 (historical baseline): Created PROJECT.md, ROADMAP.md, DECISIONS.md and AGENTS.md. At that time, the workspace was empty, with no Git repository or remote. No implementation, commits, pushes or deployments had occurred as of that date.
