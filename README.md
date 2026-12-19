# MOTIF

**Create systems. Experiment with possibilities. Discover outcomes you never explicitly designed.**

MOTIF is an open-source, browser-based interactive 3D experimental game platform built around experimentation, discovery, creativity, and replayability.

It is designed to let players create conditions, experiment with systems, and observe outcomes that emerge from interactions they did not explicitly script.

MOTIF is not intended to be a conventional browser arcade game.

## The Five Worlds

MOTIF is one platform introduced through five sequential worlds. Each world explores a different way of interacting with systems.

| Version | World | Focus | Status |
|---|---|---|---|
| 01 | **EMERGENCE** | Build conditions and observe autonomous interactions produce outcomes. | Active development target |
| 02 | **SPATIAL** | Unusual spatial relationships, geometric connections, and changing spatial continuity. | Planned |
| 03 | **ENVIRONMENT** | Indirect environmental control: manipulate conditions rather than individual objects. | Planned |
| 04 | **TOPOLOGY** | Dynamic topology and changing structural relationships. | Planned |
| 05 | **CONTROL** | Non-traditional approaches to control and interaction. | Planned |

The worlds will be introduced sequentially. Each subsequent world depends on the release of the preceding one. Unreleased worlds are intended to remain unavailable or marked as coming soon.

## World 01 — EMERGENCE

EMERGENCE is the only approved implementation target at this stage.

Its central idea is to let players assemble systems from simple components and behavioural rules, establish conditions, and observe the resulting autonomous interactions.

Research currently explores:
- Experimental systems built from simple components.
- Configurable interaction and behavioural rules.
- Outcomes that emerge from system interactions.
- Experimentation, discovery, and replayability.

The first-release shape discussed in the project roadmap is provisional, not an approved implementation specification. Research and design decisions must be reviewed before implementation begins.

## Technology

The approved application technology stack is deliberately constrained:

- HTML5
- React
- React Three Fiber
- Three.js

MOTIF is intended to run entirely in the browser, without requiring a desktop client installation.

Desktop and mobile browser compatibility are product objectives. Compatibility claims will require validation on actual browsers and devices.

The technology constraints are documented in [PROJECT.md](PROJECT.md). Alternative engines, frontend frameworks, backends, databases, cloud infrastructure, physics engines, and third-party game services are not approved by default.

## Development Status

**Current stage: research, project definition, and design preparation.**

The application implementation has not started. There is currently no playable build or published game.

The repository contains project documentation, research material, development-environment records, and agent tooling configuration.

The immediate priority is to review and synthesize the existing EMERGENCE research into an approved World 01 design/spec before beginning implementation.

## Project Documentation

| Document | Purpose |
|---|---|
| [PROJECT.md](PROJECT.md) | Project identity, philosophy, constraints, and authority |
| [ROADMAP.md](ROADMAP.md) | Sequential world release plan and development gates |
| [DECISIONS.md](DECISIONS.md) | Approved decisions, provisional assumptions, and unresolved questions |
| [ENVIRONMENT.md](ENVIRONMENT.md) | Verified development environment and setup notes |
| [STATE.md](STATE.md) | Current project state and working priorities |
| [HANDOVER.md](HANDOVER.md) | Session continuity and handover instructions |
| [AGENTS.md](AGENTS.md) | Instructions and constraints for coding agents |
| [research/emergence/](research/emergence/) | EMERGENCE research, prior-art register, concept evaluation, and sources |

## Development Principles

MOTIF follows a few important principles:

- Experimentation and discovery take priority over scripted outcomes.
- The five worlds are part of one coherent product.
- Future worlds do not begin implementation ahead of their release gates.
- Approved architectural and technology decisions must be respected.
- Provisional research findings must not silently become requirements.
- Product claims and compatibility claims must be supported by validation.

## Contributing

MOTIF is intended to be developed as an open-source project.

The project is currently in its research and design stage. Before proposing implementation changes, please review the project documentation and open an issue to discuss the proposed direction.

Contributions must respect the approved technology stack, sequential release plan, and documented project decisions.

## License

MOTIF is licensed under the [MIT License](LICENSE).

Application dependencies introduced in future releases will retain their respective licenses and required notices.

---

**MOTIF — Create systems. Discover outcomes.**
