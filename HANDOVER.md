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
