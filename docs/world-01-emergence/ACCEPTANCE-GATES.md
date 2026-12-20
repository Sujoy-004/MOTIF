---
artifact: acceptance-gates
version: 2
date: 2026-12-20
status: PROPOSED — NOT APPROVED
owner_approval_record: ./OWNER-APPROVAL-RECORD.md
world_ownership: W01 (World 01 EMERGENCE only)
requirements: [REQ-owner-authority]
authority: >
  Derived from root ROADMAP.md:27-33. Root PROJECT.md, DECISIONS.md, ROADMAP.md,
  AGENTS.md and locked D1–D10 remain authoritative. This document is proposed only.
---

# Acceptance Gates — Phase 01: World 01 Design & Originality Approval

**Status:** PROPOSED — NOT APPROVED. Each gate below is `PROPOSED`/`UNAPPROVED` until the owner records a dated decision in `OWNER-APPROVAL-RECORD.md` (D-17).

**Format (D-16):** every gate states (a) **Condition / input**, (b) **Observable outcome**, (c) **Validation method** (automated test, scripted scenario, playtest protocol, or benchmark), (d) **Owner** (world-ownership tag, D-15), and (e) **Status**. A numeric threshold appears only where research or prototype evidence supports it; otherwise it is marked `TBD — owner approval required` with the proposed measurement method and the owner decision point.

**Gate status vocabulary:** `PROPOSED` (written, awaiting owner decision) · `UNAPPROVED` (explicitly not granted) · `DEFERRED` (decision moved to a later phase) · `APPROVED` (only after a dated owner entry in `OWNER-APPROVAL-RECORD.md`).

**Scope note:** this phase is design and originality work only. No gate below is satisfied by writing documentation alone, and no gate authorizes application code, scaffolding or package installs before the design specification is owner-approved (D-17).

---

## Implementation Gate

| Field | Value |
|---|---|
| **Condition / input** | Approved stack only: HTML5 + React + React Three Fiber + Three.js. No other engine, framework, backend, database or service without an owner-approved proposal. |
| **Observable outcome** | No unauthorized dependency or engine appears in any phase artifact; the approved stack is the only runtime dependency surface declared. |
| **Validation method** | Dependency review list against the approved stack; CSP report check; minimal CI permissions check. |
| **Owner** | W01 |
| **Evidence required** | Dependency review record naming each declared dependency and its approval; repository scan confirming no unauthorized engine or framework; any numeric limit `TBD — owner approval required`. |
| **Status** | PROPOSED |

## Testing Gate

| Field | Value |
|---|---|
| **Condition / input** | Automated validation actually run, not merely claimed (locked decision D7). |
| **Observable outcome** | The validation script exits 0 on a passing suite; exits non-zero, or reports "0 passed", on failure. Desktop **and** mobile browsers are checked on real devices/browsers before any compatibility claim is made. |
| **Validation method** | Run `node .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` and check the exit code and output; cross-browser checks recorded on real devices/browsers. |
| **Owner** | W01 |
| **Evidence required** | Captured command output with exit code; device/browser list used for compatibility claims. Any numeric pass-rate threshold `TBD — owner approval required`. |
| **Status** | PROPOSED |

## Security Gate

| Field | Value |
|---|---|
| **Condition / input** | Dependency / supply-chain review performed; no secrets in the repository; CSP / XSS / injection considered; minimal CI permissions. Security is continuous (locked decision D8). |
| **Observable outcome** | No secret strings in any committed file; a CSP that does not open inline/third-party script is present where hosted; XSS and injection vectors are avoided (player-entered names handled as untrusted text). |
| **Validation method** | Dependency/supply-chain review; `git diff --stat` for unexpected files; grep for secret-like strings (`SECRET`, `KEY`, `PASSWORD`); CSP report generated; permission review of CI configuration. |
| **Owner** | W01 |
| **Evidence required** | Supply-chain review record; secret scan output; CSP report; CI permission audit. Any numeric scan threshold `TBD — owner approval required`. |
| **Status** | PROPOSED |

## Release Gate

| Field | Value |
|---|---|
| **Condition / input** | Owner authorization recorded in `OWNER-APPROVAL-RECORD.md`; an identifiable source commit; production deployment only from reviewed code; rollback path known. |
| **Observable outcome** | The approved commit hash is recorded and traceable; deployment uses reviewed code only; the rollback procedure is documented and has been tested. |
| **Validation method** | `git log --oneline -5` to confirm the approved commit hash; deployment script audit; rollback test run. |
| **Owner** | W01 |
| **Evidence required** | Dated owner authorization entry; approved commit hash; deployment audit record; rollback test record. Any numeric deployment threshold `TBD — owner approval required`. |
| **Status** | PROPOSED |

---

## Cross-references

- Design specification: `./DESIGN-SPEC.md` (§13 summarises these gates; §14 lists excluded and deferred items).
- Prior-art and originality evidence: `./PRIOR-ART-ORIGINALITY-ASSESSMENT.md`.
- D-04 hands-on review status: `./HANDS-ON-REVIEW-LOG.md` (gate OPEN — not satisfied by documentation).
- Owner approval ledger and sign-off: `./OWNER-APPROVAL-RECORD.md`.
