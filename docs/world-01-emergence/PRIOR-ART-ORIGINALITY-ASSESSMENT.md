---
artifact: prior-art-originality-assessment
version: 1
date: 2026-12-19
status: PROPOSED — NOT APPROVED
---

# Prior-Art / Originality Assessment (Phase 01)

## Evidence Tier Rows

| PA-ID | System | Source | Observed on | Tier | Method | What it does | Overlap with W01 | Limitation / difference | Supports approval? |
|-------|--------|--------|-------------|------|--------|------------|-------------------|------------------------|-------------------|
| PA-01 | Tidepool (mchiver) | https://mchiver.itch.io/tidepool | 2026-12-19 | Verified (store page) + pending hands-on | Direct fetch | Seeded living-shore ecosystem; fork & drift compare; click to drop | Seeded deterministic browser ecosystem + fork/compare perturbation | Behaviour not play-tested; URL sharing exists; desktop-mouse framing; AI-assisted code/text | Not until D-04 |
| PA-02 | hunar4321/particle-life | https://hunar4321.github.io/particle-life/particle_life_3d.html | 2026-12-19 | Verified repo metadata | GitHub API | 2D + 3D browser demos; MIT licence; 4 fixed particle types; inspired by Jeffrey Ventrella's Clusters | Browser matrix/attraction-repulsion particle simulation demo | No structured challenge/goal layer shown; hands-on demo pending (D-04) | Not until D-04 |
| PA-03 | Boids | https://www.red3d.com/cwr/boids/ | 2026-12-19 | Verified (author's official page) | Direct fetch | Three steering behaviours: Separation, Alignment, Cohesion; flocking model for coordinated animal motion | Long-established prior art for local rule interaction | MOTIF must not claim flocking/emergence as novel | No |
| PA-04 | Vicsek et al. 1995 | Phys. Rev. Lett. 75:1226–1229 (1995) | 2026-12-19 | Verified | Crossref | Confirms phase-transition reference (order emerges past noise/order transition) | Grounds the qualitative-regime design gate | Conceptual background only; not a mechanic claim | Yes (design gate reference) |
| PA-05 | Couzin et al. 2005 | Nature 433(7025):513–516, DOI 10.1038/nature03236 | 2026-12-19 | Verified | Crossref | Correct citation is Nature, not PNAS | Conceptual background (leaders-without-leaders) | Not a mechanic claim | No |
| PA-06 | Shiung & Hou 2024 | DOI 10.1145/3681756.3697898, SIGGRAPH Asia 2024 Posters | 2026-12-19 | Verified metadata + abstract | Crossref/Semantic Scholar | Application/short poster paper using Particle Life algorithms for light-sensing projection | Not the origin/definition paper for N×N model; abstract only | Use only as application context evidence; full text unread | Yes (context only) |
| PA-07 | Powder Game / From Dust | Various | 2026-12-19 | Unmeasured / Unconfirmed | N/A | Timing unmeasured; specifics unconfirmed | Not evidence | Demote to non-evidence / Reported context only | No |
| PA-08 | SimLife / Eco / Niche | Various leads | 2026-12-19 | Unverified leads | D-05 | Remain Unverified; do not cite as evidence | No structured challenge/goal layer shown | Keep Unverified | No |

## Combinatorial differentiation

- Component prior art acknowledged:
  - Matrix-based particle simulation — hunar4321, HackerPoet, fnky, tom-mohr, Shiung & Hou 2024 (application) — `PA-*`.
  - Seeded deterministic browser ecosystem with fork/drift compare — Tidepool — `PA-*`.
  - Sandbox + structured challenges / rule-as-material / discovery log — prior art in register §C.
  - God-powers on autonomous actors, element sandboxes — WorldBox, Powder Toy, etc. — `PA-*`.
- Claimed combination (not any single component): authored abstract behaviour relationships + placements; structured discovery challenges on the same simulation and verbs; discovery-log retention/pedagogy; 3D browser; local-first privacy.
- What existing systems do, their limits, and why the combination is worth building: <analysis>.
- Limitations of this assessment: web search unavailable (HTTP 402) 2026-12-19; hands-on review status; no claim of first/unique/unprecedented.
- Banned claims / NOT claimed: "first-ever", "unprecedented", "no other game", "revolutionary mechanic", "only game that", "unique mechanic".
