# MOTIF — Graphify Context Manifest

**Built/verified:** 2026-12-21
**Classification:** zero-cost **local structural extraction** (NOT semantic/LLM extraction)
**Tool:** Graphify `0.9.131` (Python package `graphifyy` 0.9.131), already installed locally
**Repository baseline:** `main` @ `4f00b2d2a10032543b1d2ea34ffd315e2019a052` (18 commits ahead of `origin/main`; working tree intentionally dirty; nothing committed/pushed by this task)
**Outputs:** `graphify-out/graph.json` (gitignored), `graphify-out/context-corpus.json` (gitignored), `graphify-out/GRAPH_REPORT.md` (generated, gitignored)
**Builder:** `docs/CONTEXT/build-context-graph.py` (new, tracked-candidate)

> This manifest documents retrieval tooling, not MOTIF project truth. Source records always win; the graph is an index of files/headings and provenance, not evidence of approval or completion.

## 1. What Graphify version and integration was used

- **Installed package:** `graphifyy 0.9.131` (confirmed via `importlib.metadata.version("graphifyy")` and `python -m graphify --version` → `graphify 0.9.131`, exit 0).
- **Local Python interpreter (has the package):** `C:\Users\KIIT\AppData\Roaming\uv\tools\graphifyy\Scripts\python.exe`
- **Package path:** `C:\Users\KIIT\AppData\Roaming\uv\tools\graphifyy\Lib\site-packages\graphify`
- **CLI executable:** `C:\Users\KIIT\.local\bin\graphify.exe` — **not on `PATH`** in this environment; use the full path.
- **No installation, upgrade, paid API, key, subscription, network extraction, or model change was made.** No paid API environment keys were present or used.

### Why the builder calls Graphify's Python API instead of `graphify extract --code-only` / `graphify update .`

Graphify's CLI `extract --code-only` path treats Markdown documentation as **semantic/LLM** input (and `update` can likewise route changed docs through LLM work). That would violate the zero-cost/no-paid-extraction requirement. Instead, `docs/CONTEXT/build-context-graph.py` uses Graphify's deterministic local Markdown extractor directly:

1. `graphify.extract.extract(corpus_paths, cache_root=ROOT, root=ROOT, parallel=False)` — local page/heading extraction with content-hash cache; `parallel=False` is required here because the default Windows `ProcessPoolExecutor` spawn failed in testing. The builder aborts if extraction reports any input/output tokens.
2. `graphify.build.build_from_json(extraction, root=ROOT)`
3. `graphify.export.to_json(G, {}, "graphify-out/graph.json", force=True)`
4. `[python, "-m", "graphify", "cluster-only", ROOT, "--no-label", "--no-viz"]` — deterministic community partitioning with placeholder labels and no HTML visualization.
5. Validate that every corpus file has a page node, then write `graphify-out/context-corpus.json` with per-file SHA-256/line/byte counts, graph hashes/stats, supplementary record hashes, exclusions, tool/git metadata.

**Do not refresh this docs graph with `graphify update .`.** `graphify-out/GRAPH_REPORT.md` prints Graphify's generic "Run `graphify update .`" advice; that advice is not safe for this documentation corpus under the zero-cost constraint. Refresh only via the builder command.

## 2. Indexed sources (40 canonical Markdown files)

Totals: **40 files · 6,940 lines · 685,400 bytes**.

| Category | Count | Files |
|---|---|---|
| Root authority/continuity/evidence | 9 | `AGENTS.md`, `DECISIONS.md`, `ENVIRONMENT.md`, `HANDOVER.md`, `HANDS-ON-REVIEW-LOG.md`, `PROJECT.md`, `README.md`, `ROADMAP.md`, `STATE.md` |
| World 01 proposal — `docs/world-01-emergence/` | 4 | `ACCEPTANCE-GATES.md`, `DESIGN-SPEC.md`, `OWNER-APPROVAL-RECORD.md`, `PRIOR-ART-ORIGINALITY-ASSESSMENT.md` |
| Emergence research — `research/emergence/` | 5 | `CONCEPT_EVALUATION.md`, `EMERGENCE_RESEARCH.md`, `PRIOR_ART_REGISTER.md`, `RESEARCH_SOURCES.md`, `VERIFICATION-CORRECTIONS-2026-12-19.md` |
| GSD core — `.planning/` | 6 | `INGEST-CONFLICTS.md`, `PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`, `WINDOWS.md` |
| GSD Phase 01 — `.planning/phases/01-world-01-design-originality-approval/` top-level `*.md` | 16 | `01-CONTEXT.md`, `01-DISCUSSION-LOG.md`, `01-PATTERNS.md`, `01-RESEARCH.md`, `01-VALIDATION.md`, `01-VALIDATION-REPORT.md`, `01-01-PLAN.md`…`01-05-PLAN.md`, `01-01-SUMMARY.md`…`01-05-SUMMARY.md` |

