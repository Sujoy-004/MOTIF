---
artifact: prior-art-originality-assessment
version: 1
date: 2026-12-19
status: PROPOSED — NOT APPROVED
---

# Prior-Art / Originality Assessment (Phase 01)

**Status:** PROPOSED — NOT APPROVED. This assessment records existing implementations, overlaps, evidence tiers and uncertainty for the proposed World 01 core mechanic direction. It does not approve a mechanic; approval requires an explicit dated owner entry in `OWNER-APPROVAL-RECORD.md` (D-03, D-17).

**D-05 corrections:** `research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md` carries the D-05 corrections applied to the prior-art record before approval (summary ledger below).

## D-05 corrections ledger (summary)

Full evidence and required actions are recorded in `research/emergence/VERIFICATION-CORRECTIONS-2026-12-19.md`.

| ID | Correction | D-05 status | Evidence source |
|----|------------|-------------|-----------------|
| PC-1 | Shiung & Hou DOI 10.1145/3681756.3697898 is a SIGGRAPH Asia 2024 application poster, not the origin/definition paper for the N×N attraction/repulsion model | Corrected | Crossref works API; Semantic Scholar paper API |
| PC-2 | Couzin et al. 2005 is *Nature* DOI 10.1038/nature03236 (venue citation corrected) | Corrected | Crossref works API |
| PC-3 | Sebastian Lague Particle Life project is Unverified; no matching public repo located; excluded from supporting evidence | Excluded | GitHub REST API observation (public repo list empty) |
| PC-4 | Artificial Life Lab is Envirtech's *Second Life* virtual lab, not a browser game; live availability unconfirmed | Corrected | Wayback Machine capture 2016-10-10 |
| PC-5 | Tidepool (mchiver, itch.io) verified at store-page level only; behavioural claims not independently play-tested; hands-on pending (D-04) | Verified (store page) | https://mchiver.itch.io/tidepool fetched 2026-12-19 |
| PC-6 | Powder Game poke-to-consequence timing unmeasured and From Dust specifics unconfirmed — not evidence | Excluded | No primary measurement |
| PC-7 | SimLife / Eco (game) / Niche remain Unverified leads; do not cite as evidence | Excluded | No verified source fetched |
| PC-8 | hunar4321/particle-life corrected from Unity to MIT/HTML per GitHub API; simulation demo, not a structured game | Corrected | GitHub REST API; raw README |

## D-03 three-tier evidence legend

- **Verified** — primary/official source or working demo directly fetched/observed on a recorded date. Store-page text, repository metadata and abstracts verified this way are page-level evidence only; behavioural claims still require the D-04 hands-on review log.
- **Reported** — secondary claim, not independently verified; may guide research questions only and cannot justify approval.
- **Unverified** — lead only; may not be cited as evidence.

## Evidence-tier rows

| PA-ID | System | Source | Observed on | Tier (D-03) | Method | What it does | Overlap with W01 | Limitation / difference | Supports approval? |
|-------|--------|--------|-------------|-------------|--------|--------------|------------------|------------------------|-------------------|
| PA-01 | Tidepool (mchiver) | https://mchiver.itch.io/tidepool | 2026-12-19 | Verified (store page) — hands-on pending (D-04) | Direct page fetch (store listing text) | Store claims browser "living shore" ecosystem (kelp, plankton, schooling fish, sculpins, crabs), seeded deterministic world, `F` fork opens a copy with one cell changed plus a drift counter, click / keys 1–7 to drop, word-as-seed, "A world is its URL"; AI-assisted code/text disclosure; desktop mouse preferred | Seeded deterministic browser ecosystem + fork/compare perturbation; closest neighbour for determinism/fork comparison | Behavioural claims not independently play-tested; URL sharing exists (W01 excludes sharing per D-14); desktop-mouse framing; no structured challenge layer shown | No — not until D-04 hands-on review completed or limitation explicitly accepted by owner |
| PA-02 | Boids (Reynolds) | https://www.red3d.com/cwr/boids/ | 2026-12-19 | Verified (author's official page) | Direct fetch | Computer model of coordinated animal motion; three steering behaviours Separation, Alignment, Cohesion; SIGGRAPH '87 technical paper | Long-established local-rule interaction prior art for flocking/emergent motion | Pure simulation model, not a game; MOTIF must not claim flocking/emergence as novel | No — prior-art acknowledgement only |
| PA-03 | Vicsek et al. 1995 | Phys. Rev. Lett. 75:1226–1229 (1995), DOI 10.1103/PhysRevLett.75.1226 | 2026-12-19 | Verified | Crossref works API | "Novel Type of Phase Transition in a System of Self-Driven Particles"; order emerges past a noise/order transition | Grounds the qualitative-regime ("small condition change flips regime") emergence design gate | Conceptual physics reference only; not a mechanic or game claim | Yes — design-gate reference only (not a mechanic novelty claim) |
| PA-04 | Couzin et al. 2005 | Nature 433(7025):513–516, DOI 10.1038/nature03236 | 2026-12-19 | Verified | Crossref works API | "Effective leadership and decision-making in animal groups on the move"; coordinated motion with informed minorities and no commander | Conceptual background (leaders-without-leaders) | Correct citation recorded as *Nature* DOI 10.1038/nature03236 (see PC-2 in the corrections ledger); conceptual background only | No — background only |
| PA-05 | Shiung & Hou 2024 | DOI 10.1145/3681756.3697898, SIGGRAPH Asia 2024 Posters, pp. 1–2 | 2026-12-19 | Verified metadata + abstract | Crossref works API + Semantic Scholar paper API (abstract) | "A Sentient Space Using Light Sensing with Particle Life"; short application/poster paper on a lightweight real-time interactive projection system using Particle Life algorithms and grid computing for spatial awareness | Shows "Particle Life algorithms" used in applied/interactive contexts; N×N attraction/repulsion matrix family prior art | Is an application poster, not the origin/definition paper for the N×N attraction/repulsion model; full text unread; use only as application context, not mechanistic support | No — context only (D-05a correction) |
| PA-06 | Powder Game / From Dust | Dan-Ball Powder Game official page https://dan-ball.jp/en/javagame/dust/; From Dust (2011) | 2026-12-19 | Reported (unmeasured/unconfirmed — not evidence) | D-05 correction; no primary fetch this session | Powder Game element sandbox; From Dust terrain-shaping god game with autonomous tribes — known at basic existence/description level only | Context only: element/rule sandboxes; god-powers on autonomous actors | Powder Game poke-to-consequence timing is unmeasured and From Dust specifics are unconfirmed — not evidence; re-verify before public claims | No |
| PA-07 | SimLife / Eco (game) / Niche | Prior-art leads (no verified source fetched) | 2026-12-19 | Unverified (leads only) | D-05 correction; unverified leads | Genetics / ecosystem simulation leads; not independently verified this session | Ecosystem and trait-pressure design concept only | Remain unverified leads; do not cite as evidence for MOTIF World 01 mechanics | No |
| PA-08 | hunar4321/particle-life | https://hunar4321.github.io/particle-life/particle_life_3d.html (2D demo: https://hunar4321.github.io/particle-life/particle_life.html; repo: https://github.com/hunar4321/particle-life) | 2026-12-19 | Verified repo metadata + README — demo hands-on pending (D-04) | GitHub REST API + raw README fetch | MIT, created 2022-08-10T07:28:09Z, 3,386 stars / 345 forks on 2026-12-19, language HTML (no evidence of Unity); README lists 2D and 3D browser demos, attraction/repulsion between particles; inspired by Jeffrey Ventrella's Clusters; four fixed particle types; TODO save/load | Direct prior art for browser matrix/attraction-repulsion particle simulation (2D/3D) | No structured challenge/goal layer shown; hands-on demo pending (D-04); a simulation demo, not a structured game | No — not until D-04 hands-on review completed or limitation explicitly accepted by owner |

