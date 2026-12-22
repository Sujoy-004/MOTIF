# MOTIF World 01 — Research Sources

> How to read this log: **Verified** = fetched this session from the cited URL
> on the stated date. **Reported** = subagent research, not independently
> re-fetched; re-verify before any public claim. **Unverified** = explicitly
> do not cite. `web_search` returned `HTTP 402 Insufficient Balance` this
> session, so verification used direct `web_fetch` of known URLs only.

> **Errata (2026-12-21):** historical Task 002 log; corrections in
> [VERIFICATION-CORRECTIONS-2026-12-19.md](VERIFICATION-CORRECTIONS-2026-12-19.md)
> supersede stale verification lines below (Shiung & Hou PC-1, Couzin PC-2,
> Lague PC-3, hunar4321 PC-8, Tidepool PC-5). The current evidence register is
> `docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md` (PA-01..PA-12);
> the 2026-12-21 owner-observed evidence is in `HANDS-ON-REVIEW-LOG.md`.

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
   **D-05 PA-11 reclassification (2026-12-21):** Wikipedia is a secondary
   source; the Downpour Safari/Challenge mode descriptions are `Reported`,
   not primary-source verified. The official product page
   (https://www.akuparagames.com/game/rain-world-downpour/) fetch failed
   2026-12-21.
6. itch.io particle-life tag — https://itch.io/games/tag-particle-life
   accessed 2026-12-16 (t10, HIGH confidence): 7 results, all simulations/
   tools, zero games at fetch time.
7. Shiung & Hou 2024 (Particle Life) — doi:10.1145/3681756.3697898, cited via
   t02 (full text not fetched → Reported-grade). **Per PC-1 (2026-12-19), this
   is a SIGGRAPH Asia 2024 application poster, not the origin paper for the N×N
   attraction/repulsion model; metadata verified via Crossref/Semantic Scholar.**

## Reported (subagent research — re-verify before citing)

- t01 prior-art sweeps (Boids lineage, SimLife, Eco): partial report, tail
  recovered; individual product facts not re-fetched.
- t02 artificial life: Reynolds boids, Vicsek transition, Couzin et al. 2005
  leaders-without-leaders (full citation corrected per PC-2: *Nature*
  433(7025):513–516, DOI 10.1038/nature03236; the guessed PNAS DOI was wrong),
  stigmergy, Particle Life matrix mechanics.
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

- hunar4321 particle-life: historical Unverified lead only. **Corrected per
  PC-8 (2026-12-19): GitHub API shows MIT/HTML, created 2022-08-10; owner-observed
  2D evidence and source-code inspection recorded 2026-12-21 — see PA-08.**
- Sebastian Lague Particle Life: project specifics remain Unverified and
  excluded per PC-3 (2026-12-19); do not cite as evidence.
- Spore/WorldBox/Powder Game **numeric** claims beyond the Verified entries
  above (sales figures, exact release dates for ports, review scores).
- Couzin et al. 2005 full citation/DOI. **Superseded per PC-2 (2026-12-19):** Crossref verified *Nature* 433(7025):513–516, DOI 10.1038/nature03236 (not PNAS). The conceptual leaders-without-leaders claim remains Reported (subagent research) and is background only, not mechanic evidence.
- Any mobile-performance or agent-count figure (no benchmark exists yet).

## Session method note

Ten parallel research subagents (t01–t10) were deployed; t01/t03/t07/t09/t10
hit context limits and returned partials. web_search was unavailable
(HTTP 402), DuckDuckGo returned bot-challenge (202). Verification therefore
relied on direct fetches listed above; everything else is labelled Reported.
No claim in the four Task 002 documents depends on an Unverified item.
