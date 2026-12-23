---
phase: "2"
slug: "platform-foundation-motif-shell"
# status lifecycle: draft (seeded by plan-phase) → validated (set by validate-phase §6)
status: validated
nyquist_compliant: true
wave_0_complete: true
created: "2026-12-23"
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.
> Reconstructed retroactively on 2026-12-23 (no prior `02-VALIDATION.md` existed) and re-run after remediation. Audited against the current working tree. Only tests and this document were added — no application source, `package.json`, `.planning/state.json`, or passing tests were modified by this audit, and nothing was committed.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Node 26 native test runner (`node --test`, native TypeScript stripping) + Playwright Test 1.66.0 (Chromium) |
| **Config file** | `playwright.config.ts` (`testDir: './tests'`, `testMatch: /\.spec\.ts$/`, projects `dev` → `127.0.0.1:5173` and `preview` → `127.0.0.1:4173`, `reuseExistingServer: false`); `package.json` scripts (`test:unit` runs `tests/simulation.test.ts tests/validation.test.ts`; `test:smoke` runs `npm run build && playwright test`); `tsconfig.json` (`tsc --noEmit`, only `src`, `types: ["vite/client"]`) |
| **Quick run command** | `npm.cmd run test:unit` (52 tests, ~0.2 s) |
| **Full suite command** | `npm.cmd run test:smoke` (build + 22 Playwright runs: `tests/smoke.spec.ts` 5×2 + `tests/validation.smoke.spec.ts` 6×2) |
| **Estimated runtime** | ~0.2 s quick unit/validation · ~55 s full suite (observed 50.5 s Playwright + 0.3 s build) |

**Commands actually executed in the final audit run (2026-12-23):**
- `npm.cmd run test:unit` → 31 simulation + 21 validation = **52 pass, 0 fail**
- `npm.cmd run test:smoke` → build (`tsc --noEmit && vite build`) exit 0, built in 305 ms; **22 Playwright tests passed, 0 failed** (50.5 s), across `preview` and `dev` projects for both spec files
- `npx.cmd playwright test tests/validation.smoke.spec.ts` → **12 passed, 0 failed** (11.6 s) — includes the previously failing 120-cap test in both dev and preview

---

## Sampling Rate

