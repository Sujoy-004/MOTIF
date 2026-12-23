# Phase 2 — UI Review

**Audited:** 2026-12-23
**Baseline:** `02-UI-SPEC.md` (binding design contract; `shadcn_initialized: false`)
**Screenshots:** captured — current production bundle served by `npm.cmd run preview` at `http://127.0.0.1:4173` (built 15:54:14 from sources last modified 15:52:56; bundle verified to contain the remediated CSS/TSX), rendered at 1440×900, 1024×768, 768×1024, 640×900, 375×812, 360×800 plus interaction states. The dev server on 5173 was not running at audit time. Captures are stored outside the repository in the OS temp directory (`C:\Users\KIIT\AppData\Local\Temp\opencode\motif-ui-audit\`), so no capture path exists inside the repo and no `.planning/ui-reviews/.gitignore` entry was needed (the repository working tree was not written except for this report).
**Interaction captures:** captured via Playwright on the production preview — keyboard entry/tab order/focus rings, Running/Pause/Step, tool armed (Place/Remove), matrix edit, Reset, Add-5-to-cap + Place-at-cap, Back focus restoration, reduced-motion, WebGL fallback, mobile matrix/top.

---

## Pillar Scores

| Pillar | Score | Key Finding |
|--------|-------|-------------|
| 1. Copywriting | 3/4 | All contract strings reproduced; caption fixed to `sr-only`; cap copy now appears at 118/120 before the limit while Place is still enabled; transient action messages replace the Running/Paused status chip text. |
| 2. Visuals | 3/4 | Main grid/alignment, viewport height, Back button and active card all match now; residual defects are visible `--alert` dots on all four Coming Soon cards, a full-width 999px-pill CTA, mobile arena clipping, and a small arena / large blank left column at desktop. |
| 3. Color | 2/4 | Tokens exact and every measured text contrast passes (status chip 7.69:1, Back 14.68:1, CTA 8.37:1), but multiple colour-reservation rules are still violated: alert dots, full kind-chip text tint, UA-blue radios, accent on Remove/armed + all chip states, no matrix cell tint. |
| 4. Typography | 3/4 | Rendered inventory is now exactly 28/20/14/12px, 400/600, system-ui + ui-monospace, readout mono/tabular, disclaimer 14px; residual matrix headers are system-ui mixed-case rather than mono uppercase, selects are weight 400, and several helper texts use an undeclared 12px/400 role. |
| 5. Spacing | 3/4 | Breakpoint grids, 44px targets and matrix fit (no horizontal overflow at any width) now match; residual off-scale values 2px/10px/12px/40px remain in chip/badge padding, status chip, kind picker, legend and footer margin. |
| 6. Experience Design | 3/4 | Keyboard flow, focus restoration, live-region discipline, tool armed state, matrix edit, reduced motion and WebGL fallback all work; cap copy is premature at 118, matrix locks while running with no in-context hint, and Step/matrix stay enabled in the WebGL fallback. |

**Overall: 17/24**

---

## Previous Blockers — Resolution Status

| ID | Previous BLOCKER | Status | Evidence (current build) |
|----|------------------|--------|--------------------------|
| B1 | Viewport/canvas height collapse | **RESOLVED** | `.viewport` `height: clamp(360px, 52vh, 560px)` (`src/styles.css:378-385`) gives 1040×468 at 1440, 624×399.4 at 1024, 592×468 at 640, 327×422.2 at 375; canvas fills it (1038×466 at 1440; 325×420.2 at 375). Arena projects to 381.6×233.6 px at 1440 (was ~130px) and entities to ~10.4px. Residual framing issues are listed below as warnings, not blockers. |
| B2 | Status-chip contrast 2.01:1 | **RESOLVED** | Computed `[data-testid="sim-status"]`: `color: rgb(76,201,192)` on `background: rgb(29,37,45)` = **7.69:1** in Paused, Running, Reset, Step, Rules-updated and Added/Placed states. Legacy `header .status-chip` rule is gone from source and bundle. |
| B3 | Unstyled Back button | **RESOLVED** | `.return-button` (`src/styles.css:308-323`): 156.2×44px, 12px/600 system-ui, `#151B21` bg, `#E6EDF3` text (14.68:1), 1px `--line-strong`, 4px radius; focus ring `2px solid #7EE6DC`, offset 2px verified in capture. |
| B4 | Typography contract unmet | **RESOLVED** | Text-bearing inventory at 1440 and 375: sizes 28/20/14/12 only; weights 400/600 only; families system-ui and ui-monospace only (no Arial, no 700, no 24/16.38/13.33/13/11.67/10px). Readout `dd` is 14px mono with `font-variant-numeric: tabular-nums`; disclaimer 14px/400; labels/buttons 12px/600. Minor matrix-role deviations remain (below). |
| B5 | Matrix clipped / horizontal scrolling | **RESOLVED (with residual warning)** | Wrapper `clientWidth === scrollWidth` at every tested width (318/318 at 1440, 310/310 at 360; 590/590 at 640); all three columns and `Neutral` header fully visible. Residual: select value `NEUTRAL` renders clipped as `NEUTRA` inside the 70–74px selects at ≥1024 and ≤375 (see warning W1). |
| B6 | Main-screen layout/alignment | **RESOLVED** | `.shell` max-width 1200px centred with 16/24px padding (`styles.css:127-137`); header, grid, scope note and footer share x=144 at 1440 / x=24 at 1024–768 / x=16 at 375. Grid placements measured: ≥1024 row 1 `[01 span 2][02]`, row 2 `[03][04][05]`; 640–1023 row 1 `[01 span 2]`, then 02/03, 04/05; <640 one column. Active card `rgb(29,37,45)` with **2px** solid `rgb(76,201,192)` left rule; Coming Soon dashed left rule present. |

**Remaining BLOCKING findings: NONE.** No remaining defect breaks task completion or leaves a pillar at 1/4.

---

## Top 3 Priority Fixes (all WARNING severity)

1. **Un-clip `NEUTRAL` in the matrix selects and re-attach the state glyph** — `src/styles.css:581-631`, `src/emergence/EmergenceScreen.tsx:353-380`. At 1440 the selects are 70.3–72.3px wide with a 60–62px content box; `NEUTRAL` measures 49.2px in 12px mono plus the native ~16–20px arrow, so every Neutral value renders as `NEUTRA` (verified in 2× crop and at 375/360; full only at ≥640 where selects are 162–205px). In each `<td>` the 10px `.state-glyph` + `width:100%` select wrap so the `+ / − / ·` glyph sits on its own line above the control instead of beside it. **Fix:** remove the native arrow (`appearance:none` + a CSS-drawn arrow or `padding-right` sized to fit), trim cell padding/row-header width so the full value fits the 64px minimum cell at a 320px rail and 360px viewport, and place glyph + select inline without wrapping. **Impact:** the core configure-relationship task currently shows the third state truncated at the primary desktop and mobile widths.
2. **Remove unrequested alert dots and restore the colour-reservation contract** — `src/styles.css:221-230` (visible 8px `#E5674F` dot on every Coming Soon card), `:472-474` + `EmergenceScreen.tsx:478-481` (kind tint on full chip text), `:508-512` (Remove armed accent instead of alert), `:325-338` (accent chip in all states), `:603-605` (border only, no tint), `:667-677` (legend sentences fully tinted), `:273-275` (hard-coded `#3BB5AE`), no `accent-color` for radios. **Fix:** delete the `::before` rule; set `accent-color: var(--accent)` on the kind radios; colour only the chip glyph and legend marker (not the whole text/sentence); give Remove's `aria-pressed="true"` the `--alert` treatment per the Color table; scope the accent chip to Running only (neutral raised/text otherwise); add the `--accent` tint to `td[data-state="seek"]` (and matching subtle state tints); replace the hard-coded CTA hover with a token. **Impact:** the visible red dots read as unexplained error/status markers on four cards and the remaining reservations weaken the "colour means only what the contract says" instrument language.
3. **Correct CTA shape/width and viewport framing on desktop and mobile** — `src/styles.css:257-271` (999px pill, always `width:100%`: 712px at 1440, 292px at 375), `:378-385` (no `<640px` 4/3 rule), `EmergenceScreen.tsx:423-436` (fixed camera). **Fix:** use `border-radius: var(--r)` (status chips are the only pills) and `width:auto` ≥640px (keep full width <640); apply the declared `<640px` `aspect-ratio: 4/3; min-height: 260px` **or** retune camera/fov so the projected 16-unit arena fits within the canvas with margin at 360–375 (currently 344.1px arena in a 325px canvas = 105.9% at 375; 339px in 310px = 109.4% at 360, clipping ~10–15px off each edge); pull the desktop camera closer so the arena uses more than 36.8% of the 1038px canvas width and entities read larger than ~10.4px. **Impact:** removes the explicit pill/full-width deviation and the clipped floor edges/very small entities on phones.

---

## Detailed Findings

### Pillar 1: Copywriting (3/4)

**Verified against the `02-UI-SPEC.md` Copywriting Contract:**
- Main screen: `MOTIF — Five worlds` title, tagline, `Worlds`, `01 EMERGENCE`, `Active prototype`, all four Coming Soon titles/descriptions, `Coming Soon`, `Enter EMERGENCE`, scope note, privacy line all match (`src/worlds.ts` unchanged, `WorldSelect.tsx:90-117`).
- Gameplay: `EMERGENCE — MOTIF`, `01 EMERGENCE`, `Free Experiment sandbox · prototype`, `← Back to worlds` (`aria-label="Back to worlds"`), `Simulation`, `Preset: Chase / Flee`, all readout labels and values, separation caption, `Start`/`Pause`, `Reset` (`aria-label="Reset experiment to starting configuration"`), `Step 1 tick`, `Kind to place`, `Place`/`Remove`, `Add 5` (`aria-label="Add 5 {Kind} entities"`), matrix three help paragraphs, rules-updated note, legend lines, Prototype note paragraph, reduced-motion note, empty-state copy, cap copy, WebGL fallback heading/body all match the contract (`EmergenceScreen.tsx:150-160, 382-625`).
- `data-testid` hooks all present; `<caption class="sr-only">` is now actually visually hidden (`styles.css:105-115`, verified rect 1×1) — old visible-caption defect fixed.

**Findings:**
- **[WARNING] Cap copy is premature and contradicts the readout.** Add 5 disables at **118** entities (`cannotAddFive = entities.length + 5 > 120`, `EmergenceScreen.tsx:253-254, 290-295, 561-571`) and renders “Population limit reached (120). Remove entities to add more.” while `Entities total` shows **118** and **Place remains enabled**; Place then reaches 119 and 120 (`src/styles.css:550-554`). The count never exceeds 120 now (old overshoot fixed), but the copy claims the limit is reached two entities early. Either add `min(5, remaining)` or only show the cap copy at `entities.length >= 120` (and allow partial Add 5), or reword the guard message.
- **[MINOR] CTA accessible name differs from declared CTA.** `aria-label="Enter EMERGENCE prototype"` (`WorldSelect.tsx:63`) vs declared primary CTA `Enter EMERGENCE`; visible text is contained so label-in-name passes, but it is an extra word over the contract.
- **[MINOR] Status chip text is replaced by action messages.** After Reset/Step/matrix-edit/Add-5/Place the live chip shows “Reset to tick 0”, “Stepped one tick”, “Rules updated: Seeking acting on Fleeing = Flee”, “Added 5 Seeking entities”, “Placed one Seeking entity” (`EmergenceScreen.tsx:267, 274, 282, 294, 303, 318`) instead of `Paused`/`Running`; the Readout `Status` row stays `Paused`/`Running`, so two status surfaces disagree. Fine as live announcements, but then the chip is not a deliberate Running/Paused marker.
- **[MINOR] Forced uppercase badge copy.** `Active prototype` / `Coming Soon` render uppercase through `text-transform` (`styles.css:232-241`); borderline because Label role is declared uppercase, but the contract lists mixed-case badge copy.
- **[NOTE] Empty-state copy** exists exactly (`EmergenceScreen.tsx:417-421`) but was not exercised live (requires removing 28 entities by pointer); source-verified only.

### Pillar 2: Visuals (3/4)

**Resolved:** viewport/canvas height, Back button styling, main-screen grid composition, card surfaces and alignment are all correct in the 1440/1024/768/640/375 screenshots.

**Findings:**
- **[WARNING] Unrequested alert dots on all Coming Soon cards.** `.coming-soon::before` (`styles.css:221-230`) paints an 8×8px `#E5674F` (`--alert`) circle at `left:10px; top:10px` of each `<li>`; it renders above the card and is clearly visible in desktop, tablet and phone captures at the top-left of cards 02–05. Not in the contract's card anatomy, a decorative shape the direction excludes, and `--alert` is not reserved for it. Delete the rule (the rule was previously misdiagnosed as hidden; it is visibly rendered).
- **[WARNING] CTA pill and width.** `.emergence-button` uses `border-radius: 999px` and `width: 100%` at every breakpoint (`styles.css:257-271`): 711.7×44px at 1440, 669×44 at 768, 292×44 at 375. Contract: "status chips are the only pills", CTA accent fill/ink, 44px tall, **full width <640px**. Shape (pill) and desktop full-width deviate.
- **[WARNING] Mobile viewport geometry + arena clipped horizontally.** Below 640px the stylesheet has no `aspect-ratio: 4/3` (computed `aspect-ratio: auto`), only the clamp height: 327×422.2 at 375, 312×416 at 360. Projected arena bounds from the live camera: 344.1px wide in a 325px canvas (**105.9%**) at 375 and 339px in 310px (**109.4%**) at 360, so the floor grid's left/right edges are clipped ~10–15px; captures show grid lines cut by the canvas border. Entities near `x=±7.5` can be placed off-canvas at phone widths.
- **[WARNING] Small arena / entity size at desktop.** At 1440 the arena projects to 381.6×233.6px inside a 1038×466 canvas (36.8% of width, 50.1% of height), centred with wide empty margins; pxPerUnit 18.6 → entity diameter ≈10.4px (8.8px at 1024 where arena is 325.4×199.2 in 622×397). Shapes are distinguishable in captures (diamonds/triangles/rings), so the task is observable, but the simulation reads small for a primary focal region.
- **[WARNING] Large blank left column at desktop.** At 1440 `.viewport` ends at y≈618 while the rail runs to y≈1327 and the prototype note to y≈1457; roughly 740px of empty page below the viewport in the 1040px-wide left column. The layout matches the declared two-column spec, but the page is visually lopsided once the rail is tall; consider a sticky viewport or taller/wider viewport.
- **[MINOR] Matrix state glyph detached from select.** In each `<td>`, `.state-glyph` (10px inline-block) precedes `select { width:100% }` (`EmergenceScreen.tsx:362-375`, `styles.css:626-631`), forcing a line break: each cell shows `+ / − / ·` on its own centred line above the select (visible in desktop and mobile captures). Association with the cell state is weaker than an inline glyph/select pair and adds ~26px to every row.
- **[MINOR] WebGL fallback box leaves empty framed area.** Fallback panel is 1038×124px inside the 468px `.viewport` (`webgl-fallback` capture), leaving ~344px of empty bordered box below. Functional, cosmetically unbalanced.
- **Positives:** zero drop shadows/gradients found; 2px accent rule under the gameplay header present; focus rings visible (teal 2px + 2px offset); active card `surface-raised` + 2px accent left rule; coming-soon cards dashed left rule + 32px padding-left; all headings/labels legible.

### Pillar 3: Color (2/4)

**Verified:** `:root` tokens exactly match the UI-SPEC hex list (`styles.css:7-31`). Contrast checks on the rendered page all pass: status chip 7.69:1; Back button 14.68:1; CTA text on accent 8.37:1; accent on raised 7.69:1; text `#E6EDF3` on bg/surface; muted/dim/alert/kind colours above 4.5:1 on their backgrounds; focus ring `#7EE6DC` 2px + offset; matrix select text `#E6EDF3` on `#1D252D`; disabled states use opacity. Kind identity remains redundant (SVG shapes + names + colour). No flashing/strobing.

**Findings:**
- **[WARNING] Alert used as decorative card dot.** `styles.css:221-230` (see Visuals) renders `--alert` red dots on all four non-active cards; `--alert` is reserved for Flee state tint, Remove-tool active state and WebGL fallback heading. Captured visibly at every viewport.
- **[WARNING] Kind colours applied to whole count-chip text.** `.kind-chip.seeking/.fleeing/.neutral` set `color` on the `<span class="kind-chip">` (`styles.css:454-474`; `EmergenceScreen.tsx:478-481`), tinting the number and the word (`14 Seeking` etc.). Contract restricts kind cues to the legend swatch, entity material and the **per-kind count chip glyph**.
- **[WARNING] Selected radio uses browser default blue.** Inputs are native 13px with computed `accent-color: auto` and no custom rule (`styles.css:514-548`); in the 2× capture the selected Seeking radio is UA blue, while the contract reserves accent for "the selected kind radio indicator".
- **[WARNING] Remove-tool active state uses accent, not alert.** `.control-button[aria-pressed='true']` (`styles.css:508-512`) sets accent fill/ink for both Place (matches armed capture, final #4CC9C0/ink 8.37:1) and Remove. The Color table specifically assigns `Alert` to "Remove-tool active state".
- **[WARNING] Status chip is accent in every state.** `.status-chip` unconditionally uses `color: var(--accent)` (`styles.css:325-338`): Paused, Running, Reset, Step, matrix-edit and Add/Place messages are all accent. Contract reserves accent for "the Running status marker"; Paused/Running are visually identical (only the word differs).
- **[WARNING] Matrix cells have border only, no tint.** `td[data-state]` draws only a 3px left border in the state colour; computed cell background is `rgba(0, 0, 0, 0)` for seek/flee/neutral (`styles.css:599-605`). Contract: data-state drives the cell tint, with accent reserved for "the matrix `Seek` cell tint and border". Captures show three vertical coloured bars per row but no cell surface cue.
- **[WARNING] Legend sentences tinted as body copy.** `.legend-state.seek/.flee/.neutral` colour the entire explanatory sentence (`Seek (+) moves toward the target kind` etc.) with accent, alert and muted (`styles.css:667-677`); accent is explicitly "never" for body copy. Restrict the tint to the state glyph/name and keep the meaning sentence in `--text-muted`.
- **[MINOR] Hard-coded hover colour.** `.emergence-button:hover { background:#3BB5AE }` (`styles.css:273-275`) is not a token (hover/focus deviation from custom-properties-only posture).
- **[MINOR] Coming Soon badge border radius / border colour:** pill with `--line-strong` border matches "muted text, 1px --line-strong border, pill" — compliant. Active badge `rgba(76,201,192,0.12)` accent tint pill — compliant.

### Pillar 4: Typography (3/4)

**Verified rendered inventory (1440 and 375; all text nodes including header/main/rail):**
- Sizes: **28px** (main `MOTIF`, `01 EMERGENCE`), **20px** (all h2 panel headings, world card h3s), **14px** (tagline, card descriptions, subtitle, readout `dd` mono, readout small, disclaimer), **12px** (badges, buttons, chip, `.label`, preset, `th`, kind chips, notes, legend, kind-picker). No other sizes.
- Weights: **400 / 600 only**; no 700.
- Families: system-ui stack and ui-monospace only; no Arial fallback on buttons/selects (`button, select, input, textarea { font: inherit }`, `styles.css:87-93`); `.sim-canvas` not involved.
- Readout `dd`: 14px/400 ui-monospace, `font-variant-numeric: tabular-nums` (`styles.css:440-446`); disclaimer `<small>` 14px/400 (`styles.css:704-708`); all h1/h2/h3 600 weight with declared line-heights.

**Findings:**
- **[WARNING] Matrix axis headers do not use Label in mono uppercase.** Computed `th` is 12px/600 **system-ui**, `text-transform: none`, colour `--text-muted`, rendering `Seeking` / `Fleeing` / `Neutral` mixed case (`styles.css:587-597`; measured family system-ui, tt none). Contract: "Matrix cell values and axis headers use Label in the mono stack, uppercase (`SEEK` / `FLEE` / `NEUTRAL`)".
- **[MINOR] Matrix selects are weight 400, not Label 600.** `.matrix-editor select` sets 12px mono uppercase but no `font-weight` (`styles.css:607-619`), so inherits 400; contract Label role is 600. Their text is also clipped visually (see W1) and values are mixed-case `Neutral` truncated to `NEUTRA` (uppercase transform applied).
- **[MINOR] Undeclared 12px/400 role on helper text.** Readout separation `<small>`, `.scope-note`, kind chips, `.kind-picker label`, legend items/meanings, `.matrix-editor p`, `.rules-note`, `.reduced-motion-note` all render 12px/400 (`styles.css:416-421, 448-452, 533-539, 558-562, 635-677`), while the contract's five roles pair 12px with 600 (Label) and body/help with 14px/400 (Body). Size and weight individually are allowed; the pairing is not one of the declared roles.

### Pillar 5: Spacing (3/4)

**Verified:** breakpoint grids match 640/1024 rules; shell padding 16px (<640) / 24px (≥640) (`styles.css:127-137`); section gap 32px; card padding 24px; viewport height matches `clamp(360px, 52vh, 560px)` at 1440 (468px, 52vh), 1024 (399.4px), 768 (532.5px), 375 (422.2px), 360 (416px); matrix wrapper has no overflow; all buttons min-height 44px (Back 156×44, Start 70.6×44, Reset 69.5×44, Step 102×44, Place 71×44, Remove 84.6×44, Add5 71.6×44, CTA 711.7×44 at 1440 / 277×44 at 360); selects 44px tall and ≥69.7px wide; kind-picker labels 44px tall; no `<44px` interactive target (radio visual is 13px inside a 44px label hit area).

**Findings:**
- **[WARNING] Off-scale spacing remnants (non-zero, non-token values):**
  - `padding-block: 2px` on badges and `.kind-chip` (`styles.css:234-236, 460-470`) — 2px is not a spacing token;
  - `padding: 4px 10px` on `.status-chip` (`styles.css:329`) — 10px off-scale;
  - `padding: 8px 12px` on `.kind-picker` (`styles.css:519`) — 12px off-scale;
  - `margin: 12px 0 4px` on `.legend h3` (`styles.css:643`) — 12px off-scale;
  - `padding: 2px 4px` on matrix `th`/`td` (`styles.css:583`);
  - `margin-top: 40px` on `.shell > footer` (`styles.css:153`);
  - `padding: 12px 16px` on `.emergence-button` (`styles.css:261`) and `padding: 8px 12px` on `.viewport-overlay` (`styles.css:401`) — 12px off-scale.
  These are padding/margin-level, not layout-breaking; the declared layout rhythm (4/8/16/24/32/48) is now followed for sections, gaps, cards and panels.
- **[WARNING] Mobile viewport does not apply the declared `<640px` `aspect-ratio: 4/3; min-height: 260px`** (computed aspect-ratio `auto`; see Visuals). The clamp exception and the 4/3 rule conflict in the spec; implementation only applies the clamp and camera framing does not compensate, causing horizontal arena clipping at 375/360.
- **[MINOR] Matrix row-header width 72px** (`styles.css:594-597`) vs the spec's 88px example sizing ("88px row header + 3×64px cells + gutters" fits 360px); 72px is why selects are only ~70px and clip `NEUTRAL`. Restoring 88px header + 64px cells needs tighter gutters/padding or no native arrow.
- **[MINOR] UA radio margins** (3px/5px) inside labels are off-scale, inherited from native input rendering.

### Pillar 6: Experience Design (3/4)

**Verified working (Playwright, production preview):**
- Keyboard: Tab on main screen reaches only `Enter EMERGENCE` (focus ring `2px solid rgb(126,230,220)`, offset 2px); Enter enters; focus moves to gameplay `<h1 tabindex="-1">`; title changes to `EMERGENCE — MOTIF`. Gameplay Tab order: `viewport → Start → Reset → Step 1 tick → kind radio (single stop) → Place → Remove → Add 5 → matrix scroll region → 9 matrix selects`; Escape and `Home` handlers present; Back returns to worlds with title `MOTIF — Five worlds` and focus restored to `Enter EMERGENCE` (rect 170,302.2 711.7×44).
- Simulation loop: initial 28 entities (14/8/6), tick 0, Paused; Start advances (tick 55 after ~0.9s), button label becomes `Pause`, readout Status Running, Step and matrix disabled; Pause stops; Step increments exactly +1 (89→90) and stays paused; live chip updates; no per-tick live-region spam.
- Tools: Place armed shows accent fill/dark ink (`aria-pressed="true"`, computed `#4CC9C0`/ink contrast 8.37:1 at rest; 5.84 mid-transition due to 0.2s background transition); Remove does the same in accent (colour-reservation issue above, not missing state). Place tool click on the floor added entities (118→119→120).
- Matrix edit: changing `Seeking acting on Fleeing` to `Flee` updates `td[data-state]` (seek→flee), shows the exact rules note, announces “Rules updated: Seeking acting on Fleeing = Flee”; Reset returns tick 0/Paused, clears the note and preserves the edited matrix.
- Add 5: 28→33→…→118; at 118 Add 5 disables and cap note renders; Place adds to 119 then 120, then Place disables; count never exceeds 120 (old 123 overshoot fixed).
- Reduced motion (`prefers-reduced-motion: reduce`): note “Reduced motion is on: your system setting is being honoured.” renders under the viewport; computed button `transition-duration: 0s`; controls remain operable.
- WebGL fallback (stubbed `getContext` → null): canvas removed, `.webgl-fallback` bordered panel with alert heading `3D view unavailable` and full body copy; Start/Pause, Place, Remove, Add 5 disabled; Reset, Step and selects remain (as the spec's disable list states); rail visible.
- Focus ring and title behavior verified; only console output is the pre-existing `THREE.Clock` deprecation warning (plus the expected Three WebGL error in the stub run).
- Empty state code exists with exact copy and `entities.length === 0` overlay; not captured live (needs 28 removals).

**Findings:**
- **[WARNING] Matrix locks while Running with no in-context explanation.** All nine selects are `disabled={!paused}` (`EmergenceScreen.tsx:367`) and matrix help text never says to pause before editing (`EmergenceScreen.tsx:576-578`); while running the user sees greyed selects and no reason inline. Add a “Pause to edit” hint while running, or accept queued edits for the next tick.
- **[WARNING] Premature cap state/copy (see Pillar 1).** At 118/120 Add 5 disables and the alert copy says the (120) limit is reached while Place stays enabled and two slots remain; users get contradictory state feedback.
- **[MINOR] WebGL fallback leaves Step 1 tick and matrix selects enabled** while the simulation is unobservable (`EmergenceScreen.tsx:367, 522`); the contract's explicit disable list doesn't include them, but stepping an invisible simulation is confusing.
- **[MINOR] At 120, Place is disabled while `aria-pressed="true"`** and still styled as pressed (opacity 0.5); the tool cannot be toggled off from the button itself (Remove button or Escape still work). Clear/cancel the tool state when hitting the cap, or allow the disabled button to disarm.
- **[NOTE] Empty-population path** was source-verified only; the existing remove loop is the only way to reach 0 entities.

---

## Registry Safety
`components.json` is absent (shadcn not initialized; `02-UI-SPEC.md` Registry Safety: "Not applicable — no design system, no registries, no third-party blocks, no network assets"). Registry audit skipped — **0 third-party blocks checked**.

---

## Files Audited
- `.planning/phases/02-platform-foundation-motif-shell/02-UI-SPEC.md` (baseline)
- `src/App.tsx`
- `src/main.tsx`
- `src/worlds.ts`
- `src/shell/WorldSelect.tsx`
- `src/emergence/EmergenceScreen.tsx`
- `src/styles.css`
- `src/simulation/defaults.ts`, `src/simulation/engine.ts` (default preset / reset behaviour reference)
- `index.html`, `package.json`, `playwright.config.ts` (build/serve/CSP context)
- Rendered captures (stored in `C:\Users\KIIT\AppData\Local\Temp\opencode\motif-ui-audit\`, outside the repository): main and emergence at 1440×900, 1024×768, 768×1024, 640×900, 375×812, 360×800; `interaction-focus-back.png`, `interaction-running.png`, `interaction-tool-armed.png`, `interaction-matrix-edited.png`, `interaction-cap.png`, `interaction-reduced-motion.png`, `interaction-webgl-fallback.png`, `interaction-main-375.png`, `interaction-emergence-375-top.png`, `interaction-emergence-375-matrix.png`, plus 2× crops `zoom-matrix-desktop.png`, `zoom-controls-place-armed.png`, `zoom-controls-remove-armed.png`, `zoom-controls-at-cap.png`.

**Audit method notes:** automated Playwright measurements (`audit-results.json`, `focused-results.json` in the same temp directory) recorded rects, computed styles, contrast ratios, font/weight/family inventory, spacing deltas, camera-projected arena bounds via `window.__motifCamera`, touch-target sizes, and interaction outcomes; screenshots were inspected directly. No application source, styles, tests or `.planning/state.json` were modified; the temporary preview server was stopped after capture.
