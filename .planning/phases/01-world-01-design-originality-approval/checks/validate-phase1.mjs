#!/usr/bin/env node
/**
 * validate-phase1.mjs
 *
 * Dependency-free documentation validator for MOTIF GSD Phase 01
 * (World 01 Design & Originality Approval).
 *
 * History: this validator and its test were planned during Phase 01 execution
 * but were never created then; the phase used direct shell checks instead
 * (see 01-VALIDATION-REPORT.md). They were created on 2026-12-21 during the
 * GSD verification pass to close the recorded Nyquist gap. This script only
 * reads documentation and reports; it never writes or modifies files.
 *
 * Usage:
 *   node validate-phase1.mjs [--root <repository-root>]
 *
 * Exit codes: 0 = all checks pass (warnings allowed), 1 = one or more FAIL.
 */

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const CHECKS_DIR = dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = resolve(CHECKS_DIR, '..', '..', '..', '..');

export const ROOT_DOCS = ['PROJECT.md', 'DECISIONS.md', 'ROADMAP.md', 'AGENTS.md'];
export const REQUIRED_REQS = ['REQ-originality-prior-art', 'REQ-owner-authority'];
export const LEDGER_STATUSES = ['Approved', 'Unapproved', 'Deferred', 'Conditional'];
export const BANNED_CLAIM_RE =
  /first-ever|unprecedented|no other game|revolutionary mechanic|only game that|unique mechanic/i;
const REFUTATION_RE =
  /\b(banned|not claimed|no |never|cannot|can't|prohibit|must not|refut|makes no)\b/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/* ------------------------------------------------------------------ */
/* Pure helpers (unit-tested by validate-phase1.test.mjs)              */
/* ------------------------------------------------------------------ */

export function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

/** Split a Markdown table row into trimmed cells. Returns null if not a row. */
export function splitRow(line) {
  const trimmed = String(line).trim();
  if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) return null;
  return trimmed
    .slice(1, -1)
    .split('|')
    .map((cell) => cell.trim());
}

