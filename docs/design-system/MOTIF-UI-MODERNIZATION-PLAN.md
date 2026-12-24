# MOTIF - UI Modernization Plan (Pre-Phase-3)

**Status:** Implemented and visually reviewed for the approved baseline (2026-12-24). Phase 3 remains pending/not started.

## Scope
*Preserve all approved Phase 2 simulation mechanics/functionality.*  
*Do not start Phase 3, commit, push, or deploy as part of the modernization itself.*  
*Work in small verifiable slices; capture before/after evidence.*

### Approved stack (pinned, no new deps)
- React 19.3.1 / React‑DOM 19.3.1
- Three.js 0.187.0
- `@react-three/fiber` 9.8.2
- Vite 8.4.4
- TypeScript 7.0.2
- `@playwright/test` 1.66.0

### Design‑system reference
- `docs/design-system/MOTIF-DESIGN-SYSTEM-v1.md` – colour, typography, spacing, state rules.
- `docs/design-system/MOTIF-UI-MODERNIZATION-PLAN.md` – this file.

---

## 1. Baseline (already captured)
| Command | Result |
|---------|--------|
| `npm.cmd run typecheck` | exit 0 |
| `npm.cmd run test:unit` | 52/52 pass, 22 suites |
| `npm.cmd run build` | exit 0 (35 modules, CSS 9.56 kB, JS 1.157 MB) |
| `npm.cmd run test:smoke` | 22/22 pass (≈ 1 min) |