- **After every task commit:** `npm.cmd run test:unit`
- **After every plan wave:** `npm.cmd run typecheck && npm.cmd run test:smoke`
- **Before `/gsd-verify-work`:** Full suite must be green — **currently green**
- **Max feedback latency:** ~5 s quick · ~65 s full

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 2.1 | 02 | 1 | REQ-approved-stack, REQ-working-principles | T-02-06 / T-02-19 | Exactly 11 pinned packages in `package.json` + lockfile v3; approved runtime imports only; no network/storage/telemetry APIs; no PowerShell npm shims; no CI config | contract unit | `npm.cmd run test:unit` | ✅ | ✅ green (lockfile content verified; commit state pending — manual item) |
| 2.2 | 02 | 1 | REQ-five-worlds-sequential, REQ-product-identity | T-02-10 / — | Five worlds in order, only EMERGENCE active/interactive; 02–05 non-interactive Coming Soon (no links/buttons/tabindex/role=button); responsive 1/2/3-column grid; keyboard focus handoff main ↔ gameplay | integration | `npm.cmd run test:unit`; `npm.cmd run test:smoke` (validation AC4, smoke AC4/AC5 focus) | ✅ | ✅ green |
| 2.3 | 02 | 1 | REQ-world01-emergence, REQ-working-principles | T-02-03 / T-02-11 | Gameplay layout 2-column ≥1024px, single column <1024px; status `role=status` announces only actions (not per-tick); reduced-motion note + CSS transitions/animations off | integration | `npm.cmd run test:smoke` (validation layout/status, reduced motion) | ✅ | ✅ green |
| 2.4 | 02 | 1 | REQ-world01-emergence | T-02-16 | Deterministic fixed-tick engine, 3×3 directed matrix, three kinds, seek/flee/neutral force laws, reverse-pair independence, coincident fallback finite, reflective bounds, reset preserves matrix, metric null/finite | unit | `npm.cmd run test:unit` | ✅ | ✅ green (31 simulation + 21 validation) |
| 2.5 | 02 | 1 | REQ-world01-emergence | T-02-17 | R3F Canvas with non-colour shape encoding; WebGL failure renders fallback panel and disables Start/Pause/Place/Remove/Add 5 | integration | `npm.cmd run test:smoke` (smoke AC6, validation WebGL fallback) | ✅ | ✅ green (reduced-motion ring rotation/camera easing manual) |
| 2.6 | 02 | 1 | REQ-world01-emergence | T-02-08 | Semantic 3×3 table with scoped headers, 9 native selects + aria labels/options, in-place edits apply next tick, disabled while running, Reset preserves matrix, edited note | unit + integration | `npm.cmd run test:unit`; `npm.cmd run test:smoke` | ✅ | ✅ green |
| 2.7 | 02 | 1 | REQ-world01-emergence | T-02-14 | Start/Pause, Reset preserves configured matrix + population, Add 5 populates selected kind and is disabled when fewer than 5 slots remain, cap copy shown, population never exceeds 120 | integration | `npm.cmd run test:smoke` (validation Add 5/Reset + 120-cap test) | ✅ | ✅ green (cap test passes in dev + preview) |
| 2.8 | 02 | 1 | REQ-world01-emergence | T-02-16 | Default Chase/Flee preset 28 (14/8/6) deterministic, initially paused at tick 0, metric `data-testid="metric"` updates, AC2 literal 120-tick `mFlee > m0` | unit + integration | `npm.cmd run test:unit`; `npm.cmd run test:smoke` | ✅ | ✅ green |
| 2.9 | 02 | 1 | REQ-working-principles | T-02-03 / T-02-10 | Smoke AC1–AC6 on dev + preview; zero CSP violations, console errors, page errors | integration | `npm.cmd run test:smoke` (22/22 pass) | ✅ | ✅ green |
| 2.10 | 02 | 1 | REQ-security-assurance (Phase 4; baseline only) | T-02-01..T-02-05, T-02-10, T-02-11, T-02-18, T-02-20 | Prod CSP meta strict (no unsafe-inline/eval); dev CSP allows inline/ws/blob only in dev; frame-ancestors header + nosniff; zero violations; no network/storage APIs; no `innerHTML`/eval | unit + integration | `npm.cmd run test:unit`; `npm.cmd run test:smoke` | ✅ | ✅ green for Phase 2 baseline; full security assurance manual / Phase 4 |
| 2.11 | 02 | 1 | REQ-working-principles, REQ-product-identity | T-02-19 | README Windows-first setup (Node v26.14.0 LTS, npm 11.21.3, Chromium), all `npm.cmd` commands, no CI, prototype disclaimer; tagline + MIT LICENSE | contract unit | `npm.cmd run test:unit` | ✅ | ✅ green (offline clean install not re-run — manual) |
| 2.12 | 02 | 1 | REQ-approved-stack, REQ-working-principles | T-02-06 | `tsc --noEmit` clean without `@types/node`; production build succeeds; lockfile pins match; offline clean install recorded | command + unit | `npm.cmd run typecheck`; `npm.cmd run build`; `npm.cmd run test:unit` | ✅ | ✅ green (offline `ci` evidence in `02-ACCEPTANCE-AUDIT`; lockfile uncommitted — manual authority item) |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

**Remediation resolution (task 2.7 / T-02-14, verified 2026-12-23):** the previously escalated Add 5 cap defect is fixed in `src/emergence/EmergenceScreen.tsx`: `cannotAddFive = entities.length + 5 > MAX_ENTITIES` (line 254), `handleAddFive` returns when `cannotAddFive` (line 291), the Add 5 button is disabled on `webglFailed || cannotAddFive` (line 565), and the cap copy renders when `cannotAddFive` (line 571). The validation test "AC1: Add 5 respects the 120-entity population cap" now passes in both `dev` and `preview`: repeated Add 5 stops at **118 entities** (≤ 120), Add 5 disables, and the cap copy is visible. No assertion was weakened.

---

## Wave 0 Requirements

