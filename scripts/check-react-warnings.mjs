#!/usr/bin/env node
/**
 * check-react-warnings — fail when React 19 warns about something React 18 did
 * not. CI captures `npm test` output under both majors and passes both logs:
 *
 *   node scripts/check-react-warnings.mjs <react19-log> <react18-log>
 *
 * React 19 dropped the `Warning:` prefix from `console.error` and renamed some
 * messages, so lines are ANSI-stripped and normalized (prefix removed,
 * reactjs.org rewritten to react.dev, legacy `validateDOMNesting` wording mapped
 * to React 19's `In HTML, …` wording) before comparison. The React 18 log is
 * the baseline: a line present there is accepted. Any other matching line fails
 * unless it is in ALLOWLIST. Allowlist entries must name the upstream package
 * and version that emits the warning and are removed when upstream fixes it;
 * warnings that point into this repository are fixed instead.
 */
import { readFileSync } from 'node:fs';

const ANSI = new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, 'g');

/**
 * Messages React prints as warnings/errors in development, across 18 and 19.
 *
 * This list is only a detector: whether a detected line is *new* is decided by
 * the React 18 baseline, so listing a message both majors emit is harmless.
 * Audit it against the `console.error` calls in `react/cjs/*.development.js`
 * and `react-dom/cjs/*.development.js` whenever React upgrades; React 19 removed
 * the `Warning:` prefix, so anything missing here is invisible to the gate.
 */
const WARNING_HEADS = [
  /not wrapped in act/,
  /React does not recognize/,
  /Encountered two children with the same key/,
  /Each child in a list should have a unique/,
  /A props object containing a "key" prop/,
  /Invalid value for prop/,
  /Invalid DOM property/,
  /Invalid aria prop/,
  /In HTML, .* cannot be (a|the)/,
  /Received .* for a non-boolean attribute/,
  /A component is changing (an uncontrolled|a controlled) input/,
  /Cannot update a component/,
  /Maximum update depth exceeded/,
  /The result of getSnapshot should be cached/,
  /Invalid hook call/,
  /Rendered (more|fewer) hooks/,
  /Too many re-renders/,
  /Text content does not match server-rendered HTML/,
  /Hydration failed because/,
  /There was an error while hydrating/,
  /Cannot read properties of undefined \(reading/,
  // React 18 wording, kept for baseline detection.
  /validateDOMNesting/,
  // React 19 removals: 18 has no equivalent line, so these are always new.
  /Accessing element\.ref was removed in React 19/,
  /String refs are no longer supported/,
  /legacy contextTypes API which was removed in React 19/,
  /was removed in React 19/,
];

/** @type {RegExp[]} upstream-owned warnings only */
const ALLOWLIST = [];

const [react19Path, react18Path, ...rest] = process.argv.slice(2);
if (!react19Path || !react18Path || rest.length > 0) {
  console.error('usage: check-react-warnings.mjs <react19-log> <react18-log>');
  process.exit(1);
}

function normalize(line) {
  return (
    line
      .replace(ANSI, '')
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/^Warning:\s*/, '')
      .replace(/https:\/\/reactjs\.org/g, 'https://react.dev')
      // React 19 appends this to hydration/nesting messages; React 18 does not.
      .replace(/\s*This will cause a hydration error\./g, '')
      // React 18 capitalises "Text nodes"/"Whitespace text nodes"; 19 does not.
      .replace(/\bText nodes\b/g, 'text nodes')
      .replace(/\bWhitespace text nodes\b/g, 'whitespace text nodes')
      // React 18: "validateDOMNesting(...): <div> cannot appear as a descendant
      // of <p>." / "... as a child of ...". React 19 renamed the message.
      .replace(
        /^validateDOMNesting\(\.\.\.\): (.+?) cannot appear as a (descendant|child) of (.+?)\.?$/,
        'In HTML, $1 cannot be a $2 of $3.',
      )
  );
}

function isWarning(line) {
  const clean = line.replace(ANSI, '');
  // Vitest reporter lines can contain a warning-like test name and a duration
  // that differs between runs; they are output, not React console errors.
  if (/^\s*(?:[✔✓✗×]|FAIL|PASS)(?:\s|$)/.test(clean)) return false;
  // `node --test` prints TAP when stdout is not a TTY (Node 22 local runs), e.g.
  // "ok 7 - <test name>" / "not ok 7 - <test name>" / "# Subtest: <test name>".
  // A test name containing a warning string must not become a baseline line.
  if (/^\s*(?:not ok|ok)\s+\d+\s+-/.test(clean)) return false;
  if (
    /^\s*# (?:Subtest:|(?:tests|suites|pass|fail|cancelled|skipped|todo|duration_ms)\b)/.test(clean)
  ) {
    return false;
  }
  return /(?:^|\s)Warning:/.test(clean) || WARNING_HEADS.some((pattern) => pattern.test(clean));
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
      .filter((line) => isWarning(line))
      .map((line) => normalize(line))
      .filter((line) => line !== ''),
  );
}

const baseline = warningsIn(react18Path);
const react19Warnings = warningsIn(react19Path);
const unexpected = [...react19Warnings].filter(
  (line) => !baseline.has(line) && !ALLOWLIST.some((pattern) => pattern.test(line)),
);

if (unexpected.length > 0) {
  for (const line of unexpected) console.error(`unexpected React warning: ${line}`);
  // exitCode (not exit) so piped stderr drains instead of truncating the list.
  process.exitCode = 1;
} else {
  console.log(
    `no new React warnings (${react19Warnings.size} React 19 warning line(s), ${baseline.size} baseline line(s))`,
  );
}
