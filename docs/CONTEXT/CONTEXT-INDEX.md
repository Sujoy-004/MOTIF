# MOTIF — Context Index

> **Routing map only — not authority, evidence, or an owner decision.** Original source records always win. If anything here differs from a source record, the source record is correct. Line numbers were last bulk-verified before the 2026-12-21 per-item approval update; re-check any line reference after a file change (document names, section IDs and decision IDs are authoritative). `docs/CONTEXT/**` is deliberately excluded from the graph.

**Last verified:** 2026-12-22 (current-state synchronization; graph snapshot citations remain as recorded 2026-12-21)
**State at verification:** pre-closeout snapshot on branch `main`, HEAD `4f00b2d2a10032543b1d2ea34ffd315e2019a052` (18 commits ahead of `origin/main`; working-tree edits local/uncommitted at snapshot). Phase 1 closeout commits and the non-force push to `origin/main` followed this snapshot on 2026-12-22 under the limited Phase 1 authorization in `OWNER-APPROVAL-RECORD.md` §2; run `git log -1` and `git status -sb` for current HEAD/clean-tree state. Phase 1 administrative closure completed 2026-12-22 via the owner-accepted delegated technical review; the World 01 design baseline is **owner-approved 2026-12-21** (D-17 decision recorded by written authorization; personal attestations reconciled in `OWNER-APPROVAL-RECORD.md` §3: one directly supported, three closed by owner-accepted delegated-review substitution; no signature supplied); application implementation has not started. All 17 per-item approval-ledger rows are `Approved` (D-04 limitation exception, D-05, W01-D-08 Candidate A and D-16 with earlier conditions preserved; the remaining rows recorded 2026-12-21).

## Authority order (highest first)

| Rank | Records | Role |
|---|---|---|
| 1 | `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md` | Owner-approved product identity, decisions, release gates and operating rules. Protected; SHA-256 baseline in `.planning/phases/01-world-01-design-originality-approval/checks/root-docs.sha256.json`; verified unchanged 4/4 on 2026-12-21. |
| 2 | `STATE.md`, `HANDOVER.md`, `ENVIRONMENT.md` | Verified current status / continuity and verified local toolchain. |
| 3 | `docs/world-01-emergence/OWNER-APPROVAL-RECORD.md` | Formal owner approval ledger and D-17 sign-off gate. Only a dated owner entry with initials counts; `unset` is neither approval nor rejection. Currently all 17 rows are set: rows 5 (W01-D-08), 13 (D-16), 14 (D-05) and 15 (D-04 limitation exception) carry earlier approvals with conditions preserved; rows 1–4, 6–12, 16 and 17 were recorded 2026-12-21. §3 records the owner's **APPROVED** decision (2026-12-21, written authorization; administrative closure completed 2026-12-22 via the owner-accepted delegated technical review; personal attestations reconciled — one directly supported, three closed by owner-accepted delegated-review substitution; no signature). |
| 4 | `docs/world-01-emergence/DESIGN-SPEC.md`, `ACCEPTANCE-GATES.md`, `PRIOR-ART-ORIGINALITY-ASSESSMENT.md` | **Design package** — owner-approved 2026-12-21 (D-17 written authorization); administrative closure completed 2026-12-22 via the owner-accepted delegated technical review (personal attestations reconciled: one directly supported, three closed by delegated-review substitution; no signature); never cite as implemented requirements. |
| 5 | `HANDS-ON-REVIEW-LOG.md` | D-04 protocol, partial owner-observed evidence, explicit unperformed items, limitation record L-01–L-06. |
| 6 | `research/emergence/*.md` | Research evidence and errata; provisional, not approved requirements. |
| 7 | `.planning/*.md` (GSD operating records) | Operational plans/state for Phase 1 only; must not override root authority. `.planning/intel/**` is excluded generated material. |
| 8 | `README.md` | Public-facing summary; not a decision record. |

`docs/CONTEXT/*` (this index, `SESSION-PROTOCOL.md`, `GRAPHIFY-MANIFEST.md`) and `graphify-out/**` are retrieval aids only. A graph hit or index entry never satisfies a gate, sets a ledger row, or proves owner approval.

## Current verified snapshot (2026-12-21)

