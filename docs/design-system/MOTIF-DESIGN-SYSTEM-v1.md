# MOTIF — Design System v1 (Experimental Observatory)

## 1. Purpose
A restrained scientific‑technical visual language for the MOTIF five‑world platform, emphasising instrument clarity, editorial typography, and deliberate material/lighting choices. This contract supersedes Phase‑2 presentation/layout/component styling only (not product, accessibility or simulation mechanics). All tokens, breakpoints and state rules are defined once here and reflected in `src/styles.css`.

---

## 2. Colour Tokens
```css
/* ── Background & Surfaces ── */
--bg: #070B0E;                /* page background */
--surface: #0E1519;           /* card / panel base */
--surface-raised: #131C22;    /* raised elements */
--surface-high: #19252C;      /* subtle accent band */

/* ── Lines & Borders ── */
--line: #1B272E;              /* primary rule colour */
--line-strong: #26363F;       /* stronger rule (e.g. active card top) */
--line-bright: #465C69;       /* accent‑compatible rule */

/* ── Text ── */
--text: #EDF3F5;              /* primary copy */
--text-muted: #A9B8C1;        /* secondary copy */
--text-dim: #7F929D;          /* tertiary copy / disabled state */

/* ── Accent / Interactive ── */
--accent: #5BD9CD;            /* primary action / active state */
--accent-hover: #75E2D7;      /* hover / focus */
--accent-ink: #041A18;        /* ink for buttons using --accent */

/* ── Focus / Status ── */
--focus: #7EE6DC;             /* focus ring (exact rgb(126,230,220)) */

/* ── Warning / Caution ── */
--warning: #F2BF63;           /* population‑limit note / caution */

/* ── Danger / Error ── */
--danger: #FF8875;            /* WebGL‑fallback heading / critical errors */

/* ── Entity Kinds (non‑colour‑only identity) ── */
--kind-seeking: #77B5FF;      /* seeking – blue */
--kind-fleeing: #FFB658;      /* fleeing – amber‑orange */
--kind-neutral: #C5D1D9;      /* neutral – cool grey */

/* ── Relationship States (matrix) ── */
--rel-seek: #58D6CB;          /* row→col seeking – teal‑mint */
--rel-flee: #FF7F6B;          /* row→col fleeing – coral */
--rel-neutral: #93A6B2;       /* row→col neutral – slate */

/* ── Typography ── */
--font-display: "Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;
--font-ui: "Segoe UI Variable","Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif;
--font-mono: "Cascadia Mono","Cascadia Code",ui-monospace,Consolas,"SF Mono",Menlo,monospace;

--text-xs: 0.625rem;   /* 10px */
--text-sm: 0.75rem;    /* 12px */
--text-md: 0.875rem;   /* 14px */
--text-lg: 1rem;       /* 16px */
--text-xl: 1.25rem;    /* 20px */

--breakpoint-mobile: 639px;
--breakpoint-tablet: 1023px;
```

### Colour‑use notes
* **Never** rely on colour alone to convey entity kind or relationship state – each kind also has a distinct geometry (octahedron / tetrahedron / torus ring) and a shape glyph in the DOM.
* **Warning** (`--warning`) signals the population‑limit note; **danger** (`--danger`) signals WebGL‑fallback or critical errors.
* All colour contrasts are ≥ 4.84 : 1 on surfaces when tested with a Node script (see the baseline summary).

---

## 3. Typography Roles
| Role            | Font family                | Size        | Weight | Line‑height | Letter‑spacing |
|-----------------|----------------------------|-------------|--------|-------------|----------------|
| **Display**     | `--font-display`           | `clamp(2rem, 6vw, 3rem)` | 400    | 0.90        | 0.04em         |
| **Heading**     | `--font-ui` (uppercase)   | `clamp(1.25rem, 4vw, 2rem)` | 600    | 1.10        | 0.02em         |
| **Body / label**| `--font-ui`                | `var(--text-sm)` (12px) | 400    | 1.55        | 0.04em         |
| **Mono / code** | `--font-mono`              | `var(--text-sm)` (12px) | 400    | 1.20        | normal         |
| **Small / hint**| `--font-mono`              | `var(--text-xs)` (10px) | 400    | 1.30        | normal         |

*All headings use **uppercase** with the `--font-ui` family; the display family is reserved for the primary “MOTIF” logo and large numeric read‑outs.*

---

## 4. Layout & Breakpoints
| Breakpoint | Max width | Grid columns (world‑grid) | Emergence‑main layout |
|------------|-----------|---------------------------|-----------------------|
| **mobile** | ≤ 639 px  | `1fr` (one column)        | `flex direction: column` (`.emergence-main`) |
| **tablet** | 640 – 1023 px | `repeat(2, 1fr)` (two columns) | `flex direction: column` (all sections stacked) |
| **desktop**| ≥ 1024 px | `repeat(3, 1fr)` (three columns) | `display: grid` with two‑column layout: left column = `.emergence-stage`, right column = `.emergence-rail` |

*All media‑query thresholds match the existing Playwright test expectations (`.world-grid` column counts at 375 / 800 / 1280 px, `.emergence-main` `display:grid` at 1280 × 900 and `display:flex; flex‑direction:column` at 375 × 800).*

---

