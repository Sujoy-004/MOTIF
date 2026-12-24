# MOTIF Project-Local Skills Provenance

Date: 2026-12-24  
Scope: project-local skills relevant to MOTIF design/3D engineering and the local skill lock manifest. This document records provenance for audit/reproducibility; it does not authorize new skill installs.

## Policy

- Project-local skills are developer tooling, not MOTIF runtime dependencies.
- No global OpenCode configuration was modified for this cleanup.
- No new skills were installed during the 2026-12-24 cleanup.
- Hooks are not enabled by MOTIF project config for these skills.

## Approved / present skills

| Skill | Source | Version / commit | License | Project-local path | Purpose | Notes |
|---|---|---|---|---|---|---|
| `impeccable` | pbakaus/impeccable (project-local install) | Skill 4.13.20 (`.opencode/skills/impeccable/.impeccable.json`); Engine 0.1.55 (`scripts/VERSION`) | Apache-2.0 (`.opencode/skills/impeccable/LICENSE`) | `.opencode/skills/impeccable/` + `.opencode/commands/impeccable.md` | UI design critique/polish workflows for web UI work | Local command uses `skill({ name: "impeccable" })` (no outdated global skill path). Scripts/data are bundled in the skill directory; no user-level engine cache is committed. External runtime downloads: none required by repository files. Hooks: disabled. |
| `threejs-react-three-fiber` | CloudAI-X/threejs-skills | `9dd1234d3a3bbc23be6d0d46bce63c2962b940c6` | See skill LICENSE in skill dir | `.agents/skills/threejs-react-three-fiber/` | R3F/Three.js integration guidance | Approved 3D engineering skill. No external runtime download required. |
| `threejs-performance` | CloudAI-X/threejs-skills | `9dd1234d3a3bbc23be6d0d46bce63c2962b940c6` | See skill LICENSE in skill dir | `.agents/skills/threejs-performance/` | Three.js performance guidance | Approved 3D engineering skill. |
| `threejs-materials` | CloudAI-X/threejs-skills | `9dd1234d3a3bbc23be6d0d46bce63c2962b940c6` | See skill LICENSE in skill dir | `.agents/skills/threejs-materials/` | Three.js materials guidance | Approved 3D engineering skill. |
| `threejs-lighting` | CloudAI-X/threejs-skills | `9dd1234d3a3bbc23be6d0d46bce63c2962b940c6` | See skill LICENSE in skill dir | `.agents/skills/threejs-lighting/` | Three.js lighting guidance | Approved 3D engineering skill. |
| `frontend-design` | anthropics/skills | `c82f95bc9d46711013adb11f692bcd915f559ce0` | See skill LICENSE in skill dir | `.agents/skills/frontend-design/` | Frontend design guidance | Preserved existing skill. |
| `web-design-guidelines` | vercel-labs/agent-skills | `18e8440f8e9eebe072fe1617bf19af957e942a97` | See skill LICENSE in skill dir | `.agents/skills/web-design-guidelines/` | Web UI guideline review | Preserved existing skill. |
| `threejs-react` | breakerh/threejs-react-skill | `78406e001cdc99497af0cbd6bedb0234ac8cb3e0` | See skill LICENSE in skill dir | `.agents/skills/threejs-react/` | Three.js/React guidance | Preserved existing skill. |
| `hallmark` | Nutlope/hallmark | `04977e15f3dfd6ee4b74c887dac3eb52665d6c92` | See skill LICENSE in skill dir | `.agents/skills/hallmark/` | Hallmark design skill | Installed but **not** activated for MOTIF redesign workflows (per AGENTS.md/MOTIF guidance). |

## Other existing project-local skills

Additional engineering skills are present under `.agents/skills/` (e.g., Chrome DevTools, Matt Pocock engineering skills, Vercel React best practices) and are tracked in `skills-lock.json`. They were preserved as legitimate existing local skill files; this cleanup did not audit or modify their behavior.

## Lock manifest

- `skills-lock.json` is the project skill lock manifest (existing schema preserved).
- It contains entries for the CloudAI-X, frontend-design, web-design-guidelines, threejs-react, hallmark, and other installed skills listed above.
- `impeccable` is tracked by its local `.impeccable.json` / script VERSION metadata rather than a `skills-lock.json` entry.

## Install / update procedure (no new installs performed)

- Do not install or update skills without explicit owner approval.
- If an approved update is later authorized, use the original skill source/installer, record the exact version/commit and license, update `skills-lock.json` where applicable, and update this provenance record.
- Keep global skill engines/caches outside the repository; do not commit user-level caches.

## Compatibility caveats

- Skills are guidance/tooling only; MOTIF runtime remains HTML5 + React + React Three Fiber + Three.js with no added runtime dependencies.
- Impeccable scripts are large text/bundled JS assets; they are not runtime binaries.
- Graphify local integration is intentionally not versioned (see AGENTS.md) and is ignored by `.gitignore`.