Per-file SHA-256, line and byte counts are recorded in the generated `graphify-out/context-corpus.json` (`schema: motif-context-corpus-v1`).

### Supplementary non-Markdown operational records (6 — direct read only, not in graph)

The Markdown extractor does not index JSON/YAML content; these are excluded from the graph, hash-recorded in `context-corpus.json`, and must be read directly:

- `.planning/state.json` — authoritative GSD phase state (2026-12-21 snapshot: Phase 1 `in_progress`; Phases 2–5 `pending`; next = awaiting owner sign-off; **superseded 2026-12-22** for current state — D-17 APPROVED 2026-12-21 and Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review; read the file directly).
- `.planning/config.json`
- `.planning/estimation-calibration.json`
- `.planning/milestone.lock`
- `.gsd-ingest-manifest.yaml`
- `.planning/phases/01-world-01-design-originality-approval/checks/root-docs.sha256.json`

### Excluded from the corpus

`.planning/intel/**` (generated GSD ingest derivatives/summaries that can lag canonical docs) · `.planning/phases/**/.gsd-returns/**` (temporary subagent returns) · `docs/CONTEXT/**` (this retrieval meta-layer) · `.opencode/**`, `opencode.json`, `.agents/**`, `skills-lock.json` (local agent tooling) · `graphify-out/**` (generated graph/cache) · `THIRD_PARTY_NOTICES/**`, `LICENSE` · `.git/**`, dependencies, build outputs, caches · secrets/env/key files · conversation archives/exports and duplicate historical snapshots (e.g. a 371-page archive, if present locally).

## 3. Graph statistics (actual build)

Source of numbers: `graphify-out/context-corpus.json` and `graphify-out/graph.json` after the deterministic rebuild on 2026-12-21 (`generated_at_utc: 2026-12-21T04:58:53+00:00`).

| Metric | Value |
|---|---|
| Corpus files / lines / bytes | 40 / 6,940 / 685,400 |
| Extraction tokens (input / output) | **0 / 0** (`llm_used: false`) |
| Extraction failed / skipped | 0 / 0 |
| Nodes | **508** — 40 `page`, 468 `heading` |
| Links / edges | **493** — 468 `contains`, 25 `references` |
| Node `file_type` | `document`: 508 |
| Edge confidence | `EXTRACTED`: 493 (100%; 0 INFERRED, 0 AMBIGUOUS) |
| Distinct source files / page nodes | 40 / 40 (all corpus files have a page node) |
| Communities | **37** (3 thin omitted from report display, 34 shown; placeholder labels `Community N`; no LLM labels) |
| `graph.json` size / SHA-256 | 422,833 bytes / `6a87f5e2dff10d03b2b603a6961305a0bb2675361e581760f02f602a1d1e94eb` |
| Git baseline recorded | `main` @ `4f00b2d2a10032543b1d2ea34ffd315e2019a052` |

Non-fatal warning observed on the first build: `1 code file(s) yielded no symbols (0.03 MB) — .planning/phases/01-world-01-design-originality-approval/01-VALIDATION-REPORT.md`. That file uses plain-text `====` headings rather than ATX `#` headings, so it has a **page node only**; its content must be read directly. The builder's required check confirmed page nodes exist for all 40 files.

### Incremental extraction / cache test (actual)

| Run | Cache result | Graph result |
|---|---|---|
| First build | `AST cache: 0/40 files served from cache (0%); 40 to extract` | 508 nodes, 493 links, 37 communities; SHA-256 `6a87f5e2…e94eb`; tokens 0/0 |
| Second build (no canonical doc changes) | `AST cache: 40/40 files served from cache (100%); 0 to extract` | Same 508 nodes, 493 links, 37 communities; **identical** SHA-256 `6a87f5e2…e94eb`; tokens 0/0 |

