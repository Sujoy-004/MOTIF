# MOTIF — Roadmap

> Release sequence and gates. Product identity/constraints: [PROJECT.md](PROJECT.md). Decisions/open questions: [DECISIONS.md](DECISIONS.md).

## Release sequence

| Version | World | Subject | Gate before starting |
|---------|-------|---------|----------------------|
| 1 | EMERGENCE | Emergent systems | — (current) |
| 2 | SPATIAL | Unusual spatial relationships | World 01 released |
| 3 | ENVIRONMENT | Indirect environmental control | World 02 released |
| 4 | TOPOLOGY | Dynamic topology | World 03 released |
| 5 | CONTROL | Non-traditional control | World 04 released |

Each version adds one world to the existing platform and keeps a coherent identity/navigation. Worlds 02–05 stay "coming soon" on the main screen until released. No world starts early, however tempting — World 01 has priority until it passes its agreed **design, implementation, testing, security and release gates**.

## Current phase

- **Completed:** Phase 0 context establishment, verified environment preparation, and Task 002 Emergence prior-art research. Research artifacts are maintained in `research/emergence/`.
- **Current:** Review and synthesize the research into an approved World 01 design/spec.
- **Provisional research direction:** C5 Keystone Cascade Designer combined with C2 Perturbation Engineer. This is a recommendation, not an approved design or implementation requirement.
- **Next (requires explicit owner approval):** Finalize the World 01 design/spec and acceptance gates. Implementation begins only after explicit assignment.
## World 01 first-release shape (provisional proposal, not a spec)

One 3D experimental environment · ~3 object types · small set of configurable interaction rules · real-time simulation · run/pause/reset · Free Experiment mode + a small set of structured challenges · mechanism for retaining discoveries. Illustrative challenges: stable formation, sustained living population, target emergent pattern, self-sustaining system, recovery from disturbance. Resilience/stability/recovery as the distinguishing theme is a hypothesis to validate, not an approved requirement.

## Gates (apply to every world)

1. **Design gate** — mechanic survives prior-art/originality research (see PROJECT.md § Originality); scope small and understandable.
2. **Implementation gate** — only the approved stack (HTML5/React/React Three Fiber/Three.js); no unauthorized dependencies.
3. **Testing gate** — automated validation actually run; desktop *and* mobile browser compatibility checked on real devices/browsers before any compatibility claim.
4. **Security gate** — dependency/supply-chain review, no secrets in repo, CSP/XSS/injection considered, minimal CI permissions. Security is continuous, not a final phase.
5. **Release gate** — owner authorization; identifiable source commit; production deployment only from reviewed code (never from arbitrary unreviewed contributions); rollback path known.

## Pipeline expectations (future, not yet built)

PR validation · automated builds · unit/integration tests · browser end-to-end tests · static analysis · dependency auditing · security scanning · artifact verification · main-branch protection · controlled production deployments · release tagging · rollback. Hosting/deployment infrastructure is chosen after real application requirements are known — a browser-only client needs no backend by default. Do not overengineer for hypothetical traffic; scale on measured usage (rendering performance, bundle size, CDN/hosting cost, privacy-conscious monitoring).
