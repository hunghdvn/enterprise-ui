import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { canonicalIconMarkup, parseIconRegistry } from './icon-provenance.mjs';
import { FROZEN_ICONS, LUCIDE_ALIASES } from './lucide-config.mjs';

const root = new URL('../src/Icon/', import.meta.url);
const require = createRequire(import.meta.url);
const lucidePackagePath = require.resolve('lucide-static/package.json');
const lucideDir = join(dirname(lucidePackagePath), 'icons');
const { version } = require(lucidePackagePath);

function svgGeometry(svg) {
  const start = svg.indexOf('<svg');
  return canonicalIconMarkup(svg.slice(svg.indexOf('>', start) + 1, svg.lastIndexOf('</svg>')));
}

const source = await readFile(new URL('icons.tsx', root), 'utf8');
const { entries, paths } = parseIconRegistry(source);
const icons = new Map();
for (const { name, pathsName } of entries) {
  icons.set(name, canonicalIconMarkup(paths.get(pathsName)));
}

const frozenErrors = [];
for (const [name, frozen] of Object.entries(FROZEN_ICONS)) {
  const geometry = icons.get(name);
  if (geometry === undefined) {
    frozenErrors.push(`frozen icon ${name} is not registered in icons.tsx`);
    continue;
  }
  if (existsSync(join(lucideDir, `${name}.svg`))) {
    frozenErrors.push(
      `frozen icon ${name} is back in lucide-static ${version}; remove it from FROZEN_ICONS and resync`,
    );
  }
  const actual = createHash('sha256').update(geometry).digest('hex');
  if (actual !== frozen.geometrySha256) {
    frozenErrors.push(
      `frozen icon ${name} geometry changed: expected ${frozen.geometrySha256} (frozen at ${frozen.frozenAt}), got ${actual}`,
    );
  }
  icons.delete(name);
}

const mismatches = [];
for (const [name, geometry] of icons) {
  const sourceName = LUCIDE_ALIASES[name] ?? name;
  let svg;
  try {
    svg = await readFile(join(lucideDir, `${sourceName}.svg`), 'utf8');
  } catch {
    mismatches.push(`${name}: missing from lucide-static ${version}`);
    continue;
  }
  if (svgGeometry(svg) !== geometry) {
    const note =
      sourceName === name ? '' : ` (expected from ${sourceName}.svg, lucide-static ${version})`;
    mismatches.push(`${name}: geometry differs from lucide-static ${version}${note}`);
  }
}

const staleAliases = Object.keys(LUCIDE_ALIASES).filter((name) => !icons.has(name));
const aliasCount = Object.keys(LUCIDE_ALIASES).filter((name) => icons.has(name)).length;
const frozenCount = Object.keys(FROZEN_ICONS).length;
const frozenVersions = [...new Set(Object.values(FROZEN_ICONS).map((icon) => icon.frozenAt))].join(
  ', ',
);

if (frozenErrors.length > 0 || mismatches.length > 0 || staleAliases.length > 0) {
  if (frozenErrors.length > 0)
    console.error(`Frozen icon check failed:\n- ${frozenErrors.join('\n- ')}`);
  if (mismatches.length > 0)
    console.error(`Icon provenance check failed:\n- ${mismatches.join('\n- ')}`);
  if (staleAliases.length > 0)
    console.error(`Alias list references missing icons: ${staleAliases.join(', ')}`);
  process.exit(1);
}

console.log(
  `Icon provenance ok: ${icons.size} icons verified against lucide-static ${version} (${icons.size - aliasCount} direct, ${aliasCount} aliased, ${frozenCount} frozen at ${frozenVersions}).`,
);