Cache location: `graphify-out/cache/ast/v0.9.131-s68-g65ae2ecd6b46/` (content-hash files, gitignored). `context-corpus.json` `generated_at_utc` was refreshed; graph content stayed byte-identical.

## 4. OpenCode project-local integration

New project-local files:

- `.opencode/commands/motif-context.md` — OpenCode command **`/motif-context <question>`**. Uses `$ARGUMENTS`; frontmatter has `description` only (no `model`), so the current session model is inherited. It instructs routing via `docs/CONTEXT`, optional graph query/section, mandatory source verification, and the no-side-effects/no-cost guardrails.
- `.opencode/skills/motif-context/SKILL.md` — project skill `motif-context` with `name` + `description` frontmatter (same style as the existing `graphify` skill), documenting when/how to use the retrieval layer.

Preserved unchanged (verified by SHA-256 before/after):

- `opencode.json` — `FA9DE679D1F5093560AEB683A6F80D558DB3F05F0C68287CD52F8584BC108642`
- `.opencode/plugins/graphify.js` — `44B4750DAF6289D8A05BEE0C7BA80EA1934EAA88DF63EBFD1A4C15599B37D311`
- `.opencode/skills/graphify/SKILL.md` — `ED8449F784A5F5EB2458A91A5063A95664DF40D37390578F2D6EC008E999EF5A`

No global OpenCode settings were changed; no existing `.opencode` file or `opencode.json` was edited. `.opencode/` and `opencode.json` are listed in `.gitignore` (`git check-ignore` confirmed `.gitignore:39:.opencode/`), so the new files are local/ignored like the existing integration.

**Verification boundary:** these files follow OpenCode's documented project-local command/skill locations and the existing project skill style. After creation, the current OpenCode session harness listed `motif-context` among its available skills (file discovery observed in-session). Invoking `/motif-context`, automatic skill selection, and behavior in a brand-new session were **not runtime-tested**. Do not claim automatic context loading; the command/skill content itself directs the agent to read `docs/CONTEXT/SESSION-PROTOCOL.md` and verify sources.

## 5. Retrieval tests

Actual Graphify CLI runs, executed from repository root on 2026-12-21 with `G = & "$env:USERPROFILE\.local\bin\graphify.exe"`. All retrieval cases were executed as subprocesses and their exit codes/outputs checked; 14 retrieval checks returned the expected source/heading, and 1 deliberate wrong-syntax probe returned exit 4.