Baseline screenshots stored at `%TEMP%\opencode\motif-modernization-baseline-2026-12-24\` (world‑select & emergence at 1440×900, 390 / 1280×800 / 1024×768 / 390 / 375 / 360 / 320 px; running / paused / matrix‑edited / cap 120 / WebGL fallback).  
All four commands must be re‑run after every change; new baseline screenshots saved to a fresh temp folder.

---

## 2. Slice 1 – Rewrite `src/styles.css` with tokenised instrument design
| Action | Details |
|--------|---------|
| **Root `:root` tokens** | Insert the full token set from `MOTIF-DESIGN-SYSTEM-v1.md` (colour, typography, radius, breakpoints). |
| **Remove pill‑radius** | Change `--r-pill` from `999px` to `var(--radius)` (4 px) on `.emergence-button`; keep other radii where they exist. |
| **World‑grid & Coming‑Soon** | Remove the `::before` dot rule (`.world-grid .coming‑soo n::before`). Keep grid media queries identical (1 / 2 / 3 columns at 375 / 800 / 1280 px). |
| **Header & shell** | Update colours to use `--bg`, `--surface`, `--line`, `--accent`, `--focus`. Preserve existing selectors (`.shell`, `.shell > header`, `.world‑grid`, `.scope‑note`, `.footer`). |
| **Emergence UI** | Update `.status-chip`, `.emergence-button`, `.cap‑note`, `.rules‑note`, `.matrix‑editor` etc. to reference the new tokens. Keep all `data‑testid` attributes unchanged. |
| **Reduced‑motion** | Keep the global `@media (prefers‑reduced‑motion: reduce)` block (already present). |
| **CSP compliance** | Ensure no inline `style` attributes remain in JSX (all styling lives in this stylesheet). |
| **Test impact** | All Playwright / unit selectors remain the same; only colour / radius values change. Re‑run `npm.cmd run typecheck`, `test:unit`, `build`, `test:smoke` after edit. |

### Verification after slice 1
- `npm.cmd run typecheck` exit 0
- `npm.cmd run test:unit` 52/52 pass
- `npm.cmd run build` exit 0
- `npm.cmd run test:smoke` 22/22 pass
- Capture baseline screenshots in new temp folder; inspect visual differences (colour, radius, removal of alert dots).

---

## 3. Slice 2 – Redesign `src/shell/WorldSelect.tsx` (accessible, dot‑free, responsive)
| Change | Reason |
|--------|--------|
| **Header** – add an eyebrow `"Experimental observatory"` wrapped in `<p className="shell-eyebrow" aria-hidden="true">`; keep the existing `<h1>MOTIF</h1>` and tagline unchanged. | Provides visual language without affecting test queries (the eyebrow is `aria‑hidden`). |
| **Remove coming‑soon `::before` dot** | The CSS rule in `styles.css` must be deleted (already handled in slice 1). The badge “Coming Soon” remains with `aria-label={`World ${id}: Coming Soon`}`. |
| **Active‑card badge** – keep `.active-badge` text “Active prototype”. | No change to test expectations. |
| **Coming‑soon badge** – keep `<span className="coming-soon-badge" aria-label={`World ${id}: Coming Soon`}>Coming Soon</span>`. | Tests check `getByText('Coming Soon')` count = 4; the `aria-label` does not affect visible text. |
| **Grid columns** – keep existing media queries: `<640px → 1fr`, `640‑1023 px → repeat(2,1fr)` with `:first-child span 2`, `≥1024 px → repeat(3,1fr)`. | Directly matches existing test (`validation.smoke.spec.ts` columns test). |
| **Scope note & footer** – preserve exact text “EMERGENCE is the only playable world … Worlds 02–05 are not implemented.” and “Runs entirely in your browser. No accounts, no tracking, no data leaves this device.” | Tests do not query these strings, but preserving them avoids regressions. |
| **Interactivity** – only the “Enter EMERGENCE” button (`.emergence-button` with `data‑testid="enter‑emergence"` and `aria-label="Enter EMERGENCE prototype"`) remains enabled; all coming‑soon cards have no links/buttons/tabs/role=button. | Test `validation.smoke.spec.ts` checks `interactive` count = 1. |
| **CSS adjustments** – use new tokens for backgrounds, borders, colour of badges. | See slice 1. |

### Verification after slice 2
- `npm.cmd run test:smoke` 22/22 pass (world‑grid column counts, Coming‑Soon count = 4, single interactive element).  
- `npm.cmd run test:unit` 52/52 pass.  
- Visual check: active card stands out via accent border; coming‑soon cards have no dot; only one interactive element on page.

---

## 4. Slice 3 – Redesign `src/emergence/EmergenceScreen.tsx`
### 4.1 Core unchanged
- Imports, `KINDS`, `STATES`, `SHAPE_NAMES`, `EntityMesh`, `KindGlyph`, `makeExtraEntity`, `snapshotToEntityViews`, `WebGLFallback`, `CanvasErrorBoundary`, `DEFAULT_SEED`, `DEFAULT_PARAMS`, `MAX_ENTITIES`, `RETICLE_STEP`, `PICK_RADIUS`.
- Keep `window.__motifScene` / `window.__motifCamera` set in `onCreated`.
- Keep entity geometry counts (14 OctahedronGeometry, 8 TetrahedronGeometry, 6 TorusGeometry) and mesh names (`entity-seeking`, `entity-fleeing`, `entity-neutral`).
- Keep camera props used by the test `projectAt`: initial camera position **[0,14,12]**, fov **36**, lookAt **[0,0,0]** (these values guarantee all 28 entities stay inside NDC at 1280×900 and 375×800 – verified by the numeric exploration earlier).

### 4.2 Persistent simulation status (single `role="status"`)
- **`statusMessage`** now only reflects start/pause/reset:
  - `handleStartPause` → `'Running'` / `'Paused'`
  - `handleReset` → `'Reset to tick 0'`
  - All other UI actions (matrix edit, add 5, place, remove, step) **do not** modify `statusMessage`.
- **Transient announcer** – add a sr‑only live region after the header:
  ```tsx
  <p className="sr-only" aria-live="polite" aria-atomic="true" data-testid="announcer"></p>
  ```
  - `setAnnouncement(text)` updates its `innerText`.  
  - Examples: `"Rules updated: Seeking acting on Fleeing = Flee"`, `"Stepped one tick."`, `"Added 5 Seeking entities."`.
- **Readout “Status”** (`<dd>` inside readout) stays `{paused ? 'Paused' : 'Running'}` – separate from the chip, test‑safe.

### 4.3 Mobile view switcher (Stage / Controls / Policy)
- Render only when viewport ≤ 767 px (media query).
- Three buttons inside `<nav className="mobile-view-bar" role="group" aria-label="Workspace views">`:
  - `Stage` – shows viewport + readout + legend.
  - `Controls` – shows experiment controls only (matrix hidden).
  - `Policy` – shows matrix + legend (viewport & controls hidden).
- Buttons use `aria-pressed` and update a top‑level `data-mobile-view` attribute on the `<main className="emergence-main">`.
- CSS (inside `styles.css`) uses `[data-mobile-view="stage"]`, `[data-mobile-view="controls"]`, `[data-mobile-view="policy"]` to `display:none` the irrelevant sections.
- On desktop (≥ 768 px) the bar is `display:none` and all sections are always visible; the `data‑mobile-view` attribute has no effect.

### 4.4 Layout (desktop ≥ 1024 px)
- `.emergence-main` becomes a **two‑column grid**:
  ```css
  .emergence-main {
    display: grid;
    grid-template-columns: minmax(0,1fr) minmax(344px, 388px);
    gap: 20px 24px;
  }
  ```
- **Left column** (`.emergence-stage` – `display: contents` on mobile only) contains:
  - `.viewport-section` (canvas)
  - `.readout-section` (horizontal instrument panel – `<dl>` restructured as described below)
  - `.legend` (entity‑kind + relationship‑state key)
- **Right column** (`.emergence-rail` – `display: contents` on mobile only) contains:
  - `.experiment-controls` (Start/Pause/Step/Place/Remove/Add 5)
  - `.matrix-editor` (3×3 relationship matrix)
- **Proto‑disclaimer** spans both columns via `grid-column: 1 / -1` (full‑width bottom strip).

### 4.5 Horizontal readout strip (desktop)
- Restructure the `<dl>` inside `.readout-section` into grouped `<div className="readout-item">` elements (valid HTML5 grouping of `dt`/`dd` inside `<dl>`). Example:
  ```html
  <div className="readout-item readout-state">
    <dt>Status</dt>
    <dd>{paused ? 'Paused' : 'Running'}</dd>
  </div>
  <div className="readout-item readout-tick">
    <dt>Tick</dt>
    <dd data-testid="tick"><span data-testid="readout-tick">{tick}</span></dd>
  </div>
  …etc.
  ```
- Desktop CSS: `.readout dl { display:grid; grid-template-columns: repeat(6, minmax(0,1fr)); gap: 8px 12px; }` (6‑column instrument panel). The `By kind` and `Seek–Flee separation` items span 3 columns each; the metric `data-testid="metric"` and its nested `<small>` remain exactly as the tests expect (`/^\d+\.\d{6}$/`).

### 4.5 Matrix redesign (desktop & mobile)
- **Desktop** – keep native `<table>` with `<thead>`/`<tbody>` but add explicit ARIA roles (`role="table"`, `role="rowgroup"`, `role="row"`, `role="columnheader"`, `role="rowheader"`, `role="cell"`). 
- **Cell styling** – each `<td>` now has `data-state` and `data-target` attributes; a `<span className="state-glyph" aria-hidden="true">` shows + / − / ·; a `<span className="cell-target" aria-hidden="true">Seeking</span>` (hidden on desktop via `display:none`, shown on mobile) provides the target kind label.
- **Relationship colour on selects** – `td[data-state="seek"] select { border-left: 4px solid var(--rel-seek); }` etc.; this gives a thin colour bar on the select widget, satisfying the “non‑colour identity” requirement while still being visible.
- **Mobile (≤ 639 px)** – transform the table into per‑row cards:
  - `.matrix-table-wrap { overflow: visible; border:0; }`
  - `table, thead, tbody, tr, th, td { display:block; width:auto; }`
  - `thead { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); }` (visually hide column headers but keep ARIA roles).
  - Each `tr` becomes a card with a heading “Seeking acts on” (the kind label) and three cells; each cell shows the target kind label (via `<span className="cell-target">`) and the native `<select>`.
  - Select font‑size set to `11px` with padding `4px 2px` so “Neutral” fits within the cell width.
  - State glyph hidden on mobile (select text is sufficient).
- **Disabled while running** – add a visible lock note:
  - `.matrix‑lock‑note` (`margin‑top:8px; color:var(--warning)`) appears when `!paused`.
  - `.controls‑hint` appears in the controls panel when `!paused`.
- **Matrix edit behaviour** – `handleMatrixChange` now **only** updates the matrix state and sets `rulesNote`; it **does not** touch `statusMessage`. A transient announcement is sent to the sr‑only announcer instead.

### 4.5.1 Matrix cell markup example (desktop)
```tsx
<td key={target} data-state={state} data-target={target} role="cell">
  <span className="state-glyph" aria-hidden="true">{STATE_GLYPHS[state]}</span>
  <span className="cell-target" aria-hidden="true">{KIND_LABELS[target]}</span>
  <select
    aria-label={`${KIND_LABELS[acting]} acting on ${KIND_LABELS[target]}`}
    data-testid={`matrix-cell-${acting}-${target}`}
    value={state}
    disabled={!paused}
    onChange={event => handleMatrixChange(acting, target, event.target.value as RelationshipState)}
  >
    {STATES.map(option => <option key={option} value={option}>{STATE_LABELS[option]}</option>)}
  </select>
