---
schema_version: 1
open_count: 1
waived_count: 0
fixed_count: 0
total_count: 1
last_updated: 2026-12-20T06:57:03.823Z
---

# Broken Windows Ledger

> Cross-phase defect register. With `workflow.windows_enforce` enabled, `/gsd-ship` blocks while `open_count > 0`.
> Waive with `gsd-tools windows waive <id> "<reason>"` (reason required).
> Mark fixed with `gsd-tools windows fixed <id>`.

| id | phase | kind | file | line | description | status | reason | recorded_at | resolved_at |
|----|-------|------|------|------|-------------|--------|--------|-------------|-------------|
| 1 | 01 | stub | HANDS-ON-REVIEW-LOG.md |  | Hands-on observation fields T1-T11/H1-H6 and L-01..L-04 owner-decision cells are intentionally blank pending an owner-authorized session; D-04 gate incomplete | open |  | 2026-12-20T06:57:03.823Z |  |

````json
[
  {
    "id": 1,
    "kind": "stub",
    "phase": "01",
    "file": "HANDS-ON-REVIEW-LOG.md",
    "line": null,
    "description": "Hands-on observation fields T1-T11/H1-H6 and L-01..L-04 owner-decision cells are intentionally blank pending an owner-authorized session; D-04 gate incomplete",
    "status": "open",
    "reason": "",
    "recorded_at": "2026-12-20T06:57:03.823Z",
    "resolved_at": null,
    "milestone": null
  }
]
````
