---
artifact: acceptance-gates
version: 4
date: 2026-12-22
status: APPROVED 2026-12-21 (D-17 owner written authorization); administrative closure completed 2026-12-22 via the owner-accepted delegated technical review; personal attestations reconciled in OWNER-APPROVAL-RECORD.md §3 (one directly supported, three closed by owner-accepted delegated-review substitution; no signature supplied)
owner_approval_record: ./OWNER-APPROVAL-RECORD.md
world_ownership: W01 (World 01 EMERGENCE only)
requirements: [REQ-owner-authority]
authority: >
  Derived from root ROADMAP.md:27-33. Root PROJECT.md, DECISIONS.md, ROADMAP.md,
  AGENTS.md and locked D1-D10 remain authoritative. This document is owner-approved
  as a design baseline (2026-12-21) but remains subordinate to them.
---

# Acceptance Gates — Phase 01: World 01 Design & Originality Approval

**Status:** D-17 APPROVED 2026-12-21 by owner written authorization recorded in `OWNER-APPROVAL-RECORD.md` §3; administrative closure completed 2026-12-22 via the owner-accepted delegated technical review. The personal attestations are reconciled in `OWNER-APPROVAL-RECORD.md` §3: one is directly supported by the owner's written statement, three are closed by owner-accepted delegated-review substitution, and no handwritten or electronic signature was supplied. Gate evidence still accrues in each phase that executes a gate; this approval does not authorize implementation, release or deployment.

**Version note (v4, 2026-12-22):** current-state wording synchronized to the 2026-12-22 administrative closure; the four gates, their conditions, validation methods, evidence requirements and approval statuses are unchanged.

**Format (D-16):** every gate states (a) **Condition / input**, (b) **Observable outcome**, (c) **Validation method** (automated test, scripted scenario, playtest protocol, or benchmark), (d) **Gate responsibility** (approval authority: the project owner — distinct from the world-ownership tag), (e) **World ownership** (W01 tag, D-15), and (f) **Status**. A numeric threshold appears only where research or prototype evidence supports it; otherwise it is marked `TBD — owner approval required` with the proposed measurement method and the owner decision point.

**Ownership vs. responsibility:** the `W01` tag records which world owns the gate's mechanics; it is not the name of the approver. Gate approval authority always rests with the project owner through `OWNER-APPROVAL-RECORD.md`.

**Gate status vocabulary:** `PROPOSED` (written, awaiting owner decision) · `UNAPPROVED` (explicitly not granted) · `DEFERRED` (decision moved to a later phase) · `APPROVED` (only after a dated owner entry in `OWNER-APPROVAL-RECORD.md`).

**Scope note:** this phase is design and originality work only. No gate below is satisfied by writing documentation alone. The design specification was owner-approved on 2026-12-21 (D-17, written authorization), but no gate authorizes application code, scaffolding, package installs, release or deployment without the separate implementation/release authorization recorded in `OWNER-APPROVAL-RECORD.md` §2.

---

## Implementation Gate

| Field | Value |
|---|---|
| **Condition / input** | Approved stack only: HTML5 + React + React Three Fiber + Three.js. No other engine, framework, backend, database or service without an owner-approved proposal. |
| **Observable outcome** | No unauthorized dependency or engine appears in any phase artifact; the approved stack is the only runtime dependency surface declared. |
| **Validation method** | Dependency review list against the approved stack; CSP report check; minimal CI permissions check. |
| **Gate responsibility** | Project owner — approval authority via `OWNER-APPROVAL-RECORD.md` |
| **World ownership** | W01 |
| **Evidence required** | Dependency review record naming each declared dependency and its approval; repository scan confirming no unauthorized engine or framework; any numeric limit `TBD — owner approval required`. |
| **Status** | APPROVED 2026-12-21 by owner written authorization (D-17; see `OWNER-APPROVAL-RECORD.md` §3). Gate evidence still accrues in the phase that executes it; this approval does not itself authorize implementation, release or deployment. |

## Testing Gate

