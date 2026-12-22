---
artifact: verification-corrections-2026-12-19
date: 2026-12-19
---

# Verification Corrections — 2026-12-19

> **Update (2026-12-21):** the 2026-12-19 corrections above/below remain the D-05 ledger. Subsequent partial owner-observed evidence and additional prior-art sources are recorded in `docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md` (PA-01..PA-12) and `HANDS-ON-REVIEW-LOG.md`: Tidepool T1–T4 were owner-observed (T2 initial configuration on default `tidepool` seed only; `MOTIF2026` attempt invalid; drift-counter internals not inspected; T4 local change does not prove non-propagation) and hunar4321 2D was owner-observed with source-code inspection (simulation demo, not a structured game; Random Rules/Symmetric Rules/Random Exploration not manually tested; separate 2026-12-19 3D log entry unsupported and not merged). **D-04 limitation exception is recorded as `Approved` in `OWNER-APPROVAL-RECORD.md` row 15 with owner initials `S_J_Y` and date 2026-12-21 (remaining hands-on tests NOT performed; not a completed hands-on review)**; D-05 owner decision is recorded as `Conditional` in `OWNER-APPROVAL-RECORD.md` row 14 with owner initials `S_J_Y` and date `2026-12-21`; the four conditions recorded there remain OPEN and are NOT completed by that decision (design remains PROPOSED — NOT APPROVED; D-17 open). New prior art added 2026-12-21: RenderQueue Particle Life (PA-09), ALIEN (PA-10), Rain World: Downpour (PA-11; official page fetch failed, Wikipedia page-level), The Powder Toy (PA-12). `validate-phase1.mjs` cited in earlier plans was never created; shell-based checks are recorded in `01-VALIDATION-REPORT.md`. **Later update (2026-12-21):** after the four conditions were fulfilled (PA-11 evidence reclassified `Reported`; evidence tiers harmonized; stale Couzin and PA-07 records corrected with history retained; three additional matrix repositories explicitly excluded pending documentation), the owner explicitly authorized promotion of D-05 from `Conditional` to `Approved`; `OWNER-APPROVAL-RECORD.md` row 14 now records `Approved` with owner initials `S_J_Y` and date `2026-12-21`. Approval does not mean PA-11 has primary-source verification, the excluded repositories were researched, D-03 is approved, research is globally exhaustive, or originality/feasibility is proven (design remains PROPOSED — NOT APPROVED; D-17 open).

## Correction ledger table

| ID | Original record | Corrected finding (verified 2026-12-19) | Evidence source | Required action | D-05 status |
|----|-----------------|------------------------------------------|-----------------|-----------------|-------------|
| PC-1 | EMERGENCE_RESEARCH.md:21-23; PRIOR_ART_REGISTER.md:13 cite DOI 10.1145/3681756.3697898 as "Particle Life (Shiung & Hou 2024)" origin | Shiung & Hou, "A Sentient Space Using Light Sensing with Particle Life", SIGGRAPH Asia 2024 Posters, pp. 1–2, published 2024-12-02 — a short application poster paper, not the origin/definition paper for the N×N attraction/repulsion model; full text not fetched | Crossref works API; Semantic Scholar paper API (abstract) | Correct attribution; cite only as application context | Corrected |
| PC-2 | RESEARCH_SOURCES.md:41-43 "guessed PNAS DOI ... 404" / Couzin citation unverified | Couzin, Krause, Franks, Levin, *Nature* 433(7025):513–516 (Feb 2005), DOI 10.1038/nature03236 (not PNAS) | Crossref works API | Record correct Nature citation/DOI; do not cite as PNAS | Corrected |
| PC-3 | PRIOR_ART_REGISTER.md:16 Lague "Reported only" | Unverified: no matching public repo located; GitHub API public-repo list for user `sebastianlague` returned empty on 2026-12-19 (observation, not proof of non-existence) | GitHub REST API observation | Mark Unverified; exclude from supporting evidence | Excluded |
| PC-4 | Earlier "browser game / live lab" description | Artificial Life Lab is Envirtech's *Second Life* virtual lab, page © 2011, Wayback capture 2016-10-10; not a browser game; live availability unconfirmed | Wayback Machine capture 2016-10-10 | Correct description; contextual reference only | Corrected |
| PC-5 | Tidepool prior-art entry with unspecified verification status | mchiver itch.io store listing verified at page level only (seeded determinism claim, `F` fork + drift counter, click/keys 1–7, word-as-seed, "A world is its URL", desktop mouse preferred, AI-assistance disclosure); behavioural claims NOT independently play-tested | https://mchiver.itch.io/tidepool fetched 2026-12-19 | Mark Verified store-page only; hands-on pending (D-04); do not claim tested behaviour | Verified |
| PC-6 | Powder Game timing / From Dust specifics cited as evidence | Powder Game poke-to-consequence timing unmeasured; From Dust specifics unconfirmed — not evidence | No primary measurement | Demote to non-evidence / Reported context only | Excluded |
| PC-7 | SimLife / Eco (game) / Niche | Remain Unverified leads; do not cite as evidence | No verified source fetched | Keep Unverified; do not cite as evidence | Excluded |
| PC-8 | PRIOR_ART_REGISTER.md:15 labels hunar4321 "(Unity) ... UNVERIFIED" | GitHub API: `hunar4321/particle-life`, MIT, created 2022-08-10, 3,386 stars / 345 forks, language HTML; 2D and 3D browser demos; four particle types fixed; TODO save/load; no evidence it is a Unity project | GitHub REST API; raw README | Update to Verified repo metadata; correct Unity label to MIT/HTML; still a simulation demo, not a structured game | Corrected |

