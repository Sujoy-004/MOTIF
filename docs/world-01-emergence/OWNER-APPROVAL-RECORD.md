---
artifact: owner-approval-record
version: 2
date: 2026-12-20
status: PROPOSED — NOT APPROVED
design_spec: ./DESIGN-SPEC.md (version 2, 2026-12-20)
owner_authority: REQ-owner-authority — "Agents and contributors propose; the owner approves."
d17_gate: OPEN — no item carries a status, and the design is not approved until the owner signs §3
d04_gate: OPEN — D-04 not complete without owner initials and date in the D-04 ledger row
authority: >
  Repository-root PROJECT.md, DECISIONS.md, ROADMAP.md and AGENTS.md remain authoritative and
  unchanged. This record cannot approve anything by itself; only a dated owner entry can.
---

# World 01 EMERGENCE — Owner Approval Record (Proposed)

**Design specification under review:** [`./DESIGN-SPEC.md`](./DESIGN-SPEC.md) (version 2, 2026-12-20)
**Acceptance gates under review:** [`./ACCEPTANCE-GATES.md`](./ACCEPTANCE-GATES.md)
**Supporting evidence:** [`./PRIOR-ART-ORIGINALITY-ASSESSMENT.md`](./PRIOR-ART-ORIGINALITY-ASSESSMENT.md), [`../../HANDS-ON-REVIEW-LOG.md`](../../HANDS-ON-REVIEW-LOG.md), `../../research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md`, `.planning/phases/01-world-01-design-originality-approval/01-VALIDATION-REPORT.md`

**Status:** UNSIGNED — the design remains **PROPOSED — NOT APPROVED** until the owner signs §3 below.

## 0. How this record works (read before signing)

- **Authority.** Agents and contributors propose; the owner approves (`REQ-owner-authority`). No agent, validator, script or automated process may set a status in this record, initial it, or sign §3 on the owner's behalf (D-17).
- **Per item, not per document.** Approving the design specification does **not** silently approve an item the owner left `Unapproved`, `Deferred` or `Conditional`. Every row in §1 stands on its own.
- **Allowed status values** in §1: `Approved`, `Unapproved`, `Deferred`, `Conditional`. A `Conditional` or `Unapproved` row requires a conditions/notes entry explaining what would change the answer.
- **A row is only "set" when it carries owner initials *and* a date.** A status written without initials/date is not an approval and must be treated as unset.
- **A passing validation run is not an approval.** The validator's output is recorded in `01-VALIDATION-REPORT.md` as evidence; it never sets a status here (T-04-01).
- **Amendment, not edit.** After the owner signs, any change to a signed row must be added as a dated amendment note rather than by overwriting the signed cell; the validator records the file's SHA-256 in the validation report at sign-off time so retroactive edits are detectable (T-04-02).

### Decision traceability (every D-01..D-17 appears below)

| Decision | Ledger row (§1) | Spec section | Status pointer |
|---|---|---|---|
| D-01 | 1 | §4, §6, §7 | §1 row 1 |
| D-02 | 2 | §7 | §1 row 2 |
| D-03 | 16 | §3 (prohibitions), §4 | §1 row 16 |
| D-04 | 15 | `HANDS-ON-REVIEW-LOG.md`; §15.5 | §1 row 15 |
| D-05 | 14 | `PRIOR-ART-ORIGINALITY-ASSESSMENT.md`; §4 | §1 row 14 |
| D-06 | 3 | §6 | §1 row 3 |
| D-07 | 4 | §2, §14 | §1 row 4 |
| D-08 | 5 | §5.2 | §1 row 5 |
| D-09 | 6 | §5.3 | §1 row 6 |
| D-10 | 7 | §8 | §1 row 7 |
| D-11 | 8 | §2, §5–§10 | §1 row 8 |
| D-12 | 9 | §9 | §1 row 9 |
| D-13 | 7, 10 | §8, §10 | §1 rows 7, 10 |
| D-14 | 11 | §10 | §1 row 11 |
| D-15 | 12 | §3 | §1 row 12 |
| D-16 | 13 | §12 | §1 row 13 |
| D-17 | — (this record) | §0, §15.4; §3 below | §3 sign-off gate (informational: defines the approval mechanism, not an item to approve) |

## 1. Per-item approval ledger (every provisional item must have a status)

Cells read `unset` until the owner writes a status **and** initials it with a date. `unset` is not an approval and not a rejection.

