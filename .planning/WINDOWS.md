---
schema_version: 1
open_count: 0
waived_count: 1
fixed_count: 0
total_count: 1
last_updated: 2026-12-21T03:54:55.551Z
---

# Broken Windows Ledger

> Cross-phase defect register. With `workflow.windows_enforce` enabled, `/gsd-ship` blocks while `open_count > 0`.
> Waive with `gsd-tools windows waive <id> "<reason>"` (reason required).
> Mark fixed with `gsd-tools windows fixed <id>`.

| id | phase | kind | file | line | description | status | reason | recorded_at | resolved_at |
|----|-------|------|------|------|-------------|--------|--------|-------------|-------------|
| 1 | 01 | stub | HANDS-ON-REVIEW-LOG.md |  | Partial owner-observed evidence recorded 2026-12-21 (Tidepool T1–T4; hunar4321 2D demo + source inspection); remaining Tidepool T5–T11 and hunar4321 3D/controls NOT performed; D-04 limitation exception resolved 2026-12-21 — L-01..L-06 accepted by owner as explicit exception; OWNER-APPROVAL-RECORD row 15 set Approved with owner initials S_J_Y and date 2026-12-21 (not a completed hands-on review) | waived | Owner decision recorded 2026-12-21: explicit acceptance of D-04 limitations L-01..L-06 as an exception rather than completing remaining hands-on tests; remaining Tidepool T5-T11 and hunar4321 3D/controls NOT performed; formal OWNER-APPROVAL-RECORD row 15 set Approved for the limitation exception with owner initials S_J_Y and date 2026-12-21 (not a completed hands-on review). Tests not claimed complete. | 2026-12-20T06:57:03.823Z | 2026-12-21T03:54:55.551Z |

````json
[
  {
    "id": 1,
    "kind": "stub",
    "phase": "01",
    "file": "HANDS-ON-REVIEW-LOG.md",
    "line": null,
    "description": "Partial owner-observed evidence recorded 2026-12-21 (Tidepool T1–T4; hunar4321 2D demo + source inspection); remaining Tidepool T5–T11 and hunar4321 3D/controls NOT performed; D-04 limitation exception resolved 2026-12-21 — L-01..L-06 accepted by owner as explicit exception; OWNER-APPROVAL-RECORD row 15 set Approved with owner initials S_J_Y and date 2026-12-21 (not a completed hands-on review)",
    "status": "waived",
    "reason": "Owner decision recorded 2026-12-21: explicit acceptance of D-04 limitations L-01..L-06 as an exception rather than completing remaining hands-on tests; remaining Tidepool T5-T11 and hunar4321 3D/controls NOT performed; OWNER-APPROVAL-RECORD row 15 set Approved for the limitation exception with owner initials S_J_Y and date 2026-12-21 (not a completed hands-on review). Tests not claimed complete.",
    "recorded_at": "2026-12-20T06:57:03.823Z",
    "resolved_at": "2026-12-21T03:54:55.551Z",
    "milestone": null
  }
]
````
