# MOTIF — Decisions

> One home for decisions, assumptions and open questions. When direction changes, edit here (and mirror the *effect* in PROJECT.md/ROADMAP.md — never let copies conflict).

## Approved decisions

| # | Decision | Source |
|---|----------|--------|
| D1 | Project name is MOTIF; local directory `MOTIF`; intended GitHub repo name `MOTIF`. No rename without explicit owner approval. | Task 001 |
| D2 | Application stack is exclusively HTML5 + React + React Three Fiber + Three.js. No other engine/framework (Unity, Unreal, Godot, Babylon.js, Phaser, PlayCanvas all excluded). | Task 001 |
| D3 | Browser-only delivery; no desktop client. No backend/database/cloud/physics/service approved. Additional technology requires proposal + approval. | Task 001 |
| D4 | Five worlds, released sequentially: Emergence → Spatial → Environment → Topology → Control. One cohesive platform/repo. World 01 priority until its gates pass. | Task 001 |
| D5 | Open-source project; reviewed contributions only (no unrestricted write access). | Task 001 |
| D6 | Human owner retains final authority over product, architecture, dependencies, security policy, deployment, releases, governance. Agents escalate significant decisions; connected GitHub auth is capability, not standing authorization. | Task 001 |
| D7 | Honesty rules: never claim tests passed without running them, deployments without verifying, or audits complete while areas remain unaudited. Report status as completed / partial / blocked / not started / requires approval. | Task 001 |
| D8 | Security is continuous (dependencies, supply chain, secrets, XSS/injection, CSP, CI/GitHub permissions, provenance, privacy). Never commit secrets. | Task 001 |
| D9 | MOTIF is licensed under the MIT License; owner approval recorded 2026-12-19. | Owner approval |
| D10 | MOTIF GitHub repository will be public from inception; owner approved 2026-12-19. Creation and initial publication remain pending. | Owner approval |

## Provisional assumptions (NOT approved requirements)

- Emergence modes: Free Experiment (sandbox, no objectives) + Challenges (structured objectives). Illustrative challenges: stable formation, sustained population, target pattern, self-sustaining system, disturbance recovery.
- Resilience / stability / recovery as Emergence's distinguishing theme — a hypothesis awaiting research and refinement.
- First-release shape (~3 object types, small rule set, run/pause/reset, discovery retention) — a proposal to keep scope small, not a specification. Object types, parameters and mechanics are not finalized.
- Worlds 02–05 research directions (spatial continuity, indirect control, dynamic connectivity, relationship-based control) — subjects only, no designs.
- Multiplayer, leaderboards, cloud accounts, cross-device sync — **not** in initial scope; would need new infrastructure + security review.

## Unresolved / needs approval

- [ ] Branch protection, review requirements, CI policy, contribution guidelines, issue/PR templates, vulnerability reporting, release management and maintainer responsibilities. Public repository visibility is approved; creation and publication are pending.
- [ ] Build tooling choice (separate from the approved app stack).
- [ ] Hosting/deployment target and pipeline implementation (after app requirements are known).
- [ ] Emergence mechanic originality assessment vs prior art (Artificial Life Lab, Tidepool, etc.) before design approval.
- [ ] Git initialization and remote setup (workspace was empty and not a git repo at Task 001).

## Change log

- 2026-12-15 — Task 001: context establishment. Created PROJECT.md, ROADMAP.md, DECISIONS.md, AGENTS.md. Workspace inspected: empty, no git repo, no remote, no existing files to preserve. No implementation, commits, pushes or deployments performed.
