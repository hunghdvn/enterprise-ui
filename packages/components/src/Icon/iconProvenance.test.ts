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
  planIconSync,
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

const bOnlyRegistry = `const BPaths = <path d="M1 1" />;

export const ICONS: Record<IconName, ReactNode> = {
  b: BPaths,
};
`;

const wrappedRegistry = `const APaths = (
  <g transform="translate(3 0)">
    <path d="M1 1" />
  </g>
);

export const ICONS: Record<IconName, ReactNode> = {
  a: APaths,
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

test.each([
  '<linearGradient id="g" />',
  '<radialGradient id="g" />',
  '<clipPath id="c" />',
  '<svg:path d="M1 1" />',
])('rejects mixed-case or namespaced element %s', (element) => {
  expect(() => parseSvgChildren(`<svg>${element}</svg>`)).toThrow(/unsupported SVG markup/);
});

test('rejects a self-closing element outside the leaf allowlist', () => {
  expect(() => parseSvgChildren('<svg><image href="x" /></svg>')).toThrow(
    /unsupported element <image>/,
  );
});

test('keeps quoted attribute values containing >', () => {
  expect(parseSvgChildren('<svg><path data-x="a>b" d="M1 1" /></svg>')).toEqual([
    '<path dataX="a>b" d="M1 1" />',
  ]);
});

test('rejects a wrapper in registry geometry instead of ignoring it', () => {
  expect(() => canonicalIconMarkup('<g transform="translate(3 0)"><path d="M1 1" /></g>')).toThrow(
    /unsupported icon markup/,
  );
  expect(() => canonicalIconMarkup('(\n  <>\n    <g><path d="M1 1" /></g>\n  </>\n)')).toThrow(
    /unsupported icon markup/,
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
    expect(result.aliasedFrozen).toBe(1);
    expect(result.frozen).toBe(1);
  });
});

test('does not add an alias mismatch when the frozen target is not registered', () => {
  withLucide({}, (dir) => {
    const frozen = {
      a: { frozenAt: '0.545.0', geometrySha256: aHash, reason: 'test freeze' },
    };
    const { errors } = checkIconProvenance({
      source: bOnlyRegistry,
      lucideDir: dir,
      version: 'test',
      aliases: { b: 'a' },
      frozen,
    });
    expect(errors).toEqual(['frozen icon a is not registered in icons.tsx (test freeze)']);
  });
});

test('reports a frozen icon whose registry block gained a wrapper', () => {
  withLucide({}, (dir) => {
    const frozen = {
      a: { frozenAt: '0.545.0', geometrySha256: aHash, reason: 'test freeze' },
    };
    const { errors } = checkIconProvenance({
      source: wrappedRegistry,
      lucideDir: dir,
      version: 'test',
      frozen,
    });
    expect(errors.join('\n')).toMatch(/a: invalid registry geometry.*unsupported icon markup/);
  });
});

test('treats an alias whose target is frozen as frozen during sync', async () => {
  const plan = await planIconSync({
    entries: [{ name: 'b', pathsName: 'BPaths' }],
    paths: new Map([['BPaths', '<path d="M1 1" />']]),
    aliases: { b: 'a' },
    frozen: { a: { frozenAt: '0.545.0', geometrySha256: aHash, reason: 'test freeze' } },
    readSvg: () => {
      throw new Error('a frozen target has no upstream file');
    },
  });
  expect(plan).toEqual({
    updates: new Map(),
    missing: [],
    updated: 0,
    unchanged: 0,
    frozen: 1,
  });
});

test('plans rewritten, unchanged and missing icons', async () => {
  const svg = (d: string) => `<svg><path d="${d}" /></svg>`;
  const plan = await planIconSync({
    entries: [
      { name: 'changed', pathsName: 'ChangedPaths' },
      { name: 'same', pathsName: 'SamePaths' },
      { name: 'gone', pathsName: 'GonePaths' },
    ],
    paths: new Map([
      ['ChangedPaths', '<path d="M1 1" />'],
      ['SamePaths', '<path d="M2 2" />'],
      ['GonePaths', '<path d="M3 3" />'],
    ]),
    readSvg: (name) => {
      if (name === 'gone') throw new Error('missing');
      return name === 'changed' ? svg('M9 9') : svg('M2 2');
    },
  });
  expect(plan.updated).toBe(1);
  expect(plan.unchanged).toBe(1);
  expect(plan.missing).toEqual(['gone']);
  expect(plan.frozen).toBe(0);
  expect(plan.updates.get('ChangedPaths')).toBe('<path d="M9 9" />');
});

test('fails sync planning on an invalid registry block', async () => {
  await expect(
    planIconSync({
      entries: [{ name: 'a', pathsName: 'APaths' }],
      paths: new Map([['APaths', '<g><path d="M1 1" /></g>']]),
      readSvg: () => '<svg><path d="M1 1" /></svg>',
    }),
  ).rejects.toThrow(/invalid geometry for a .*unsupported icon markup/);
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
