# Phase 2: Platform Foundation & MOTIF Shell — Context

**Outcome (owner-revised 2026-12-22):** Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype
**Gathered:** 2026-12-22
**Status:** Phase 2 planning authorized and completed (2026-12-22). Execution requires explicit owner authorization; no scaffolding has begun.

<domain>
## Phase Boundary

Phase 2 (outcome revised 2026-12-22 by the owner) delivers **Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype**: a browser-only MOTIF platform foundation and DOM-first five-world shell on the exclusive approved stack (HTML5 + React + React Three Fiber + Three.js), with World 01 EMERGENCE as the only active world and Worlds 02–05 visible and non-interactive as Coming Soon, plus a small but genuinely playable first EMERGENCE prototype rendered through React Three Fiber / Three.js.

The prototype is a playable foundation, not the finished game. The minimum user experience is:

1. Open MOTIF locally in a browser.
2. See the five-world selection screen.
3. Enter EMERGENCE.
4. Arrive at a working interactive simulation with a usable default experiment.
5. Configure at least a small set of entity kinds and their behavioural relationships, using the approved design direction.
6. Populate or modify the experiment.
7. Start, pause and reset the simulation.
8. Observe entities behaving according to the configured rules.
9. Change a rule and run the experiment again to observe a different result.

The default experiment must be ready to run without requiring the user to build everything from scratch. A static scene, animated background, decorative controls or placeholder screen do not qualify as playable.

Scope boundary for this first slice: one functional EMERGENCE sandbox, one coherent simulation model, a manageable number of entity kinds, and the basic experiment loop — configure → populate → simulate → observe → modify → repeat — with basic deterministic behaviour under the same build, seed and inputs where required by the approved replay requirements (Phase 1 D-12).

Out of scope for this prototype: full Challenges mode, sophisticated progression, multiplayer, accounts, online features, cloud storage, advanced persistence, the proposed `Need` relationship state, additional kinds or matrix expansion, and Worlds 02–05 functionality. Do not claim the prototype is production-ready, scientifically validated, fully balanced or complete.

**Authority:** These are owner decisions from the Phase 2 discussion on 2026-12-22. Planning and implementation remain unauthorized until the owner explicitly authorizes them; no scaffolding has begun. Root `PROJECT.md`, `DECISIONS.md` (narrowly updated 2026-12-22 under explicit owner authorization for D11/D12), `ROADMAP.md` and `AGENTS.md` remain authoritative; Worlds 02–05 remain research directions only.

</domain>

<decisions>
## Implementation Decisions

### Build tooling & language
- **D-01:** Approve **Vite 8.4.4 + TypeScript 7.0.2** using the exact verified versions in `ENVIRONMENT.md`: React 19.3.1, React-DOM 19.3.1, Three.js 0.187.0, React Three Fiber 9.8.2, Vite 8.4.4, @vitejs/plugin-react 6.3.1, TypeScript 7.0.2, @types/react 19.3.4, @types/react-dom 19.3.0, @types/three 0.187.0, Playwright Test 1.66.0. Commit the package lockfile; provide working `dev`, `build` and `preview` scripts; document the Windows workflow using `npm.cmd` and `npx.cmd`; preserve offline installation capability (`npm.cmd ci --offline --ignore-scripts`); do not add ESLint, Vitest, routing libraries or other dependencies without a concrete need and written justification. Build tooling does not change the approved application stack (D2). — **Reversibility:** costly — changing the build toolchain or language after source, configuration, scripts, lockfile and contributor workflow exist would touch all application code and configuration. The owner also authorized a narrowly scoped update to root `DECISIONS.md` to record this build-tooling decision and the revised Phase 2 outcome (recorded as D11/D12 there); no unrelated changes to protected root authority documents.

### Shell form & World 01 entry
- **D-02:** Use a **DOM-first semantic shell with a functional R3F/Three.js World 01 experience**. The main screen presents all five worlds; EMERGENCE is the only active world; Worlds 02–05 are visible but non-interactive and marked Coming Soon. Use accessible semantic DOM for navigation, controls and status. Use R3F/Three.js for the actual World 01 interactive environment, not merely decorative background graphics. Selecting EMERGENCE must open the real playable prototype, not a placeholder saying gameplay arrives later. Keep the shell simple; do not turn the world-selection screen itself into an unnecessary 3D navigation experiment. — **Reversibility:** costly — changing the shell form later would touch navigation, accessibility structure, tests and the transition into the World 01 experience.