| # | Command (after `$G`) | Exit | Observed result / original source identified |
|---|---|---|---|
| 1 | `query "OWNER-APPROVAL-RECORD" --graph graphify-out/graph.json --budget 700` | 0 | Found page `OWNER-APPROVAL-RECORD.md` at `src=docs/world-01-emergence/OWNER-APPROVAL-RECORD.md` and headings at L15, L23, L54, L78, L91, L107 |
| 2 | `section "HANDS-ON-REVIEW-LOG.md::Limitation record" --graph graphify-out/graph.json --max-chars 700` | 0 | `HANDS-ON-REVIEW-LOG.md:L203-L216`; states explicit limitation exception, not a completed hands-on review |
| 3 | `section "HANDS-ON-REVIEW-LOG.md::Remaining protocol items (not performed)" --graph graphify-out/graph.json --max-chars 900` | 0 | `HANDS-ON-REVIEW-LOG.md:L118-L130`; T5–T11 rows marked `(not performed)` |
| 4 | `section "docs/world-01-emergence/OWNER-APPROVAL-RECORD.md::1. Per-item approval ledger (every provisional item must have a status)" --graph graphify-out/graph.json --max-chars 12000` | 0 | `OWNER-APPROVAL-RECORD.md:L54-L76`; row 15 `Approved` `S_J_Y` `2026-12-21`; rows 5, 13, 14 `unset` |
| 5 | `section "docs/world-01-emergence/OWNER-APPROVAL-RECORD.md::3. Final sign-off (D-17 gate)" --graph graphify-out/graph.json --max-chars 2000` | 0 | `OWNER-APPROVAL-RECORD.md:L91-L105`; four `- [ ]` boxes, decision boxes unchecked, `**Owner:** ________________`, signature blank |
| 6 | `section "docs/world-01-emergence/DESIGN-SPEC.md::5.2 Object kinds" --graph graphify-out/graph.json --max-chars 1200` | 0 | `DESIGN-SPEC.md:L125-L161`; "unresolved owner decision (W01-D-08"; `#### Candidate object-kind/role sets` |
| 7 | `section "docs/world-01-emergence/DESIGN-SPEC.md::15.6 Emergence observation rubric (proposed)" --graph graphify-out/graph.json --max-chars 700` | 0 | `DESIGN-SPEC.md:L392-L426`; D-16 proposed rubric |
| 8 | `query "D-05 corrections ledger" --graph graphify-out/graph.json --depth 1 --budget 900` | 0 | Found `PRIOR-ART-ORIGINALITY-ASSESSMENT.md` L16 and `research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md` |
| 9 | `query "W01-D-08" --graph graphify-out/graph.json --depth 1 --budget 900` | 0 | Returned related headings/pages including `DESIGN-SPEC.md`; the ledger's row text is body-only and requires section/source read |
| 10 | `section ".planning/STATE.md::Current Position" --graph graphify-out/graph.json --max-chars 1100` | 0 | `.planning/STATE.md:L30-L36`; execution complete, awaiting owner sign-off (disambiguated from root `STATE.md` via `path::heading`) |
| 11 | `section "PROJECT.md::Approved technology stack (non-negotiable)" --graph graphify-out/graph.json --max-chars 900` | 0 | `PROJECT.md:L40-L51`; "consists exclusively of: HTML5, React…" |
| 12 | `section "STATE.md::Non-negotiable architecture" --graph graphify-out/graph.json --max-chars 500` | 0 | `STATE.md:L41-L48`; HTML5, React, React Three Fiber, Three.js, browser-only |
| 13 | `section "DECISIONS.md::Approved decisions" --graph graphify-out/graph.json --max-chars 1600` | 0 | `DECISIONS.md:L5-L18`; D2/D3/D4 rows present |
| 14 | `query "PROPOSED NOT APPROVED status" --graph graphify-out/graph.json --depth 1 --budget 700` | 0 | Returned related headings/pages (`DECISIONS.md`, `PROJECT.md`, `DESIGN-SPEC.md`, prior-art); exact status still requires source/section read |
| 15 | Deliberate syntax probe: `section "docs/world-01-emergence/OWNER-APPROVAL-RECORD.md#3. Final sign-off (D-17 gate)" --graph graphify-out/graph.json --max-chars 300` | 4 | `No node matching '...md#3...' found.` → use `path::heading` (`::`) syntax; `#` form is not accepted by section |

**Syntax notes verified during testing:** with a unique heading, `section "Heading" --graph ...` works; an ambiguous heading exits 3 and asks for `path::heading`; `path::heading` works (tests 2, 4–7, 10–13); `path#Heading` fails with exit 4 (test 15). Graphify output can render some non-ASCII characters (e.g. em dash, `§`) as replacement characters in captured Windows stdout; source files remain intact — open the source file for exact wording.

## 10-fact validation results

### Method

