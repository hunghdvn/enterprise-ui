import { createHash } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  canonicalIconMarkup,
  canonicalSvgGeometry,
  checkIconProvenance,
  parseIconRegistry,
  parseSvgChildren,
  svgInnerMarkup,
} from '../../scripts/icon-provenance.mjs';

const valid = `const CheckPaths = (
  <>
    <path d="M20 6 9 17l-5-5" />
    <circle cx="12" cy="12" r="3" />
  </>
);

export const ICONS: Record<IconName, ReactNode> = {
  check: CheckPaths,
};
`;

test('parses *Paths entries', () => {
  const { entries, paths } = parseIconRegistry(valid);
  expect(entries).toEqual([{ name: 'check', pathsName: 'CheckPaths' }]);
  expect(paths.get('CheckPaths')).toContain('<path');
});

test('rejects inline ICONS values', () => {
  const source = valid.replace('check: CheckPaths,', 'check: <path d="M0 0" />,');
  expect(() => parseIconRegistry(source)).toThrow(/Paths/);
});

test('rejects a missing Paths constant', () => {
  const source = valid.replace('check: CheckPaths,', 'check: MissingPaths,');
  expect(() => parseIconRegistry(source)).toThrow(/MissingPaths/);
});

test('rejects duplicate ICONS keys', () => {
  const source = valid.replace(
    '  check: CheckPaths,',
    '  check: CheckPaths,\n  check: CheckPaths,',
  );
  expect(() => parseIconRegistry(source)).toThrow(/duplicate ICONS key/);
});

test('normalizes CRLF source, including multi-line path bodies', () => {
  const crlf = valid.replace(/\n/g, '\r\n');
  const normalized = parseIconRegistry(valid);
  const fromCrlf = parseIconRegistry(crlf);
  expect(fromCrlf.entries).toEqual(normalized.entries);
  expect(fromCrlf.paths).toEqual(normalized.paths);
});

const registry = `const APaths = <path d="M1 1" />;
const BPaths = <path d="M2 2" />;

export const ICONS: Record<IconName, ReactNode> = {
  a: APaths,
  b: BPaths,
};
`;

const sharedRegistry = `const APaths = <path d="M1 1" />;

export const ICONS: Record<IconName, ReactNode> = {
  a: APaths,
  b: APaths,
};
`;

const svgFor = (d: string) => `<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}" /></svg>`;

const aHash = createHash('sha256').update(canonicalIconMarkup('<path d="M1 1" />')).digest('hex');
const bHash = createHash('sha256').update(canonicalIconMarkup('<path d="M2 2" />')).digest('hex');