- **D-04:** owner-approved limitation exception recorded 2026-12-21 (row 15 `Approved`, owner initials `S_J_Y`); it is **not** a completed hands-on review; remaining tests stay unperformed.
- **D-05:** owner `Approved` 2026-12-21 (row 14, owner initials `S_J_Y`, date `2026-12-21`), promoted from the earlier same-day `Conditional` acceptance after four conditions were fulfilled through documented changes (PA-11 evidence reclassified `Reported`; evidence tiers harmonized; stale Couzin citation and PA-07 classification corrected with history retained; three additional matrix repositories explicitly excluded pending documentation). Not a certification of exhaustive research, originality/uniqueness or feasibility, and not approval of any mechanic or the design.
- **W01-D-08:** owner `Approved` 2026-12-21 (row 5, owner initials `S_J_Y`, date `2026-12-21`): **Candidate A — Abstract behavioural kinds** (Seeking, Fleeing, Neutral) selected. The ~3-kind cap remains provisional; matrix/Neutral semantics remain unresolved. Not approval of the overall design.
- **D-16:** owner `Approved` 2026-12-21 (row 13, owner initials `S_J_Y`, date `2026-12-21`), promoted from the earlier same-day `Conditional` decision after five conditions were fulfilled through documented changes (§15.6 S/C/U classification and measurement framework; Candidate A example corrected; W01-D-08 dependencies recorded; reproducibility protocol adopted; four §12.2 thresholds kept `TBD` with ownership and stale cross-references corrected). Approves no numeric threshold, perturbation, mechanic or the design.
- **Per-item ledger:** all 17 rows `Approved` on 2026-12-21; rows 1–4, 6–12, 16 and 17 were recorded under explicit owner delegation for per-item decisions. Deferred numbers and implementation details remain deferred (D-02, D-08, D-12, D-16).
- **Owner actions:** the §3 personal attestations are reconciled (one directly supported, three closed by owner-accepted delegated-review substitution; no signature supplied) and Phase 1 administrative closure completed 2026-12-22 via the delegated technical review. `OWNER-APPROVAL-RECORD.md` §2 records limited Phase 1 closeout commit/push authorization (owner `S_J_Y`, 2026-12-22); all other external actions in that register remain gated pending explicit owner authorization.
- **Design status:** World 01 EMERGENCE design baseline is **owner-approved 2026-12-21** (D-17 written authorization); administrative closure completed 2026-12-22 via the owner-accepted delegated technical review (personal attestations reconciled: one directly supported, three closed by delegated-review substitution; no signature supplied).
- **Phase 1:** administrative closure completed 2026-12-22 via the owner-accepted delegated technical review; GSD records Phase 1 `complete` and Phase 2 `pending`/not started. The earlier 2026-12-21 planning snapshot (`.planning/state.json` showing Phase 1 `in_progress`, Phases 2–5 `pending`, "GSD closure pending") is superseded 2026-12-22; no application implementation occurred.
- **Stack/scope:** exclusive HTML5 + React + React Three Fiber + Three.js, browser-only, no backend/database/cloud/physics/service; Worlds 02–05 remain deferred research directions only.
- **Implementation:** none. No `package.json`, `node_modules`, `src` or playable build exists.

## Quick lookup — the 10 required facts

