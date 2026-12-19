## REQ-product-identity
- source: PROJECT.md
- description: MOTIF is a browser-based interactive 3D experimental game platform. Core philosophy: "Create systems. Experiment with possibilities. Discover outcomes you never explicitly designed." Experimentation, discovery, creativity and replayability are the product. Approachable to ordinary players; interesting to developers, designers and technically curious contributors; not a conventional browser arcade game. Distribution is open source under the MIT License (see LICENSE).
- acceptance: absent — no acceptance criteria stated in source
- scope: product identity and vision

## REQ-five-worlds-sequential
- source: PROJECT.md
- description: One cohesive platform and repository (not five separate apps) presents five playable world categories on a main MOTIF screen: 01 EMERGENCE (active — the only approved implementation target), 02 SPATIAL, 03 ENVIRONMENT, 04 TOPOLOGY, 05 CONTROL. Unreleased worlds may show as unavailable / coming soon. Worlds 02–05 are research directions only and are not designed or implemented until World 01 passes its gates.
- acceptance: Worlds 02–05 are not designed or implemented until World 01 passes its gates; unreleased worlds may show as unavailable / coming soon on the main screen.
- scope: product scope, five-world release sequence

## REQ-world01-emergence
- source: PROJECT.md
- description: World 01 EMERGENCE: players construct systems from simple components and behavioural rules; components interact autonomously and may produce complex, surprising collective behaviour. "The player creates the conditions; the simulation produces the outcome."
- acceptance: absent — no acceptance criteria stated in source
- scope: World 01 Emergence

## REQ-approved-stack
- source: PROJECT.md
- description: The application technology consists exclusively of HTML5, React, React Three Fiber and Three.js. Not approved / not to introduce silently: Unity, Unreal, Godot, Babylon.js, Phaser, PlayCanvas, any other engine or frontend framework, backend, database, cloud infrastructure, physics engine, or third-party game service. Build tooling is a separate decision and does not grant permission to change the application stack. Any additional technology requires a written proposal (reason, alternatives, security implications, operational cost) and explicit owner approval.
- acceptance: Any additional technology has a written proposal covering reason, alternatives, security implications and operational cost plus explicit owner approval; unapproved engines, frameworks, backends, databases, cloud infrastructure, physics engines and third-party services are excluded.
- scope: approved technology stack

## REQ-browser-delivery-compatibility
- source: PROJECT.md
- description: Runs entirely in the browser; no desktop client install. Desktop and mobile browser compatibility are product objectives.
- acceptance: Compatibility claims require validation on real devices/browsers.
- scope: delivery model and browser compatibility

## REQ-originality-prior-art
- source: PROJECT.md
- description: Concept-level differentiation matters more than visuals/branding. Never claim a mechanic is unprecedented without evidence. Before approving a major mechanic: research existing browser/indie/game-jam/research/open-source implementations, identify overlaps, distinguish established mechanics from genuinely new combinations, document evidence and uncertainty. Prior-art leads include Artificial Life Lab and Tidepool; do not blindly copy their mechanics.
- acceptance: A major mechanic is approved only after prior-art research documents existing implementations, overlaps, evidence and uncertainty.
- scope: originality and prior-art process

## REQ-open-source-contributions
- source: PROJECT.md
- description: External contributions, bug reports, world improvements, performance/compatibility work, documentation and ideas are welcome. Open source != unrestricted write access — contributions are reviewed and validated. Selecting the software license does not establish repository governance; contribution guidelines, templates, branch protection, review requirements, CI, vulnerability reporting, release management and maintainer responsibilities remain future work requiring explicit owner approval.
- acceptance: Contributions are reviewed and validated (no unrestricted write access); governance items require explicit owner approval.
- scope: open-source participation and governance

## REQ-owner-authority
- source: PROJECT.md
- description: The project owner retains final authority over product direction, gameplay decisions, technology/architecture changes, major dependencies, security policy, deployments, releases and repository governance. Agents and contributors propose; the owner approves. Connected GitHub authentication is permission capability, not standing authorization — external/irreversible operations need explicit authorization per task.
- acceptance: External/irreversible operations need explicit authorization per task; agents and contributors propose, the owner approves.
- scope: authority and authorization

## REQ-working-principles
- source: PROJECT.md
- description: Working principles: approved stack only; never build a future world early; no unnecessary abstractions/dependencies; preserve functioning systems; security in every significant decision; automated validation where practical; never hide failures or invent results; record decisions; proportion implementation to actual scope; escalate decisions needing approval; keep the contributor experience in mind.
- acceptance: absent — no acceptance criteria stated in source
- scope: engineering working principles

## REQ-security-assurance
- source: ROADMAP.md (security gate), DECISIONS.md (D8)
- description: Security is continuous, not a final phase. Within the release scope: dependency and supply-chain review; no secrets committed to the repository or its configuration; Content-Security-Policy (CSP) considered and applied for the deployed browser client; XSS/injection risk assessed for user-influenced or persisted content; minimal CI/GitHub permissions for any automation.
- acceptance: Security-gate evidence exists for the release scope covering dependency/supply-chain review, no committed secrets, CSP and XSS/injection considerations, and minimal CI permissions; unresolved or unaudited areas are reported as partial, blocked, not started or requires approval (D7); mapped to Phase 4.
- scope: security assurance
