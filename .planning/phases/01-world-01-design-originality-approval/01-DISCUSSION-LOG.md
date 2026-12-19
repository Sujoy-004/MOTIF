# Phase 1: World 01 Design & Originality Approval - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-12-19
**Phase:** 1-World 01 Design & Originality Approval
**Areas discussed:** Core mechanic direction, Originality evidence bar, Provisional World 01 shape, Open technical policies

**Status note:** These are outcomes of the Phase 1 discussion, not final approval of the World 01 design specification. C5+C2 and the provisional feature package remain subject to explicit owner approval of the completed design specification.

---

## Core mechanic direction

### Decision point 1 — Core mechanic structure

| Option | Description | Selected |
|--------|-------------|----------|
| C5 relationship-matrix core + C2 as shared-sim challenge lens; sandbox-first | Carry C5 as primary authoring core; C2 limited to same simulation/verbs as a challenge lens; build Free Experiment sandbox first | ✓ |
| C5 sandbox-only for W01 first release; defer challenges | Simplest scope; loses structured discovery layer | |
| Reopen comparison via research spike/prototype before choosing (C5 vs C2 vs C4) | Further prototype/research before committing direction | |
| Other | Freeform | |

**User's choice:** 1 → 1.
**Notes:** Accepted the recommendation. C5+C2 remains a provisional hypothesis/direction for the design specification, not final approval. C1–C4 were compared using the eight criteria; C1/C3/C4 remain fallbacks and C6 stays closed for W01.

---

## Originality evidence bar

### Decision point 2 — Originality evidence policy

| Option | Description | Selected |
|--------|-------------|----------|
| Strict three-tier policy: only Verified sources support mechanic approval; Reported/Unverified stay leads; combinatorial differentiation only | Primary/official-source evidence bar; no unprecedented claims; differentiate combinatorially | |
| Strict policy plus mandatory hands-on review of Tidepool and hunar4321 3D demo before spec approval | Adds required hands-on review on top of strict evidence policy | ✓ |
| Even stricter: independent primary-source research/replication for every material claim | Deepest verification, highest time cost | |
| Other | Freeform | |

**User's choice:** 2 → 2.
**Additional qualification:** Hands-on review of Tidepool and the hunar4321 Particle Life browser demonstration is mandatory before final design-spec approval. Clearly distinguish source-page verification from independently tested behaviour. If hands-on verification cannot be completed, record the limitation; do not present it as tested evidence.
**Notes:** Only Verified evidence may support approval of a major mechanic. Differentiation claims must be combinatorial and acknowledge prior-art components. Do not try to prove MOTIF was first; establish what existing systems do, their limitations, and why MOTIF's combination is worth building. Research record corrections from the 2026-12-19 verification (Particle Life paper attribution, Couzin citation, Lague unverified, Artificial Life Lab, Tidepool, Powder Game timing, From Dust specifics, remaining unverified leads) must be reflected before approval.

---

## Provisional World 01 shape

### Decision point 3 — Mode structure

| Option | Description | Selected |
|--------|-------------|----------|
| Free Experiment primary + 3–5 discovery challenges on the same sim/verbs; sandbox built first; no separate challenge sim | Single shared simulation; sandbox-first order; small challenge layer | ✓ |
| Sandbox-only W01 first release; challenges deferred | Simpler first release; loses structured discovery layer | |
| Challenge-led first release | Challenges before sandbox (not recommended) | |
| Other | Freeform | |

**User's choice:** 1 → 1.
**Additional qualification:** Treat 3–5 challenges as a provisional target range, not a mandatory minimum. Prioritize a complete sandbox before adding challenges. Every challenge must reuse the same underlying simulation and player interaction vocabulary.

### Decision point 4 — Resilience/stability/recovery

| Option | Description | Selected |
|--------|-------------|----------|
| Exclude as theme/claim/win state; drop disturbance-recovery challenge from W01 first release | Keep W01 scope clear; respect W03/W05 ownership and metric caution | ✓ |
| Exclude as theme, but allow one measured persistence/robustness quantity in a challenge only after metric research | Narrow possible use after metric research | |
| Retain as a design theme to validate in the spec | Keeps theme in W01 (not recommended) | |
| Other | Freeform | |

**User's choice:** 1 → 1.
**Notes:** Resilience is a property rather than a verb, is hard to observe without metrics, and natural disturbance/control mechanics conflict with Worlds 03 and 05 ownership. C6 was rejected (47/100).

### Decision point 5 — Remaining provisional package (~3 kinds, configurable rules, discovery retention)

| Option | Description | Selected |
|--------|-------------|----------|
| Approve all three as recommended (cap ~3 kinds; relationship rules + placements; local discovery retention) | Package accepted with qualifications | ✓ |
| Approve configurable rules only; defer ~3-kind cap specifics / discovery retention to later | Partial adoption | |
| Adjust specific items (describe) | Owner modifications | |
| Other | Freeform | |

