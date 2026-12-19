## Release sequence and entry gates
- source: ROADMAP.md
- type: nfr
- content: Five releases, one world per version, released sequentially: 1 EMERGENCE (current); 2 SPATIAL (gate before starting: World 01 released); 3 ENVIRONMENT (gate: World 02 released); 4 TOPOLOGY (gate: World 03 released); 5 CONTROL (gate: World 04 released). Each version adds one world to the existing platform and keeps a coherent identity/navigation. Worlds 02–05 stay "coming soon" on the main screen until released. No world starts early — World 01 has priority until it passes its agreed design, implementation, testing, security and release gates.

## Design gate (applies to every world)
- source: ROADMAP.md
- type: nfr
- content: Mechanic survives prior-art/originality research (see PROJECT.md § Originality); scope small and understandable.

## Implementation gate (applies to every world)
- source: ROADMAP.md
- type: nfr
- content: Only the approved stack (HTML5/React/React Three Fiber/Three.js); no unauthorized dependencies.

## Testing gate (applies to every world)
- source: ROADMAP.md
- type: nfr
- content: Automated validation actually run; desktop and mobile browser compatibility checked on real devices/browsers before any compatibility claim.

## Security gate (applies to every world)
- source: ROADMAP.md
- type: nfr
- content: Dependency/supply-chain review, no secrets in repo, CSP/XSS/injection considered, minimal CI permissions. Security is continuous, not a final phase.

## Release gate (applies to every world)
- source: ROADMAP.md
- type: nfr
- content: Owner authorization; identifiable source commit; production deployment only from reviewed code (never from arbitrary unreviewed contributions); rollback path known.

## Delivery pipeline expectations (future, not yet built)
- source: ROADMAP.md
- type: nfr
- content: PR validation · automated builds · unit/integration tests · browser end-to-end tests · static analysis · dependency auditing · security scanning · artifact verification · main-branch protection · controlled production deployments · release tagging · rollback. Hosting/deployment infrastructure is chosen after real application requirements are known — a browser-only client needs no backend by default. Do not overengineer for hypothetical traffic; scale on measured usage (rendering performance, bundle size, CDN/hosting cost, privacy-conscious monitoring).
