#!/usr/bin/env node
/**
 * check-react-warnings — fail when React 19 warns about something React 18 did
 * not. CI captures `npm test` output under both majors and passes both logs:
 *
 *   node scripts/check-react-warnings.mjs <react19-log> <react18-log>
 *
 * React 19 dropped the `Warning:` prefix from `console.error` and renamed some
 * messages, so lines are ANSI-stripped and normalized (prefix removed,
 * reactjs.org rewritten to react.dev) before comparison. The React 18 log is
 * the baseline: a line present there is accepted. Any other matching line fails
 * unless it is in ALLOWLIST. Allowlist entries must name the upstream package
 * and version that emits the warning and are removed when upstream fixes it;
 * warnings that point into this repository are fixed instead.
 */
import { readFileSync } from 'node:fs';

const ANSI = new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, 'g');

/** Messages React prints as warnings/errors in development, across 18 and 19. */
const WARNING_HEADS = [
  /not wrapped in act/,
  /React does not recognize/,
  /Encountered two children with the same key/,
  /Each child in a list should have a unique/,
  /Invalid value for prop/,
  /Invalid property/,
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
  /validateDOMNesting/,
];

/** @type {RegExp[]} upstream-owned warnings only */
const ALLOWLIST = [];

const [react19Path, react18Path, ...rest] = process.argv.slice(2);
if (!react19Path || !react18Path || rest.length > 0) {
  console.error('usage: check-react-warnings.mjs <react19-log> <react18-log>');
  process.exit(1);
}

function normalize(line) {
  return line
    .replace(ANSI, '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/^Warning:\s*/, '')
    .replace(/https:\/\/reactjs\.org/g, 'https://react.dev');
}

function isWarning(line) {
  const clean = line.replace(ANSI, '');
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
  process.exit(1);
}

console.log(
  `no new React warnings (${react19Warnings.size} React 19 warning line(s), ${baseline.size} baseline line(s))`,
);
