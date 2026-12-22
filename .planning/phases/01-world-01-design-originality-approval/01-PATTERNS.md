# Phase 01: World 01 Design & Originality Approval — Pattern Map

> **Errata (2026-12-21):** this is a historical planning document. The planned `validate-phase1.mjs` validator and `validate-phase1.test.mjs` test described below were **never created**; actual Phase 01 validation used direct shell-based checks recorded in `01-VALIDATION-REPORT.md`.

**Mapped:** 2026-12-19
**Files analyzed:** 15 (11 new, 4 modified/conditional)
**Analogs found:** 11 / 15 (10 via documentation/format analogs; 1 partial JSON format analog; 4 with no code analog — greenfield Node script/test + two template-only artifacts)

> **Phase character:** Phase 1 is a document-production and owner-approval phase under a strict no-implementation boundary. There is **no application source code, no package.json, no test framework, and no tracked JavaScript/MJS in the repository.** The only executable artifact is one dependency-free Node ESM validator plus its `node:test` file. All "analogs" below are therefore **markdown-document structure analogs** from the tracked `research/emergence/` corpus and root authority docs, plus `.planning/` planning artifacts — not code patterns.
>
> **Tracked-source check (performed this session with `git ls-files`):**
> - **Tracked (git):** `research/emergence/*.md` (4 files), `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md`, `README.md`, `ENVIRONMENT.md`, `STATE.md`, `HANDOVER.md`, `.gitignore`, `LICENSE` — 14 tracked files total.
> - **Untracked but NOT gitignored:** all of `.planning/**` (including `01-CONTEXT.md`, `01-RESEARCH.md`, `01-VALIDATION.md`, `.planning/REQUIREMENTS.md`, `.planning/ROADMAP.md`, `.planning/config.json`, `.planning/intel/**`). These are active GSD planning artifacts — usable as analogs, but the planner should not describe them as committed.
> - **Gitignored — MUST NOT be cited as analogs:** `.agents/**` (contains `.mjs` scripts and `*.test.mjs` under `.agents/skills/hallmark/scripts/`), `.opencode/**` (`graphify.js`), `opencode.json`, `THIRD_PARTY_NOTICES/`, `graphify-out/`. Verified via `git check-ignore -v` → `.gitignore:2` and `.gitignore:39`.

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|---|---|---|---|---|
| `docs/world-01-emergence/DESIGN-SPEC.md` (new) | spec document (design-governance) | status-gated document; static | `research/emergence/EMERGENCE_RESEARCH.md` (provisional-banner + sectioned design doc) + `research/emergence/CONCEPT_EVALUATION.md` | role-match (structure), no exact spec analog |
| `docs/world-01-emergence/ACCEPTANCE-GATES.md` (new) | acceptance criteria / gates document | static document; criteria table | root `ROADMAP.md` §Gates (lines 27–33) + `.planning/REQUIREMENTS.md` traceability table (lines 53–68) | role-match |
| `docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md` (new) | evidence register / assessment | static document; evidence ledger | `research/emergence/PRIOR_ART_REGISTER.md` + `research/emergence/RESEARCH_SOURCES.md` | **exact (same document family)** |
| `docs/world-01-emergence/HANDS-ON-REVIEW-LOG.md` (new) | observation log / evidence record | append-date observation record | `research/emergence/RESEARCH_SOURCES.md` (dated per-item fetch log) + `EMERGENCE_RESEARCH.md` method note | role-match |
| `docs/world-01-emergence/OWNER-APPROVAL-RECORD.md` (new) | approval record / sign-off ledger | per-item status ledger + signature block | `DECISIONS.md` (decision table + open checklist + change log) + `.planning/phases/01-.../01-VALIDATION.md` sign-off block (lines 77–86) | role-match |
| `research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md` (new) | errata / corrections ledger | append-only dated correction entries | `DECISIONS.md` §Change log (lines 35–41) + `research/emergence/RESEARCH_SOURCES.md` header legend | role-match |
| `research/emergence/EMERGENCE_RESEARCH.md` (modify — errata append only; conditional on Q5/A4) | research corpus document | append-only correction block | in-file: its own blockquote banner (lines 1–6) + `DECISIONS.md` change-log format (lines 35–41) | exact (same file) |
| `research/emergence/PRIOR_ART_REGISTER.md` (modify — errata append only; conditional) | research corpus document | append-only correction block | in-file: banner (lines 1–8) + §D enforced-claims block (lines 43–47) | exact (same file) |
| `research/emergence/RESEARCH_SOURCES.md` (modify — errata append only; conditional) | research corpus document | append-only correction block | in-file: verification legend (lines 1–7) + method note (lines 74–80) | exact (same file) |
| `.planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` (new) | CLI validation script (utility) | batch file-I/O read-only scan → PASS/FAIL report + exit code | **None tracked in repo.** Nearest structural template: `01-RESEARCH.md` Code Examples §7 (lines 613–703), plus Node built-ins + ESM conventions from `ENVIRONMENT.md` | **no analog — greenfield** |
| `.planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.test.mjs` (new) | test (unit) | `node:test` runner | **None tracked in repo.** Specified in `01-VALIDATION.md` (lines 22, 56) and `01-RESEARCH.md` (lines 871, 903) | **no analog — greenfield** |
| `.planning/phases/01-world-01-design-originality-approval/checks/root-docs.sha256.json` (new) | config / baseline data | JSON snapshot (path → SHA-256) | `.planning/intel/classifications/CONCEPT-EVALUATION-3f7dfe82.json` (flat 2-space JSON object) + PowerShell snippet in `01-RESEARCH.md` lines 706–713 | partial (format only) |
| `.planning/phases/01-world-01-design-originality-approval/01-VALIDATION-REPORT.md` (new) | report document | verbatim command output record | `.planning/phases/01-.../01-VALIDATION.md` (per-task verification table + sign-off block) | role-match |
| `.planning/phases/01-world-01-design-originality-approval/01-VALIDATION.md` (modify — by GSD validate-phase tooling) | planning metadata (YAML frontmatter) | status lifecycle update (`draft` → `validated`) | in-file frontmatter (lines 1–10) | exact (same file) |
| `.planning/phases/01-world-01-design-originality-approval/check*` — no other files | — | — | — | — |

