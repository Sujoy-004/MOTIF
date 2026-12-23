---
phase: "02"
slug: "platform-foundation-motif-shell"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (default: high)
threats_open: 0
asvs_level: 1
created: "2026-12-23"
---

# Phase 02 — Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

This register was built **retroactively** because `02-PLAN.md` contains no `<threat_model>` block. The auditor constructed a STRIDE register from the implementation, then verified mitigations at ASVS L1 depth (`block_on: high`). No runtime or production security guarantee is claimed beyond the evidence below.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| User → DOM/UI | Matrix selects, kind radios, pointer/keyboard placement, control buttons | Non-sensitive local experiment configuration |
| Browser ↔ server | Static assets from the loopback Vite dev/preview server; no API | Public build output only |
| Application ↔ network | No outbound requests, no third-party origins, no telemetry | None |
| Application ↔ storage | No cookies, localStorage, sessionStorage, IndexedDB or files | None |
| npm registry/cache → build | 11 pinned packages, `--ignore-scripts` install | Third-party build-time code |
| Developer machine → repo | Local source, lockfile, logs (uncommitted) | Non-sensitive project files |

---

## Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation | Status |
|-----------|----------|-----------|----------|-------------|------------|--------|
| T-02-01 | Spoofing | External resource loads | medium | mitigate | CSP `default/img/font-src 'self'`; no external URLs in `src/` or CSS | closed |
| T-02-02 | Spoofing | Framing / clickjacking | medium | mitigate | `frame-ancestors 'none'` in dev and prod headers (correctly omitted from meta) | closed |
| T-02-03 | Tampering | DOM XSS via UI input | high | mitigate | React text/attribute rendering only; no `innerHTML`/`eval`/`document.write`; prod `script-src 'self'` | closed |
| T-02-04 | Tampering | Production CSP weakness | high | mitigate | Strict production policy: no `unsafe-inline`/`unsafe-eval`, `object-src 'none'`, `base-uri 'self'`, `form-action 'none'` | closed |
| T-02-05 | Tampering | Dev CSP relaxation leaking to prod | high | mitigate | Dev policy selected only when `ctx.server` exists; built HTML verified strict | closed |
| T-02-06 | Tampering | Supply-chain / floating versions | high | mitigate | 11 exact pins; lockfile matches; offline install documented with `--ignore-scripts` (lockfile uncommitted pending owner commit authorization) | closed |
| T-02-07 | Tampering | Dev/preview server beyond loopback | medium | mitigate | `host: 127.0.0.1`, `strictPort`; preview script pins host | closed |
| T-02-08 | Tampering | Unvalidated matrix input | low | mitigate | Native select limits values; engine treats unknown states as zero contribution | closed |
| T-02-09 | Repudiation | No action audit trail | low | accept | Local single-user app with no accounts, persistence or shared state; reproducibility via seed/tick/matrix | open — below high threshold (accepted) |
| T-02-10 | Information Disclosure | Network exfiltration / telemetry | high | mitigate | No fetch/XHR/WebSocket/sendBeacon in `src/`; `connect-src 'self'` | closed |
| T-02-11 | Information Disclosure | Local persistence / cookies | medium | mitigate | No storage or cookie APIs; privacy line and README state data stays local | closed |
| T-02-12 | Information Disclosure | Global test hooks in production bundle | low | accept | `window.__motifScene`/`__motifCamera` are read-only refs, require same-origin script execution (blocked by strict CSP), contain no user data; dev/test hook for D-04 | open — below high threshold (accepted) |
| T-02-13 | Information Disclosure | Source maps / secrets | low | mitigate | No source maps in `dist/`; no secret files; no secrets in source or configs | closed |
| T-02-14 | Denial of Service | Unbounded population O(n²) | medium | mitigate | `MAX_ENTITIES = 120`; cap guards and disabled controls with cap copy | closed |
| T-02-15 | Denial of Service | rAF spiral of death | low | mitigate | Max 5 steps per frame; `cancelAnimationFrame` cleanup | closed |
| T-02-16 | Denial of Service | NaN/instability on coincident entities | medium | mitigate | Id-hash fallback, accel/speed clamps, reflective bounds; unit tests cover finiteness, determinism, 600-tick bounds | closed |
| T-02-17 | Denial of Service | WebGL unavailable | low | mitigate | Error boundary + R3F fallback panel; controls disabled when WebGL fails | closed |
| T-02-18 | Elevation of Privilege | Arbitrary JS execution | high | mitigate | No eval/new Function/inline script; prod `script-src 'self'` | closed |
| T-02-19 | Elevation of Privilege | Install-time lifecycle scripts | medium | mitigate | `--ignore-scripts` documented; no lifecycle hooks in `package.json` | closed |
| T-02-20 | Elevation of Privilege | MIME sniffing | low | mitigate | `x-content-type-options: nosniff` in dev and prod; asserted in smoke |

*Status: open · closed · open — below high threshold (non-blocking)*
*Severity: critical > high > medium > low — only open threats at or above `block_on` count toward `threats_open`*
*Disposition: mitigate (implementation required) · accept (documented risk) · transfer (third-party)*

**Severity summary:** 20 threats · 18 closed · 2 open (both low, below `block_on: high`) · **threats_open: 0**.

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-02-09 | T-02-09 | No action audit trail is intentional for a local, single-user, accountless, non-persistent prototype. Experiment state is reproducible from the seed, tick and matrix, so there is no shared-state repudiation surface. Revisit if accounts, sharing or persistence are added. | Phase 2 closure workflow (owner-delegated directive, 2026-12-23) | 2026-12-23 |
| AR-02-12 | T-02-12 | `window.__motifScene` / `window.__motifCamera` are read-only Three.js references used by the D-04 Playwright tests. They expose no user data, require same-origin script execution (blocked by the strict production CSP), and are low severity. Gate behind a test-only flag before any production release. | Phase 2 closure workflow (owner-delegated directive, 2026-12-23) | 2026-12-23 |

*Accepted risks do not resurface in future audit runs.*

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-23 | 20 | 18 | 2 (both low, non-blocking) | gsd-security-auditor (retroactive STRIDE, ASVS L1) |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-12-23 (evidence-based audit; no runtime or production security guarantee claimed)
