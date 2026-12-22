# MOTIF World 01 — Concept Evaluation

> Task 002 synthesis. Scoring weights (Task 002 brief): Differentiation 25 ·
> Enjoyment 20 · Replayability 15 · Understandability 10 · Buildability 15 ·
> Scope-fit 10 · Accessibility 5. Scores are 1–5 analyst judgements from the
> research tracks, shown /5 per axis (weighted total /100). **No concept is
> approved. All are provisional hypotheses for design review.** Concepts are
> scored *after* applying the adversarial checklist (t10): banned claims
> removed, world-ownership respected, perf/determinism gates noted.
>
> **Scope correction (2026-12-21):** this is a historical evaluation. The current
> provisional direction is **C5 Keystone Cascade Designer combined with C2
> Perturbation Engineer restricted to World 01-owned operations**: C2 is limited
> to adding or removing an entity kind, or changing a relationship in the
> existing relationship matrix. Environmental disturbances, barriers, drought,
> predator-introduction and similar environmental manipulation described in the
> original C2 text below are **excluded** from World 01 — they belong to Worlds
> 03/05 territory and must not be reintroduced as the W01 mechanic. Resilience /
> recovery is likewise excluded (W01-D-07).

## Candidates

### C1 — Trait-Budget Rule Author
Player spends a fixed budget designing abstract behaviour traits/conditions
for agent kinds (seek/flee/align/cling parameters), then releases them and
works to reach target regimes.
- Differentiation 3 — structure is fresh; trait editors are not (Spore caution: creator praised, gameplay "extremely simple" per GameSpot).
- Enjoyment 3 · Replay 4 · Understandability 2 (parameter literacy is hard) · Buildability 3 (budget/UI is real work; sim is simple) · Scope 4 · Accessibility 3.
- **Weighted ≈ 62/100.** Risk: becomes a spreadsheet; Spore lesson must be inverted — traits need *systemic* consequences, not parts.

### C2 — Perturbation Engineer
*(Historical text; environmental operations below are excluded from World 01 per the 2026-12-21 scope correction: W01 C2 = add/remove one kind or change one relationship in the matrix only.)*
Player chooses *when/what* disturbance to apply (feed pulse, barrier, predator seed, drought) and is scored on the ecosystem reaching a *different viable regime* — timing is the skill.
- Differentiation 4 — timing/succession-as-skill is thinly occupied; From Dust gestures at it.
- Enjoyment 4 · Replay 5 · Understandability 4 (one verb: poke/place) · Buildability 4 (reuses sandbox sim; challenges are configs) · Scope 5 (pure W01) · Accessibility 4.
- **Weighted ≈ 83/100.** Risk: needs the regime-detection metrics (t03/t05) before scoring is honest; resilience metrics stay measured quantities, not claims.

### C3 — Formation-as-Language (Murmuration Choreographer)
Player shapes flocking/schooling conditions so formations emerge that pass gates/patterns (ring, stream, split) — shape is the objective; no direct puppeting.
- Differentiation 4 · Enjoyment 4 · Replay 3 · Understandability 3 (formations are legible; control is indirect) · Buildability 2 (hardest sim tuning; flock control quality is the whole game) · Scope 4 · Accessibility 2 (motion/colour coding hazards; photosensitivity review mandatory).
- **Weighted ≈ 67/100.** Risk: tuning sink; illegibility if noise/chaos balance is wrong (t02 failure modes 1–3).

### C4 — Succession Gardener (no pristine target)
Player tends succession over long runs: species/functions arrive, interact, are replaced; scored on *functions present over time*, explicitly not on restoring a pristine state (anti-Terra Nil).
- Differentiation 4 · Enjoyment 3 · Replay 4 · Understandability 3 · Buildability 3 · Scope 3 (long-run ecology drifts toward W02 adaptation territory — ownership tag required) · Accessibility 4.
- **Weighted ≈ 70/100.** Risk: slow payoff in browser sessions; needs the "minutes unaided" metric to be feelable in 10-minute plays.

### C5 — Keystone Cascade Designer (relationship-matrix author)
Player draws who-seeks/flees/needs-whom (the Particle Life matrix) plus placements; challenges are cascade puzzles: add/remove one kind, predict the reorganisation.
- Differentiation 3 (matrix play is demonstrated by sims; game-shaped cascade challenges are the new part) · Enjoyment 4 · Replay 5 · Understandability 5 (draw lines between kinds is instantly legible) · Buildability 5 (typed-array N×N sim is the cheapest credible core) · Scope 5 · Accessibility 4 (shape+motion coding solves colour-alone).
- **Weighted ≈ 85/100.** Risk: chaos-soup legibility at >3 kinds — mitigated by sparse defaults; differentiation claim must stay combinatorial (see register §D).

### C6 — Resilience-Lab (stress-test sandbox) — *as a lens, not a concept*
Sandbox + measured shock-recovery challenges.
- Differentiation 1 (t05/t10: property not verb; W03/W05 mechanics) · Enjoyment 2 · Replay 3 · Understandability 3 · Buildability 4 · Scope 1 (WRONG WORLD for W01) · Accessibility 3.
- **Weighted ≈ 47/100. Rejected as a W01 concept.** Retained only as measured sandbox quantities inside C2/C5 challenges, once metrics exist.

## Ranking & recommendation

| Rank | Concept | /100 | One-line reason |
|---|---|---|---|
| 1 | C5 Keystone Cascade Designer | 85 | Cheapest credible core (matrix sim), most legible verb, purest W01 ownership |
| 2 | C2 Perturbation Engineer | 83 | Same sim families, timing skill, best replay; needs regime metrics |
| 3 | C4 Succession Gardener | 70 | Deep but slow; ownership drift risk toward World 02 |
| 4 | C3 Formation Choreographer | 67 | Evocative, hardest tuning, accessibility hazards |
| 5 | C1 Trait-Budget Rule Author | 62 | Spore-risk; parameter literacy barrier |
| — | C6 Resilience-Lab | 47 | Wrong world (W03/W05); metric-first if ever revisited |

**Recommendation for design review (not approval): carry C5 as the primary
hypothesis with C2 as its challenge lens** — one sim (relationship matrix +
placements/pressures), sandbox-first, discovery challenges scored on regimes
reached. Before any build decision: (1) perf spike on low-end hardware
(typed-array rules, t08); (2) regime/metric definitions (t03/t05);
(3) determinism/seeding decision (t10); (4) accessibility pass on kind-coding
(t06). C1/C3/C4 stay in the register as fallbacks; C6 is closed for W01.