## 5. Component / State Rules
| Component / Element | State rule (CSS) | Visual cue |
|---------------------|------------------|------------|
| **world‑grid `.active-pro`** | `background: var(--surface-raised); border‑left: 2px solid var(--accent);` | Active prototype card stands out; no decorative dot (`::before` removed). |
| **world‑grid `.coming-soon`** | `background: var(--surface);`; `border‑top: 1px solid var(--line-strong);` | Dimmed, no alert dot, badge “Coming Soon”. |
| **`.emergence-button`** (CTA) | `background: var(--accent); color: var(--accent-ink); border: none; border‑radius: var(--radius);` (4 px) | Rectangular instrument button; hover `background: var(--accent-hover)`. |
| **`.status-chip`** | `display: inline‑flex; align‑items: center; gap: 8px; padding: 8px 12px; border: 1px solid var(--line-strong); border‑radius: var(--radius); background: var(--surface‑raised); color: var(--text);`; `::before { content: ''; width: 6px; height: 6px; background: var(--accent); }` | Small LED‑style indicator; **no pill** shape. |
| **`.cap-note`** | `margin‑top: 8px; font‑size: var(--text‑xs); color: var(--warning);` | “Population limit reached (120). Remove entities to add more.” |
| **`.rules-note`** | `margin‑top: 8px; font‑size: var(--text‑sm); color: var(--text‑dim);` | Holds “Rules updated. Changes apply from the next tick — reset to rerun from the starting configuration.” |
| **`.matrix‑lock‑note`** (visible when simulation **running**) | `margin‑top: 8px; font‑size: var(--text‑xs); color: var(--warning);` | “Rules are locked while the simulation runs. Pause it to edit relationships.” |
| **`.controls‑hint`** (visible when simulation **running**) | `margin‑top: 8px; font‑size: var(--text‑xs); color: var(--warning);` | “Pause the simulation to step one tick or edit the matrix.” |
| **`.webgl‑fallback`** | `border: 1px solid var(--danger);` `background: var(--surface);` | Shows when WebGL unavailable; heading uses `--danger`. |
| **`.reduced‑motion‑note`** | `margin‑top: 8px; font‑size: var(--text‑sm); color: var(--text‑dim);` + `@media (prefers‑reduced‑motion: reduce) { * { transition: none !important; animation: none !important; } }` | Honours system setting. |

### Persistent vs transient status
* **Persistent simulation state** – displayed in the single `role="status"` chip (`.status‑chip`). Values: `Paused`, `Running`, `Reset to tick 0`. **Never** overwritten by matrix edits or add/place actions.
* **Transient announcements** – rendered in a sr‑only live region `<p className="sr-only" aria‑live="polite" aria‑atomic="true" data‑testid="announcer">`. Text examples: “Rules updated: …”, “Stepped one tick.”, “Added 5 Seeking entities.” etc. No second `role="status”` may appear.

---

## 6. Accessibility / Reduced‑motion
* **Focus ring** – exact `2px solid var(--focus)` (`rgb(126,230,220)`) with `outline‑offset: 2px` (global `:focus‑visible` rule).
* **Reduced‑motion** – the global `@media (prefers‑reduced‑motion: reduce)` rule zeroes all `transition` and `animation` durations; the `.reduced‑motion‑note` becomes visible.
* **Keyboard focus flow** – body → Enter EMERGENCE → heading (‑1 tabindex) → Back button → exit; focus‑ring outline appears on the Back button when reached via Shift+Tab.
* **Screen‑reader** – single `role="status"` element (the chip). All transient messages live in a separate `<p aria‑live="polite">` without a `role` attribute.

---

## 7. Optional Compact Component Inventory
| Component | Token usage | Notes |
|-----------|-------------|-------|
| `.world-grid li .active-pro article` | `--surface‑raised`, `--accent` border‑left, `--radius` (4 px) | Height auto, spans 2 columns at ≥ 640 px. |
| `.world-grid li .coming‑soon article` | `--surface`, `--line‑strong` border‑top | No `::before` dot; badge “Coming Soon” uses `--text‑ muted`. |
| `.emergence-button` | `--accent`, `--accent‑ink`, `--radius` (4 px) | Full‑width on mobile; rectangular on desktop. |
| `.status-chip` | `--accent`, `--accent‑ink`, `--line‑strong`, `--radius` (2 px) | Single `role="status"`; text `Paused`/`Running`/`Reset to tick 0`. |
| `.cap-note` | `--warning` | Appears when `cannotAddFive` or `atCap`. |
| `.matrix-editor table` | `--line`, `--line‑strong` cell borders; `--rel‑seek` / `--rel‑flee` / `--rel‑neutral` `border‑left` on selects (desktop only). |
| `.legend‑kinds` / `.legend‑states` | `--kind‑*` / `--rel‑*` colours; `font‑size: var(--text‑sm)`. | Shape glyphs via SVG; colours are **supplementary**, never sole identity. |
| `.proto‑disclaimer` | `--text‑dim`, `--surface` background, `--line` top rule. | Bottom‑of‑screen note; never overwrites persistent status. |

---

## 8. Governance
* **Design contract** (`MOTIF‑DESIGN‑SYSTEM‑v1.md`) is the single source of truth for colour, typography, spacing and state rules.
* **UI‑modernisation plan** (`MOTIF‑UI‑MODERNIZATION‑PLAN.md`) captures implementation slices, verification steps and scope boundaries.
* Any deviation from the tokens must be approved by the owner and recorded in `DECISIONS.md`.
* The contract **does not** alter product logic, simulation mechanics, or accessibility requirements – those remain as defined in Phase‑2 acceptance audit.

---