> Note: `docs/world-01-emergence/` and `docs/` do **not** exist yet — creating documentation is permitted (RESEARCH A2), but it must be checked against the fallback location `research/emergence/` (Open Question Q1). If relocated, analogs stay identical; only paths change.

---

## Pattern Assignments

### `docs/world-01-emergence/DESIGN-SPEC.md` (spec document, status-gated)

**Primary analog:** `research/emergence/EMERGENCE_RESEARCH.md` (tracked)
**Secondary analog:** `research/emergence/CONCEPT_EVALUATION.md` (tracked)

**Provisional-status banner (copy verbatim shape)** — `EMERGENCE_RESEARCH.md` lines 1–6:
```markdown
# MOTIF World 01 — Emergence Research

> Task 002 research synthesis. Sources and per-claim verification status are in
> [RESEARCH_SOURCES.md](RESEARCH_SOURCES.md); nearest products are in
> [PRIOR_ART_REGISTER.md](PRIOR_ART_REGISTER.md). All mechanics below are
> **provisional hypotheses** for design review — none is an approved requirement.
```

**Section numbering + design-gate definition (copy as §12.1 anchor)** — `EMERGENCE_RESEARCH.md` lines 8–14:
```markdown
## 1. What "emergence" must mean to be designable (t02/t03)

Working definition (design gate): **a macro pattern counts as emergent only if
it is not written into the code as a scripted outcome, and a small change in
conditions produces a qualitative change in behaviour** (phase transition),
not just a proportional change. If the team cannot point to the parameter
whose small change flips the regime, the feature is animation, not emergence.
```

**Deferred-decisions list pattern ("undecided, owner-level")** — `EMERGENCE_RESEARCH.md` lines 124–128:
```markdown
Undecided, owner-level (t10): determinism/seeding policy (replayable runs?
seeded challenges?), persistence (localStorage only, no backend), and the
world-ownership boundary — **W01 must not implement World 03 shocks or
World 05 control loops**; tag every mechanic with its owning world in design
docs (constraints in PROJECT.md/ROADMAP.md).
```

**Authority statement blockquote (copy at top of the spec)** — `PROJECT.md` lines 1–3:
```markdown
# MOTIF — Project

> Authoritative product description. If another doc disagrees with this one on *what MOTIF is*, this one wins. Decisions and open questions live in [DECISIONS.md](DECISIONS.md); sequence and gates in [ROADMAP.md](ROADMAP.md).
```

**Recommendation table + "not approval" closing (copy shape for §4 adoption ledger)** — `CONCEPT_EVALUATION.md` lines 47–64:
```markdown
## Ranking & recommendation

| Rank | Concept | /100 | One-line reason |
|---|---|---|---|
...

**Recommendation for design review (not approval): carry C5 as the primary
hypothesis with C2 as its challenge lens** — ...
```

**Full mandatory section checklist:** `01-RESEARCH.md` lines 424–472 (Code Examples §1 — frontmatter with `status: PROPOSED — NOT APPROVED` and `owner_approval_record` pointer, §0–§16 skeleton). This is a template to instantiate, not an existing analog.

**Hard rules to encode (from RESEARCH Pitfalls 1–15):** status banner `PROPOSED — NOT APPROVED`; D-01..D-17 adoption ledger; W01–W05 owner tags on every mechanic/criterion; exclusions section (resilience/stability/recovery, W02–W05, terrain/environmental control, multiplayer/accounts/cloud, sharing/export); deferred-implementation-decisions list (`01-CONTEXT.md:105`); no numeric thresholds without evidence or `TBD — owner approval required`; never label store-page claims as hands-on.

---

### `docs/world-01-emergence/ACCEPTANCE-GATES.md` (acceptance criteria / gates)

**Primary analog:** root `ROADMAP.md` lines 27–33 (tracked) — the five gate definitions.
**Secondary analog:** `.planning/REQUIREMENTS.md` lines 53–68 (traceability table shape).