### Foundation scope & guardrails
- **D-03:** Phase 2 includes the foundation-with-guardrails scope extended to support a playable prototype: application scaffold and build configuration; a working MOTIF shell; a minimal, appropriate CSP/security baseline validated against the development and production-preview builds; a contributor/development setup section in README; no CI in this phase; no unnecessary additional dependencies. No secrets are committed.
- **D-04:** Include **one automated Playwright smoke test** (using the already-pinned Playwright Test 1.66.0). It must do more than confirm the homepage loads: it must verify that a user can enter EMERGENCE, interact with the prototype, and observe a working result.

### UX & visual direction
- **D-05:** Be **responsive and accessible from day one**: desktop and mobile layouts, semantic HTML, keyboard navigation, reduced-motion preferences, and status indicators that do not rely on colour alone.
- **D-06:** Adopt a **restrained experimental laboratory / instrument** visual direction: dark, calm and technical; curious and experimental rather than playful or childish; visually clear with strong hierarchy and restrained accent colours; focused on the simulation and its behaviour, not decorative UI. Do not lock every visual detail now; produce a compact UI specification for the main screen and the EMERGENCE gameplay screen using this direction. — **Reversibility:** costly — changing visual direction after the shell and gameplay UI are built would rework design tokens, components and copy.

### Mandatory scope correction: playable first EMERGENCE prototype
- **D-07:** Revise the Phase 2 outcome to **Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype**. Phase 2 must deliver a small but genuinely playable vertical slice meeting the minimum user experience in the phase boundary above: ready-to-run default experiment; configure entity kinds and behavioural relationships using the approved Candidate A direction; populate/modify; start/pause/reset; observe rule-driven behaviour; change a rule and rerun to observe a different result. The simulation must be an actual working simulation rendered through the approved R3F/Three.js stack; a static scene, animated background, decorative controls or placeholder screen do not qualify.
- **D-08:** Keep the first slice deliberately small: one functional EMERGENCE sandbox, one coherent simulation model, a manageable number of entity kinds, the basic configure → populate → simulate → observe → modify → repeat loop, and basic deterministic behaviour under the same build, seed and inputs where required by the approved replay requirements (Phase 1 D-12). Do not add a full Challenges mode, sophisticated progression, multiplayer, accounts, online features, cloud storage, advanced persistence or Worlds 02–05 functionality. Do not claim the prototype is production-ready, scientifically validated, fully balanced or complete.

### Prototype mechanics: Candidate A semantics (owner-approved 2026-12-22)
- **D-09:** Adopt the recommended model:
  - **Three kinds:** Seeking, Fleeing, Neutral.
  - **Three relationship states:** Seek, Flee, Neutral.
  - **Directed, asymmetric 3×3 matrix with all nine cells editable.** Rows represent the acting kind; columns represent the target kind. Reverse pairs are independent (e.g. Seeking→Fleeing = Seek while Fleeing→Seeking = Flee gives chase/flee dynamics).
  - **The matrix is authoritative for interaction behaviour.** Kind names and visual encodings identify entity types; they must not hardcode their behaviour. The names reflect default roles in the default experiment, but any cell is editable.
  - **Diagonal cells** govern interactions between distinct entities of the same kind (e.g. Seeking→Seeking = Seek gives cohesion; Fleeing→Fleeing = Flee gives dispersion).
  - **Self-interaction is always excluded:** an entity never responds to itself.
  - **Seek** means attraction toward nearby entities of the target kind.
  - **Flee** means repulsion away from nearby entities of the target kind.
  - **Neutral** means zero interaction contribution. It does not mean the entity itself is stationary or inactive.
  - Every kind must use redundant non-colour shape/motion/texture cues; colour alone never conveys identity (Phase 1 D-08).
  — **Reversibility:** costly — matrix semantics define the simulation model, authoring surface, deterministic replay representation and tests; changing them later would require reworking all of them.
- **D-10:** Implementation clarifications for the prototype:
  1. Evaluate ordered entity pairs independently; A→B and B→A use their respective matrix cells and can produce different behaviours.
  2. Use the same simulation neighbourhood concept for Seek and Flee. The exact radius, force law, strength and numerical parameters remain implementation choices, not locked design thresholds.
  3. Apply simulation updates consistently per tick rather than allowing entity iteration order to arbitrarily influence results.
  4. Handle coincident but distinct entities deterministically and safely, without NaN or unstable behaviour.
  5. The default experiment must demonstrate at least one meaningful asymmetric relationship, preferably with opposing Seek/Flee responses. It must be populated and immediately runnable.
  6. Changing a matrix cell must produce an observable behavioural difference when the experiment is rerun.
- **D-11:** Prototype mechanics scope boundary: do not introduce the proposed fourth relationship state `Need` into this prototype; do not expand the matrix or add more kinds; preserve the approved Candidate A direction. Keep unresolved numerical parameters open for implementation and subsequent experimentation.