| # | Item (source) | Proposed in spec section | Status (Approved / Unapproved / Deferred / Conditional) | Conditions / notes | Owner initials | Date |
|---|---|---|---|---|---|---|
| 1 | Core direction C5 primary + C2 shared-sim challenge lens (D-01) | §4, §6, §7 | unset | C2 must reuse the same simulation and the same player verbs; no separate challenge simulation. Reversibility: costly (re-specifying the phase and successors). | | |
| 2 | Challenge layer 3–5 provisional target range (D-02) | §7 | unset | Target range, not a mandatory minimum; a complete sandbox ships first; every challenge reuses the same simulation and verbs. | | |
| 3 | Free Experiment as primary mode (D-06) | §6 | unset | Carries onboarding and the "create conditions; observe outcomes" fantasy; the shared-sim challenge layer exists to address the documented no-goal boredom risk. | | |
| 4 | Exclude resilience/stability/recovery theme & recovery challenge (D-07) | §2, §14 | unset | Resilience is a property rather than a verb and needs metrics to observe; disturbance belongs to W03 and control/feedback to W05. | | |
| 5 | Provisional cap ~3 object kinds; redundant shape/motion/texture cues (D-08) | §5.2 | unset | Approximate design cap, not a permanently locked count; final kinds/roles remain unresolved (W01-D-08); never encode kind identity by colour alone. | | |
| 6 | Relationship-matrix authoring + placement verbs (D-09) | §5.3 | unset | Core C5 authoring verb; keep the rule set small and legible and numeric internals hidden where feasible; any additional rule family needs a world-ownership check and a new owner approval. | | |
| 7 | Discovery retention + locally saved experiments (D-10, D-13) | §8 | unset | Save / name / reopen / delete, browser-local only; experiment sharing is not required in World 01. | | |
| 8 | First-release package & exclusions (D-11) | §2, §5–§10 | unset | One 3D environment, ~3 kinds, matrix rules + placements, fixed-step real-time sim, run/pause/reset, Free Experiment + provisional 3–5 shared-sim challenges, local retention. Excluded: resilience theme, Worlds 02–05 mechanics, terrain/environmental-control toolbox, multiplayer/accounts/cloud. | | |
| 9 | Determinism scope same build/browser/device (D-12) | §9 | unset | Recorded experiment = seed + initial configuration + player actions; replay is tick-accurate on the same build/browser/device. Cross-browser/cross-device bit-identical determinism is **not** promised and remains a verification question. | | |
| 10 | Local-only persistence; no accounts/cloud (D-13) | §8, §10 | unset | No cloud sync, no accounts. Storage mechanism (localStorage vs IndexedDB vs file export; snapshot vs action log) is an implementation decision deferred past this approval. | | |
| 11 | Browser-local privacy boundary (D-14) | §10 | unset | No accounts, backend, cloud, telemetry/analytics transmission, third-party services or cookies, and no personal-data collection; users can clear/delete local data. | | |
| 12 | World-ownership tags and exclusions (D-15) | §3 | unset | Every mechanic carries an explicit world owner; only W01-owned mechanics ship. W02 spatial continuity, W03 environmental control/shock/terrain, W04 dynamic connectivity, W05 control/feedback/timing are excluded. C2 perturbations stay W01 system changes. | | |
| 13 | Acceptance-criteria format & open TBD thresholds (D-16) | §12 | unset | Every criterion states condition/input, observable outcome and validation method; numeric thresholds only where evidence supports them, otherwise explicit open TBD with an owner approval point. Four thresholds are listed in §12.2 as `TBD — owner approval required`. | | |
| 14 | D-05 corrections applied before approval | `PRIOR-ART-ORIGINALITY-ASSESSMENT.md`; `research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md` | unset | PC-1..PC-8 recorded and applied (Shiung & Hou attribution, Couzin *Nature* DOI, Lague excluded, Artificial Life Lab = Second Life virtual lab, Tidepool store-page-only, unmeasured claims excluded, SimLife/Eco/Niche unverified, hunar4321 MIT/HTML). | | |
| 15 | D-04 hands-on review completed (or limitation explicitly accepted) | `HANDS-ON-REVIEW-LOG.md`; §15.5 | unset | **Hands-on review has NOT been performed.** Limitation entries L-01..L-04 are recorded with owner decision `PENDING`. Recording a limitation does not complete D-04; this row can only be set by an owner decision with initials and date that either records a completed session or explicitly accepts the limitation. | | |
| 16 | D-03: Unprecedented/first/unique claims banned without verified evidence | §3 (prohibitions), §4 | unset | Three-tier evidence policy (Verified / Reported / Unverified); only Verified evidence may support approval of a major mechanic; differentiation claims must be combinatorial and acknowledge component prior art. | | |
| 17 | Unapproved items remain provisional and outside requirements | §14 | unset | Standing rule, not a one-off approval: any item left `Unapproved`, `Deferred` or `Conditional` is copied to §4 of this record and to §14 of the spec, and stays outside requirements until the owner re-evaluates. Owner confirms this rule when signing. This governance rule is recorded in §4 of this document and §14 of the spec. | | |

