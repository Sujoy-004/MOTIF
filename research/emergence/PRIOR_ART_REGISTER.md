# MOTIF World 01 — Prior Art Register

> Task 002 research. Verification status is explicit per entry. Entries marked
> **Verified** were fetched 2026-12-15/16 from the cited URL.
> Entries marked **Reported** come from subagent research and were not
> independently re-fetched this session — do not cite them publicly until
> re-verified. No "unprecedented / first / no other game" claim is made anywhere.

> **Errata (2026-12-21):** the 2026-12-19 D-05 corrections in
> [VERIFICATION-CORRECTIONS-2026-12-19.md](VERIFICATION-CORRECTIONS-2026-12-19.md)
> supersede several historical entries below: Shiung & Hou 2024 (PC-1) is an
> application poster, not the origin paper for the N×N model; Couzin et al. 2005
> is *Nature* DOI 10.1038/nature03236 (PC-2); Sebastian Lague is Unverified and
> excluded (PC-3); Artificial Life Lab is Envirtech's Second Life virtual lab
> (PC-4); Tidepool is store-page-verified with partial owner-observed T1–T4
> evidence recorded 2026-12-21 (PC-5 and `HANDS-ON-REVIEW-LOG.md`); hunar4321 is
> MIT/HTML, not Unity, with owner-observed 2D evidence and source-code inspection
> recorded 2026-12-21 (PC-8). The authoritative evidence tiers remain
> `docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md` (PA-01..PA-12).
> Additional prior art integrated 2026-12-21: RenderQueue Particle Life (PA-09),
> ALIEN (PA-10), Rain World: Downpour Safari/Challenge modes (PA-11), and
> The Powder Toy repository (PA-12; distinct from Dan-Ball Powder Game).

## A. Direct neighbours — rule/condition authorship, autonomous actors

| Work | What it does | Overlap with MOTIF W01 | Distance / lesson | Status |
|---|---|---|---|---|
| **Boids / Particle Life (research sims)** | Reynolds boids (separation/alignment/cohesion); Particle Life: N×N attraction/repulsion matrix, patterns emerge. Shiung & Hou 2024 (doi:10.1145/3681756.3697898) is corrected per PC-1 to an application poster ("A Sentient Space Using Light Sensing with Particle Life"), not the origin paper for the N×N model. | Core motion rule family MOTIF would use. | Pure sims, no game loop, no win state. MOTIF's game is *designing conditions*, not watching a preset matrix. | Verified (Boids page; Poster DOI metadata per PC-1); sims reported |
| **RenderQueue Particle Life** | Browser Particle Life: four particle types and a 4×4 interaction matrix (values -1 attract to 1 repel), randomisation and presets; https://renderqueue.dev/particle-life | Browser relationship-matrix toy; direct prior art for matrix authoring/randomisation. | WebGL creative-coding demo; no structured challenge or retention layer shown; page-level verification only. | Verified (official page fetched 2026-12-21; page-level) |
| **itch.io/tag-particle-life listing** | 7 results, all simulations/tools, zero games in tag at fetch time. | Suggests game-shaped Particle-Life-like play is thinly occupied *in that tag*. | Tag absence ≠ market absence; do not claim "no game does this". | Verified 2026-12-16 (t10): https://itch.io/games/tag-particle-life |
| **hunar4321 particle-life (MIT/HTML)** | Popular browser 2D/3D particle-life simulation; relationship matrix defines attraction/repulsion; Random Rules / Symmetric Rules / Random Exploration controls per source inspection; owner-observed 2D session (four colours, 500 atoms per colour, 2,000 particles, ~37 FPS screenshot readout, continuous movement/reorganization) recorded 2026-12-21. | Closest popular demo of the fantasy; established prior art for the relationship matrix. | A simulation demo, not a structured game (save/load TODO; no challenge layer confirmed hands-on). Earlier "(Unity) ... UNVERIFIED" label corrected per PC-8: GitHub API shows MIT, HTML, created 2022-08-10. | Verified (repo metadata/README + owner-observed 2D + source inspection, 2026-12-21) |
| **Sebastian Lague — Particle Life** | C#-based particle-life video series/project. | Popularised the fantasy for programmers. | **Excluded per PC-3:** Unverified; no matching public repo located; do not cite as evidence. | Unverified (excluded) |
| **From Dust (Ubisoft, 2011)** | Terrain-shaping god game; player moves earth/water/lava, tribes act autonomously. | God-powers on autonomous actors; terrain as lever. | Terrain-first, tribe follows script arcs. MOTIF: rules/relationships first, terrain secondary. | Reported (verify before public claims) |
| **WorldBox (Maxim Karpenko)** | Unity sandbox/god game. Browser 24 Sep 2012; Android 16 Dec 2018; iOS 13 Feb 2019; Win/Mac alpha 10 Oct 2019; Steam Dec 2021. Powers: world creation, civilisations, creatures, nature/disasters, destruction. Civilisations grow/war/ally/rebel; trait customisation from v0.14; ages/alliances v0.21. | Autonomous civilisations responding to placed pressures (disasters, hostile entities). | **No-goal sandbox boredom risk documented**: RPS (2022-01-08) — fills after ~4 hours; PC Gamer (2021-08-25) — no ultimate goal, boredom-killing nukes. Lesson: powers list alone does not sustain play; MOTIF needs discovery/challenge structure. | Verified: https://en.wikipedia.org/wiki/WorldBox (retrieved 2026-12-15). https://www.worldbox.fun/ fetch failed. |
| **The Powder Toy (2008– )** | Falling-sand sandbox, orig. Stanislaw Skowronek ©2008–9; now community-maintained. Stable 100.1 (8 Aug 2026 per Wikipedia infobox). 258 elements (Feb 2025), electricity/radioactive/explosives/liquids/powders/tools; shared creations voted/moderated; Lua+C++ modding; GPLv3; Steam Jun 2024 "Overwhelmingly Positive". | Authored element-interaction rules, shared creations. | Element interactions/search are long-established and beloved. MOTIF must NOT claim "element interactions" or "rule combos" as novel. Differentiate via abstract *behaviour conditions* + emergent-pattern challenges in 3D browser, tiny scope. | Verified: https://en.wikipedia.org/wiki/The_Powder_Toy |
| **Noita (lineage note)** | Falling-sand game descended from Powder Toy lineage (RPS 2019-10-10). | Shows sim-sandbox → structured game path exists commercially. | MOTIF challenges must be *discovery/comprehension*, not roguelite survival. | Reported via Powder Toy article |