### Process and authority
- **D-12 [informational]:** This context discussion is complete, but scaffolding and implementation must not begin merely because context is complete. The updated Phase 2 scope and mechanics decisions are returned to the owner for review before execution is authorized; `/gsd-plan-phase 2` and any scaffolding/implementation require explicit owner authorization.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Authoritative root documents (repository-root authority; do not override)
- `PROJECT.md` — product identity, five worlds, approved stack, working principles, constraints.
- `DECISIONS.md` — approved D1–D12; D11 build-tooling approval and D12 revised Phase 2 outcome (narrowly updated 2026-12-22 under explicit owner authorization); remaining unresolved items (hosting/deployment, CI policy, governance).
- `ROADMAP.md` — release sequence and gates (design, implementation, testing, security, release); implementation begins only after explicit assignment.
- `AGENTS.md` — working rules, authority, scope, security and honest-reporting constraints.
- `ENVIRONMENT.md` — verified local toolchain baseline and exact pins, browser-test setup, offline-install procedure; build tooling approval (D-01) reuses this baseline rather than re-auditing it; PowerShell requires `npm.cmd` / `npx.cmd`.

### GSD planning documents
- `.planning/PROJECT.md` — operational project context, key decisions and current next step.
- `.planning/REQUIREMENTS.md` — v1 requirements (`REQ-product-identity`, `REQ-five-worlds-sequential`, `REQ-approved-stack`, `REQ-working-principles`, and `REQ-world01-emergence` first playable slice) and out-of-scope constraints.
- `.planning/ROADMAP.md` — Phase 2 revised outcome/goal/success criteria and Phase 3 dependency boundary.
- `.planning/STATE.md` — operational GSD state only; root docs remain authoritative.

### Phase 1 approved design baseline and prior context
- `docs/world-01-emergence/DESIGN-SPEC.md` — owner-approved World 01 design baseline; §5.2 Candidate A kinds, §5.3 relationship-matrix/placement contracts, §5.4/§6 simulation and replay contract, §11 redundant non-colour encoding, §12 acceptance criteria, §15.4 deferred details. Phase 2 prototype implements only the small first playable slice described in this context; deferred numeric thresholds remain `TBD - owner approval required`.
- `docs/world-01-emergence/ACCEPTANCE-GATES.md` — implementation, testing, security and release gates.
- `docs/world-01-emergence/OWNER-APPROVAL-RECORD.md` — owner approval ledger and authorization register (Phase 1 closeout authorization is limited to Phase 1; Phase 2 requires separate explicit authorization).
- `.planning/phases/01-world-01-design-originality-approval/01-CONTEXT.md` — Phase 1 discussion decisions, especially D-08 (kinds/non-colour cues), D-09 (matrix authoring core), D-12 (same-build determinism scope), D-13/D-14 (local-only privacy boundary), D-15 (world ownership), D-16 (measurable acceptance criteria, no invented thresholds).

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- No application source code exists — greenfield: no `package.json`, `package-lock.json`, `node_modules`, `src/`, config or playable build. There are no reusable application components, hooks, utilities, styling patterns or routing to build on.
- External verified-environment artifacts documented in `ENVIRONMENT.md` (outside the repo) are reusable inputs, not repo code: pinned manifest pair at `%LOCALAPPDATA%\MOTIF\dep-cache`, npm cache, Playwright browser builds, and the static WebGL2 smoke page.
- Phase 1 contains a dependency-free Node ESM documentation validator/test pair under `.planning/phases/01-world-01-design-originality-approval/checks/` — precedent only, not application code or a mandated harness for Phase 2.

### Established Patterns
- Root authority documents govern; `.planning/` is operational and must not override root decisions.
- Enforced privacy/security posture (Phase 1 D-14, root D8): browser-local only, no telemetry/analytics, cookies, accounts, third-party services or secrets.
- World-ownership discipline (Phase 1 D-15): only World 01 mechanics ship; Worlds 02–05 stay out.
- Honest reporting (root D7): never claim unrun tests, unverified builds or incomplete audits as passed; mark `TBD - owner approval required` where numeric thresholds have no evidence.
- Environment notes: Windows PowerShell blocks `npm.ps1` → use `npm.cmd` / `npx.cmd`; dependencies installed with `--ignore-scripts` in the verified baseline; lockfile committed.

### Integration Points
- Phase 2 shell is the entry point to the EMERGENCE prototype; the prototype is a deliberate subset of the Phase 1 approved design (Free Experiment sandbox — configure kinds/matrix, populate/modify, run/pause/reset, observe) and a foundation for the full Phase 3 World 01 build.
- Phase 4 validation/security consumes the Phase 2 CSP/security baseline, accessibility baseline and Playwright smoke test; compatibility claims still require real-device/browser validation in Phase 4.
- Phase 5 release consumes the built static browser app later; no hosting/deployment is decided in Phase 2.