## Combinatorial differentiation

### Component prior art acknowledged
- Matrix-based particle simulation — hunar4321/particle-life (PA-08), plus HackerPoet/Particle-Life, fnky/particle-life and tom-mohr/particle-life-app repo metadata verified 2026-12-19; Shiung & Hou 2024 (PA-05, application abstract only).
- Seeded deterministic browser ecosystem with fork/drift compare — Tidepool (mchiver, itch.io) (PA-01; store-page claims, hands-on pending).
- Local-rule steering and emergence — Reynolds Boids (PA-02); Vicsek et al. 1995 phase transition (PA-03); Couzin et al. 2005 collective-motion background (PA-04).
- Element sandbox / god-powers on autonomous actors (context only, not evidence) — Powder Game and From Dust (PA-06); SimLife, Eco (game), Niche remain unverified leads (PA-07).

### Claimed combination (not any single component)
- Authored abstract **behaviour relationships** through a relationship matrix (who seeks / flees / needs whom) plus placement verbs, in one 3D browser environment.
- Structured **discovery challenges** on the **same simulation and player interaction vocabulary** (no separate challenge simulation and no new verbs), using observable-phenomenon goals and "not yet" feedback where feasible.
- Lightweight **discovery-log retention** and locally saved experiments (browser-local only; no accounts, backend, cloud, telemetry or third-party services; user deletion).
- Redundant non-colour object-kind encoding, real-time fixed-step simulation, and same-build/browser/device replay contract (D-08, D-12, D-14, D-15).

### What existing systems do, their limits, and why the combination is worth building
Existing matrix particle simulations demonstrate that authored attraction/repulsion relationships can produce legible emergent patterns, but the verified examples are simulation demos without structured discovery goals or a retention layer. Tidepool's store page describes seeded deterministic browser ecosystems and fork-and-compare, while its store page also describes URL-based sharing (excluded in World 01 per D-14) and its behavioural claims are not yet hands-on tested. Sandbox/god-power systems have documented no-goal boredom risk, and element sandboxes are established prior art. The proposed MOTIF combination — abstract relationship authoring plus shared-simulation discovery challenges plus discovery-log retention in a browser-local 3D environment — is worth building if later evidence confirms a legible, accessible, technically feasible design. Each component remains acknowledged prior art; the combination is the proposed differentiation, not a novelty assertion.

### Limitations of this assessment
- Web search was unavailable (HTTP 402 observed on 2026-12-19). Discovery relied on direct primary/official-page fetches and metadata APIs only; absence of a search hit is not evidence of absence.
- D-04 hands-on review of Tidepool and the hunar4321 Particle Life 3D browser demo is not yet completed; their behavioural claims remain store-page/README-level until recorded in `HANDS-ON-REVIEW-LOG.md` (or a limitation is explicitly accepted by the owner).
- Several long-standing references (Powder Game, From Dust, SimLife, Eco, Niche and design references in the research corpus) are verified only at basic existence/description level or remain unverified leads; lesson statements about them are analytical interpretation, not tested findings.
- No component is claimed as novel; the explicit banned-claims list is recorded below.

## Banned claims / NOT claimed

Banned claims / NOT claimed: "first-ever", "unprecedented", "no other game", "revolutionary mechanic", "only game that", "unique mechanic", and any equivalent "first / unique / unprecedented" mechanic claim.

This assessment makes no such claim; differentiation is documented as combinatorial only, and evidence uncertainty is recorded above.
