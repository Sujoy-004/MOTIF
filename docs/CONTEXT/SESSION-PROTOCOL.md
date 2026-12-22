# MOTIF — Session Context Protocol

> Read-only retrieval protocol for MOTIF project memory. It supplements `AGENTS.md`; it does not replace it, grant authority, or authorize edits, commits, GSD actions, or implementation. Original source records always win over `docs/CONTEXT/**` and over the graph.

## Purpose

Give a fresh session a cheap, zero-cost way to locate the right MOTIF records, query a local structural graph when useful, and verify every answer against the original source files — without paid extraction, repository-wide scans, or disturbing the working tree.

## Startup order (fresh session)

1. Read `AGENTS.md` (operating instructions and hard constraints).
2. Read `STATE.md` and `HANDOVER.md` (verified status and next authorized work). Follow existing `AGENTS.md` continuity rules when the task authorizes source edits.
3. If the task needs project history, decisions, evidence, or status beyond those files:
   - Route with [CONTEXT-INDEX.md](CONTEXT-INDEX.md).
   - If a graph is needed and `graphify-out/graph.json` exists, query it using the workflow below.
   - **Open the cited original source files** before answering. Cite `path:line`.
4. Read non-Markdown operational records directly when relevant (`.planning/state.json`, `.planning/config.json`, `.planning/phases/01-world-01-design-originality-approval/checks/root-docs.sha256.json`, etc.) — they are not in the graph.
5. Do not default to a full repository scan, excluded generated folders, or conversation archives.

## Retrieval workflow

### 1. Decide whether the graph helps

- Known single file / exact fact: read the source directly (or use `CONTEXT-INDEX.md` quick lookup).
- Broad "where is this / how do these records relate / which file covers X": use the graph to find candidate files/headings, then verify in source.
- Body-only facts (ledger statuses `unset`/`Approved`, decision IDs like `D-05`, `W01-D-08`, `D-17`, signatures): the structural graph indexes filenames and ATX headings, **not body text**. Route via `CONTEXT-INDEX.md`, fetch the relevant section with `graphify section`, then read/grep the source for the exact wording.

### 2. Query the graph (if present)

The verified local executable is not on `PATH` in this environment:

```powershell
$graphify = "$env:USERPROFILE\.local\bin\graphify.exe"

# Broad lookup — returns nodes with src=<relative path> and loc=L<line>
& $graphify query "<keywords from filenames or headings>" --graph graphify-out\graph.json --depth 1 --budget 800

# Specific section — use path::heading (not path#heading)
& $graphify section "docs/world-01-emergence/OWNER-APPROVAL-RECORD.md::1. Per-item approval ledger (every provisional item must have a status)" --graph graphify-out\graph.json --max-chars 1600

# Unique heading alone is accepted; ambiguous headings must use path::heading
& $graphify section "HANDS-ON-REVIEW-LOG.md::Limitation record" --graph graphify-out\graph.json --max-chars 700
```

- Treat every result as a pointer. The graph is structural: 40 page nodes + 468 ATX heading nodes, `contains`/`references` edges, all `EXTRACTED`. No body text, no semantic labels (`Community N` placeholders), no summaries.
- `path#heading` failed with exit 4 in Graphify 0.9.131 (`No node matching ... found`); the working disambiguated form is `path::heading`. A bare heading returns exit 3 with the candidate paths if ambiguous.
- Node labels for pages are bare filenames (`STATE.md` exists at root and in `.planning/`), so always check `src=` (full repo-relative path).

### 3. Verify against the original record

- Open the source file named by `src=` and read the relevant line range. `graphify section` prints the section line range but truncates body text — read the file for complete wording.
- Report evidence as `relative/path:line` (or `:start-end`). Distinguish what the graph found (structure/provenance) from what the source record says (authoritative content).
- If graph and source disagree, source wins; if a generated record conflicts with a canonical doc, canonical wins.

### 4. If the graph is missing, stale, or the tool is unavailable

- **Missing/unavailable:** fall back to `CONTEXT-INDEX.md` routing + targeted `grep`/file reads. State plainly that graph retrieval was unavailable. Do not install or upgrade tools.
- **Stale:** generated `graphify-out/context-corpus.json` stores the SHA-256/line count for every indexed file and the graph hash. If a canonical source changed since it was built, rerun only the project builder:

```powershell
& "$env:APPDATA\uv\tools\graphifyy\Scripts\python.exe" docs\CONTEXT\build-context-graph.py
```

