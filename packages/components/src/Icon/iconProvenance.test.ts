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
  expect(() => parseSvgChildren('<svg><g><path d="M1 1" /></g></svg>')).toThrow(
    /unsupported SVG markup/,
  );
  expect(() => parseSvgChildren('<svg><defs><path d="M1 1" /></defs></svg>')).toThrow(
    /unsupported SVG markup/,
  );
});

test('accepts polygon, which Lucide 0.545 used', () => {
  expect(parseSvgChildren('<svg><polygon points="0,0 1,1" /></svg>')).toEqual([
    '<polygon points="0,0 1,1" />',
  ]);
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

test('finds the root closing angle around > inside a quoted attribute', () => {
  expect(parseSvgChildren('<svg aria-label="a>b"><path d="M1 1" /></svg>')).toEqual([
    '<path d="M1 1" />',
  ]);
});

test.each(['<svg></svg>', '<svg><!-- comment --></svg>'])('rejects an empty SVG %s', (svg) => {
  expect(() => parseSvgChildren(svg)).toThrow(/geometry is empty/);
});

test('rejects empty registry geometry', () => {
  expect(() => canonicalIconMarkup('<></>')).toThrow(/geometry is empty/);
  expect(() => canonicalIconMarkup('(\n  <>\n  </>\n)')).toThrow(/geometry is empty/);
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
    expect(result.frozenDefinitions).toBe(0);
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
    expect(result.frozenDefinitions).toBe(1);
    expect(result.staleAliases).toEqual([]);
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
    frozenEntries: 1,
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
  expect(plan.frozenEntries).toBe(0);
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

test('names the icon when an upstream SVG cannot be parsed', async () => {
  await expect(
    planIconSync({
      entries: [{ name: 'broken', pathsName: 'BrokenPaths' }],
      paths: new Map([['BrokenPaths', '<path d="M1 1" />']]),
      readSvg: () => '<svg><g><path d="M1 1" /></g></svg>',
    }),
  ).rejects.toThrow(/invalid upstream SVG for broken \(broken\)/);
});

test('names the icon when an upstream SVG is empty', async () => {
  await expect(
    planIconSync({
      entries: [{ name: 'empty', pathsName: 'EmptyPaths' }],
      paths: new Map([['EmptyPaths', '<path d="M1 1" />']]),
      readSvg: () => '<svg></svg>',
    }),
  ).rejects.toThrow(/invalid upstream SVG for empty \(empty\)/);
});

test('plans a shared block once when both icons resolve to the same geometry', async () => {
  const plan = await planIconSync({
    entries: [
      { name: 'a', pathsName: 'SharedPaths' },
      { name: 'b', pathsName: 'SharedPaths' },
    ],
    paths: new Map([['SharedPaths', '<path d="M1 1" />']]),
    aliases: { b: 'a' },
    readSvg: () => '<svg><path d="M9 9" /></svg>',
  });
  expect(plan.updated).toBe(1);
  expect(plan.updates.size).toBe(1);
  expect(plan.updates.get('SharedPaths')).toBe('<path d="M9 9" />');
});

test('rejects a shared block that resolves to different geometry', async () => {
  await expect(
    planIconSync({
      entries: [
        { name: 'a', pathsName: 'SharedPaths' },
        { name: 'b', pathsName: 'SharedPaths' },
      ],
      paths: new Map([['SharedPaths', '<path d="M1 1" />']]),
      readSvg: (name) => `<svg><path d="${name === 'a' ? 'M1 1' : 'M2 2'}" /></svg>`,
    }),
  ).rejects.toThrow(/shared block SharedPaths resolves to different geometry/);
});

test('rejects a shared block that mixes frozen and unfrozen icons', async () => {
  await expect(
    planIconSync({
      entries: [
        { name: 'a', pathsName: 'SharedPaths' },
        { name: 'b', pathsName: 'SharedPaths' },
      ],
      paths: new Map([['SharedPaths', '<path d="M1 1" />']]),
      frozen: { a: { frozenAt: '0.545.0', geometrySha256: aHash, reason: 'test freeze' } },
      readSvg: () => '<svg><path d="M1 1" /></svg>',
    }),
  ).rejects.toThrow(/shared block SharedPaths mixes frozen and unfrozen icons/);
});

test('names the icon when a Lucide SVG cannot be parsed', () => {
  withLucide({ 'a.svg': '<svg><g><path d="M1 1" /></g></svg>', 'b.svg': svgFor('M2 2') }, (dir) => {
    const { errors } = checkIconProvenance({ source: registry, lucideDir: dir, version: 'test' });
    expect(errors.join('\n')).toMatch(/a: invalid Lucide SVG a\.svg .*unsupported SVG markup/);
  });
});

test('names the icon when a Lucide SVG is empty', () => {
  withLucide({ 'a.svg': '<svg></svg>', 'b.svg': svgFor('M2 2') }, (dir) => {
    const { errors } = checkIconProvenance({ source: registry, lucideDir: dir, version: 'test' });
    expect(errors.join('\n')).toMatch(/a: invalid Lucide SVG a\.svg .*geometry is empty/);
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
    expect(result.frozenDefinitions).toBe(1);
    expect(result.staleAliases).toEqual([]);
  });
});

test('reports aliases that no longer have a registry entry', () => {
  withLucide({ 'a.svg': svgFor('M1 1'), 'b.svg': svgFor('M2 2') }, (dir) => {
    const { staleAliases } = checkIconProvenance({
      source: registry,
      lucideDir: dir,
      version: 'test',
      aliases: { b: 'a', c: 'a' },
    });
    expect(staleAliases).toEqual(['c']);
  });
});
