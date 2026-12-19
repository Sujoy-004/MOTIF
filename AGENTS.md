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

## Current status (2026-12-19)

- Project definition, verified environment preparation, and Emergence prior-art research are complete.
- Public repository: https://github.com/Sujoy-004/MOTIF, branch `main`, initial commit `29a6b2b`.
- World 01 EMERGENCE is the only approved implementation target. Application implementation has not started.
- C5 Keystone Cascade Designer + C2 Perturbation Engineer remains a provisional research recommendation.
- GSD Core v1.25.0 is installed for OpenCode. MOTIF `.planning/` has not yet been initialized.
- Next milestone: research synthesis and an owner-approved World 01 design specification.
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