/** A row is a separator when every cell is dashes/colons only. */
export function isSeparatorRow(cells) {
  return Array.isArray(cells) && cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

/**
 * True when a criterion row that contains digits also carries an explicit
 * threshold marker. Mirrors the Phase 01 threshold discipline: a number is
 * only allowed with evidence, TBD, owner approval, or an explicit n/a note.
 */
export function hasThresholdMarker(text) {
  return /TBD|evidence|no numeric threshold|owner approval|n\/a/i.test(String(text));
}

/** True when a line containing a banned phrase is an explicit refutation. */
export function isRefutationLine(line, bannedRe = BANNED_CLAIM_RE, refutationRe = REFUTATION_RE) {
  return bannedRe.test(String(line)) && refutationRe.test(String(line));
}

/**
 * Classify one numbered approval-ledger row.
 * Shape: | # | Item | Section | Status | Conditions | Initials | Date |
 */
export function classifyLedgerRow(cells) {
  if (!Array.isArray(cells) || cells.length !== 7) {
    return { number: null, status: null, initials: null, date: null, valid: false, complete: false };
  }
  const [num, , , status, , initials, date] = cells;
  const number = /^\d+$/.test(num) ? Number(num) : null;
  const normalizedStatus = status === 'unset' ? 'unset' : status;
  const normalizedInitials = initials === 'unset' ? '' : initials;
  const normalizedDate = date === 'unset' ? '' : date;

  let valid = number !== null;
  let complete = false;

  if (normalizedStatus === 'unset') {
    valid = valid && normalizedInitials === '' && normalizedDate === '';
  } else if (LEDGER_STATUSES.includes(normalizedStatus)) {
    valid = valid && normalizedInitials !== '' && DATE_RE.test(normalizedDate);
    complete = valid;
  } else {
    valid = false;
  }

  return {
    number,
    status: normalizedStatus,
    initials: normalizedInitials,
    date: normalizedDate,
    valid,
    complete,
  };
}

/** Parse the D-17 sign-off block without ever inventing an owner decision. */
export function parseSignOff(sectionText) {
  const text = String(sectionText);
  const checked = (text.match(/\[[xX]\]/g) || []).length;
  const unchecked = (text.match(/\[ \]/g) || []).length;
  const decisionLine = text.split(/\r?\n/).find((line) => line.includes('**Decision:**')) || '';
  const ownerLine = text.split(/\r?\n/).find((line) => line.includes('**Owner:**')) || '';
  const owner = (ownerLine.match(/\*\*Owner:\*\*\s*([^]*?)\s*\*\*Date:\*\*/) || [])[1] || '';
  const date = (ownerLine.match(/\*\*Date:\*\*\s*([^]*?)\s*\*\*Signature/) || [])[1] || '';
  const signature = (ownerLine.match(/\*\*Signature \/ record reference:\*\*\s*(.*)$/) || [])[1] || '';
  const decisionChecked = /\[[xX]\]/.test(decisionLine);

  return {
    checked,
    unchecked,
    decisionChecked,
    owner: owner.trim(),
    date: date.trim(),
    signature: signature.trim(),
    signed: decisionChecked,
  };
}

/** Return PA-ID rows with their D-03 tier cell. */
export function collectPriorArtRows(text) {
  const rows = [];
  for (const line of String(text).split(/\r?\n/)) {
    const cells = splitRow(line);
    if (!cells) continue;
    if (/^PA-\d+$/.test(cells[0])) {
      rows.push({ id: cells[0], tier: cells[4] || '' });
    }
  }
  return rows;
}

/** Count numbered `## ` sections and return their leading numbers. */
export function collectSectionNumbers(text) {
  const numbers = [];
  for (const line of String(text).split(/\r?\n/)) {
    const match = /^## (\d+)\./.exec(line);
    if (match) numbers.push(Number(match[1]));
  }
  return numbers;
}

/** True when every W01 MECH/AC row is owned by W01 and no other world tags it. */
export function ownershipProblems(text) {
  const problems = [];
  for (const line of String(text).split(/\r?\n/)) {
    const cells = splitRow(line);
    if (!cells) continue;
    if (!/^(MECH|AC)-/.test(cells[0])) continue;
    if (cells[1] !== 'W01') problems.push(`${cells[0]}: owner=${cells[1] || '(missing)'}`);
    if (/W0[2-5]/.test(line)) problems.push(`${cells[0]}: carries a W02-W05 tag`);
  }
  return problems;
}

/* ------------------------------------------------------------------ */
/* Checks                                                             */
/* ------------------------------------------------------------------ */

function read(root, relative) {
  return readFileSync(join(root, relative), 'utf8');
}

function checkRootDocs(root) {
  const baseline = JSON.parse(
    read(root, '.planning/phases/01-world-01-design-originality-approval/checks/root-docs.sha256.json'),
  );
  const mismatches = [];
  for (const doc of ROOT_DOCS) {
    const expected = baseline[doc];
    if (!expected) {
      mismatches.push(`${doc}: no baseline entry`);
      continue;
    }
    const actual = sha256(readFileSync(join(root, doc)));
    if (actual !== expected) mismatches.push(`${doc}: ${actual} != ${expected}`);
  }
  return {
    ok: mismatches.length === 0,
    detail:
      mismatches.length === 0
        ? `4/4 root authority documents match the Phase 01 SHA-256 baseline`
        : mismatches.join('; '),
  };
}

function checkImplementationGuard(root) {
  const forbidden = [
    'package.json',
    'package-lock.json',
    'yarn.lock',
    'pnpm-lock.yaml',
    'node_modules',
    'src',
  ];
  const present = forbidden.filter((entry) => existsSync(join(root, entry)));
  return {
    ok: present.length === 0,
    detail:
      present.length === 0
        ? `no application implementation artifacts (${forbidden.join(', ')})`
        : `unexpected implementation artifacts: ${present.join(', ')}`,
  };
}

function checkDesignSpecSections(root) {
  const numbers = collectSectionNumbers(read(root, 'docs/world-01-emergence/DESIGN-SPEC.md'));
  const expected = Array.from({ length: 16 }, (_, index) => index);
  const ok = numbers.length === 16 && expected.every((n) => numbers.includes(n));
  return {
    ok,
    detail: ok ? '16 sections present (## 0 through ## 15)' : `sections found: ${numbers.join(', ')}`,
  };
}

function checkDesignSpecOwnership(root) {
  const problems = ownershipProblems(read(root, 'docs/world-01-emergence/DESIGN-SPEC.md'));
  return {
    ok: problems.length === 0,
    detail: problems.length === 0 ? 'all MECH/AC rows carry W01; no W02-W05 row tags' : problems.join('; '),
  };
}

function checkDesignSpecThresholds(root) {
  const offenders = [];
  for (const line of read(root, 'docs/world-01-emergence/DESIGN-SPEC.md').split(/\r?\n/)) {
    const cells = splitRow(line);
    if (!cells || !/^(MECH|AC)-/.test(cells[0])) continue;
    if (/\d/.test(line) && !hasThresholdMarker(line)) offenders.push(cells[0]);
  }
  return {
    ok: offenders.length === 0,
    detail:
      offenders.length === 0
        ? 'every digit-bearing criterion row carries a TBD/evidence/no-threshold marker'
        : `rows with unmarked numbers: ${offenders.join(', ')}`,
  };
}

function parseApprovalRecord(root) {
  const text = read(root, 'docs/world-01-emergence/OWNER-APPROVAL-RECORD.md');
  const lines = text.split(/\r?\n/);
  const ledger = [];
  for (const line of lines) {
    const cells = splitRow(line);
    if (cells && /^\d+$/.test(cells[0])) ledger.push(classifyLedgerRow(cells));
  }
  const signOffStart = lines.findIndex((line) => line.startsWith('## 3. Final sign-off'));
  const section4Start = lines.findIndex((line) => line.startsWith('## 4.'));
  const signOffText =
    signOffStart >= 0
      ? lines.slice(signOffStart, section4Start > signOffStart ? section4Start : undefined).join('\n')
      : '';
  return { text, ledger, signOff: parseSignOff(signOffText) };
}

function checkLedgerShape(root) {
  const { ledger } = parseApprovalRecord(root);
  const numbers = ledger.map((row) => row.number).sort((a, b) => a - b);
  const expected = Array.from({ length: 17 }, (_, index) => index + 1);
  const invalid = ledger.filter((row) => !row.valid).map((row) => row.number ?? '?');
  const ok =
    ledger.length === 17 &&
    invalid.length === 0 &&
    expected.every((n, index) => numbers[index] === n);
  return {
    ok,
    detail: ok
      ? `17 ledger rows x 7 columns; every row is fully set or fully unset (no partial owner entry)`
      : `rows=${ledger.length}; invalid=${invalid.join(',') || 'none'}; numbers=${numbers.join(',')}`,
  };
}

function checkAuthorityRegister(root) {
  const lines = read(root, 'docs/world-01-emergence/OWNER-APPROVAL-RECORD.md').split(/\r?\n/);
  const start = lines.findIndex((line) => line.startsWith('## 2. Authority register'));
  const end = lines.findIndex((line) => line.startsWith('## 3.'));
  const rows = [];
  for (const line of lines.slice(start + 1, end)) {
    const cells = splitRow(line);
    if (!cells || isSeparatorRow(cells) || cells[0] === 'Item') continue;
    rows.push(cells);
  }
  const problems = [];
  for (const cells of rows) {
    const status = cells[1] || '';
    if (status.startsWith('requires explicit owner authorization')) continue;
    if (/authorized-by|not requested/.test(status)) {
      if (!cells[2]) problems.push(`${cells[0]}: ${status} without owner initials/date`);
    } else {
      problems.push(`${cells[0]}: unrecognized status "${status}"`);
    }
  }
  return {
    ok: rows.length === 6 && problems.length === 0,
    detail:
      rows.length === 6 && problems.length === 0
        ? '6 authority-register rows, each gated or explicitly authorized'
        : `rows=${rows.length}; ${problems.join('; ')}`,
  };
}

function checkSignOffIntegrity(root) {
  const { signOff } = parseApprovalRecord(root);
  if (!signOff.signed) {
    return {
      ok: true,
      detail: `unsigned owner-only gate preserved (checked=${signOff.checked}, unchecked=${signOff.unchecked}); no owner decision inferred`,
    };
  }
  const ok = Boolean(signOff.owner && signOff.date && signOff.signature);
  return {
    ok,
    detail: ok
      ? `signed decision with owner "${signOff.owner}", date "${signOff.date}" and record reference`
      : 'a decision option is checked but owner/date/signature is blank',
  };
}

function checkPriorArtTiers(root) {
  const rows = collectPriorArtRows(read(root, 'docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md'));
  const bad = rows.filter((row) => !/verified|reported|unverified/i.test(row.tier)).map((row) => row.id);
  return {
    ok: rows.length >= 12 && bad.length === 0,
    detail:
      rows.length >= 12 && bad.length === 0
        ? `${rows.length} PA rows, each with a D-03 evidence tier (Verified/Reported/Unverified)`
        : `rows=${rows.length}; missing tier: ${bad.join(',') || 'none'}`,
  };
}

function planFiles(root) {
  return readdirSync(join(root, '.planning/phases/01-world-01-design-originality-approval'))
    .filter((name) => /^01-\d+-PLAN\.md$/.test(name))
    .sort();
}

function checkRequirementTraceability(root) {
  const missing = [];
  for (const file of planFiles(root)) {
    const text = read(root, join('.planning/phases/01-world-01-design-originality-approval', file));
    for (const req of REQUIRED_REQS) {
      if (!text.includes(req)) missing.push(`${file}:${req}`);
    }
  }
  return {
    ok: missing.length === 0,
    detail: missing.length === 0 ? `${REQUIRED_REQS.length}/${REQUIRED_REQS.length} requirement IDs present in all 5 plans` : missing.join(', '),
  };
}

function checkDecisionTraceability(root) {
  const all = planFiles(root)
    .map((file) => read(root, join('.planning/phases/01-world-01-design-originality-approval', file)))
    .join('\n');
  const missing = [];
  for (let i = 1; i <= 17; i += 1) {
    const id = `D-${String(i).padStart(2, '0')}`;
    if (!all.includes(id)) missing.push(id);
  }
  return {
    ok: missing.length === 0,
    detail: missing.length === 0 ? 'D-01 through D-17 all traced in the five plans' : `missing: ${missing.join(', ')}`,
  };
}

function checkBannedClaims(root) {
  const files = [
    'docs/world-01-emergence/DESIGN-SPEC.md',
    'docs/world-01-emergence/PRIOR-ART-ORIGINALITY-ASSESSMENT.md',
    'docs/world-01-emergence/ACCEPTANCE-GATES.md',
    'docs/world-01-emergence/OWNER-APPROVAL-RECORD.md',
    'HANDS-ON-REVIEW-LOG.md',
  ];
  const violations = [];
  for (const file of files) {
    read(root, file)
      .split(/\r?\n/)
      .forEach((line, index) => {
        if (BANNED_CLAIM_RE.test(line) && !isRefutationLine(line)) {
          violations.push(`${file}:${index + 1}`);
        }
      });
  }
  return {
    ok: violations.length === 0,
    detail:
      violations.length === 0
        ? 'no unqualified banned originality claim; all hits are explicit refutations'
        : `unqualified banned claims at ${violations.join(', ')}`,
  };
}

function checkHandsOnEvidence(root) {
  const text = read(root, 'HANDS-ON-REVIEW-LOG.md');
  const limitationRows = (text.match(/^\| L-\d+ /gm) || []).length;
  const hasTwoColumn =
    text.includes('Source-page evidence') && text.includes('Hands-on observation');
  const claimsTested = /\bhands-on tested\b/i.test(text);
  const ok = hasTwoColumn && limitationRows >= 6 && !claimsTested;
  return {
    ok,
    detail: ok
      ? `two-column evidence separation present; ${limitationRows} limitation rows; no "hands-on tested" claim`
      : `two-column=${hasTwoColumn}; limitation rows=${limitationRows}; hands-on-tested claim=${claimsTested}`,
  };
}

function checkValidationReport(root) {
  const path = '.planning/phases/01-world-01-design-originality-approval/01-VALIDATION-REPORT.md';
  if (!existsSync(join(root, path))) return { ok: true, warn: true, detail: 'validation report absent' };
  const text = read(root, path);
  const hasEvidence = /exit code/i.test(text) && /Command:/i.test(text);
  return {
    ok: hasEvidence,
    detail: hasEvidence
      ? 'validation report present with recorded commands and exit codes'
      : 'validation report present but lacks command/exit-code evidence',
  };
}

export function runChecks(root = DEFAULT_ROOT) {
  const checks = [
    ['root-docs-integrity', () => checkRootDocs(root)],
    ['implementation-guard', () => checkImplementationGuard(root)],
    ['design-spec-sections', () => checkDesignSpecSections(root)],
    ['design-spec-world-ownership', () => checkDesignSpecOwnership(root)],
    ['design-spec-threshold-markers', () => checkDesignSpecThresholds(root)],
    ['approval-ledger-shape', () => checkLedgerShape(root)],
    ['authority-register', () => checkAuthorityRegister(root)],
    ['signoff-integrity', () => checkSignOffIntegrity(root)],
    ['prior-art-evidence-tiers', () => checkPriorArtTiers(root)],
    ['requirement-traceability', () => checkRequirementTraceability(root)],
    ['decision-traceability', () => checkDecisionTraceability(root)],
    ['banned-claims', () => checkBannedClaims(root)],
    ['hands-on-evidence-integrity', () => checkHandsOnEvidence(root)],
    ['validation-report-evidence', () => checkValidationReport(root)],
  ];
  return checks.map(([id, run]) => ({ id, ...run() }));
}

export function main(argv = process.argv.slice(2)) {
  const rootIndex = argv.indexOf('--root');
  const root = rootIndex >= 0 && argv[rootIndex + 1] ? resolve(argv[rootIndex + 1]) : DEFAULT_ROOT;
  const results = runChecks(root);
  let failed = 0;
  for (const result of results) {
    if (!result.ok) failed += 1;
    const label = result.ok ? (result.warn ? 'WARN' : 'PASS') : 'FAIL';
    console.log(`${label} ${result.id}: ${result.detail}`);
  }
  console.log(`\n${results.length - failed}/${results.length} checks passed (root: ${root})`);
  if (failed > 0) {
    console.log(`${failed} check(s) FAILED`);
    return 1;
  }
  console.log('PHASE 1 DOCUMENTATION VALIDATION PASSED');
  return 0;
}

const isMain =
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url;

if (isMain) {
  process.exitCode = main();
}
