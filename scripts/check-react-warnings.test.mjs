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
