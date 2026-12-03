import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), 'check-react-warnings.mjs');

function run(react19, react18, args) {
  const dir = mkdtempSync(path.join(tmpdir(), 'react-warnings-'));
  try {
    const react19Path = path.join(dir, 'r19.log');
    const react18Path = path.join(dir, 'r18.log');
    if (react19 !== undefined) {
      writeFileSync(react19Path, react19);
      writeFileSync(react18Path, react18);
    }
    const argv = args ?? [react19Path, react18Path];
    try {
      const stdout = execFileSync(process.execPath, [script, ...argv], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      return { status: 0, stdout, stderr: '' };
    } catch (error) {
      return { status: error.status, stdout: error.stdout ?? '', stderr: error.stderr ?? '' };
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('fails on a React 19 duplicate-key warning the baseline did not emit', () => {
  const result = run(
    'Encountered two children with the same key, `general`. Keys should be unique.\n',
    'tests passed\n',
  );
  assert.equal(result.status, 1);
  assert.match(result.stderr, /unexpected React warning: Encountered two children/);
});

test('fails on a React 19 nesting warning', () => {
  const result = run(
    'In HTML, <div> cannot be a descendant of <p>.\nThis will cause a hydration error.\n',
    'tests passed\n',
  );
  assert.equal(result.status, 1);
  assert.match(result.stderr, /unexpected React warning: In HTML/);
});

test('treats the same warning as baseline across the legacy console prefix and ANSI', () => {
  const message =
    'Invalid value for prop `role` on <div> tag. For details, see https://react.dev/link/attribute-behavior';
  const result = run(`${message}\n`, `\x1b[22m\x1b[39mWarning: ${message}\n`);
  assert.equal(result.status, 0, result.stderr);
});

test('treats a legacy reactjs.org URL as the same warning', () => {
  const result = run(
    'Invalid value for prop `role` on <div> tag. See https://react.dev/link/attribute-behavior\n',
    '\x1b[22m\x1b[39mWarning: Invalid value for prop `role` on <div> tag. See https://reactjs.org/link/attribute-behavior\n',
  );
  assert.equal(result.status, 0, result.stderr);
});

test('does not let an ANSI-prefixed baseline hide a new warning', () => {
  const result = run(
    'Encountered two children with the same key, `a`. Keys should be unique.\n',
    '\x1b[22m\x1b[39mWarning: Invalid value for prop `role` on <div> tag.\n',
  );
  assert.equal(result.status, 1);
});

test('treats a renamed validateDOMNesting warning as the same warning', () => {
  const result = run(
    'In HTML, <div> cannot be a descendant of <p>.\nThis will cause a hydration error.\n',
    '\x1b[22m\x1b[39mWarning: validateDOMNesting(...): <div> cannot appear as a descendant of <p>.\n',
  );
  assert.equal(result.status, 0, result.stderr);
});

test('maps the child-of spelling and React 18 capitalisation', () => {
  const result = run(
    'In HTML, text nodes cannot be a child of <table>.\n',
    'Warning: validateDOMNesting(...): Text nodes cannot appear as a child of <table>.\n',
  );
  assert.equal(result.status, 0, result.stderr);
});

test('fails on the React 19 element.ref warning', () => {
  const result = run(
    'Accessing element.ref was removed in React 19. ref is now a regular prop.\n',
    'tests passed\n',
  );
  assert.equal(result.status, 1);
  assert.match(result.stderr, /unexpected React warning: Accessing element\.ref/);
});

test('fails on the React 19 string-ref and legacy-context warnings', () => {
  const stringRefs = run('String refs are no longer supported.\n', 'tests passed\n');
  assert.equal(stringRefs.status, 1);

  const legacyContext = run(
    'Foo uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead.\n',
    'tests passed\n',
  );
  assert.equal(legacyContext.status, 1);
});

test('fails on React 19 DOM property and aria prop warnings', () => {
  const domProperty = run(
    'Invalid DOM property `class`. Did you mean `className`?\n',
    'tests passed\n',
  );
  assert.equal(domProperty.status, 1);

  const ariaProp = run(
    'Invalid aria prop `foo` on <div> tag. For details, see https://react.dev/link/invalid-aria-props\n',
    'tests passed\n',
  );
  assert.equal(ariaProp.status, 1);
});

test('ignores Vitest reporter lines whose test name looks like a warning', () => {
  const result = run(
    'tests passed\n',
    '  ✔ treats a renamed validateDOMNesting warning as the same warning (23.185958ms)\n   × handles the not wrapped in act case (5ms)\n',
  );
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /0 baseline line\(s\)/);
});

test('maps the whitespace text-node wording and the React 19 hydration suffix', () => {
  const detail =
    "Make sure you don't have any extra whitespace between tags on each line of your source code.";
  const result = run(
    `In HTML, whitespace text nodes cannot be a child of <table>. ${detail}\nThis will cause a hydration error.\n`,
    `Warning: validateDOMNesting(...): Whitespace text nodes cannot appear as a child of <table>. ${detail}\n`,
  );
  assert.equal(result.status, 0, result.stderr);
});

test('ignores node --test TAP lines whose test name looks like a warning', () => {
  const result = run(
    'tests passed\n',
    'TAP version 13\n# Subtest: treats a renamed validateDOMNesting warning as the same warning\nok 7 - treats a renamed validateDOMNesting warning as the same warning\n  ---\n  duration_ms: 1.234\n  ...\n# tests 13\n# pass 13\n',
  );
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /0 baseline line\(s\)/);
});

test('passes when neither log has warnings', () => {
  const result = run('tests passed\n', 'tests passed\n');
  assert.equal(result.status, 0);
  assert.match(result.stdout, /no new React warnings/);
});

test('requires two log arguments', () => {
  const result = run(undefined, undefined, []);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /usage: check-react-warnings\.mjs/);
});
