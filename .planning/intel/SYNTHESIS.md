# MOTIF — Ingest Synthesis

Entry point for `gsd-roadmapper`. Synthesized by `gsd-doc-synthesizer` (MODE: new) from `.planning/intel/classifications/*.json` and the source documents.

## Sources synthesized

9 documents classified and synthesized; all `confidence: high`; all type/precedence values set by manifest override:

- ADR (1): DECISIONS.md (locked)
- PRD (1): PROJECT.md
- SPEC (1): ROADMAP.md
- DOC (6): AGENTS.md, ENVIRONMENT.md, research/emergence/CONCEPT_EVALUATION.md, research/emergence/EMERGENCE_RESEARCH.md, research/emergence/PRIOR_ART_REGISTER.md, research/emergence/RESEARCH_SOURCES.md

UNKNOWN: 0. Low-confidence: 0.

## Precedence in effect

Per-doc manifest precedence overrides the default (`ADR > SPEC > PRD > DOC`):

`DECISIONS.md` 0 (locked ADR) > `PROJECT.md` 1 (PRD) > `ROADMAP.md` 2 (SPEC) > `AGENTS.md` 3 (DOC) = `ENVIRONMENT.md` 3 (DOC) > `research/emergence/*` 4 (DOC).

Note: manifest places PROJECT.md (PRD, 1) above ROADMAP.md (SPEC, 2); no contradiction between them was found.

## Locked decisions — 10 (from DECISIONS.md)

- D1 — Project name is MOTIF
- D2 — Approved application stack is exclusive
- D3 — Browser-only delivery; no backend/database/cloud/physics/service approved
- D4 — Five worlds released sequentially; World 01 has priority
- D5 — Open-source project with reviewed contributions only
- D6 — Human owner retains final authority
- D7 — Honesty rules for status reporting
- D8 — Security is continuous
- D9 — MIT License
- D10 — Public GitHub repository published

DECISIONS.md is a multi-decision registry classified as one locked ADR: only D1–D10 (its "Approved decisions" table) are locked decisions. Its "Provisional assumptions (NOT approved requirements)" and "Unresolved / needs approval" sections were NOT extracted as decisions — they are preserved in `context.md` under clearly provisional/unresolved topics.

## Requirements — 10 (from PROJECT.md; REQ-security-assurance also derived from ROADMAP.md security gate and D8)

- REQ-product-identity
- REQ-five-worlds-sequential
- REQ-world01-emergence
- REQ-approved-stack
- REQ-browser-delivery-compatibility
- REQ-originality-prior-art
- REQ-open-source-contributions
- REQ-owner-authority
- REQ-working-principles
- REQ-security-assurance

Provisional PRD content (intended modes, resilience working hypothesis, provisional first-release scope) was NOT extracted as requirements — it is preserved in `context.md`.

## Constraints — 7 (from ROADMAP.md; all type: nfr)

- Release sequence and entry gates
- Design gate (applies to every world)
- Implementation gate (applies to every world)
- Testing gate (applies to every world)
- Security gate (applies to every world)
- Release gate (applies to every world)
- Delivery pipeline expectations (future, not yet built)

ROADMAP.md is roadmap/gate planning prose; it states no api-contract, schema or protocol, so its constraints are recorded as `nfr` (process/quality gates). ROADMAP status/provisional content (current phase, provisional C5+C2 direction, provisional first-release shape) is in `context.md`, not in constraints.

## Context topics — 17 (in context.md)

Sources: AGENTS.md (1), ENVIRONMENT.md (1), DECISIONS.md provisional/unresolved/changelog (3), PROJECT.md provisional direction (1), ROADMAP.md status (1), research/emergence/EMERGENCE_RESEARCH.md (7), research/emergence/CONCEPT_EVALUATION.md (1), research/emergence/PRIOR_ART_REGISTER.md (1), research/emergence/RESEARCH_SOURCES.md (1).

## Conflicts

- BLOCKERS: 0
- WARNINGS (competing variants): 0
- INFO (auto-resolved): 5

Detail: `../INGEST-CONFLICTS.md` (`.planning/INGEST-CONFLICTS.md`).

Conflict-detection passes executed:

- LOCKED-vs-LOCKED ADR contradiction: none (one locked ADR source; D1–D10 internally consistent)
- ADR vs existing locked CONTEXT.md: not applicable (MODE: new; EXISTING_CONTEXT empty)
- PRD requirement overlap with divergent acceptance: none (single PRD; no competing variants)
- SPEC vs higher-precedence ADR: none
- Lower-precedence vs higher contradictions: 5 auto-resolved INFO entries (ENVIRONMENT.md stale repo/licence status vs D9/D10; ENVIRONMENT.md cites D1 instead of D2 for the stack; ENVIRONMENT.md dev pins vs open build-tooling item; EMERGENCE_RESEARCH.md resilience finding vs PRD/SPEC unvalidated hypothesis; cross-ref cycles)
- UNKNOWN / low-confidence docs: none
- Cross-reference cycle detection (DFS, three-color marking, depth cap 50): cycles exist only as reciprocal navigational links among AGENTS.md, DECISIONS.md, ENVIRONMENT.md, PROJECT.md, ROADMAP.md (plus a DECISIONS.md self-reference); judged non-blocking and recorded as INFO in the report; all 9 docs synthesized

## Per-type intel files

- `.planning/intel/decisions.md` — 10 locked decisions (D1–D10)
- `.planning/intel/requirements.md` — 10 requirements (REQ-*)
- `.planning/intel/constraints.md` — 7 constraints (nfr)
- `.planning/intel/context.md` — 17 topic notes (verification status retained where the source gives it)
- `.planning/INGEST-CONFLICTS.md` — conflict report (three buckets)

## Provenance and cautions for downstream routing

- Every intel entry carries `- source:` with a repo-root-relative path.
- Provisional research recommendations (C5 Keystone Cascade Designer + C2 Perturbation Engineer; provisional World 01 shape/modes) are NOT approved requirements or decisions; owner approval remains required for the World 01 design/spec (ROADMAP.md; DECISIONS.md unresolved items).
- Originality caution: PRIOR_ART_REGISTER.md bans "first/no other game does X", "resilience makes us different", "emergence is intuitive", "runs well on mobile", "two modes complement each other" until re-verified; no claim in the research depends on an Unverified item; Couzin et al. 2005 citation is UNVERIFIED (do not print an invented DOI).
- External/not-in-ingest-set files referenced by ingested docs: STATE.md, HANDOVER.md, LICENSE, graphify-out/graph.json, README.md (README.md was not classified and was not synthesized).