**Gate categories (must cover all four: implementation, testing, security, release)** — `ROADMAP.md` lines 27–33:
```markdown
## Gates (apply to every world)

1. **Design gate** — mechanic survives prior-art/originality research (see PROJECT.md § Originality); scope small and understandable.
2. **Implementation gate** — only the approved stack (HTML5/React/React Three Fiber/Three.js); no unauthorized dependencies.
3. **Testing gate** — automated validation actually run; desktop *and* mobile browser compatibility checked on real devices/browsers before any compatibility claim.
4. **Security gate** — dependency/supply-chain review, no secrets in repo, CSP/XSS/injection considered, minimal CI permissions. Security is continuous, not a final phase.
5. **Release gate** — owner authorization; identifiable source commit; production deployment only from reviewed code (never from arbitrary unreviewed contributions); rollback path known.
```

**Traceability table pattern (copy for criteria → gate/requirement mapping)** — `.planning/REQUIREMENTS.md` lines 53–59:
```markdown
## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| REQ-originality-prior-art | Phase 1 | Pending |
| REQ-owner-authority | Phase 1 | Pending |
```

**Acceptance-criterion row format (D-16 = condition/input · observable outcome · validation method · owner tag · status)** — template in `01-RESEARCH.md` lines 474–482:
```markdown
| Criterion ID | World owner | Mechanic | Condition / input | Observable outcome | Validation method | Threshold status | Approval status |
|---|---|---|---|---|---|---|---|
| AC-EMERGE-1 | W01 | Emergence design gate | ... | ... | Scripted scenario + code review + playtest protocol | TBD — owner approval required | PROPOSED |
```
Rule to replicate verbatim (line 482): "if a number appears in `Observable outcome` or `Threshold status`, it must cite research/prototype evidence or be marked `TBD — owner approval required`."

**Exclusion-table pattern (copy for the out-of-scope section)** — `.planning/REQUIREMENTS.md` lines 38–51 (`| Feature | Reason |` table with D-N citations as the reason column).

---

### `docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md` (evidence register)

**Primary analog:** `research/emergence/PRIOR_ART_REGISTER.md` (tracked) — **exact document family.**
**Secondary analog:** `research/emergence/RESEARCH_SOURCES.md` (tracked).

**Verification-status legend banner (must carry the D-03 three-tier policy; existing file still uses the two-tier wording + `Unverified` section — upgrade, do not copy stale wording)** — `PRIOR_ART_REGISTER.md` lines 1–8:
```markdown
# MOTIF World 01 — Prior Art Register

> Task 002 research. Verification status is explicit per entry. Entries marked
> **Verified** were fetched 2026-12-15/16 from the cited URL.
> Entries marked **Reported** come from subagent research and were not
> independently re-fetched this session — do not cite them publicly until
> re-verified. No "unprecedented / first / no other game" claim is made anywhere.
```

**Table shape to extend (existing has 5 columns; new assessment needs the 10-field claim-provenance row)** — `PRIOR_ART_REGISTER.md` lines 9–20 (excerpt lines 11–15):
```markdown
| Work | What it does | Overlap with MOTIF W01 | Distance / lesson | Status |
|---|---|---|---|---|
| **Boids / Particle Life (research sims)** | ... | ... | ... | Verified (paper DOI); sims reported |
| **itch.io/tag-particle-life listing** | 7 results, all simulations/tools, zero games in tag at fetch time. | ... | Tag absence ≠ market absence; do not claim "no game does this". | Verified 2026-12-16 (t10): https://itch.io/games/tag-particle-life |
```

