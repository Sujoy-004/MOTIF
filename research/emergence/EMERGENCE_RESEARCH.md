# MOTIF World 01 — Emergence Research

> Task 002 research synthesis. Sources and per-claim verification status are in
> [RESEARCH_SOURCES.md](RESEARCH_SOURCES.md); nearest products are in
> [PRIOR_ART_REGISTER.md](PRIOR_ART_REGISTER.md). All mechanics below are
> **provisional hypotheses** for design review — none is an approved requirement.
>
> **Errata (2026-12-21):** this is a historical Task 002 synthesis. The 2026-12-19
> corrections in [VERIFICATION-CORRECTIONS-2026-12-19.md](VERIFICATION-CORRECTIONS-2026-12-19.md)
> and the 2026-12-21 evidence update in
> `docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md` (PA-01..PA-12) take
> precedence where they differ: Shiung & Hou 2024 (PC-1) is an application poster,
> not the origin paper for the N×N model; Couzin et al. 2005 is *Nature* DOI
> 10.1038/nature03236 (PC-2); Tidepool has partial owner-observed T1–T4 evidence;
> hunar4321 is MIT/HTML with owner-observed 2D evidence and source-code inspection.
> The C2 description is bounded: C2 perturbations in World 01 are add/remove one
> kind or change one relationship only — no environmental manipulation.

## 1. What "emergence" must mean to be designable (t02/t03)

Working definition (design gate): **a macro pattern counts as emergent only if
it is not written into the code as a scripted outcome, and a small change in
conditions produces a qualitative change in behaviour** (phase transition),
not just a proportional change. If the team cannot point to the parameter
whose small change flips the regime, the feature is animation, not emergence.

Mechanics with sources (t02, recovered in full):
- **Boids** (Reynolds): local separation/alignment/cohesion → flocking patterns
  nobody coded. Flocking ≠ schooling ≠ murmuration in difficulty of control.
- **Vicsek model**: order emerges past a noise/order phase transition —
  the canonical proof that "calm ↔ restless" is a real dial, not flavour.
- **Particle Life**: an abstract N×N attraction/repulsion matrix between colour
  kinds; clustering, chasing, orbiting and oscillation emerge from the matrix
  alone. (Established prior art: hunar4321 Particle Life PA-08, RenderQueue
  Particle Life PA-09. Shiung & Hou 2024, doi:10.1145/3681756.3697898, is an
  application poster only — see PC-1 — not the origin paper for the N×N model.)
- **Couzin et al. (2005)**: leaders-without-leaders — coordinated motion with
  informed minorities and no commander. Citation corrected per PC-2: *Nature*
  433(7025):513–516, DOI 10.1038/nature03236 (not PNAS).
- **Stigmergy**: agents modify a shared environment that then steers other
  agents — the mechanism behind trails/nests/paths in W01 candidates.

Failure modes observed across tracks (the real design risk list):
1. **Chaos soup** — everything interacts, nothing is legible. Mitigation in
   research: sparse defaults, ≤3 kinds at start.
2. **Equilibrium blob** — system settles and nothing ever changes again.
   Needs asymmetry/pressure, not symmetric attraction.
3. **Scripted-looking perfection** — too deterministic; players smell the
   rules. Keep noise in the loop.
4. **Extinction floor** — dynamics collapse to empty world and stay there.

## 2. Complexity belongs in the system, not the controls (t04)

Ranked leverage points for W01 (ecosystems track):
1. **Keystone / trophic cascade** (Eco: wolves → deer → forest): remove or
   add one kind, watch the whole landscape reorganise. Highest leverage per
   verb.
2. **Obligate mutualism chains**: A needs B needs C — chains break in
   interesting, diagnosable ways.
3. **Carrying-capacity overshoot** (paradox of enrichment): feed too well and
   the system crashes — a discovery challenge that teaches itself.
4. **Environmental-pressure adaptation**: change the world, populations
   re-sort (World 02 territory — research only in W01).
Lower rank / deferred: ecosystem engineering (phase 2+), invasive-species
scenarios (World 03-flavoured).

Control philosophy (consistent across t04/t06):
- **Designate, don't puppet** (Dwarf Fortress principle): the player places
  pressures, barriers, food, kinds — actors then act autonomously. The moment
  the player pilots an avatar (Spore), MOTIF's core fantasy collapses.
- **God-powers on autonomous actors** (WorldBox, From Dust) is the proven
  interaction shape; **sculpt pressures, don't author outcomes** (SimLife,
  Creatures).
- **Lever 1 for W01: draw who-seeks-whom / who-flees-whom relationships** —
  the player authors the interaction matrix directly (Particle Life is the
  existence proof that this is legible). Supporting levers: three legible
  needs (clingy / aloof / in-step), a calm↔restless dial, seeding a few
  "knower" agents, feed/starve/kinds, terrain last. **Perception radius
  stays hidden in W01** — invisible numbers kill legibility.