Verified directly against the source records listed (not against this index). Full test record: [GRAPHIFY-MANIFEST.md](GRAPHIFY-MANIFEST.md#10-fact-validation-results) (historical; the D-05, W01-D-08, D-16, D-17 and Phase 1 states above were updated after that test record; its stale verification rows are marked superseded 2026-12-22).

| # | Fact | Verified answer | Source records (working-tree lines) |
|---|---|---|---|
| 1 | D-04 is an approved limitation exception, not completed hands-on testing | **Yes.** Row 15 = `Approved` with initials `S_J_Y`, date `2026-12-21`, explicitly for the owner-approved limitation exception L-01–L-06; quotes the owner decision; says NOT a completed hands-on review and no signature recorded. Remaining tests explicitly NOT performed. | `docs/world-01-emergence/OWNER-APPROVAL-RECORD.md:9,78,107`; `HANDS-ON-REVIEW-LOG.md:30-38,44-50,203-216`; `STATE.md:32`; `HANDOVER.md:43-50,67-76` |
| 2 | Remaining Tidepool and Particle Life tests explicitly unperformed | **Yes.** Tidepool T5–T11; hunar4321 3D (H3–H5, H7); hunar4321 controls (H2, H4) — all marked not performed/not tested; source-code inspection and the ~37 FPS screenshot readout are not hands-on tests or benchmarks. Only Tidepool T1–T4 and Particle Life 2D are recorded as partial owner-observed evidence. | `HANDS-ON-REVIEW-LOG.md:25-28,48,118-128,182-187,205,209,216`; `OWNER-APPROVAL-RECORD.md:78,107`; `STATE.md:29,32` |
| 3 | D-05 is Approved after its four conditions were fulfilled, not a certification | **Yes.** Row 14 = `Approved` with initials `S_J_Y`, date `2026-12-21`, promoted from the earlier same-day `Conditional` acceptance after four conditions were fulfilled through documented changes (PA-11 evidence reclassified `Reported`; evidence tiers harmonized; Couzin citation and PA-07 classification corrected with history retained; three additional matrix repositories explicitly excluded pending documentation); the historical conditional entry is preserved and the document states that approval is not exhaustive-research/originality/feasibility certification, does not mean the excluded repositories were researched, and is not design approval. | `OWNER-APPROVAL-RECORD.md:10,30,77,109,123`; `DESIGN-SPEC.md:82,346,385,403,411`; `STATE.md:33,75`; `.planning/ROADMAP.md:102`; `.planning/state.json:35` |
| 4 | W01-D-08 is recorded (Candidate A selected), with details still open | **Yes.** Ledger row 5 = `Approved` with initials `S_J_Y`, date `2026-12-21`; **Candidate A — Abstract behavioural kinds** (Seeking, Fleeing, Neutral) selected. The ~3-kind cap remains provisional, and Neutral semantics, relationship states and reverse-pair independence remain unresolved; the record does not approve the overall design. DESIGN-SPEC §5.2 records the selection and keeps B/C as the historical proposal (starting lines 135/143/152 of the version-3 text; §5.2 now begins at line 126). | `OWNER-APPROVAL-RECORD.md:68`; `DESIGN-SPEC.md:126-171`; `STATE.md:34,75`; `.planning/ROADMAP.md:105` |
| 5 | D-16 is recorded as Approved for the acceptance format and §15.6 method, with thresholds still TBD | **Yes.** Ledger row 13 = `Approved` with initials `S_J_Y`, date `2026-12-21`, promoted from the same-day `Conditional` decision after five conditions were fulfilled; §15.6 defines S/C/U with a measurement framework, and all four §12.2 thresholds remain `TBD` owner-approval points. The approval sets no numeric threshold and does not approve any mechanic or the design. | `OWNER-APPROVAL-RECORD.md:76`; `DESIGN-SPEC.md:283-291,427-510`; `STATE.md:75`; `.planning/ROADMAP.md:103` |
| 6 | D-17 owner decision is recorded | **Yes.** §3 decision `APPROVED`, owner `S_J_Y`, date `2026-12-21`, written-authorization reference; administrative closure completed 2026-12-22 via the owner-accepted delegated technical review; personal attestations reconciled (one directly supported, three closed by owner-accepted delegated-review substitution); no signature was supplied. | `OWNER-APPROVAL-RECORD.md` §3; `DESIGN-SPEC.md` status fields; `STATE.md:37` |
| 7 | World 01 design baseline is owner-approved | **Yes.** D-17 recorded APPROVED 2026-12-21 by written authorization; administrative closure completed 2026-12-22 via the owner-accepted delegated technical review (personal attestations reconciled: one directly supported, three closed by delegated-review substitution; no signature supplied). Design spec, acceptance gates and owner record carry the approved status. Implementation is not started. | `OWNER-APPROVAL-RECORD.md` §3; `DESIGN-SPEC.md` status fields; `ACCEPTANCE-GATES.md` status fields; `STATE.md:37` |
| 8 | Phase 1 administrative closure completed | **Yes (2026-12-22).** The owner accepted the completed delegated technical review (reviewer ChatGPT; packet covering 11 documents) as the administrative closure basis on 2026-12-22; D-17 was recorded APPROVED 2026-12-21. The earlier 2026-12-21 verification snapshot (Phase 1 `in_progress`, Phases 2–5 `pending`, phase gate OPEN, `01-VERIFICATION.md` `gaps_found` on the pre-decision state, `01-UAT.md` checkpoints pending) is preserved as history and superseded 2026-12-22 for current state. | `.planning/state.json`; `.planning/STATE.md` current-position fields; `.planning/ROADMAP.md` Phase 1; `01-VERIFICATION.md`; `01-UAT.md`; `DELEGATED-TECHNICAL-REVIEW-2026-12-22.md`; `OWNER-APPROVAL-RECORD.md` §3 |
| 9 | Approved stack and deferred-world restrictions intact | **Yes.** D2 exclusive stack HTML5 + React + React Three Fiber + Three.js (other engines excluded); D3 browser-only, no backend/database/cloud/physics/service; D4 five worlds sequential, World 01 priority until gates pass, no world starts early, Worlds 02–05 research directions only / out of scope for design or implementation. | `DECISIONS.md:10-12,25`; `ROADMAP.md:7-15,29-33`; `STATE.md:43-50`; `PROJECT.md:40-51`; `.planning/REQUIREMENTS.md:18,36,44-47` |
| 10 | Graph retrieval identifies original source documents | **Yes.** All 508 nodes and 493 links carry an existing repo-relative `source_file` + `source_location`; all 493 link confidences are `EXTRACTED`; CLI queries/sections return `src=<path> loc=L<n>` and section line ranges; 15 CLI tests behaved as expected (14 retrieval checks exit 0, 1 deliberate wrong-syntax probe exit 4). | `graphify-out/graph.json`; `graphify-out/context-corpus.json`; [GRAPHIFY-MANIFEST.md](GRAPHIFY-MANIFEST.md#5-retrieval-tests) |

## Topic routing

| If the question is about… | Read first | Then / notes |
|---|---|---|
| Product identity, five worlds, approved stack | `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md` | `STATE.md:41-48`; `.planning/REQUIREMENTS.md:18,36,44-47` |
| Current status, blockers, next authorized work | `STATE.md`, `HANDOVER.md` | `.planning/state.json` + `.planning/STATE.md` for GSD operational state (direct read; JSON is not in the graph) |
| Owner approvals, D-04/D-05/W01-D-08/D-16/D-17 | `docs/world-01-emergence/OWNER-APPROVAL-RECORD.md` | `HANDS-ON-REVIEW-LOG.md`; `DESIGN-SPEC.md` §15.4–§15.6; ledger rows 5, 13, 14, 15 and §3 |
| Hands-on evidence / limitations | `HANDS-ON-REVIEW-LOG.md` | `DESIGN-SPEC.md` §15.5; `PRIOR-ART-ORIGINALITY-ASSESSMENT.md`; `research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md` |
| World 01 design baseline / gates | `docs/world-01-emergence/DESIGN-SPEC.md`, `ACCEPTANCE-GATES.md` | Owner-approved 2026-12-21 (D-17 written authorization; administrative closure 2026-12-22 via delegated technical review); design baseline only, not implementation authorization; do not treat as implemented requirements |
| Prior-art / originality research | `docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md` | `research/emergence/EMERGENCE_RESEARCH.md`, `PRIOR_ART_REGISTER.md`, `CONCEPT_EVALUATION.md`, `RESEARCH_SOURCES.md`, `VERIFICATION-CORRECTIONS-2026-12-19.md` |
| GSD phases, plans, requirements, conflicts | `.planning/PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`, `WINDOWS.md`, `INGEST-CONFLICTS.md` | Phase 01 plans/summaries/validation under `.planning/phases/01-world-01-design-originality-approval/`; `.planning/state.json` direct-read |
| Verified toolchain / offline install baseline | `ENVIRONMENT.md` | `.planning/config.json` (GSD settings; direct-read) |
| Retrieval layer, graph scope, costs | `docs/CONTEXT/SESSION-PROTOCOL.md`, `docs/CONTEXT/GRAPHIFY-MANIFEST.md` | `graphify-out/graph.json` if present (gitignored/generated) |

## Indexed corpus — 40 canonical Markdown files

Totals: **40 files · 6,940 lines · 685,400 bytes**. Per-file SHA-256, line/byte counts, extraction stats and exclusions are recorded in generated `graphify-out/context-corpus.json` (gitignored, not authority). Rebuild with `docs/CONTEXT/build-context-graph.py`.

### Root documents (9)

`AGENTS.md` · `DECISIONS.md` · `ENVIRONMENT.md` · `HANDOVER.md` · `HANDS-ON-REVIEW-LOG.md` · `PROJECT.md` · `README.md` · `ROADMAP.md` · `STATE.md`

### World 01 proposal package — `docs/world-01-emergence/` (4)

`ACCEPTANCE-GATES.md` · `DESIGN-SPEC.md` · `OWNER-APPROVAL-RECORD.md` · `PRIOR-ART-ORIGINALITY-ASSESSMENT.md`

### Emergence research — `research/emergence/` (5)

`CONCEPT_EVALUATION.md` · `EMERGENCE_RESEARCH.md` · `PRIOR_ART_REGISTER.md` · `RESEARCH_SOURCES.md` · `VERIFICATION-CORRECTIONS-2026-12-19.md`

### GSD core — `.planning/` (6)

`INGEST-CONFLICTS.md` · `PROJECT.md` · `REQUIREMENTS.md` · `ROADMAP.md` · `STATE.md` · `WINDOWS.md`

### GSD Phase 01 — `.planning/phases/01-world-01-design-originality-approval/` top level (16)

`01-CONTEXT.md` · `01-DISCUSSION-LOG.md` · `01-PATTERNS.md` · `01-RESEARCH.md` · `01-VALIDATION.md` · `01-VALIDATION-REPORT.md` · `01-01-PLAN.md` · `01-01-SUMMARY.md` · `01-02-PLAN.md` · `01-02-SUMMARY.md` · `01-03-PLAN.md` · `01-03-SUMMARY.md` · `01-04-PLAN.md` · `01-04-SUMMARY.md` · `01-05-PLAN.md` · `01-05-SUMMARY.md`

## Not indexed — read directly when needed

### Non-Markdown operational records (6, direct-read only)

The Markdown extractor does not index JSON/YAML content; these are excluded from the graph and recorded by hash in `context-corpus.json`:

- `.planning/state.json` — authoritative GSD operational phase status (read directly; GSD phase completion on 2026-12-22 recorded Phase 1 `complete`, Phase 2 `pending`/not started, superseding the 2026-12-21 snapshot that recorded Phase 1 `in_progress`).
- `.planning/config.json` — GSD settings (`commit_docs: false`, etc.).
- `.planning/estimation-calibration.json` — GSD calibration record.
- `.planning/milestone.lock` — GSD lock file.
- `.gsd-ingest-manifest.yaml` — ingest manifest.
- `.planning/phases/01-world-01-design-originality-approval/checks/root-docs.sha256.json` — SHA-256 baseline for the four protected root docs.

### Excluded paths

| Path / pattern | Reason |
|---|---|
| `.planning/intel/**` | Generated GSD ingest derivatives/summaries; not independent authority and can lag canonical records. |
| `.planning/phases/**/.gsd-returns/**` | Temporary subagent return artifacts; not canonical records. |
| `docs/CONTEXT/**` | Retrieval meta-layer (this index, protocol, manifest, builder); not source evidence. |
| `.opencode/**`, `opencode.json`, `.agents/**`, `skills-lock.json` | Local agent runtime/integration files and caches; not MOTIF project memory. |
| `graphify-out/**` | Generated graph, cache and corpus record (gitignored); never indexed as source. |
| `THIRD_PARTY_NOTICES/**`, `LICENSE` | Licensing/attribution boilerplate. |
| `.git/**`, `node_modules/**`, `dist/**`, `build/**`, `.venv/**`, caches | VCS metadata, dependencies, generated/cache outputs. |
| `.env`, `.env.*`, `*.pem`, `*.key`, credentials and other secrets | Never indexed. |
| Conversation archives/exports and duplicate historical snapshots (e.g. a 371-page archive, if present locally) | Excluded bulk/duplicate material; canonical records are indexed instead. |

## How to retrieve

- In OpenCode: use the project-local command `/motif-context <question>` (`.opencode/commands/motif-context.md`), or follow [SESSION-PROTOCOL.md](SESSION-PROTOCOL.md).
- Query the structural graph (if `graphify-out/graph.json` exists), then **open the cited original source** and verify. Graph labels are filenames + ATX headings only — no body text and no semantic summaries.
- Body-only terms (e.g. ledger status words, `D-05`, `W01-D-08`, `D-17`) may not appear in node labels: use this index to route, `graphify section "<path>::<exact heading>"` for the surrounding section, then targeted read/grep of the source.
- If the graph is missing or stale: use this index and direct source reads; rebuild only with `docs/CONTEXT/build-context-graph.py` (zero-cost local extraction). Do **not** run `graphify update .` on docs.
- Graph and `docs/CONTEXT/` are gitignored/excluded meta-layer; nothing here changes owner authority or GSD state.
