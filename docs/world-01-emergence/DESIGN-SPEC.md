---
artifact: world-01-design-spec
version: 1
date: 2026-12-19
status: PROPOSED — NOT APPROVED
---

# World 01 EMERGENCE — Design Specification (Proposed)

**Status:** PROPOSED — NOT APPROVED. Approval requires a dated owner entry in OWNER-APPROVAL-RECORD.md.

(Design specification content is the proposed design under review. See PLAN.md waves 1-5 for the full specification structure. The design remains PROPOSED until explicit owner sign-off.)

## 0. Document control & approval status
- Status: PROPOSED — NOT APPROVED. Approval requires a dated owner entry in OWNER-APPROVAL-RECORD.md.

## 1. Product intent and core fantasy (World 01 only)
- Free Experiment as primary mode (D-06): sandbox built first; experimentation/"create conditions; observe outcomes"; no mandatory goals

## 2. Scope, non-goals and exclusions
- Resilience/stability/recovery theme excluded (D-07); disturbance-recovery challenge dropped
- W02–W05 mechanics excluded (D-15); terrain/environmental-control toolbox excluded (D-11)
- Multiplayer/accounts/cloud excluded (D-14); sharing/export excluded (D-10)

## 3. World-ownership register (mechanics and criteria carry W01–W05 owner tags)
- Every mechanic, requirement and acceptance criterion carries explicit world-owner tag (W01–W05)
- Only W01-owned mechanics ship in World 01
- Boundaries: W02 spatial continuity; W03 environmental control/shock/terrain; W04 dynamic connectivity; W05 control relationships/feedback/timing

## 4. Proposed adoption ledger for D-01..D-17 and provisional research items
- Per-item status: proposed / approved-by-owner(date) / unapproved / deferred / conditional

## 5. Simulation design contract
- 5.1 Environment: one 3D environment for World 01
- 5.2 Object kinds: ~3 provisional cap; never colour-identity alone
- 5.3 Relationship-matrix rules + placement verbs: small legible rule set
- 5.4 Simulation loop contract: real-time fixed-step simulation
- 5.5 Run / pause / reset: user-visible semantics
- 5.6 Starting conditions / seed concept: recorded experiment = seed + initial config + player actions (D-12)

## 6. Free Experiment mode (primary)
- Primary mode; no mandatory goals; experimentation/onboarding

## 7. Discovery challenges (provisional 3–5 target range; shared sim + same verbs; added after complete sandbox)
- 3–5 provisional target range, not mandatory minimum (D-02)
- Shared simulation + same player interaction vocabulary; no new verbs

## 8. Discovery retention and saved experiments (local-only; save/name/reopen/delete)
- Lightweight discovery log + locally saved experiments with save, name, reopen, delete (D-10, D-13)
- Local/on-device only; no cloud/accounts (D-13; D3)

## 9. Reproducibility contract (same build/browser/device; seed + initial config + player actions; tick-accurate)
- Recorded experiment = seed + initial configuration + player actions; replay on same build/browser/device reproduces same simulation trajectory (tick-accurate) (D-12)
- Explicit non-promise: no cross-browser/cross-device bit-identical determinism without evidence (D-12)

## 10. Privacy and data boundary (browser-local only; no accounts/backend/cloud/telemetry/third parties/cookies; user deletion)
- Strict browser-local: no accounts, backend, cloud, telemetry/analytics transmission, third-party services or cookies (D-14)
- No personal-data collection; all user data stays in browser/device; users can clear/delete local data (D-14)

## 11. Accessibility and visual encoding policy (non-colour cues; photosensitivity review)
- Non-colour redundant cues per kind (D-08; WCAG 2.2 SC 1.4.1)
- Photosensitivity/flashing review required before any strobe-like swarm behaviour ships

## 12. Acceptance criteria (condition/input · observable outcome · validation method · owner · status)
- Every mechanic/gate states: condition, observable outcome, validation method, owner, status (D-16)

## 13. Acceptance gates (implementation, testing, security, release) → see ACCEPTANCE-GATES.md
- Derived from ROADMAP.md:27-33 with evidence required and validation method for each

## 14. Out of scope / deferred / provisional only (unapproved items)
- Resilience/stability/recovery theme & recovery challenge excluded (D-07)
- W02–W05 mechanics excluded (D-15)
- Terrain/environmental-control toolbox excluded (D-11)
- Multiplayer/accounts/cloud excluded (D-14)
- Sharing/export excluded (D-10)

## 15. Traceability appendices (D-01..D-17, requirements, success criteria, source refs)

## 16. Open questions and owner decisions required
