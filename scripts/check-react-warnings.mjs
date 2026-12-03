#!/usr/bin/env node
/**
 * check-react-warnings — fail when React 19 warns about something React 18 did
 * not. CI captures `npm test` output under both majors and passes both logs:
 *
 *   node scripts/check-react-warnings.mjs <react19-log> <react18-log>
 *
 * The React 18 log is the baseline: a line present there is accepted. Any other
 * matching line fails unless it is in ALLOWLIST. Allowlist entries must name the
 * upstream package and version that emits the warning and are removed when
 * upstream fixes it; warnings that point into this repository are fixed instead.
 */
import { readFileSync } from 'node:fs';

const WARNING_PATTERN =
  /(?:^|\s)Warning:|not wrapped in act|validateDOMNesting|React does not recognize/;

/** @type {RegExp[]} upstream-owned warnings only */
const ALLOWLIST = [];

const [react19Path, react18Path, ...rest] = process.argv.slice(2);
if (!react19Path || !react18Path || rest.length > 0) {
  console.error('usage: check-react-warnings.mjs <react19-log> <react18-log>');
  process.exit(1);
}

function warningsIn(file) {
  let contents;
  try {
    contents = readFileSync(file, 'utf8');
  } catch (error) {
    console.error(`cannot read ${file}: ${error.message}`);
    process.exit(1);
  }
  if (contents.trim() === '') {
    console.error(`${file} is empty; capture the full test output`);
    process.exit(1);
  }
  return new Set(
    contents
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line !== '' && WARNING_PATTERN.test(line)),
  );
}

const baseline = warningsIn(react18Path);
const unexpected = [...warningsIn(react19Path)].filter(
  (line) => !baseline.has(line) && !ALLOWLIST.some((pattern) => pattern.test(line)),
);

if (unexpected.length > 0) {
  for (const line of unexpected) console.error(`unexpected React warning: ${line}`);
  process.exit(1);
}

console.log(`no new React warnings (${baseline.size} baseline line(s))`);