## 3. Resilience: handle with care (t05, adversarial t10)

- Resilience is a **property, not a verb**. As a headline differentiator it
  fails: it is invisible when working, it needs a metric (return time, basin
  size, diversity retention) before any challenge can be balanced, and its
  natural mechanics (shocks, stress-tests) belong to World 03, while
  control/feedback belongs to World 05. Building W01 around resilience
  silently pre-spends Worlds 03 and 05.
- Legitimate W01 use: a *measured* sandbox quantity (e.g. minutes-to-first-
  extinction after the last intervention) as one discovery challenge — never
  as the marketing claim and never as a win-state the roadmap hasn't approved.

## 4. Game shape: one simulation, two lenses (t06)

- **Free Experiment**: no win/fail/timer/score. The world is alive in the
  first 10 seconds; a poke produces a visible consequence in <1–2 s.
- **Structured Challenges**: same sim, same verbs, goals stated as observable
  phenomena ("make them form a ring that holds for 30 s"), feedback "not yet",
  never fail states. Ship sandbox first; add 3–5 discovery challenges after.
- **Onboarding by discovery**: one verb at a time; name phenomena *after* the
  player causes them (Discovery Log, Witness pattern); predict-then-reveal;
  unlimited undo/rewind; the sandbox *is* the tutorial. No XP, levels,
  streaks, or timers in W01.
- Cases: Opus Magnum / HRM (comprehension-as-fun), Townscaper (tactile
  sandbox), Mini Motorways (legible pressure), Baba Is You (rules as
  material), Powder Game (instant poke consequence).
- **t10 warning on two-mode**: the lenses pull toward different sims and can
  cannibalise each other at W01 scale. Recommendation stands only if the
  challenge lens reuses the sandbox sim/verbs unchanged — shared system or
  it does not ship in W01.
- Accessibility constraint from t06/t10: **never colour-alone coding**
  (kinds need shape/motion/texture redundancy); photosensitivity/flashing
  patterns need review before any strobe-like swarm behaviour ships.

## 5. Technical feasibility on the fixed stack (t08)

Stack (ENVIRONMENT.md, verified): HTML5 + React 19.3.1 + R3F 9.8.2 +
Three.js 0.187.0 + TypeScript + Vite, offline-cached. No backend, no physics
engine, no other framework without owner approval.

Verdict per direction — **all four candidate directions are FEASIBLE** on the
fixed stack *if* these rules hold:
1. **No per-frame React state.** Simulation lives outside React (typed
   arrays / plain objects); React renders UI and mounts the canvas.
2. **Fixed-timestep simulation**, decoupled from render; rewind = recorded
   snapshots of sim state, not video.
3. **Many-simple agents**: spatial partition + typed arrays, pooled objects,
   zero per-frame allocation. **Few-complex agents**: tick-budgeting (bake
   expensive decisions across frames).
4. **Adaptive quality**: agent counts scale to device; mobile requires a
   real-hardware benchmark spike — *no agent-count or mobile-perf claim may
   be made before that spike* (t10).
5. R3F does not need bending: instanced rendering/shader-driven particles are
   standard Three.js underneath R3F. The risk is not the framework; it is
   per-agent CPU neighbour search and GC churn, both solved by rule 3.

Undecided, owner-level (t10): determinism/seeding policy (replayable runs?
seeded challenges?), persistence (localStorage only, no backend), and the
world-ownership boundary — **W01 must not implement World 03 shocks or
World 05 control loops**; tag every mechanic with its owning world in design
docs (constraints in PROJECT.md/ROADMAP.md).

## 6. Market / audience honestly stated (t07)

- The browser god-sim / particle-life space is occupied at the *demo* level
  (hunar4321, Lague videos; itch tag lists 7 sims, 0 games) but structured
  games in that exact shape are thin — **tag absence is not market proof**.
- No credible total-addressable-market number was retrievable this session
  (web_search unavailable; t07 partial). Any audience sizing must come from a
  later, attributable source — do not invent numbers.
- Commercial proof exists for neighbours at very different scales: WorldBox
  (multi-platform, years of updates), Powder Toy (Steam Jun 2024,
  Overwhelmingly Positive), Creatures (~400k copies by Feb 1998). None of
  these transfer automatically to a browser-only W01 release.

## 7. Synthesis for design review

The strongest W01 shape supported by this research: a **3D browser sandbox in
which the player draws behaviour relationships and pressures for autonomous
agents (designate-don't-puppet), watches regimes emerge, and gets named
discovery challenges scored on patterns reached — not outcomes scripted**.
Differentiation vs prior art is combinatorial (abstract conditions, not
elements/parts/piloting), and every novelty claim needs the §D bans in the
Prior Art Register respected. Buildability hinges on one pre-implementation
spike: agent-count/perf on low-end hardware with the typed-array rules above.