</code_context>

<specifics>
## Specific Ideas

- **Pinned dependency baseline (`ENVIRONMENT.md`):** Node v26.14.0 LTS, npm 11.21.3, React 19.3.1, React-DOM 19.3.1, Three.js 0.187.0, React Three Fiber 9.8.2, TypeScript 7.0.2, @types/react 19.3.4, @types/react-dom 19.3.0, @types/three 0.187.0, Vite 8.4.4, @vitejs/plugin-react 6.3.1, Playwright Test 1.66.0. Offline install verified with `npm.cmd ci --offline --ignore-scripts`; Playwright browsers already downloaded (Chromium/Firefox/WebKit); use `npm.cmd` / `npx.cmd`.
- **Scripts required:** working `dev`, `build`, `preview` scripts; committed `package-lock.json`; Contributor/development setup section in `README.md` including Windows `npm.cmd`/`npx.cmd` workflow.
- **CSP/security baseline:** minimal appropriate policy validated against both development and production-preview builds; no secrets; browser-local only with no telemetry, cookies, accounts or third-party services (Phase 1 D-14).
- **Playwright smoke test goal:** exercise a real path — enter EMERGENCE from the five-world screen, interact with the prototype (e.g. start/pause/reset or edit a rule), and observe a working result. It must not be only a homepage-load check.
- **Default experiment requirements:** populated and immediately runnable; demonstrates at least one meaningful asymmetric relationship, preferably opposing Seek/Flee responses; all three kinds present; exact preset/population details are a UI-spec/implementation choice. Changing a matrix cell must yield an observable behavioural difference on rerun.
- **Mechanics terminology:** kinds = Seeking, Fleeing, Neutral; relationship states = Seek, Flee, Neutral; matrix rows = acting kind, columns = target kind; all nine cells editable including diagonal; ordered pairs evaluated independently; self-interaction excluded; coincident distinct entities handled deterministically and safely; updates consistent per tick (no arbitrary iteration-order dependence).
- **Open numerical parameters (not locked thresholds):** interaction radius/neighbourhood definition, force law, strength, fixed timestep/integration, PRNG/seeding algorithm, snapshot/replay mechanism, default seed/population. Research/planning must propose them; they remain implementation/experimental choices, and all four DESIGN-SPEC §12.2 thresholds remain `TBD - owner approval required`.
- **Compact UI specification required:** main screen and EMERGENCE gameplay screen, using the restrained experimental laboratory/instrument direction; not every visual detail is locked now.
- **Root-document authorization:** only `DECISIONS.md` may be updated (owner-authorized narrow scope: record build tooling and revised Phase 2 outcome). Do not modify root `PROJECT.md`, `ROADMAP.md` or `AGENTS.md`. Phase 1 design package/approval records remain untouched; do not reopen approved decisions.

</specifics>

<deferred>
## Deferred Ideas

- **Full Challenges mode and sophisticated progression:** explicitly deferred; Phase 2 is Free Experiment sandbox slice only (Phase 1 D-02/D-06 define the later challenge direction).
- **Advanced persistence / storage implementation:** storage mechanism and save/discovery retention remain deferred (Phase 1 D-13); Phase 2 excludes advanced persistence. Basic deterministic behaviour under same build/seed/inputs where required by D-12 is in scope.
- **Multiplayer, accounts, online features, cloud storage, telemetry/analytics, cookies, third-party services:** out of scope (Phase 1 D-14; root D3).
- **Worlds 02–05 mechanics/design/functionality:** research directions only; out of scope until World 01 passes all gates (root D4; Phase 1 D-15).
- **`Need` relationship state, additional kinds, matrix expansion, additional rule families:** not introduced in this prototype; preserve approved Candidate A direction.
- **Numeric thresholds and calibration:** all four DESIGN-SPEC §12.2 thresholds and §15.6 parameters remain `TBD - owner approval required`; prototype parameters are open implementation choices, not approved thresholds.
- **CI/CD, hosting/deployment target and pipeline, repository governance** (branch protection, review requirements, contribution templates, release management): require separate explicit owner approval; CI is explicitly excluded from Phase 2.
- **Experiment sharing/export:** excluded from World 01 first release (Phase 1 D-10); requires separate approval and privacy/security review.
- **Detailed visual polish beyond the compact UI specification:** direction fixed, details deferred to UI-spec/planning.
- **Full World 01 implementation of the approved DESIGN-SPEC:** Phase 3, built on the Phase 2 first playable prototype.

</deferred>

---

*Phase: 2-Platform Foundation & MOTIF Shell (outcome revised: Platform Foundation, MOTIF Shell & First Playable EMERGENCE Prototype)*
*Context gathered: 2026-12-22*
