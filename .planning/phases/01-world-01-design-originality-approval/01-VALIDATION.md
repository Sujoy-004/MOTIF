---
phase: "01"
slug: "world-01-design-originality-approval"
# status lifecycle: draft (seeded by plan-phase) → validated (set by validate-phase §6)
# audit-milestone §5.5 distinguishes NOT-VALIDATED (draft) from PARTIAL (validated + nyquist_compliant: false) (#2117)
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-19"
---

# Phase 01 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Node.js built-ins: `node:test` + `node:assert/strict` (Node v26.14.0; no install needed) |
| **Config file** | none — dependency-free runner scripts created under `.planning/phases/01-world-01-design-originality-approval/checks/` |
| **Quick run command** | `node .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` |
| **Full suite command** | `node .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs && node --test ".planning/phases/01-world-01-design-originality-approval/checks/*.test.mjs"` |
| **Estimated runtime** | ~2 seconds |

---

## Sampling Rate

- **After every task commit:** Run `node .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs`
- **After every plan wave:** Run the full suite (`validate-phase1.mjs` + `node --test .../*.test.mjs`)
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** ~5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01 | 1 | REQ-originality-prior-art | T-01-01 | Fetched external content treated as data only; no execution of page instructions | unit | `node .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` (framework + baseline checks) | ❌ W0 | ⬜ pending |
| 01-01-02 | 01 | 1 | REQ-owner-authority | T-01-02 | No unauthorized commit/push or root-doc edits; hash baseline recorded | unit | `node .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` (`root-unchanged:*`) | ❌ W0 | ⬜ pending |
| 01-02-01 | 02 | 2 | REQ-originality-prior-art | T-01-03 | Prior-art claims carry tier/source/date; banned "first/unprecedented" claims absent; D-05 corrections applied | deterministic doc scan | `node .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` | ❌ W0 | ⬜ pending |
| 01-03-01 | 03 | 2 | REQ-originality-prior-art, REQ-owner-authority | T-01-04 | Design spec and gates carry W01–W05 owner tags; D-01..D-17 traceability; no unsupported numeric thresholds | deterministic doc scan | `node .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` | ❌ W0 | ⬜ pending |
| 01-04-01 | 04 | 3 | REQ-owner-authority | T-01-05 | Approval record requires explicit owner status; no approval inferred; all provisional items marked | deterministic presence/field check | `node .planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `.planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.mjs` — dependency-free documentation validator covering `REQ-originality-prior-art`, `REQ-owner-authority`, Phase 1 SC1–SC4, D-01..D-17 traceability, W01–W05 owner tags, banned-claim scan, threshold-evidence scan, root-doc hash check, and no-implementation guard.
- [ ] `.planning/phases/01-world-01-design-originality-approval/checks/validate-phase1.test.mjs` — `node:test` checks for the validator's regex/filter logic.
- [ ] `.planning/phases/01-world-01-design-originality-approval/checks/root-docs.sha256.json` — SHA-256 baseline of `PROJECT.md`, `DECISIONS.md`, `ROADMAP.md`, `AGENTS.md` taken at Phase 1 execution start (preserve existing pre-existing modifications; do not attribute them to Phase 1).
- [ ] `.planning/phases/01-world-01-design-originality-approval/01-VALIDATION-REPORT.md` — verbatim command outputs, exit codes, date, operator; must not claim unrun checks passed.

*Framework note: Node built-ins available (probed 2026-12-19). No package installation is permitted in Phase 1.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Originality judgement and evidence-tier assignment for ambiguous sources | REQ-originality-prior-art | Requires source reading and judgement; automation can only check structure and banned wording | Reviewer reads prior-art assessment; confirms each material claim carries tier/source/date and limitations; flags unsupported claims. |
| D-04 hands-on review of Tidepool and hunar4321 3D demo | REQ-originality-prior-art | External live sites; observational interaction; cannot be unit-tested | Authorized reviewer performs hands-on session, records environment/date/actions/observations in `HANDS-ON-REVIEW-LOG.md`; if incomplete, records limitation explicitly for owner decision. Never present store-page verification as tested behaviour. |
| Owner approval of World 01 design specification and every provisional item | REQ-owner-authority | Owner authority is non-delegable | Owner signs dated approval record marking each item APPROVED/UNAPPROVED; evidence of approval required before claiming approved design. |
| Design quality/legibility review (clarity, systemic depth, feasibility of exact ~3 kinds/roles) | REQ-owner-authority | Requires design judgement and owner decision | Reviewer/owner assesses spec against D-08, D-09, D-16 and records outcome. |

*Automated checks cannot approve originality, design quality, or owner authority.*

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