- [x] `tests/validation.test.ts` — Node native contract/behaviour tests (21 tests) for REQ-approved-stack, REQ-five-worlds-sequential, REQ-world01-emergence AC2 literal 120-tick evidence, Candidate A scope boundary, CSP plugin policies, README/identity.
- [x] `tests/validation.smoke.spec.ts` — Playwright tests (6 × dev/preview = 12 runs) for AC4 shell/interactivity/responsive columns, reduced motion, Add 5/Reset/matrix lock, layout/status live region, 120-cap boundary, WebGL fallback.
- [x] Existing `tests/simulation.test.ts` (31 passing) and `tests/smoke.spec.ts` (5 × dev/preview = 10 passing) left untouched.
- [x] `tests/validation.test.ts` wired into `npm.cmd run test:unit` (script runs both `tests/simulation.test.ts` and `tests/validation.test.ts`).
- [x] `playwright.config.ts` `testMatch: /\.spec\.ts$/` picks up `tests/validation.smoke.spec.ts` alongside `tests/smoke.spec.ts`.
- [x] No new dependency/framework install required (Node 26 native TS stripping + existing Playwright 1.66.0; no new packages).

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Pointer `Place` on floor + pick radius | REQ-world01-emergence | Click-to-world mapping depends on Three.js camera/raycast and GPU/SwiftShader projection; no stable DOM target for floor coordinates | Enter EMERGENCE, pick a kind, arm Place, click the floor; confirm entity count +1 of the chosen kind at the clicked location and tick stays paused. Also confirm Place disables at 120 entities with the cap copy. |
| Pointer `Remove` nearest entity | REQ-world01-emergence | Pick radius is evaluated against live moving entities in the canvas; brittle as a headless coordinate test | Enter EMERGENCE, arm Remove, click on/near an entity; confirm count −1, counts by kind update, and if at cap the cap copy clears. |
| Keyboard reticle movement + placement/Escape | REQ-world01-emergence | Reticle position is rendered over the canvas; arrow-key clamping and visual reticle are not DOM-observable | Focus the viewport, press arrow keys (reticle moves and clamps to bounds), Enter/Space applies armed tool, Home recentres, Escape disarms and returns focus to the Place/Remove group. |
| Empty-population overlay + separation `—` via UI | REQ-world01-emergence / UI-SPEC empty state | Requires removing all 28 default entities via pointer Remove (no automated zero-population path exposed) | Remove all entities; confirm "No entities. Choose a kind, then place entities in the view or use Add 5." overlay, Entities total 0, separation `—`, per-kind chips show 0, Add 5 repopulates. |
| Reduced motion: Neutral ring rotation off, camera easing instant, simulation still moves | REQ-world01-emergence / AC5 | CSS transition/note are asserted automatically; canvas ring self-rotation and camera easing are WebGL animation state not exposed to DOM assertions | Enable OS/browser reduced-motion, enter EMERGENCE, confirm static Neutral rings and no transition animation on controls; press Start and confirm entities still move. |
| Long-text wrapping at 320px | UI-SPEC backstop | Visual layout check | At 320px viewport width, confirm disclaimer/help wrap cleanly without horizontal overflow (`scrollWidth <= clientWidth`). |
| Camera framing / mobile corner clipping across tick range | AC1/AC5 | VERIFICATION notes up to 4/28 entities clipping at 375×800 over 3000 ticks; visual/geometry observation | At 375×800 and 1280×900, start simulation and sample entity framing over time; confirm no persistent clipping or empty canvas. |
| Real-device / real-browser compatibility | REQ-browser-delivery-compatibility (Phase 4) | Only headless Chromium is exercised; product objective requires real-device validation | Run the app on real desktop + mobile browsers (Chromium, Firefox, Safari/iOS, Android); verify WebGL2 path, touch interaction, reduced-motion and responsiveness. |
| Visual UI-SPEC conformance (palette, contrast, spacing, 44px targets, focus rings) | REQ-working-principles / AC5 | Tokens and one focus ring are asserted; full visual audit is the UI-SPEC checker sign-off | Perform visual review against `02-UI-SPEC.md` (colour roles/contrast, 44px targets, spacing, focus ring 2px+2px, type scale); complete UI-SPEC Checker Sign-Off. |
| Offline clean-state install `npm.cmd ci --offline --ignore-scripts` | AC3 / REQ-working-principles | Would replace `node_modules`; recorded in `02-ACCEPTANCE-AUDIT.md` (47 packages, 0 vulnerabilities) but not re-run in this audit | In a clean temp copy of `package.json` + `package-lock.json` with `%LOCALAPPDATA%\MOTIF\dep-cache` cache, run `npm.cmd ci --offline --ignore-scripts`; confirm exit 0 and no network access. |
| Commit `package.json` + `package-lock.json` (exact pins) | AC3 / DoD / REQ-working-principles | Governing rule: no commits without explicit owner authorization; files are currently untracked/uncommitted | Obtain explicit owner commit authorization; commit both files together and re-check `git status` clean; keep audit report noting prior uncommitted state. |
| Full `REQ-security-assurance` scope (supply-chain review, XSS/injection audit, secrets scan, minimal CI permissions) | REQ-security-assurance (mapped Phase 4) | Phase 2 `02-SECURITY.md` STRIDE register is verified for the prototype baseline, but the requirement's release-scope audit is Phase 4 work | Phase 4 audit: dependency/transitive review, no-secrets scan, XSS/injection review of user-influenced content, CI permissions review; report any unresolved area as partial/blocked, never complete. |

*Note: these residual items are visual, canvas-interaction, real-device (Phase 4) or Phase 4 security activities. Every Phase 2 requirement has passing automated verification; the manual items remain explicitly tracked and do not hide a failing or missing automated requirement.*

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references (new validation tests wired and auto-matched; manual items routed explicitly)
- [x] No watch-mode flags
- [x] Feedback latency < 60 s (full observed 50.5 s)
- [x] `nyquist_compliant: true` set in frontmatter — all 12 tasks green, all Phase 2 requirements have passing automated verification, zero missing/red automated gaps; 12 residual manual-only items explicitly documented

**Approval:** pending — automated validation complete and green (2026-12-23); owner sign-off and commit authorization pending (nothing committed).