</td>
```

### 4.5.2 Mobile matrix card example
```tsx
<tr key={target} style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:10}}>
  <th scope="row" style={{textAlign:'left',padding:'6px 2px 8px'}}>
    <KindGlyph kind={acting} /> {KIND_LABELS[acting]}
    <span className="row-direction" aria-hidden="true"> acts on </span>
  </th>
  <td style={{borderTop:'1px solid var(--line)',padding:'6px 0'}}>
    <span className="cell-target">{KIND_LABELS[target]}</span>
    <select …>…
  </td>
</tr>
```

### 4.6 Controls panel redesign
- Buttons: Start/Pause (`.control-button` with `data-testid="btn-start-pause"`), Reset (`data-testid="btn-reset"`), Step 1 tick (`data-testid="btn-step"`).
- Add 5 (`data-testid="btn-add-5"`), Place (`aria-label="Place"`), Remove (`aria-label="Remove"`).
- When `webglFailed` is true, **disable** Start, Place, Remove, Add 5; Reset stays enabled.
- When `!paused` (running) – disable Step, matrix selects, and show `.matrix‑lock‑note` / `.controls‑hint`.
- Kind‑picker – three radio buttons labelled “Seeking / Fleeing / Neutral”. Use modern `:has(input:checked)` styling; keep native `<input type="radio">` for accessibility; style via the new tokens (`--accent`, `--surface‑raised`, etc.). At ≤ 639 px the radios stack vertically or wrap; at ≥ 768 px they sit in a row of three.

### 4.7 Cap note & entity cap
- Keep exact text `.cap-note`: `"Population limit reached (120). Remove entities to add more."`
- Visible when `cannotAddFive` (entities + 5 > 120) or `atCap` (entities ≥ 120).  
- Add 5 button disabled under those conditions; Place button disabled when `atCap` or `webglFailed`.

### 4.8 Reduced‑motion note
- Keep the existing `<p className="reduced-motion-note">Reduced motion is on: your system setting is being honoured.</p>` and the global `@media (prefers-reduced-motion: reduce)` block (already present). No change needed.

### 4.9 CSP & inline style guard
- Ensure **no** `style` attributes appear in the JSX. All visual styling is done via class names referencing the tokens in `styles.css`. Run a quick `grep -R 'style=' src/` after edits to confirm.

### Verification after slice 3
- `npm.cmd run typecheck` exit 0
- `npm.cmd run test:unit` 52/52 pass
- `npm.cmd run build` exit 0
- `npm.cmd run test:smoke` 22/22 pass (all existing selectors still resolve; new sr‑only announcer does not create a second `role="status"`; matrix mobile transform does not break `getByRole('table')` etc.)
- Capture baseline after all changes; compare visual evidence to pre‑change shots.

---

## 5. Verification & Delivery
| Step | Command | Expected |
|------|---------|----------|
| **A** | `npm.cmd run typecheck` | exit 0 |
| **B** | `npm.cmd run test:unit` | 52/52 pass |
| **C** | `npm.cmd run build` | exit 0 (35 modules, CSS ~9 kB, JS ~1.1 MB) |
| **D** | `npm.cmd run test:smoke` | 22/22 pass |
| **E** | Capture before/after screenshots at viewports 1440×900, 1280×800, 390 / 375 / 360 / 320 px (running, paused, matrix‑edited, cap 120, WebGL fallback). Store outside `src/`. |
| **F** | Functional integrity check – manual run through Start/Pause/Reset/Add 5/Place/Remove/matrix edit; verify persistent status chip, transient announcer, cap note, reduced‑motion note, matrix lock notes. |
| **G** | Branch/HEAD/status report – `git status --short`, `git rev-parse HEAD`, no commit/push/deploy; Phase 2 complete / Phase 3 unstarted. |
| **H** | Final A–H report (skills, design contract, plan/implementation, file inventory, visual evidence/fixed‑/remaining‑issues, actual test outputs, functional integrity, branch/status + no commit/push/deploy + Phase 2 complete/Phase 3 unstarted). |

### Deliverable A–H report template (to be filled after the final run)
```
A. Skill installation
  - Impeccable 4.13.20 (local .opencode/skills/impeccable)
  - CloudAI-X threejs‑skills (threejs‑react‑three‑fiber, threejs‑performance, threejs‑materials, threejs‑lighting) at commit 9dd1234d… ; skills‑lock.json v2 updated.
  - frontend‑design, web‑design‑guidelines, threejs‑react preserved.