| Field | Value |
|---|---|
| **Condition / input** | Automated validation actually run, not merely claimed (locked decision D7). |
| **Observable outcome** | Each executed validation check exits 0 on a passing assertion and exits non-zero (or reports an explicit failure) on a failed assertion. Desktop **and** mobile browsers are checked on real devices/browsers before any compatibility claim is made. |
| **Validation method** | Run the actual shell-based checks and record each command, stdout, stderr and exit code in `.planning/phases/01-world-01-design-originality-approval/01-VALIDATION-REPORT.md` (PowerShell / Node commands: root-doc SHA-256 comparison, structural counts, implementation-file absence). A standalone documentation validator now exists at `.planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` (created 2026-12-21 during GSD verification; it did not exist during Phase 01 execution) and has run with 14/14 checks passing; it supplements, not replaces, the recorded shell checks. Cross-browser checks recorded on real devices/browsers. |
| **Gate responsibility** | Project owner — approval authority via `OWNER-APPROVAL-RECORD.md` |
| **World ownership** | W01 |
| **Evidence required** | Captured command output with exit code; device/browser list used for compatibility claims. Any numeric pass-rate threshold `TBD — owner approval required`. |
| **Status** | APPROVED 2026-12-21 by owner written authorization (D-17; see `OWNER-APPROVAL-RECORD.md` §3). Gate evidence still accrues in the phase that executes it; this approval does not itself authorize implementation, release or deployment. |

## Security Gate

| Field | Value |
|---|---|
| **Condition / input** | Dependency / supply-chain review performed; no secrets in the repository; CSP / XSS / injection considered; minimal CI permissions. Security is continuous (locked decision D8). |
| **Observable outcome** | No secret strings in any committed file; a CSP that does not open inline/third-party script is present where hosted; XSS and injection vectors are avoided (player-entered names handled as untrusted text). |
| **Validation method** | Dependency/supply-chain review; `git diff --stat` for unexpected files; grep for secret-like strings (`SECRET`, `KEY`, `PASSWORD`); CSP report generated; permission review of CI configuration. |
| **Gate responsibility** | Project owner — approval authority via `OWNER-APPROVAL-RECORD.md` |
| **World ownership** | W01 |
| **Evidence required** | Supply-chain review record; secret scan output; CSP report; CI permission audit. Any numeric scan threshold `TBD — owner approval required`. |
| **Status** | APPROVED 2026-12-21 by owner written authorization (D-17; see `OWNER-APPROVAL-RECORD.md` §3). Gate evidence still accrues in the phase that executes it; this approval does not itself authorize implementation, release or deployment. |

## Release Gate

| Field | Value |
|---|---|
| **Condition / input** | Owner authorization recorded in `OWNER-APPROVAL-RECORD.md`; an identifiable source commit; production deployment only from reviewed code; rollback path known. |
| **Observable outcome** | The approved commit hash is recorded and traceable; deployment uses reviewed code only; the rollback procedure is documented and has been tested. |
| **Validation method** | `git log --oneline -5` to confirm the approved commit hash; deployment script audit; rollback test run. |
| **Gate responsibility** | Project owner — approval authority via `OWNER-APPROVAL-RECORD.md` |
| **World ownership** | W01 |
| **Evidence required** | Dated owner authorization entry; approved commit hash; deployment audit record; rollback test record. Any numeric deployment threshold `TBD — owner approval required`. |
| **Status** | APPROVED 2026-12-21 by owner written authorization (D-17; see `OWNER-APPROVAL-RECORD.md` §3). Gate evidence still accrues in the phase that executes it; this approval does not itself authorize implementation, release or deployment. |

---

## Cross-references

- Design specification: `./DESIGN-SPEC.md` (§13 summarises these gates; §14 lists excluded and deferred items).
- Prior-art and originality evidence: `./PRIOR-ART-ORIGINALITY-ASSESSMENT.md`.
- D-04 hands-on review status: `../../HANDS-ON-REVIEW-LOG.md` (partial owner-observed evidence recorded 2026-12-21 for Tidepool T1–T4 and hunar4321 2D; owner accepted limitations L-01–L-06 as an explicit exception on 2026-12-21; remaining hands-on tests NOT performed; `OWNER-APPROVAL-RECORD.md` row 15 `Approved` for the limitation exception with owner initials `S_J_Y` and date 2026-12-21 — not a completed hands-on review).
- Owner approval ledger and sign-off: `./OWNER-APPROVAL-RECORD.md`.