A temporary local Python validation script (outside the repo at `C:\Users\KIIT\AppData\Local\Temp\opencode\validate_motif_context.py`, run with Graphify's Python interpreter) read the original records directly from disk, parsed the Markdown ledger table and design sections, read `.planning/state.json` and `root-docs.sha256.json`, checked graph provenance fields, and verified corpus/supplementary hashes. It is not a committed repository validator and is not part of MOTIF runtime. First run: 62/63 checks passed; the single failure was a test-script line-range slice that stopped before `DESIGN-SPEC.md` Candidate C (line 152), not a source inconsistency. The test range was corrected and the rerun was **63/63 PASS, 0 FAIL, exit 0**.

Command used:

```powershell
& "$env:APPDATA\uv\tools\graphifyy\Scripts\python.exe" "$env:LOCALAPPDATA\Temp\opencode\validate_motif_context.py"
```

### Results against original records

All ten facts were verified true as of 2026-12-21; none is inferred from the graph or from `docs/CONTEXT`. Rows 3–8 record the 2026-12-21 snapshot and are marked **superseded 2026-12-22** for current state; they remain the historical validation record.

| # | Required fact | Result (checks) | Original-record evidence verified |
|---|---|---|---|
| 1 | D-04 is an approved limitation exception, not completed hands-on testing | **PASS (5/5)** | `OWNER-APPROVAL-RECORD.md:9` (`d04_gate`), `:74` (row 15: `Approved`, `S_J_Y`, `2026-12-21`, owner-approved limitation exception, NOT a completed hands-on review, remaining tests NOT performed), `:103`; verbatim owner decision and "not a completed hands-on review" in `HANDS-ON-REVIEW-LOG.md:30-50,203-216`; `STATE.md:32`; `HANDOVER.md:35-39` |
| 2 | Remaining Tidepool and Particle Life tests explicitly unperformed | **PASS (6/6)** | `HANDS-ON-REVIEW-LOG.md:25-28` ("What is not covered": T5–T11, 3D, controls), `:48` (Not performed list), `:118-128` (all T5–T11 rows `not performed`), `:182-187` (H2–H5, H7 not performed/not tested; H6 explicitly not a benchmark), `:205,209,216`; `OWNER-APPROVAL-RECORD.md:74,103`; `STATE.md:29,32` |
| 3 | D-05 remains outstanding | **PASS (4/4)** — **superseded 2026-12-22**: D-05 is `Approved` 2026-12-21 (row 14, `S_J_Y`; limitations preserved, not exhaustive-research/originality/feasibility certification and not design approval) | `OWNER-APPROVAL-RECORD.md:73` (row 14 status `unset`; owner review of corrections/evidence remains pending); `STATE.md:72`; `.planning/ROADMAP.md:102`; `.planning/state.json:35` |
| 4 | W01-D-08 unresolved | **PASS (4/4)** — **superseded 2026-12-22**: W01-D-08 `Approved` 2026-12-21 (row 5, `S_J_Y`; Candidate A selected; details remain open) | `OWNER-APPROVAL-RECORD.md:64` (row 5 `unset`; final kinds/roles unresolved; three PROPOSED candidates A/B/C; owner may reject all); `DESIGN-SPEC.md:127,131,133,135,143,152`; `STATE.md:72`; `.planning/ROADMAP.md:103` |
| 5 | D-16 unresolved | **PASS (4/4)** — **superseded 2026-12-22**: D-16 `Approved` 2026-12-21 (row 13, `S_J_Y`; four §12.2 thresholds remain `TBD`) | `OWNER-APPROVAL-RECORD.md:72` (row 13 `unset`; §15.6 rubric PROPOSED, requires owner acceptance/rejection/modification); `DESIGN-SPEC.md:392,422`; `STATE.md:72`; `.planning/ROADMAP.md:103` |
| 6 | D-17 unsigned | **PASS (5/5)** — **superseded 2026-12-22**: D-17 decision recorded APPROVED 2026-12-21 by explicit written authorization (owner `S_J_Y`); administrative closure completed 2026-12-22 via the owner-accepted delegated technical review; personal attestations reconciled (one directly supported, three closed by delegated-review substitution; no signature supplied/fabricated) | `OWNER-APPROVAL-RECORD.md:8` (`d17_gate: OPEN`), `:21` (`UNSIGNED`), `:91-105` (four unchecked boxes, decision unchecked, owner/date/signature blank), `:121`; `HANDS-ON-REVIEW-LOG.md:36-37,221`; `STATE.md:33` |
| 7 | World 01 remains PROPOSED — NOT APPROVED | **PASS (5/5)** — **superseded 2026-12-22**: World 01 design baseline is owner-approved (D-17 APPROVED 2026-12-21; administrative closure 2026-12-22 via the owner-accepted delegated technical review; no signature supplied) | `OWNER-APPROVAL-RECORD.md:5,21,93,105`; `DESIGN-SPEC.md:5,17,21,426`; `ACCEPTANCE-GATES.md:5,16`; `STATE.md:33` |
| 8 | Phase 1 remains open pending actual GSD verification/sign-off | **PASS (8/8)** — **superseded 2026-12-22**: Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review (D-17 APPROVED 2026-12-21) | `.planning/state.json`: Phase 1 `in_progress`, Phases 2–5 `pending`, next "Awaiting owner sign-off (not executable by agent)"; `.planning/STATE.md:5-6,13,16,32-36,96,100,120` (executing, awaiting sign-off, `completed_phases: 0`, phase gate OPEN, phase not closed); `.planning/ROADMAP.md:15,32,91,104` (Phase 1 unchecked, "In Progress — awaiting owner sign-off", stays open until dated owner entry); `01-VALIDATION-REPORT.md:8` ("Phase Status: PROPOSED — NOT APPROVED (pending owner sign-off in OWNER-APPROVAL-RECORD.md)"); no phase status `completed` |
| 9 | Approved stack and deferred-world restrictions intact | **PASS (9/9)** | `DECISIONS.md:10-12,25` (D2 exclusive stack, D3 browser-only/no backend-db-cloud-physics-service, D4 sequential worlds/World 01 priority, Worlds 02–05 research directions only); `ROADMAP.md:7-15,29-33` (no world starts early; implementation gate only approved stack); `STATE.md:41-48`; `PROJECT.md:40-51` (exclusive stack; not-approved list); `.planning/REQUIREMENTS.md:18,36,44-47` (REQ-approved-stack, v2 deferred worlds, out-of-scope rows) |
| 10 | Graph retrieval identifies original source documents | **PASS (4 structural + 15 CLI tests)** | All 508 nodes and 493 links have existing repo-relative `source_file` + `source_location`; all 493 edge confidences `EXTRACTED`; no missing/absolute paths; 14 CLI retrieval runs exit 0 returning `src=`/line ranges for original files; 1 deliberate bad-syntax probe exit 4 (see §5) |

**Validation scope caveat:** checks confirm the local working-tree records as of 2026-12-21. They do not approve anything, execute Phase 1 verification, or replace GSD process. If source files change, rerun/refresh and re-verify. Rows marked superseded 2026-12-22 reflect later owner decisions/administrative closure and do not alter the 2026-12-21 validation record.

## Integrity, hash and Git-preservation results

- **Protected root documents unchanged:** SHA-256 matches `.planning/phases/01-world-01-design-originality-approval/checks/root-docs.sha256.json` 4/4:
  - `PROJECT.md` `7b7e52085bef42f2b5b989dddba74e4e3ed17acdc5372a72afb159331813782b`
  - `DECISIONS.md` `6055b7b39854e298095badbfb3be273d7823c6b31f5ca2832f2134e3856b9e9c`
  - `ROADMAP.md` `0412ccd6da87daa30705e20d68164384b84662efcec58d5d99d9482a6e48e0c5`
  - `AGENTS.md` `d3dff6387e0ef0c00f55718566c2eaadd3e3ecb80394f33a7a9170a120a50cd5`
- **Corpus integrity:** 40/40 files match recorded SHA-256/line counts in `context-corpus.json`; `graph.json` SHA-256 matches the record; node/link counts match; extraction tokens 0/0; no excluded generated/local/temp paths appear among the 40 graph sources.
- **Supplementary records:** all 6 non-Markdown operational records exist and match recorded SHA-256 (including `.planning/state.json` and the root-doc hash baseline — unchanged).
- **No implementation or GSD advancement (2026-12-21 build snapshot):** `package.json`, `package-lock.json`, `node_modules`, `src`, `dist` absent; `.planning/state.json` still Phase 1 `in_progress` / Phases 2–5 `pending`; `.planning/STATE.md`, `.planning/ROADMAP.md` and validation report untouched; no `/gsd-*` command run; no owner decision made. Superseded 2026-12-22 for current state only — D-17 was recorded APPROVED 2026-12-21 and Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review; no implementation has started.
- **Git preservation:** branch `main`, HEAD `4f00b2d2a10032543b1d2ea34ffd315e2019a052` (18 ahead of `origin/main`). `git status --porcelain=v1` shows the same 19 pre-existing modified tracked files and 6 pre-existing untracked planning files, plus only the new untracked `?? docs/CONTEXT/`; `.opencode/` and `graphify-out/` are gitignored (`.gitignore:38-39`). No staging, commit, push, reset, clean, stash, or overwrite was performed.

## Cost implications and limitations

### Cost

- **Zero monetary/token cost:** no paid models, APIs, subscriptions, keys, installations, or upgrades; no model selection change. Extraction reported **0 input / 0 output tokens** and `llm_used: false`; builder refuses non-zero token extraction.
- **Local-only:** Graphify 0.9.131 was already installed; the builder uses its local Python package and local clustering, no network calls. Generated graph/cache lives under gitignored `graphify-out/`; `graph.json` is 422,833 bytes.
- **No contributor requirement added:** Graphify remains optional local tooling; if it is absent on another machine, use `docs/CONTEXT/CONTEXT-INDEX.md` + direct source reads, or install with explicit owner approval.

### Limitations / not verified

- **Structural only, not semantic GraphRAG:** nodes are 40 page labels + 468 ATX heading labels; edges are `contains`/`references`; no body text, embeddings, summaries, or meaningful community names (`Community N`). Body-level facts (ledger statuses, D-IDs, exact quotes) must be retrieved via section fetches/source reads.
- **Non-ATX headings not indexed:** `01-VALIDATION-REPORT.md` has a page node only (warning); read it directly.
- **CLI quirks:** `graphify.exe` not on `PATH`; use full path or Graphify's Python module. `section` needs exact heading text and `path::heading` when ambiguous; `path#heading` fails (exit 4). Duplicate labels (`STATE.md` root vs `.planning/STATE.md`) require checking `src=` / using `path::heading`. Some non-ASCII characters may render as replacement characters in captured stdout.
- **Generated `GRAPH_REPORT.md` advice not applicable:** its "Run `graphify update .`" line is generic and must not be used on docs (potential semantic/LLM path). Rebuild only with `docs/CONTEXT/build-context-graph.py`.
- **No HTML visualization:** built with `--no-viz` (graph.html not generated/removed).
- **OpenCode runtime coverage:** the current session harness did surface the new `motif-context` skill after creation, but invoking `/motif-context`, automatic skill selection, and fresh-session behavior were not tested. No automatic context-loading claim is made. This retrieval layer does not alter `AGENTS.md`, `HANDOVER.md` or `STATE.md` to force loading.
- **Line citations are snapshot-specific:** verified 2026-12-21 against the local working tree; recheck after edits and rebuild when canonical docs change.

## Exact command reference

```powershell
# Graphify version
& "$env:APPDATA\uv\tools\graphifyy\Scripts\python.exe" -m graphify --version

# Rebuild/refresh the local structural graph (zero-cost; cache-aware)
& "$env:APPDATA\uv\tools\graphifyy\Scripts\python.exe" docs\CONTEXT\build-context-graph.py

# Query examples
& "$env:USERPROFILE\.local\bin\graphify.exe" query "OWNER-APPROVAL-RECORD" --graph graphify-out\graph.json --budget 700
& "$env:USERPROFILE\.local\bin\graphify.exe" query "D-05 corrections ledger" --graph graphify-out\graph.json --depth 1 --budget 900

# Section examples (use path::heading)
& "$env:USERPROFILE\.local\bin\graphify.exe" section "HANDS-ON-REVIEW-LOG.md::Limitation record" --graph graphify-out\graph.json --max-chars 700
& "$env:USERPROFILE\.local\bin\graphify.exe" section "docs/world-01-emergence/OWNER-APPROVAL-RECORD.md::1. Per-item approval ledger (every provisional item must have a status)" --graph graphify-out\graph.json --max-chars 12000
& "$env:USERPROFILE\.local\bin\graphify.exe" section "docs/world-01-emergence/OWNER-APPROVAL-RECORD.md::3. Final sign-off (D-17 gate)" --graph graphify-out\graph.json --max-chars 2000
& "$env:USERPROFILE\.local\bin\graphify.exe" section ".planning/STATE.md::Current Position" --graph graphify-out\graph.json --max-chars 1100
```

**Task status summary:** completed — retrieval docs, zero-cost local graph with cache reuse, OpenCode project-local command/skill, 10-fact source validation (63/63 checks) and retrieval tests. Not started/not authorized — game implementation, GSD phase advancement, Phase 1 re-verification/closure, owner decisions, commits/pushes, paid/semantic extraction, fresh-session OpenCode runtime test. This is the 2026-12-21 context-tooling task summary only; D-17 was recorded APPROVED 2026-12-21 by written authorization and Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review (see `DELEGATED-TECHNICAL-REVIEW-2026-12-22.md` and `OWNER-APPROVAL-RECORD.md` §3).
