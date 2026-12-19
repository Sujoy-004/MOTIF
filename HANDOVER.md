# MOTIF — Session Handover

## Startup protocol
For every fresh session:

1. Read AGENTS.md.
2. Read STATE.md.
3. Consult only the relevant sections of PROJECT.md, DECISIONS.md, ROADMAP.md and ENVIRONMENT.md.
4. Consult research/ only when the current task requires its evidence.
5. If graphify-out/graph.json exists, query it for relevant code relationships before broad source searches.

## Context efficiency
- Never reread the entire repository by default.
- Prefer targeted graph queries, symbol lookups and focused file reads.
- Treat the graph as an index, not as authoritative source code.
- Verify important findings against actual source files.
- Avoid repeating completed research and setup work.
- Do not run LLM-based Graphify semantic extraction without explicit approval.

## Operating constraints
- Preserve the approved MOTIF technology stack.
- Do not promote provisional research recommendations into approved requirements.
- Do not implement unapproved features.
- Do not modify architecture or release configuration without authorization.
- Use one clear task at a time.

## Session closure
When meaningful work is completed:
- Update STATE.md with verified status and remaining blockers.
- Update HANDOVER.md with the next actionable task.
- Record new approved decisions in DECISIONS.md.
- Avoid copying entire documents into handover notes.
- Preserve unresolved questions explicitly.

## Latest handover — Post-ingestion consistency correction (2026-12-19)
- Corrected D1 repository wording (root `DECISIONS.md` + mirrors) to the published public repository https://github.com/Sujoy-004/MOTIF.
- Removed contradictory "Locked … pending evaluation" outcomes in `.planning/PROJECT.md`; all ten locked decisions D1–D10 preserved unchanged in meaning.
- Added `REQ-security-assurance` (dependency/supply-chain review, no secrets, CSP, XSS/injection, minimal CI permissions) to `.planning/REQUIREMENTS.md`, `.planning/PROJECT.md`, `.planning/intel/` and mapped it to Phase 4 in `.planning/ROADMAP.md`.
- Clarified Phase 5: reviewed contributions are required, but unapproved governance controls are not represented as configured.
- Five-phase roadmap structure, approved stack and provisional (unapproved) research status unchanged. No commit or push made.
- Next actionable task: owner review of the corrected planning artifacts; if approved, run `/gsd-plan-phase 1` (World 01 Design & Originality Approval).

## Previous handover — GSD ingest complete (2026-12-19)
- Ingested 9 manifest docs into `.planning/`: 1 ADR (locked), 1 PRD, 1 SPEC, 6 DOC.
- Written: `.planning/PROJECT.md`, `REQUIREMENTS.md` (9 v1 requirements), `ROADMAP.md` (5 phases, 9/9 coverage), `STATE.md`, `intel/` (decisions/requirements/constraints/context/SYNTHESIS), `INGEST-CONFLICTS.md` (0 blockers, 0 warnings, 5 auto-resolved INFO).
- All provisional research recommendations remain unapproved; 10 locked decisions D1–D10 recorded.
- No git commit was made (`planning.commit_docs: false`).
- Next actionable task: owner review of the conflict report, requirements and roadmap; if approved, run `/gsd-plan-phase 1` (World 01 Design & Originality Approval).
## Graphify handover
- Graphify is optional local tooling; its OpenCode integration is not tracked. Contributors do not need to install it.
- No graph exists yet; the source-code scan found zero eligible files.
- When source code exists: `graphify extract . --code-only`.
- After source changes: `graphify update .` manually.
- Query only after the graph exists; verify findings against source.
- Do not run full semantic extraction without explicit approval.

## Six-step context setup — COMPLETE (2026-12-19)
- Fresh-session validation passed using openrouter-free and deepseek-v4.1-flash-free.
- STATE.md and HANDOVER.md were successfully recovered without a repository scan.
- All six steps are complete. Initial graph generation remains intentionally deferred until source code exists.
- Safe commands: graphify extract . --code-only; graphify update .
- No semantic LLM extraction without explicit approval.