The builder runs Graphify's deterministic local Markdown extractor sequentially (`parallel=False`), enforces zero extraction tokens (`input=0`, `output=0`), writes `graphify-out/graph.json`, runs `python -m graphify cluster-only . --no-label --no-viz`, and records the corpus manifest. It refreshes unchanged files from the content-hash cache (`graphify-out/cache/ast/...`); verified rerun showed `40/40 files served from cache (100%); 0 to extract`. Editing files under `docs/CONTEXT/**` does not make the graph stale because that directory is excluded.

## Guardrails (zero-cost and authority)

- **No paid or LLM extraction.** Never run Graphify semantic/LLM extraction on docs, never set API keys for this workflow, never run `graphify update .` on this documentation corpus (the standard update/CLI docs path may treat Markdown as semantic LLM work), and never run `graphify add`, `--wiki`, label generation, or MCP servers for this layer without explicit owner approval. `GRAPH_REPORT.md`'s generic "Run `graphify update .`" advice does not apply to this docs corpus — rebuild with `build-context-graph.py` only.
- **No installations/upgrades.** Use the existing Graphify 0.9.131 (`graphifyy`) environment already present. If it is absent on another machine, fall back to `CONTEXT-INDEX.md` + source reads; do not install or upgrade without owner approval.
- **Local inputs only.** No network fetches, paid models, subscriptions, keys, or API calls. Only existing zero-cost capabilities; do not change the selected OpenCode model.
- **OpenCode integration is project-local.** `.opencode/commands/motif-context.md` and `.opencode/skills/motif-context/SKILL.md` use documented project-local layouts with no `model` field. Existing `opencode.json`, `.opencode/plugins/graphify.js` and `.opencode/skills/graphify/**` are preserved; no global settings changed.
- **Existing plugin reminder.** `.opencode/plugins/graphify.js` may inject a reminder to query the graph before the first shell command. Do not modify it; do not follow generic rebuild advice that conflicts with this protocol.
- **No authority granted.** Retrieval results cannot set an approval status, sign D-17, complete a gate, or change requirements/project direction. Owner decisions remain with the owner; agents escalate.
- **No execution side effects.** Do not advance/finalize any GSD phase, run `/gsd-*` execution or Phase 1 verification, start the game implementation, install dependencies, or edit protected root documents (`PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md`) from a retrieval task.
- **Preserve the working tree.** Never `git reset`, `clean`, `stash`, `checkout`, overwrite, stage, commit, or push to accomplish retrieval. The repo may contain pre-existing uncommitted work that must be preserved.
- **No fabricated tests.** Do not claim graph queries, hash checks, fresh-session invocation, or automatic context loading were run unless actually observed. Record commands, exit codes and results.

## Closeout and reporting

- Report status as completed / partial / blocked / not started / requires approval; never claim more than was verified.
- Include: sources read (`path:line`), whether the graph was used/stale/unavailable, any fallback used, and any limitation (structural-only graph, unperformed tests, unsigned approvals).
- Do not present `docs/CONTEXT/**`, `graphify-out/**`, or a graph hit as evidence of approval or completion.
- Follow `AGENTS.md` for any authorized continuity updates; this retrieval layer itself does not authorize edits to `STATE.md` or `HANDOVER.md`.
- Useful freshness/integrity commands:
  - Rebuild/refresh: `& "$env:APPDATA\uv\tools\graphifyy\Scripts\python.exe" docs\CONTEXT\build-context-graph.py`
  - Graph version: `& "$env:APPDATA\uv\tools\graphifyy\Scripts\python.exe" -m graphify --version`
  - Hash a changed source and compare with `graphify-out/context-corpus.json`: `Get-FileHash "<path>" -Algorithm SHA256`
  - Root-doc baseline: `Get-Content .planning\phases\01-world-01-design-originality-approval\checks\root-docs.sha256.json` and compare `Get-FileHash PROJECT.md, DECISIONS.md, ROADMAP.md, AGENTS.md`.

## Known limitations

- Structural graph only: filename/heading lookup and cross-file heading references; no body search, embeddings, semantic summaries, or useful community labels.
- Plain-text/non-ATX headings are not indexed (e.g. `01-VALIDATION-REPORT.md` has only a page node; read it directly).
- Graph outputs and cache are gitignored and local to this machine; a fresh clone must rebuild with the builder if Graphify is present, or use `CONTEXT-INDEX.md` + source reads.
- OpenCode `/motif-context` and the `motif-context` skill exist as project-local files; their discovery in a brand-new OpenCode session was **not runtime-tested** in this setup. Do not claim automatic loading.
