# MOTIF — Project

> Authoritative product description. If another doc disagrees with this one on *what MOTIF is*, this one wins. Decisions and open questions live in [DECISIONS.md](DECISIONS.md); sequence and gates in [ROADMAP.md](ROADMAP.md).

## Identity

- **Name:** MOTIF (fixed; do not rename without explicit owner approval).
- **Category:** Browser-based interactive 3D experimental game platform.
- **Distribution:** Open source under the MIT License (see LICENSE).
- **Core philosophy:** *"Create systems. Experiment with possibilities. Discover outcomes you never explicitly designed."*
- Experimentation, discovery, creativity and replayability are the product. Approachable to ordinary players; interesting to developers, designers and technically curious contributors. **Not** a conventional browser arcade game.

## The five worlds (one product, introduced sequentially)

A main MOTIF screen presents five playable categories. Unreleased worlds may show as unavailable / coming soon.

| # | World | Subject | Status |
|---|-------|---------|--------|
| 01 | EMERGENCE | Emergent systems — build conditions, watch autonomous interactions produce outcomes | **Active — only approved implementation target** |
| 02 | SPATIAL | Unusual spatial relationships, geometric connections, changing spatial continuity | Research direction only; after World 01 |
| 03 | ENVIRONMENT | Indirect environmental control — manipulate conditions, not objects | Research direction only; after World 02 |
| 04 | TOPOLOGY | Dynamic topology — change connections, boundaries, structural relationships | Research direction only; after World 03 |
| 05 | CONTROL | Non-traditional control — control relationships, unusual motion/timing/orientation | Research direction only; after World 04 |

Worlds 02–05 are **not designed or implemented** until World 01 passes its gates (see ROADMAP.md). One cohesive platform, one repository — not five separate apps.

### World 01: Emergence (current focus)

Players construct systems from simple components + behavioural rules; components interact autonomously and may produce complex, surprising collective behaviour. *The player creates the conditions; the simulation produces the outcome.*

Two intended modes (design direction, not yet a spec):

- **Free Experiment (A)** — unrestricted sandbox: build, modify, run, pause, reset. No mandatory objectives.
- **Challenges (B)** — structured experimentation: stable formation, living population sustained for a duration, a target emergent pattern, self-sustaining system, recovery from disturbance.

Working hypothesis: **resilience, stability and recovery** are the distinguishing gameplay elements. This is unvalidated — illustrative mechanics, object types, parameters and sample challenges in briefings are **provisional**, not approved requirements.

Provisional first-release scope (proposal, not specification): one 3D environment; ~3 object types; small set of configurable interaction rules; real-time simulation; run/pause/reset; Free Experiment + a few challenges; a way to retain interesting discoveries. Keep the initial scope small and understandable.

## Approved technology stack (non-negotiable)

The application technology consists **exclusively** of:

1. HTML5
2. React
3. React Three Fiber
4. Three.js

Runs entirely in the browser; no desktop client install. Desktop and mobile browser compatibility are product objectives — compatibility claims require validation on real devices/browsers.

**Not approved / not to introduce silently:** Unity, Unreal, Godot, Babylon.js, Phaser, PlayCanvas, any other engine or frontend framework. No backend, database, cloud infrastructure, physics engine or third-party game service is currently approved. Build tooling (e.g. bundler choice) is a separate decision — it does not grant permission to change the application stack. Any additional technology requires a written proposal (reason, alternatives, security implications, operational cost) and explicit owner approval.

## Originality

Concept-level differentiation matters more than visuals/branding. Never claim a mechanic is unprecedented without evidence. Before approving a major mechanic: research existing browser/indie/game-jam/research/open-source implementations, identify overlaps, distinguish established mechanics from genuinely new combinations, document evidence and uncertainty. Prior-art leads include Artificial Life Lab and Tidepool. Do not blindly copy their mechanics.

## Open source

MOTIF is an open-source project licensed under the MIT License (see LICENSE). External contributions, bug reports, world improvements, performance/compatibility work, documentation and ideas are welcome. **Open source != unrestricted write access** - contributions are reviewed and validated.

Selecting the software license does not establish repository governance. Contribution guidelines, templates, branch protection, review requirements, CI, vulnerability reporting, release management and maintainer responsibilities remain future work requiring explicit owner approval.
## Authority

The project owner retains final authority over product direction, gameplay decisions, technology/architecture changes, major dependencies, security policy, deployments, releases and repository governance. Agents and contributors propose; the owner approves. GitHub authentication being connected is permission *capability*, not standing authorization — external/irreversible operations need explicit authorization per task.

## Working principles

Approved stack only · never build a future world early · no unnecessary abstractions/dependencies · preserve functioning systems · security in every significant decision · automated validation where practical · never hide failures or invent results · record decisions · proportion implementation to actual scope · escalate decisions needing approval · keep the contributor experience in mind.