**Enforced originality-claims section (§D — copy into the assessment's "Banned claims / NOT claimed" section)** — `PRIOR_ART_REGISTER.md` lines 43–47:
```markdown
## D. What this means for originality claims (enforced)

1. **No unprecedented-mechanic claim survives this register.** Boids, god-powers on autonomous actors, element interactions, creature editors, autonomous ecosystems, and sandbox+challenge lenses all have prior art.
2. Defensible differentiation, if any, is *combinatorial and presentational*: ...
3. Claims explicitly banned until re-verified with dated sweeps/playtests/benchmarks (t10): "first/no other game does X", "resilience makes us different", "emergence is intuitive", "runs well on mobile", "two modes complement each other".
```

**Required row fields for the new assessment (D-03):** `Claim ID | Claim | Source (URL/DOI/API) | Observed on (date) | Tier (Verified/Reported/Unverified) | How observed | Overlap with W01 | Limitation/difference | Used for approval? (yes/no)` — template at `01-RESEARCH.md` lines 499–518, including the combinatorial-differentiation block (lines 506–517).

**Honesty / limitation wording pattern (must appear in the assessment)** — `RESEARCH_SOURCES.md` lines 63–72:
```markdown
## Unverified — do not cite until fetched

- hunar4321 particle-life: stars, licence, dates. ...
- Couzin et al. 2005 full citation/DOI.
- Any mobile-performance or agent-count figure (no benchmark exists yet).
```

**D-05 corrections to apply before drafting (authoritative list):** `01-CONTEXT.md` line 29 (D-05) and the pre-verified ledger `01-RESEARCH.md` lines 486–497 (PC-1..PC-8). The old register wording that must disappear from the assessment: `PRIOR_ART_REGISTER.md` line 13 ("Particle Life ... Shiung & Hou 2024, doi:10.1145/3681756.3697898" as origin framing), line 15 ("hunar4321 particle-life (Unity) ... UNVERIFIED"), line 16 ("Sebastian Lague ... Reported only"), and `RESEARCH_SOURCES.md` lines 41–43 ("guessed PNAS DOI returned 404"), lines 33–35 ("Shiung & Hou ... treat the DOI as Reported-grade").

---

### `docs/world-01-emergence/HANDS-ON-REVIEW-LOG.md` (observation log)

**Primary analog:** `research/emergence/RESEARCH_SOURCES.md` (tracked) — dated, per-claim fetch log with explicit verification level.
**Secondary analog:** `research/emergence/EMERGENCE_RESEARCH.md` §session method note pattern (`RESEARCH_SOURCES.md` lines 74–80).

**How-to-read header (copy shape, change Verified definition to include hands-on observation with browser/device/date)** — `RESEARCH_SOURCES.md` lines 1–7:
```markdown
# MOTIF World 01 — Research Sources

> How to read this log: **Verified** = fetched this session from the cited URL
> on the stated date. **Reported** = subagent research, not independently
> re-fetched; re-verify before any public claim. **Unverified** = explicitly
> do not cite. `web_search` returned `HTTP 402 Insufficient Balance` this
> session, so verification used direct `web_fetch` of known URLs only.
```

**Per-item dated entry shape (lines 11–18) — apply the same "item — URL (date) — what was/was not fetched" discipline to each hands-on observation:**
```markdown
1. WorldBox — https://en.wikipedia.org/wiki/WorldBox (2026-12-15).
   Platform dates, powers list, civilisation systems, RPS/PC Gamer lack-of-goal
   criticism. (https://www.worldbox.fun/ fetch failed — English-language
   requirement response, treat as unretrieved.)
2. The Powder Toy — https://en.wikipedia.org/wiki/The_Powder_Toy
   (2026-12-15). 2008 origin, 258 elements, GPLv3, Steam Jun 2024
   Overwhelmingly Positive, Noita lineage.
```

**Explicit "not fully fetched" honesty clause (lines 25–29) — required style for "not verifiable via UI" verdicts:**
```markdown
   **Not fully fetched** — the Downpour/sandbox specifics above WERE in the
   retrieved excerpt; the full article was not paged through.
```

**Session-method / limitation note (lines 74–80) — copy for the limitation record:**
```markdown
## Session method note

Ten parallel research subagents (t01–t10) were deployed; ... web_search was
unavailable (HTTP 402), DuckDuckGo returned bot-challenge (202). Verification
therefore relied on direct fetches listed above; everything else is labelled Reported.
No claim in the four Task 002 documents depends on an Unverified item.
```

**Protocol checklist + outcome table + limitation record:** `01-RESEARCH.md` lines 520–563 (session metadata block, Tidepool checklist, hunar4321 checklist, outcome summary table, limitation record). Mandatory subjects and exact URLs: `01-CONTEXT.md` line 96 (D-04). Critical rule: store-page text is `Verified (store page only)`; only a recorded browser session can upgrade a behavioural claim.

---

### `docs/world-01-emergence/OWNER-APPROVAL-RECORD.md` (approval record)

**Primary analog:** `DECISIONS.md` (tracked) — decision table + unresolved checklist + append-only change log.
**Secondary analog:** `.planning/phases/01-.../01-VALIDATION.md` lines 77–86 (sign-off block with `- [ ]` checkboxes and `**Approval:** pending`).

**Table-with-IDs shape (copy for the per-item approval ledger)** — `DECISIONS.md` lines 5–18:
```markdown
## Approved decisions

| # | Decision | Source |
|---|----------|--------|
| D1 | Project name is MOTIF; ... | Task 001 (naming); D10 (repository) |
| D2 | Application stack is exclusively HTML5 + React + React Three Fiber + Three.js. ... | Task 001 |
```

**"Provisional assumptions (NOT approved requirements)" section (copy the heading + framing; the approval record must mark each of these)** — `DECISIONS.md` lines 20–26:
```markdown
## Provisional assumptions (NOT approved requirements)

- Emergence modes: Free Experiment (sandbox, no objectives) + Challenges (structured objectives). ...
- Resilience / stability / recovery as Emergence's distinguishing theme — a hypothesis awaiting research and refinement.
- First-release shape (~3 object types, small rule set, run/pause/reset, discovery retention) — a proposal to keep scope small, not a specification. ...
```

**Unresolved / needs-approval checklist (§Authority register shape)** — `DECISIONS.md` lines 28–33:
```markdown
## Unresolved / needs approval

- [ ] Branch protection, review requirements, CI policy, contribution guidelines, issue/PR templates, vulnerability reporting, release management and maintainer responsibilities. ...
- [ ] Build tooling choice (separate from the approved app stack).
- [ ] Hosting/deployment target and pipeline implementation (after app requirements are known).
- [ ] Emergence mechanic originality assessment vs prior art (Artificial Life Lab, Tidepool, etc.) before design approval.
```

**Sign-off checkbox block (copy for §3 Final sign-off)** — `01-VALIDATION.md` lines 77–86:
```markdown
## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
...
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
```

**Full ledger template (per-item Approved/Unapproved/Deferred/Conditional + authority register + three-way decision):** `01-RESEARCH.md` lines 567–609. Critical: the spec may flip to `APPROVED` only on a dated owner entry here; unapproved items stay provisional/outside requirements (`01-CONTEXT.md` D-17; `DECISIONS.md` D6).

---

### `research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md` (errata ledger)

**Primary analog:** `DECISIONS.md` §Change log (tracked) — append-only dated entries; plus `research/emergence/RESEARCH_SOURCES.md` method note.

**Append-only dated entry format (copy exactly)** — `DECISIONS.md` lines 35–41:
```markdown
## Change log

- 2026-12-19 — D1 wording corrected so the GitHub repository is recorded as published (https://github.com/Sujoy-004/MOTIF) rather than "intended"; consistent with D10. Wording/status correction only — the decision itself is unchanged.

- 2026-12-19 — Approved MIT license and public repository; published initial commit 29a6b2b.

- 2026-12-15 — Task 001 (historical baseline): Created PROJECT.md, ROADMAP.md, DECISIONS.md and AGENTS.md. ...
```

**Correction ledger columns (template, pre-verified 2026-12-19)** — `01-RESEARCH.md` lines 486–497:
```markdown
| ID | Original record (where) | Corrected finding | Evidence fetched 2026-12-19 | Action |
|---|---|---|---|---|
| PC-1 | EMERGENCE_RESEARCH.md:21-23; PRIOR_ART_REGISTER.md:13 cite DOI 10.1145/3681756.3697898 as ... | Shiung & Hou, "A Sentient Space Using Light Sensing with Particle Life", ... | Crossref works API; Semantic Scholar paper API | Correct attribution in research corpus; cite only as application context |
```
Rule (Pattern 4, `01-RESEARCH.md` lines 279–283): original statement → corrected statement → evidence → date → affected files; never silently overwrite the original text; add a dated inline pointer in the original file instead.

---

### `research/emergence/EMERGENCE_RESEARCH.md`, `research/emergence/PRIOR_ART_REGISTER.md`, `research/emergence/RESEARCH_SOURCES.md` (errata appends — CONDITIONAL on Q5/A4)

**Analog:** each file itself — append a dated correction block beneath the existing banner / at the end of the relevant section; do not delete original wording.

**Insertion anchors (existing lines that D-05 says are wrong, and where the pointer note must go):**
- `EMERGENCE_RESEARCH.md` lines 21–23 (the Particle Life / Shiung & Hou DOI paragraph) and lines 24–26 (the Couzin "UNVERIFIED ... guessed DOI 404'd" paragraph) — add a dated `> **Correction (2026-12-19):** see [VERIFICATION-CORRECTIONS-2026-12-19.md](VERIFICATION-CORRECTIONS-2026-12-19.md) PC-1/PC-2 ...` note; keep original text visible.
- `PRIOR_ART_REGISTER.md` lines 13 (Shiung & Hou DOI framing), 15 (hunar4321 "(Unity) ... UNVERIFIED"), 16 (Sebastian Lague "Reported only"), 30 (Niche/SimLife/Eco), 41 (Powder Game timing) — append dated correction rows/blocks after the table (or pointer notes in the Status cell), mirroring the existing `Verified 2026-12-16 (t10): <url>` date style at line 14.
- `RESEARCH_SOURCES.md` lines 33–35 (Shiung & Hou as Reported) and lines 41–43 (Couzin "guessed PNAS DOI returned 404"), lines 63–72 (Unverified list — hunar4321 entry now superseded by PC-8) — append a dated correction subsection under the relevant heading, preserving the original bullets (same bullet style: `- **Item** — note`).

**Constraint reminder:** if the owner disallows editing `research/emergence/*.md` (Open Question Q5), keep all corrections in the new errata file + the prior-art assessment only; traceability still holds.

---

### `.planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` (CLI validation script)

**Analog:** **NONE in the tracked repository.** All existing `.mjs` files live under gitignored `.agents/skills/hallmark/scripts/` and must not be used as pattern sources. This is greenfield code; the planner should use the scaffold in `01-RESEARCH.md` Code Examples §7 (lines 611–703) as the template rather than a repository analog.

**Nearest structural template (document, not code):** `01-RESEARCH.md` lines 613–703:
```javascript
// .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs
// No dependencies. Reads files only; never writes to root docs.
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
...
const results = [];
const check = (name, ok, detail = '') => results.push({ name, ok, detail });
...
const failed = results.filter(r => !r.ok);
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.name}${r.detail ? ' :: ' + r.detail : ''}`);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exitCode = failed.length ? 1 : 0;
```

**Conventions to honour (from repo docs, not code):**
- `.mjs` ESM, zero dependencies, Node built-ins only (`node:fs`, `node:path`, `node:crypto`; `node:test` for the test file) — `01-VALIDATION.md` lines 22–25; `01-RESEARCH.md` lines 868–876; Node v26.14.0 verified in `ENVIRONMENT.md` (line 24 per RESEARCH).
- Read-only: never writes root docs or phase docs (prints to stdout; exit 1 on failure).
- Checks required by RESEARCH Validation Architecture / Wave 0 (lines 878–909): presence of five `docs/world-01-emergence/*` artifacts; `status: APPROVED` only when approval record shows a signed owner decision; required IDs `REQ-originality-prior-art`, `REQ-owner-authority`, D-01..D-17; four gate words in `ACCEPTANCE-GATES.md`; W01–W05 owner tag on every criterion row; banned-claims scan with refusal/quote exemptions; numeric-threshold-needs-evidence-or-TBD heuristic; D-05 corrected strings present + no Couzin→PNAS; root-doc SHA-256 baseline unchanged; forbidden `package.json` / `package-lock.json` / `node_modules` / `src` absent.
- Output contract: one `PASS`/`FAIL <name> [:: detail]` line per check and a final `N/N checks passed` line (`01-RESEARCH.md` line 876).
- **Anti-pattern to avoid (RESEARCH Pitfall 12):** the script is never approval; its green output must be recorded verbatim in `01-VALIDATION-REPORT.md` with command, timestamp, exit code.

---

### `.planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.test.mjs` (test)

**Analog:** **NONE in the tracked repository.** No test framework was ever installed; no tracked `*.test.*` exists.
Specified by: `01-VALIDATION.md` line 22 (`node:test` + `node:assert/strict`), line 56, and `01-RESEARCH.md` line 903 ("`node:test` checks for the validator's regex/filter logic (banned-claim exemptions for quoted/ban-list lines, criterion-row parsing)").

Imports to use (per RESEARCH / VALIDATION):
```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
```
Fixtures: either inline strings or a temporary dir under `%TEMP%`; do not create repo fixtures that the no-implementation allowlist would flag. Run command (from `01-VALIDATION.md` line 25):
`node --test ".planning/phases/01-world-01-design-originality-approval/checks/*.test.mjs"` (prefer `&&` over `;` as in `.planning/REQUIREMENTS.md`/`01-VALIDATION.md` line 25).

---

### `.planning/phases/01-world-01-design-originality-approval/checks/root-docs.sha256.json` (baseline data)

**Partial analog:** `.planning/intel/classifications/CONCEPT-EVALUATION-3f7dfe82.json` (untracked, not ignored) — flat JSON object, 2-space indent, quoted keys. Shell-side format from `01-RESEARCH.md` lines 705–713.

**JSON formatting analog (lines 1–8):**
```json
{
  "source_path": "C:\\Users\\KIIT\\Documents\\projects\\MOTIF\\research\\emergence\\CONCEPT_EVALUATION.md",
  "type": "DOC",
  "confidence": "high",
  "manifest_override": true,
  "title": "MOTIF World 01 — Concept Evaluation",
  ...
}
```

**Generator convention (PowerShell, run BEFORE any Phase 1 edit)** — `01-RESEARCH.md` lines 705–713:
```powershell
$files = 'PROJECT.md','DECISIONS.md','ROADMAP.md','AGENTS.md'
$out = @{}
foreach ($f in $files) { $out[$f] = (Get-FileHash $f -Algorithm SHA256).Hash.ToLower() }
# uncomment to write: New-Item -ItemType Directory -Force .planning\phases\01-world-01-design-originality-approval\checks | Out-Null
# $out | ConvertTo-Json | Set-Content .planning\phases\01-world-01-design-originality-approval\checks\root-docs.sha256.json
```
Shape consumed by the validator (`01-RESEARCH.md` lines 683–692): `{ "PROJECT.md": "<64-hex lowercase>", "DECISIONS.md": "...", "ROADMAP.md": "...", "AGENTS.md": "..." }`, matched by `createHash('sha256').update(readFileSync(file)).digest('hex')`. **Critical (RESEARCH Pitfall 9/14, A5):** the worktree already has uncommitted pre-existing modifications to `AGENTS.md`, `DECISIONS.md`, `HANDOVER.md`, `STATE.md` — the baseline must be captured from the **current** state at Phase 1 start, and those changes must not be reverted or attributed to Phase 1.

---

### `.planning/phases/01-world-01-design-originality-approval/01-VALIDATION-REPORT.md` (report)

**Primary analog:** `.planning/phases/01-.../01-VALIDATION.md` — per-task verification table (lines 39–49) and sign-off block (lines 77–86). Format to mirror: command + status + date, no green claim without output.

**Honesty convention to copy** — `01-VALIDATION.md` lines 41–49 (status legend) and `01-RESEARCH.md` lines 896–899:
```markdown
*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*
```
Required content per RESEARCH Pitfall 12 (line 397): verbatim stdout of `validate-phase1.mjs` and `node --test ...`, the exact command, timestamp, operator, exit code; unrun checks recorded as `not started`; a separate, unfilled owner sign-off field (the report never substitutes for approval).

---

### `.planning/phases/01-world-01-design-originality-approval/01-VALIDATION.md` (modified by GSD validate-phase only)

**Analog:** its own YAML frontmatter (lines 1–10) defines the lifecycle to update.
```markdown
---
phase: "01"
slug: "world-01-design-originality-approval"
# status lifecycle: draft (seeded by plan-phase) → validated (set by validate-phase §6)
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-19"
---
```
Do not hand-edit this file's status markers outside the documented lifecycle.

---

## Shared Patterns

### Verification-status legend banner (three-tier language)
**Source:** `research/emergence/RESEARCH_SOURCES.md` lines 1–7 (tracked) + `research/emergence/PRIOR_ART_REGISTER.md` lines 3–7 (tracked)
**Apply to:** `PRIOR-ART-ORIGINALITY-ASSESSMENT.md`, `HANDS-ON-REVIEW-LOG.md`, `DESIGN-SPEC.md` §0, `VERIFICATION-CORRECTIONS-2026-12-19.md`
```markdown
> How to read this log: **Verified** = fetched this session from the cited URL
> on the stated date. **Reported** = subagent research, not independently
> re-fetched; re-verify before any public claim. **Unverified** = explicitly
> do not cite.
```
Upgrade to D-03 wording (Verified = primary/official source or working demo directly fetched/observed on a recorded date; Reported may only guide research questions; Unverified is a lead only; no "unprecedented / first / no other game" claims) — `01-CONTEXT.md` line 27.

### Provisional / not-approved banner
**Source:** `research/emergence/EMERGENCE_RESEARCH.md` lines 3–6 and `research/emergence/CONCEPT_EVALUATION.md` lines 3–9 (tracked); `DECISIONS.md` lines 20–26 (tracked)
**Apply to:** every new artifact in `docs/world-01-emergence/` and the errata file
```markdown
> ... All mechanics below are **provisional hypotheses** for design review —
> none is an approved requirement.
```
Concrete phase wording: `PROPOSED — NOT APPROVED`; `01-CONTEXT.md` D-17 (line 45) and `01-RESEARCH.md` Pattern 1 (lines 232–249). Only `OWNER-APPROVAL-RECORD.md` can move a document to `APPROVED`.

### Authority / precedence blockquote
**Source:** `PROJECT.md` line 3 (tracked); `.planning/REQUIREMENTS.md` line 6 (untracked); root `ROADMAP.md` line 3 (tracked)
**Apply to:** top of `DESIGN-SPEC.md`, `ACCEPTANCE-GATES.md`, `PRIOR-ART-ORIGINALITY-ASSESSMENT.md`, `OWNER-APPROVAL-RECORD.md`
```markdown
> Derived from the ingested repository documents. Repository-root `PROJECT.md`, `DECISIONS.md` and `ROADMAP.md` remain authoritative; `.planning/` must not override them.
```
And from `ROADMAP.md:3`: `> Release sequence and gates. Product identity/constraints: [PROJECT.md](PROJECT.md). Decisions/open questions: [DECISIONS.md](DECISIONS.md).`

### Decision / identifier citation style (`D-N`, `C-N`, `REQ-*`, `AC-*`)
**Source:** `DECISIONS.md` lines 5–18 (`D1`–`D10` table); `PROJECT.md` lines 17–23 (world table with `##` status column); `.planning/REQUIREMENTS.md` lines 12–30 (`**REQ-...**:` bullets)
**Apply to:** all new documents
- Root locked decisions are cited as `D1`–`D10` (no zero padding); Phase 1 discussion decisions are `D-01`–`D-17` (zero-padded, hyphen). Never conflate the two.
- Requirements as `REQ-originality-prior-art`, `REQ-owner-authority`; criteria as `AC-<AREA>-<N>`; prior-art rows `PA-<NN>`; correction rows `PC-<N>`.
- Status values are fixed vocabulary: `Approved | Unapproved | Deferred | Conditional`; verification tiers are exactly `Verified | Reported | Unverified`.

### Append-only dated change record
**Source:** `DECISIONS.md` lines 35–41 (tracked)
**Apply to:** `VERIFICATION-CORRECTIONS-2026-12-19.md`, any errata block appended to `research/emergence/*.md`, `OWNER-APPROVAL-RECORD.md` (dated owner entries)
```markdown
- 2026-12-19 — <what changed>; <why / evidence>; <effect on prior wording>.
```
Never rewrite history in place; add a dated inline pointer and preserve the original line (`01-RESEARCH.md` Pattern 4, lines 279–283).

### No-unverified-claims / banned-claims discipline
**Source:** `research/emergence/PRIOR_ART_REGISTER.md` lines 1–7 and 43–47 (tracked); `DECISIONS.md` D7 (line 15, tracked)
**Apply to:** `DESIGN-SPEC.md`, `PRIOR-ART-ORIGINALITY-ASSESSMENT.md`, `HANDS-ON-REVIEW-LOG.md`
- State the ban explicitly so the validator's refusal-line exemption (`01-RESEARCH.md` line 662) catches it; never write the banned phrases as assertions outside a refusal/ban-list context.
- Report statuses only as `completed / partial / blocked / not started / requires approval` (D7).

### Markdown table style
**Source:** all tracked docs (`PROJECT.md` lines 17–23, `ROADMAP.md` lines 7–13, `DECISIONS.md` lines 7–10, `PRIOR_ART_REGISTER.md` lines 11–12)
**Apply to:** all new documents
- Pipe tables with a header row, `|---|` separator with 3+ dashes, trailing and leading pipes, short hyphenated headers, emphasis inside cells via `**...**`, links in `[text](relative/path)` form (`PRIOR_ART_REGISTER.md` lines 13–14 show the relative-link convention between research docs).
- One H1 per file, `## N.`/`## §` numbered sections, blockquote (`> `) for status/authority banners — matches `EMERGENCE_RESEARCH.md`, `PRIOR_ART_REGISTER.md`, `RESEARCH_SOURCES.md`.

### Output-report honesty pattern (validator runs)
**Source:** `.planning/phases/01-.../01-VALIDATION.md` lines 30–35 and 39–49 (untracked planning artifact); `01-RESEARCH.md` lines 396–399
**Apply to:** `01-VALIDATION-REPORT.md`, `OWNER-APPROVAL-RECORD.md`, any status line the planner writes
- Every "green" statement must be accompanied by the command, timestamp and exit code copied verbatim.
- The validator's PASS must never be described as approval; `OWNER-APPROVAL-RECORD.md` is the sole approval authority (REQ-owner-authority).

### No-root-doc-edit / no-implementation guard
**Source:** `AGENTS.md` lines 14–17, 21–23 (tracked); `PROJECT.md` line 51 (tracked); `.planning/config.json` (untracked, `planning.commit_docs: false`)
**Apply to:** every Phase 1 task
- Phase 1 may write only: `docs/world-01-emergence/**`, `research/emergence/**` (errata), `.planning/phases/01-world-01-design-originality-approval/**`.
- Forbidden new paths checked by the validator: `package.json`, `package-lock.json`, `node_modules`, `src`.
- Root docs `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md` must remain byte-identical to the Phase 1-start baseline (SHA-256 check).
- No commit/push without explicit recorded owner authorization; do not sweep pre-existing dirty files (`AGENTS.md`, `DECISIONS.md`, `HANDOVER.md`, `STATE.md`) into any change.

---

## No Analog Found

| File | Role | Data Flow | Reason | Nearest substitute |
|---|---|---|---|---|
| `.planning/phases/01-.../checks/validate-phase1.mjs` | CLI validation script | batch read-only file scan → PASS/FAIL + exit code | Zero tracked JavaScript/MJS in repository; existing `.mjs` files are gitignored (`.agents/skills/hallmark/scripts/`). No package manager or build tooling approved. | Template in `01-RESEARCH.md` Code Examples §7 (lines 613–703); Node v26.14.0 built-ins per `ENVIRONMENT.md` / `01-VALIDATION.md` |
| `.planning/phases/01-.../checks/validate-phase1.test.mjs` | test | `node:test` unit run | No tracked test file or test framework exists anywhere in the repository. | `node:test` + `node:assert/strict` convention described in `01-VALIDATION.md` lines 22, 56; `01-RESEARCH.md` line 903 |
| `docs/world-01-emergence/DESIGN-SPEC.md` (spec content) | spec | status-gated document | No specification document exists yet (greenfield); only research and governance docs. | Structural analog `EMERGENCE_RESEARCH.md` / `CONCEPT_EVALUATION.md`; content skeleton `01-RESEARCH.md` lines 424–472 |
| `docs/world-01-emergence/HANDS-ON-REVIEW-LOG.md` (hands-on observation content) | observation log | live browser session record | No hands-on review record exists; no tracked example of a browser-observation log. | Dated-fetch log analog `RESEARCH_SOURCES.md`; checklist `01-RESEARCH.md` lines 520–563 |
| `.planning/phases/01-.../checks/root-docs.sha256.json` | config/baseline data | JSON snapshot | No hash-baseline file exists; only a nearby flat JSON data artifact exists | `.planning/intel/classifications/*.json` (format only); generator snippet `01-RESEARCH.md` lines 705–713 |

---

## Metadata

**Analog search scope:** repository root and all subdirectories (`git ls-files` = 14 tracked files; `Get-ChildItem -Recurse` for untracked planning artifacts; `Get-ChildItem -Recurse -Include *.mjs,*.js,*.cjs,*.ts` for any code/test analog — hits were only in gitignored `.agents/` and `.opencode/`, excluded).
**Files scanned / read:** `01-CONTEXT.md`, `01-RESEARCH.md` (lines 1–980), `01-VALIDATION.md`, `01-DISCUSSION-LOG.md` (lines 1–40), `.planning/REQUIREMENTS.md`, `.planning/ROADMAP.md`, `.planning/config.json`, `.planning/intel/classifications/CONCEPT-EVALUATION-3f7dfe82.json`, root `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `README.md`, `AGENTS.md` (via workspace instructions), `research/emergence/EMERGENCE_RESEARCH.md`, `CONCEPT_EVALUATION.md`, `PRIOR_ART_REGISTER.md`, `RESEARCH_SOURCES.md`.
**Pattern extraction date:** 2026-12-19
**Tracked-source gate verified:** `git ls-files` (tracked: 14 files, all `.md`/`.gitignore`/`LICENSE`); `git check-ignore -v` confirmed `.agents/…` (`.gitignore:2`) and `.opencode/…` (`.gitignore:39`) are ignored and **not** cited as analogs. `.planning/**` is untracked-but-not-ignored and is flagged as such wherever used.
**Code availability:** none — Phase 1 is document-governance only; no application files, no `package.json`, no installs, no commits.
