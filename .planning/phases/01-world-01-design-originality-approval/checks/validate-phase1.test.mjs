/**
 * validate-phase1.test.mjs
 *
 * node:test coverage for the dependency-free Phase 01 documentation validator.
 * Created 2026-12-21 during the GSD verification pass (the planned test never
 * existed during Phase 01 execution). Run with:
 *
 *   node --test validate-phase1.test.mjs
 *
 * No package installation is required; only Node built-ins are used.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  BANNED_CLAIM_RE,
  classifyLedgerRow,
  collectPriorArtRows,
  collectSectionNumbers,
  hasThresholdMarker,
  isRefutationLine,
  isSeparatorRow,
  ownershipProblems,
  parseSignOff,
  runChecks,
  splitRow,
} from './validate-phase1.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');

test('splitRow parses table rows and rejects prose', () => {
  assert.deepEqual(splitRow('| 1 | Item | Approved | S_J_Y | 2026-12-21 |'), [
    '1',
    'Item',
    'Approved',
    'S_J_Y',
    '2026-12-21',
  ]);
  assert.equal(splitRow('not a table row'), null);
  assert.equal(splitRow('- a list item | with a pipe |'), null);
});

test('isSeparatorRow recognizes markdown separators only', () => {
  assert.equal(isSeparatorRow(['---', '---', ':---:']), true);
  assert.equal(isSeparatorRow(['#', 'Item', 'Status']), false);
  assert.equal(isSeparatorRow([]), false);
});

test('hasThresholdMarker requires an explicit marker for numbers', () => {
  assert.equal(hasThresholdMarker('TBD - owner approval required'), true);
  assert.equal(hasThresholdMarker('n/a - observable/binary (no numeric threshold)'), true);
  assert.equal(hasThresholdMarker('supported by evidence'), true);
  assert.equal(hasThresholdMarker('ship at 60 fps'), false);
});

test('isRefutationLine separates a banned claim from its explicit refutation', () => {
  assert.equal(isRefutationLine('This assessment makes no unprecedented claim.'), true);
  assert.equal(isRefutationLine('Banned claims / NOT claimed: "unique mechanic"'), true);
  assert.equal(isRefutationLine('The mechanic is unprecedented.'), false);
  assert.equal(BANNED_CLAIM_RE.test('first-ever mechanic'), true);
});

test('classifyLedgerRow accepts fully set, fully unset, and rejects partial rows', () => {
  const approved = classifyLedgerRow([
    '1',
    'Core direction',
    '§4',
    'Approved',
    'notes',
    'S_J_Y',
    '2026-12-21',
  ]);
  assert.equal(approved.valid, true);
  assert.equal(approved.complete, true);

  const unset = classifyLedgerRow(['2', 'Item', '§7', 'unset', 'notes', 'unset', 'unset']);
  assert.equal(unset.valid, true);
  assert.equal(unset.complete, false);

  const partial = classifyLedgerRow(['3', 'Item', '§8', 'Approved', 'notes', '', '']);
  assert.equal(partial.valid, false);

  const wrongShape = classifyLedgerRow(['4', 'Item', 'Approved']);
  assert.equal(wrongShape.valid, false);
});

test('parseSignOff never infers an owner decision from unchecked boxes', () => {
  const unsigned = parseSignOff(
    '- [ ] reviewed spec\n- **Decision:** [ ] APPROVED   [ ] APPROVED WITH CONDITIONS   [ ] RETURNED FOR CHANGES\n- **Owner:** ________________  **Date:** ________________  **Signature / record reference:** ________________',
  );
  assert.equal(unsigned.signed, false);
  assert.equal(unsigned.unchecked, 4); // one review box + three decision options

  const incomplete = parseSignOff('- **Decision:** [x] APPROVED\n- **Owner:**  **Date:**  **Signature / record reference:** ');
  assert.equal(incomplete.signed, true);
  assert.equal(incomplete.owner, '');
  assert.equal(incomplete.date, '');

  const signed = parseSignOff(
    '- **Decision:** [x] APPROVED\n- **Owner:** S_J_Y  **Date:** 2026-12-21  **Signature / record reference:** ledger-2026-12-21',
  );
  assert.equal(signed.signed, true);
  assert.equal(signed.owner, 'S_J_Y');
  assert.equal(signed.date, '2026-12-21');
  assert.equal(signed.signature, 'ledger-2026-12-21');
});

test('collectPriorArtRows returns PA ids with their tier cell', () => {
  const fixture = [
    '| PA-ID | System | Source | Observed on | Tier (D-03) | Method |',
    '|---|---|---|---|---|---|',
    '| PA-01 | Tidepool | url | date | Verified (store page) | fetch |',
    '| PA-02 | Boids | url | date | Reported | fetch |',
    '| not-a-row | x | y | z | w | v |',
  ].join('\n');
  assert.deepEqual(collectPriorArtRows(fixture), [
    { id: 'PA-01', tier: 'Verified (store page)' },
    { id: 'PA-02', tier: 'Reported' },
  ]);
});

test('collectSectionNumbers reads only numbered level-two headings', () => {
  const fixture = '## 0. Control\n## 1. Intent\n### 1.1 Subsection\n## 15. Traceability\n## Not numbered';
  assert.deepEqual(collectSectionNumbers(fixture), [0, 1, 15]);
});

test('ownershipProblems flags rows without W01 or with W02-W05 tags', () => {
  const fixture = [
    '| MECH-A-01 | W01 | thing |',
    '| MECH-B-01 | W02 | thing |',
    '| AC-C-1 | W01 | criterion | W03 |',
    '| prose | W01 | not a criterion |',
  ].join('\n');
  const problems = ownershipProblems(fixture);
  assert.equal(problems.length, 3); // MECH-B-01 owner + MECH-B-01 W02 tag + AC-C-1 W03 tag
  assert.match(problems.join('\n'), /MECH-B-01/);
  assert.match(problems.join('\n'), /AC-C-1/);
});

test('validator passes all checks against the current Phase 01 documentation', () => {
  const results = runChecks(REPO_ROOT);
  const failures = results.filter((result) => !result.ok);
  assert.deepEqual(
    failures.map((failure) => `${failure.id}: ${failure.detail}`),
    [],
  );
  assert.equal(results.length, 14);
});