function withLucide(files: Record<string, string>, run: (dir: string) => void) {
  const dir = mkdtempSync(join(tmpdir(), 'icon-provenance-'));
  try {
    for (const [name, body] of Object.entries(files)) writeFileSync(join(dir, name), body);
    run(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('parses self-closing leaf elements and camelCases attributes', () => {
  expect(parseSvgChildren('<svg><path fill-rule="evenodd" d="M1 1" /></svg>')).toEqual([
    '<path fillRule="evenodd" d="M1 1" />',
  ]);
});

test('rejects wrapper elements the flat parser cannot represent', () => {
  expect(() => svgInnerMarkup('<svg><g><path d="M1 1" /></g></svg>')).toThrow(
    /unsupported SVG markup/,
  );
  expect(() => parseSvgChildren('<svg><defs><path d="M1 1" /></defs></svg>')).toThrow(
    /unsupported SVG markup/,
  );
});

test('canonicalises SVG geometry independently of attribute order and spacing', () => {
  expect(canonicalSvgGeometry('<svg><path fill="none" d="M1  1" /></svg>')).toBe(
    canonicalSvgGeometry('<svg><path d="M1 1" fill="none" /></svg>'),
  );
});

test('accepts a registry that matches the installed icons', () => {
  withLucide({ 'a.svg': svgFor('M1 1'), 'b.svg': svgFor('M2 2') }, (dir) => {
    const result = checkIconProvenance({ source: registry, lucideDir: dir, version: 'test' });
    expect(result.errors).toEqual([]);
    expect(result.upstream).toBe(2);
    expect(result.aliased).toBe(0);
    expect(result.frozen).toBe(0);
  });
});

test('reports geometry that differs from the installed icon', () => {
  withLucide({ 'a.svg': svgFor('M1 1'), 'b.svg': svgFor('M9 9') }, (dir) => {
    const { errors } = checkIconProvenance({ source: registry, lucideDir: dir, version: 'test' });
    expect(errors.join('\n')).toMatch(/b: geometry differs from lucide-static test/);
  });
});

test('reports an icon missing from the installed package', () => {
  withLucide({ 'a.svg': svgFor('M1 1') }, (dir) => {
    const { errors } = checkIconProvenance({ source: registry, lucideDir: dir, version: 'test' });
    expect(errors.join('\n')).toMatch(/b: missing from lucide-static test/);
  });
});

test('reports a frozen icon whose geometry drifted, including the reason', () => {
  withLucide({ 'b.svg': svgFor('M2 2') }, (dir) => {
    const frozen = {
      a: { frozenAt: '0.545.0', geometrySha256: 'deadbeef', reason: 'test freeze' },
    };
    const { errors } = checkIconProvenance({
      source: registry,
      lucideDir: dir,
      version: 'test',
      frozen,
    });
    expect(errors.join('\n')).toMatch(/frozen icon a geometry changed.*test freeze/);
  });
});

test('reports a frozen icon that returned upstream', () => {
  withLucide({ 'a.svg': svgFor('M1 1'), 'b.svg': svgFor('M2 2') }, (dir) => {
    const frozen = {
      a: { frozenAt: '0.545.0', geometrySha256: aHash, reason: 'test freeze' },
    };
    const { errors } = checkIconProvenance({
      source: registry,
      lucideDir: dir,
      version: 'test',
      frozen,
    });
    expect(errors.join('\n')).toMatch(/frozen icon a is back in lucide-static test/);
  });
});

test('accepts an alias whose target is frozen', () => {
  withLucide({}, (dir) => {
    const frozen = {
      a: { frozenAt: '0.545.0', geometrySha256: aHash, reason: 'test freeze' },
    };
    const result = checkIconProvenance({
      source: sharedRegistry,
      lucideDir: dir,
      version: 'test',
      aliases: { b: 'a' },
      frozen,
    });
    expect(result.errors).toEqual([]);
    expect(result.upstream).toBe(0);
    expect(result.frozen).toBe(1);
  });
});

test('reports an alias whose geometry differs from its frozen target', () => {
  withLucide({}, (dir) => {
    const frozen = {
      a: { frozenAt: '0.545.0', geometrySha256: aHash, reason: 'test freeze' },
    };
    const { errors } = checkIconProvenance({
      source: registry,
      lucideDir: dir,
      version: 'test',
      aliases: { b: 'a' },
      frozen,
    });
    expect(errors.join('\n')).toMatch(/b: geometry differs from frozen a.*test freeze/);
  });
});

test('accepts a frozen alias name', () => {
  withLucide({ 'a.svg': svgFor('M1 1') }, (dir) => {
    const frozen = {
      b: { frozenAt: '0.545.0', geometrySha256: bHash, reason: 'test freeze' },
    };
    const result = checkIconProvenance({
      source: registry,
      lucideDir: dir,
      version: 'test',
      aliases: { b: 'a' },
      frozen,
    });
    expect(result.errors).toEqual([]);
    expect(result.upstream).toBe(1);
    expect(result.frozen).toBe(1);
  });
});

test('reports aliases that no longer have a registry entry', () => {
  withLucide({ 'a.svg': svgFor('M1 1'), 'b.svg': svgFor('M2 2') }, (dir) => {
    const { staleAliases } = checkIconProvenance({
      source: registry,
      lucideDir: dir,
      version: 'test',
      aliases: { c: 'a' },
    });
    expect(staleAliases).toEqual(['c']);
  });
});