## PC-1: Shiung & Hou DOI 10.1145/3681756.3697898

**D-05 status:** Corrected

**Original record:** EMERGENCE_RESEARCH.md:21-23; PRIOR_ART_REGISTER.md:13 cite DOI 10.1145/3681756.3697898 as "Particle Life (Shiung & Hou 2024)" origin

**Corrected finding:** Shiung & Hou, "A Sentient Space Using Light Sensing with Particle Life", SIGGRAPH Asia 2024 Posters, pp. 1–2, DOI 10.1145/3681756.3697898, published 2024-12-02. Abstract describes a lightweight real-time interactive projection system that utilizes Particle Life algorithms and grid computing to enable spatial awareness. **A short application paper, not the origin/definition paper for the N×N attraction/repulsion model.** Full text not fetched (dl.acm.org fetch failed; Semantic Scholar lists bronze PDF at ACM).

**Evidence fetched 2026-12-19:** Crossref works API (`api.crossref.org/works/10.1145/3681756.3697898`); Semantic Scholar paper API (`api.semanticscholar.org/graph/v1/paper/DOI:10.1145/3681756.3697898`). Crossref: title "A Sentient Space Using Light Sensing with Particle Life"; authors Pan-Pan Shiung, June-Hao Hou; container "SIGGRAPH Asia 2024 Posters"; pages 1–2; publisher ACM; published 2024-12-02. Semantic Scholar abstract: "lightweight real-time interactive projection system that utilizes Particle Life algorithms and grid computing to enable spatial awareness...".

**Action:** Correct attribution in research corpus; cite only as application context. Do not use as mechanistic support beyond its abstract. Verified metadata only; full content unread.

---

## PC-2: Couzin et al. 2005 citation correction

**D-05 status:** Corrected

**Original record:** RESEARCH_SOURCES.md:41-43 "guessed PNAS DOI ... 404" / Couzin full citation unverified

**Corrected finding:** Couzin, Krause, Franks, Levin, "Effective leadership and decision-making in animal groups on the move", *Nature* 433(7025):513–516 (Feb 2005), DOI 10.1038/nature03236.

**Evidence fetched 2026-12-19:** Crossref works API 10.1038/nature03236: "Effective leadership and decision-making in animal groups on the move", *Nature* 433, issue 7025, pp. 513–516 (Feb 2005); authors Iain D. Couzin, Jens Krause, Nigel R. Franks, Simon A. Levin; DOI 10.1038/nature03236.

**Action:** Record correct Nature citation/DOI. Do NOT cite as PNAS. Conceptual background (leaders-without-leaders); not a mechanic claim.

---

## PC-3: Sebastian Lague Particle Life project

**D-05 status:** Excluded

**Original record:** PRIOR_ART_REGISTER.md:16 Lague "Reported only"

**Corrected finding:** Unverified: no matching public repo located per D-05; GitHub API query of public repos for user `sebastianlague` returned an empty list on 2026-12-19 (observation, not proof of non-existence). Exclude from supporting evidence.

**Evidence fetched 2026-12-19:** GitHub REST API query user `sebastianlague` on 2026-12-19 returned empty list of public repos. Observation: no matching public repo located.

**Action:** Mark Unverified; exclude from supporting evidence until matching repo found.

---

## PC-4: Artificial Life Lab description

**D-05 status:** Corrected

