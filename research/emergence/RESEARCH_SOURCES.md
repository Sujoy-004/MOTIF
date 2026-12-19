# MOTIF World 01 — Research Sources

> How to read this log: **Verified** = fetched this session from the cited URL
> on the stated date. **Reported** = subagent research, not independently
> re-fetched; re-verify before any public claim. **Unverified** = explicitly
> do not cite. `web_search` returned `HTTP 402 Insufficient Balance` this
> session, so verification used direct `web_fetch` of known URLs only.

## Verified (fetched 2026-12-15/16)

1. WorldBox — https://en.wikipedia.org/wiki/WorldBox (2026-12-15).
   Platform dates, powers list, civilisation systems, RPS/PC Gamer lack-of-goal
   criticism. (https://www.worldbox.fun/ fetch failed — English-language
   requirement response, treat as unretrieved.)
2. The Powder Toy — https://en.wikipedia.org/wiki/The_Powder_Toy
   (2026-12-15). 2008 origin, 258 elements, GPLv3, Steam Jun 2024
   Overwhelmingly Positive, Noita lineage.
3. Spore (2008) — https://en.wikipedia.org/wiki/Spore_(2008_video_game)
   (2026-12-15/16). Stages, DNA editor economy, outcome-consequence design,
   GameSpot simplicity criticism.
4. Creatures (1996) — https://en.wikipedia.org/wiki/Creatures_(1996_video_game)
   (2026-12-15/16). Neural-network Norns, per-copy genomes, ~400k copies by
   Feb 1998.
5. Rain World — https://en.wikipedia.org/wiki/Rain_World (2026-12-15/16).
   Agreement excerpt fetched (partial: infobox + "agreement" section):
   Videocult, 28 Mar 2017, Unity, slugcat survival, deadly rain, autonomous
   ecosystem, sandbox included, Downpour Safari/Challenge/Expedition.
   **Not fully fetched** — the Downpour/sandbox specifics above WERE in the
   retrieved excerpt; the full article was not paged through.
6. itch.io particle-life tag — https://itch.io/games/tag-particle-life
   accessed 2026-12-16 (t10, HIGH confidence): 7 results, all simulations/
   tools, zero games at fetch time.
7. Shiung & Hou 2024 (Particle Life) — doi:10.1145/3681756.3697898, cited via
   t02 (paper exists; full text not fetched this session → treat the DOI as
   Reported-grade until fetched).

## Reported (subagent research — re-verify before citing)

- t01 prior-art sweeps (Boids lineage, SimLife, Eco): partial report, tail
  recovered; individual product facts not re-fetched.
- t02 artificial life: Reynolds boids, Vicsek transition, Couzin et al. 2005
  leaders-without-leaders (**full citation UNVERIFIED; a guessed PNAS DOI
  returned 404 — do not print an invented DOI**), stigmergy, Particle Life
  matrix mechanics.
- t03 complexity science: phase-transition framing, criticality-evidence
  standards, regime/metric definitions (partial; middle recoverable from
  session blocks if needed).
- t04 ecosystems: trophic cascades, mutualism, enrichment paradox, LV
  oscillation (dx/dt=αx−βxy; dy/dt=−γy+δxy; prey eq x*=γ/δ), designation
  control (Dwarf Fortress principle).
- t05 resilience: return-time/basin/diversity metrics; World 03/05 ownership
  argument.
- t06 game design: Opus Magnum, HRM, Townscaper, Mini Motorways, Baba Is You,
  Witness, Powder Game case readings.
- t07 market: browser/itch landscape (partial); **no TAM figure retrievable**.
- t08 feasibility: typed-array/spatial-partition rules, fixed-timestep sim,
  adaptive quality, R3F instancing — engineering judgement checked against
  ENVIRONMENT.md stack, not a benchmark.
- t09 originality: candidate concepts C1–C4 (C5/C6 synthesised at write-up
  from t04/t02 + t09 fragments).
- t10 adversarial: §5 verification checklist applied in CONCEPT_EVALUATION.md.

## Unverified — do not cite until fetched

- hunar4321 particle-life: stars, licence, dates. (Existence of a popular
  Unity particle-life demo is Reported; all specifics Unverified.)
- Sebastian Lague Particle Life: project specifics. (Flagged conflation risk
  with hunar4321 — keep separate.)
- Spore/WorldBox/Powder Game **numeric** claims beyond the Verified entries
  above (sales figures, exact release dates for ports, review scores).
- Couzin et al. 2005 full citation/DOI.
- Any mobile-performance or agent-count figure (no benchmark exists yet).

## Session method note

Ten parallel research subagents (t01–t10) were deployed; t01/t03/t07/t09/t10
hit context limits and returned partials. web_search was unavailable
(HTTP 402), DuckDuckGo returned bot-challenge (202). Verification therefore
relied on direct fetches listed above; everything else is labelled Reported.
No claim in the four Task 002 documents depends on an Unverified item.