## B. Evolution / creatures / ecosystems

| Work | What it does | Overlap | Distance / lesson | Status |
|---|---|---|---|---|
| **Spore (Maxis/EA, 2008)** | Will Wright god/life-sim. Cell→Creature→Tribal→Civilisation→Space stages; DNA points earned in play buy parts in editors; outcome of one phase sets next phase conditions; consequence traits. | Design-a-creature fantasy; trait budgeting. | **Cautionary**: praised for creators, criticised as shallow — GameSpot: "Individual gameplay elements are extremely simple." Editor/parts fantasies sell the trailer, not depth. MOTIF trait-budget concept must carry *systemic* consequences, not part shopping. Player directly pilots creature — opposite of MOTIF designate-don't-puppet. | Verified: https://en.wikipedia.org/wiki/Spore_(2008_video_game) |
| **Creatures (Creature Labs, Nov 1996)** | Artificial-life game: hatch/raise Norns; neural networks learn behaviour (described as first popular ML in interactive sim); unique genome/egg set per copy; photographed physical model backdrop to cut graphics cost. ~100k copies by Nov 1997, near 400k by Feb 1998. | Autonomous learning creatures; per-copy uniqueness. | Closest historical proof autonomous creatures sustain a commercial game — but learning agents are *far* beyond W01 scope. MOTIF takes the *designation* lesson, not neural nets. | Verified: https://en.wikipedia.org/wiki/Creatures_(1996_video_game) |
| **Rain World (Videocult, 28 Mar 2017, Unity)** | Survival-platformer in simulated ecosystem. Creatures act independently, perpetually roam, sometimes battle/hunt each other, no set predator paths; player-s lugcat scavenges, hibernates before deadly rain; little explicit guidance by design. Sandbox mode included; *Downpour* DLC adds Safari (spectate/control any creature), Challenge (70 scored challenges), Expedition. | Autonomous ecosystem that ignores/uses player; spectate mode as play. | Player is *prey/avatar inside* the system, survival stakes — MOTIF player is outside designing conditions. Rain World proves autonomous-ecosystem difficulty/illegibility is real (mixed reviews re difficulty/controls) and that a sandbox/spectate lens has audience appeal. | Wikipedia (secondary source) fetched 2026-12-15/16; Downpour Safari/Challenge specifics are `Reported` per PA-11 (official product page fetch failed 2026-12-21) |
| **Terra Nil** | Reverse tower-defence restoration: restore ecology to pristine target. | Ecosystem management fantasy. | Has a fixed pristine target state — MOTIF concept 4 deliberately has *no* pristine target (functions, not restoration). | Reported |
| **Niche / SimLife / Eco (game)** | Genetics/ecosystem niches. | Trait/ecosystem pressure design. | Not re-verified this session; treat as leads only. | Unverified (leads only) — do not cite as evidence per PC-7 / VERIFICATION-CORRECTIONS-2026-12-19.md |
| **ALIEN — Artificial Life Environment** | Desktop CUDA/Vulkan artificial-life simulator: cell-based organisms with neural networks and genomes, evolving ecosystems, saved simulations/autosaves/flashbacks; https://github.com/chrxh/alien | Autonomous-creature ecosystem sandbox with save points; prior art for evolving ecosystems. | Desktop GPU application, far larger simulation scope than W01; save points are not a player discovery log; page-level verification only. | Verified (official repo page fetched 2026-12-21; page-level) |

## C. Discovery / comprehension games (design language, not sims)

| Work | Lesson for MOTIF | Status |
|---|---|---|
| **Opus Magnum, Human Resource Machine** | Comprehension-as-fun: understand a system well enough to bend it. Challenges = observable phenomena. | Reported (t06) |
| **Townscaper** | Pure sandbox with immediate tactile feedback can sustain play without win state — but has no depth ceiling to teach. | Reported |
| **Mini Motorways** | Systems under legible pressure; readable failure. | Reported |
| **Baba Is You** | Rules are objects you manipulate — MOTIF-adjacent "rules as material". | Reported |
| **The Witness** | Name phenomena *after* causing them; discovery log pattern. | Reported |
| **Powder Game (Dan-Ball)** | Poke consequence <1–2s; toy first, goals later. | Reported |

## D. What this means for originality claims (enforced)

1. **No unprecedented-mechanic claim survives this register.** Boids, god-powers on autonomous actors, element interactions, creature editors, autonomous ecosystems, and sandbox+challenge lenses all have prior art.
2. Defensible differentiation, if any, is *combinatorial and presentational*: (a) designing abstract behaviour *conditions/relationships* (not elements, not creature parts) under a budget/constraint, in 3D browser; (b) challenges scored on reaching a *regime/pattern* you did not script; (c) discovery-log pedagogy (name after causing).
3. Claims explicitly banned until re-verified with dated sweeps/playtests/benchmarks (t10): "first/no other game does X", "resilience makes us different", "emergence is intuitive", "runs well on mobile", "two modes complement each other".