**Earlier description risk:** Artificial Life Lab described as a "browser game / live lab"

**Corrected finding:** Artificial Life Lab is Envirtech's Second Life virtual lab ("You can find us in Second Life © Envirtech Island"), page © 2011, Wayback capture 2016-10-10; Virtual Triops with proximity sensors, neural network, genotype/breeding. Not a browser game; live availability unconfirmed.

**Evidence fetched 2026-12-19:** Wayback Machine capture 2016-10-10024824: "You can find us in Second Life © Envirtech Island"; page © 2011, Virtual Triops with proximity sensors, neural network, genotype/breeding. Not a browser game; live availability unconfirmed.

**Action:** Correct description. Keep as contextual reference only; not a browser game or evidence for MOTIF mechanics.

---

## PC-5: Tidepool prior-art entry

**D-05 status:** Verified (store page only; hands-on pending — limitation recorded)

**Earlier description:** Tidepool prior-art entry with unspecified verification status

**Corrected finding:** mchiver itch.io store listing: browser "living shore" (kelp, plankton, schooling fish, sculpins, crabs); store claims complete determinism by seed, `F` fork with one-cell change + drift counter, click/keys 1–7 to drop, word-as-seed, "A world is its URL"; desktop mouse preferred; AI-assisted code/text disclosure. **Behavioural claims NOT independently play-tested.**

**Evidence fetched 2026-12-19:** https://mchiver.itch.io/tidepool fetched 2026-12-19. Store page text recorded.

**Action:** Mark Verified store-page only; hands-on pending (D-04). Behavioural claims remain store-page level; not hands-on tested.

---

## PC-6: Powder Game timing / From Dust specifics

**D-05 status:** Excluded

**Earlier risk:** Powder Game poke-to-consequence timing and From Dust specifics cited as evidence

**Corrected finding:** Powder Game poke-to-consequence timing unmeasured; From Dust specifics unconfirmed — not evidence.

**Evidence fetched 2026-12-19:** D-05; prior-art register

**Action:** Demote to non-evidence / Reported context only. Not usable as mechanistic support.

---

## PC-7: SimLife / Eco / Niche

**D-05 status:** Excluded

**Original record:** SimLife / Eco (game) / Niche

**Corrected finding:** Remain Unverified leads; do not cite as evidence.

**Evidence fetched 2026-12-19:** D-05

**Action:** Keep Unverified. Do not cite as evidence for MOTIF World 01 mechanics.

---

## PC-8: hunar4321 label correction

**D-05 status:** Corrected

**Earlier label:** hunar4321 "(Unity) ... stars/licence UNVERIFIED"

**Corrected finding:** GitHub API: `hunar4321/particle-life`, MIT, created 2022-08-10T07:28:09Z, 3,386 stars / 345 forks on 2026-12-19, language HTML; README lists 2D and 3D browser demos, C++/JavaScript/Python sources, says inspired by Jeffrey Ventrella's Clusters, notes four particle types fixed, TODO save/load. **No evidence it is a Unity project** — correct that label.

**Evidence fetched 2026-12-19:** GitHub REST API `api.github.com/repos/hunar4321/particle-life` and raw README (`raw.githubusercontent.com/hunar4321/particle-life/main/README.md`): MIT; created 2022-08-10T07:28:09Z; pushed_at 2024-08-29; 3,386 stars, 345 forks (2026-12-19); language HTML; README lists 2D demo and 3D demo; "simulate primitive Artificial Life using simple rules of attraction or repulsion among atom-like particles"; inspired by Jeffrey Ventrella's Clusters; says "currently it is fixed to four particle types" in TODOs; TODO add ability to save/load parameters.

**Action:** Update entry to Verified task metadata; still a simulation demo, not a structured game. Correct the Unity label to MIT/HTML.

---
**Verification date:** 2026-12-19
**Source:** Primary metadata fetched via Crossref works API, Semantic Scholar paper API, GitHub REST API, Wayback Machine
**Note:** Web search unavailable (HTTP 402 observed via the web-search tool this session). Absence of web-search hits is not evidence of absence.

---

> **2026-12-22 current-state note:** D-17 was recorded APPROVED 2026-12-21 by written authorization and administratively closed 2026-12-22 via the owner-accepted delegated technical review. D-05 approval and its recorded limitations stand. No evidence tier changed and no new research was performed: PA-11 remains `Reported`, and the three excluded repositories (HackerPoet/Particle-Life, fnky/particle-life and tom-mohr/particle-life-app) remain undocumented. Earlier dated update notes above are preserved as history.