## 2. Authority register — decisions / external actions requiring explicit owner authorization

Nothing in this register is granted by approving the design. Each line stays `requires explicit owner authorization` until the owner records `authorized-by` (naming the authorizing owner and date) or `not requested` (with a rationale).

| Item | Status (requires explicit owner authorization / authorized-by / not requested) | Owner initials / date |
|---|---|---|
| Commit or push Phase 1 artifacts | requires explicit owner authorization | |
| Modify root PROJECT.md / DECISIONS.md / ROADMAP.md / AGENTS.md | requires explicit owner authorization | |
| Build tooling choice (Vite/TypeScript pins exist in ENVIRONMENT.md but are not approval) | requires explicit owner authorization | |
| Hosting / deployment / CI / repository governance | requires explicit owner authorization | |
| Installing any dependency / adding package.json | requires explicit owner authorization | |
| Sharing/export, telemetry, accounts, cloud | requires explicit owner authorization (out of scope for World 01) | |

## 3. Final sign-off (D-17 gate)

**D-17 explicit gate: the design specification remains PROPOSED — NOT APPROVED until this block is completed and signed by the owner. No agent or validator can complete it.**

- [ ] I have reviewed `DESIGN-SPEC.md`, `ACCEPTANCE-GATES.md`, `PRIOR-ART-ORIGINALITY-ASSESSMENT.md`, `HANDS-ON-REVIEW-LOG.md` and the validation report (`01-VALIDATION-REPORT.md`).
- [ ] I have reviewed every row of §1 and recorded a status with initials and date for each item I am deciding, or left it `unset` deliberately.
- [ ] I have reviewed the §2 authority register and recorded `authorized-by` / `not requested` where applicable.
- [ ] I understand that items I leave `Unapproved`, `Deferred` or `Conditional` remain provisional and outside requirements (§4).
- **Decision:** [ ] APPROVED   [ ] APPROVED WITH CONDITIONS (list them in §4)   [ ] RETURNED FOR CHANGES
- **Owner:** ________________  **Date:** ________________  **Signature / record reference:** ________________
- **On APPROVED:** every item marked `Unapproved` above remains provisional and outside requirements. Approval of this document does not approve those items.

**D-04 gate (explicit).** Per-item status is recorded above (row 15). D-04 is **not** complete and must **not** be marked Approved unless the owner initials and dates the D-04 row, confirming either that the hands-on observation protocol in `HANDS-ON-REVIEW-LOG.md` was completed, or that the recorded limitation is explicitly waived. Limitation recording alone does not satisfy D-04.

**D-17 gate (explicit).** Until §3 carries a dated owner decision, the World 01 design specification is PROPOSED — NOT APPROVED, the C5+C2 direction and every provisional feature in §1 remain unapproved, and no application implementation may begin.

## 4. Outside requirements / provisional only (populated at sign-off)

Items the owner leaves `Unapproved`, `Deferred` or `Conditional` are copied here and into `DESIGN-SPEC.md` §14. They stay outside requirements until the owner re-evaluates them.

| Item (from §1) | Owner status | Conditions / notes carried forward | Copied to DESIGN-SPEC.md §14 |
|---|---|---|---|
| _(none yet — no status has been assigned)_ | — | — | — |

If the owner selects **APPROVED WITH CONDITIONS**, the conditions are listed here and in `DESIGN-SPEC.md` §14, and each condition is treated as an open owner decision point rather than a satisfied requirement.

---

*Phase: 01-world-01-design-originality-approval*
*Record version: 2 — 2026-12-20*
*Status: UNSIGNED — design remains PROPOSED — NOT APPROVED*