**User's choice:** 1 → 1.
**Additional qualification:** Approximately three kinds is a provisional design cap, not a permanently locked count. Finalize exact kinds and roles in the design specification based on clarity, systemic depth and technical feasibility.
**Notes:** Local discovery retention and local saved experiments are included; sharing is not required. Configurable rules mean relationship-matrix authoring plus placement verbs; extra rule families require ownership check and approval. First-release minimal shape excludes resilience theme, Worlds 02–05 mechanics, terrain/environmental-control toolbox, and multiplayer/accounts/cloud.

---

## Open technical policies

### Decision point 6 — Determinism/reproducibility

| Option | Description | Selected |
|--------|-------------|----------|
| Product requirement at defined scope: same build/browser/device replayable from seed + config + actions; cross-browser bit-identical not promised pending evidence; implementation deferred | Reproducible experiments are a product requirement with honest scope; no cross-browser promise | ✓ |
| Reproducible experiments not required in W01 | Lowest scope | |
| Require cross-browser deterministic replay now (needs prototype evidence first) | Stronger promise unsupported by evidence | |
| Other | Freeform | |

**User's choice:** 1 → 1.
**Additional qualification:** Reproducibility means replaying a recorded experiment from its seed, initial configuration and player actions on the same build/browser/device. Do not promise cross-browser bit-identical behaviour without evidence.

### Decision point 7 — Persistence/saves

| Option | Description | Selected |
|--------|-------------|----------|
| Local-only persistence; save/name/reopen/delete experiments + discovery retention required; storage implementation deferred | Product requirement for local saves; implementation choice left open | ✓ |
| Local-only discovery log only; experiment saving deferred | Narrower persistence | |
| No persistence in W01 | No saved state | |
| Other | Freeform | |

**User's choice:** 1 → 1.
**Additional qualification:** Local experiment saving and discovery retention are product requirements. The storage mechanism remains an implementation decision. No cloud synchronization or accounts.

### Decision point 8 — Privacy/sharing boundary

| Option | Description | Selected |
|--------|-------------|----------|
| Strictly browser-local; no accounts/backend/cloud/telemetry/third parties; no personal data; user-controlled deletion; sharing not required in W01 | Strict local/private boundary | ✓ |
| Same, plus user-initiated share/export of experiment (URL/file) in W01 | Adds sharing scope | |
| Allow optional telemetry/analytics (requires separate privacy/security approval) | Adds telemetry | |
| Other | Freeform | |

**User's choice:** 1 → 1.
**Notes:** All user data stays in the browser/device. Future sharing would require explicit user action and separate approval, carrying only non-personal experiment data.

### Decision point 9 — World ownership

| Option | Description | Selected |
|--------|-------------|----------|
| Mandatory world-owner tags; only W01-owned mechanics ship; W01 perturbations limited to W01-owned system changes, not W02–W05 mechanics | Explicit ownership on every mechanic/requirement/criterion | ✓ |
| Tag mechanics but allow limited cross-world mechanics in W01 with explicit owner approval | Looser boundary | |
| Other | Freeform | |

**User's choice:** 1 → 1.
**Additional qualification:** Every mechanic must have explicit world ownership. World 01 must not absorb mechanics belonging to Worlds 02–05.
**Notes:** W01 perturbations remain W01-owned system changes (add/remove kind, relationship change), not environmental-control tools (W03), spatial continuity (W02), dynamic connectivity (W04), or control/feedback/timing (W05).

### Decision point 10 — Acceptance criteria

| Option | Description | Selected |
|--------|-------------|----------|
| Observable/testable criteria + validation method for every mechanic/gate; numeric thresholds only with research/prototype evidence, otherwise recorded as open TBD; emergence gate as defined | Evidence-based measurable criteria without invented numbers | ✓ |
| Same, but allow provisional numeric thresholds in spec marked unvalidated | Allows unvalidated numbers in spec | |
| Qualitative criteria only until implementation | No measurable acceptance criteria yet | |
| Other | Freeform | |

**User's choice:** 1 → 1.
**Notes:** Every criterion states condition/input, observable outcome, and validation method. Do not invent arbitrary numeric thresholds absent research/prototyping; mark them open TBD with owner approval point. Emergence gate requires macro outcome not scripted in code and a documented small condition change producing a qualitative regime flip. Never report unrun tests/audits as passed.

---

## Agent's Discretion

None — the owner explicitly selected each recommendation. Implementation choices (PRNG/timestep/tie-breaking, storage engine/format, test/benchmark tooling, threshold calibration, final exact kinds/roles, exact challenge count within the provisional range) are explicitly deferred to research/planning/implementation phases.

## Deferred Ideas

- Experiment sharing/export in W01 (not required; future explicit approval only)
- Cross-browser/cross-device bit-identical deterministic replay verification
- Persistence storage mechanism and data format
- Challenge count beyond the provisional 3–5 target range
- Resilience/stability/recovery as W01 theme/challenge (excluded; W03/W05 ownership/metric questions)
- Additional object kinds or rule families beyond provisional cap/package
- C1/C3/C4 fallback directions (not selected; remain research); C6 remains closed for W01
- Telemetry/analytics, cloud sync, accounts, third-party services (excluded)
- Worlds 02–05 mechanics (out of scope until W01 gates pass)
- Build tooling, hosting/deployment, repository governance (later-phase owner approvals)