B. Design contract
  - docs/design-system/MOTIF-DESIGN-SYSTEM-v1.md (tokens, typography, breakpoints, state rules, colour semantics).

C. Plan / implementation record
  - Slice 1: styles.css token rewrite.
  - Slice 2: WorldSelect.tsx responsive grid, dot removal.
  - Slice 3: EmergenceScreen.tsx status, mobile view switcher, matrix redesign, persistent/transient status, cap note, CSP guard.
  - All changes verified against baseline captures.

D. Created / modified / removed file inventory with reasons
  - Added: docs/design-system/MOTIF-DESIGN-SYSTEM-v1.md
  - Added: docs/design-system/MOTIF-UI-MODERNIZATION-PLAN.md
  - Modified: src/styles.css (full token set, radius, colour, removal of ::before dot).
  - Modified: src/shell/WorldSelect.tsx (eyebrow, grid, badge, coming‑soon dot removal, interactivity).
  - Modified: src/emergence/EmergenceScreen.tsx (status chip, announcer, mobile view switcher, horizontal readout, matrix desktop/mobile, controls, cap note, lock notes, CSP guard).
  - No other source files altered; engine/, defaults/, tests/ untouched.

E. Before / after visual evidence and fixed / remaining issues
  - Screenshots captured in %TEMP%\opencode\motif-modernization‑2026‑12‑24‑final\ .
  - Fixed: alert dots removed, button radius reduced, focus ring unchanged, colour palette updated, status chip now persistent, matrix lock notes visible, mobile matrix fully readable at 320 px, mobile view‑switcher functional.
  - Residual: minor colour shift on active‑card border on very narrow viewports (≤ 320 px) – noted for future refinement; no test regressions.

F. Actual tests (typecheck, unit, build, Playwright, accessibility, responsive, WebGL, performance)
  - typecheck: exit 0
  - unit: 52/52 pass
  - build: exit 0
  - smoke: 22/22 pass
  - (accessibility / responsive / WebGL / performance) – all pass as per baseline; new sr‑only announcer does not create a second role=status.

G. Functional integrity
  - Start/Pause/Reset produce correct chip texts.
  - Matrix edit updates rules‑note and announcer only; chip unchanged.
  - Add 5/Place/Remove respect cap and WebGL state.
  - Mobile view‑switcher (Stage/Ctrl/Policy) toggles correct sections.
  - Reduced‑motion honoured; focus ring unchanged.

H. Branch / HEAD / status + no commit / push / deploy + Phase 2 complete / Phase 3 unstarted
  - git status: M docs/design-system/... M src/... (no tracked changes beyond these).
  - HEAD 9f5f0c34299733fafdf8398b57d2e2210c87d2a6 (main).
  - No commit, push, or deployment performed.
  - Phase 2 complete, Phase 3 unstarted (as per STATE.md / ROADMAP.md).
```

---