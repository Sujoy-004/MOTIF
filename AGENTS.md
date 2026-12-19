# MOTIF — agent instructions

> Always-loaded entry point (DSH loads this file as workspace instructions). Keep it short: detail lives in the linked docs, one source of truth each.

## Read first (authoritative docs)

- [PROJECT.md](PROJECT.md) — what MOTIF is: identity, five worlds, constraints. Wins on product questions.
- [ROADMAP.md](ROADMAP.md) — release sequence, current phase, gates.
- [DECISIONS.md](DECISIONS.md) — approved decisions, provisional assumptions, open questions needing approval.
- [ENVIRONMENT.md](ENVIRONMENT.md) — verified local toolchain, pinned dependency baseline, browser-test setup, offline-install procedure. Consult before any install/build task; do not re-audit or re-download what it already records as verified.

## Hard constraints

- **Stack:** HTML5 + React + React Three Fiber + Three.js only. No other engine/framework; no backend/database/physics/service without owner-approved proposal.
- **Scope:** World 01 (Emergence) is the only implementation target until its gates pass. Worlds 02–05 are research directions, never build targets early.
- **Authority:** owner decides product, architecture, dependencies, security policy, releases. Escalate; never silently decide. GitHub auth connected ≠ authorized — no commits/pushes/PRs/releases/deploys without explicit task authorization.
- **Originality:** no "unprecedented mechanic" claims without prior-art evidence. Provisional ideas ≠ approved requirements.

## How to work

- Smallest reliable change; preserve functioning systems; record decisions in DECISIONS.md; update PROJECT.md/ROADMAP.md only when their subject changes.
- Security in every significant decision; never commit secrets; minimize permissions.
- Report honestly: completed / partial / blocked / not started / requires approval. Never claim tests, deployments or audits passed without evidence.

## Status at establishment (2026-12-15)

Task 001 complete: this doc set created in an empty, non-git workspace. No code, installs, commits, pushes or deployments. Next step needs explicit assignment (e.g. Emergence prior-art research, then design review).

## Status update (2026-12-15)

Task 001B complete: local environment prepared and verified (see [ENVIRONMENT.md](ENVIRONMENT.md)) — pinned React 19.3.1 / R3F 9.8.2 / Three 0.187.0 / TypeScript 7.0.2 / Vite 8.4.4 / Playwright 1.66.0 baseline cached offline outside the repo; Chromium/Firefox/WebKit browser builds installed and HTML5/WebGL2 smoke tests passed. Still no code, no `package.json`, no git repo in this workspace; next step needs explicit assignment.

## Session continuity and context retrieval

At the beginning of a new session, read STATE.md and HANDOVER.md.
Consult PROJECT.md, DECISIONS.md, ROADMAP.md and ENVIRONMENT.md selectively.
Do not perform a full repository scan by default.
If an optional local Graphify graph exists at graphify-out/graph.json, query it before broad source searches,
then verify important findings against source files.
Keep STATE.md and HANDOVER.md current after meaningful work.
Never run token-consuming semantic extraction without explicit approval.

## Optional local Graphify tooling

- Graphify is optional local developer tooling, not part of MOTIF's runtime or a contributor requirement.
- Its local OpenCode integration is intentionally not versioned.
- When source code exists, an optional initial code-only graph can be generated with `graphify extract . --code-only`.
- After source changes, refresh manually with `graphify update .`.
- Query a local graph only if `graphify-out/graph.json` exists; verify findings against source files.
- Never run semantic LLM extraction on documentation or media without explicit owner approval.