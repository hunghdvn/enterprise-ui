#!/usr/bin/env node
/**
 * sync-icons — rewrite the bundled icon geometry from the installed
 * `lucide-static` package.
 *
 * The catalog lives in `src/Icon/icons.tsx` as one `*Paths` constant per icon
 * plus the `ICONS` map. For every non-frozen entry this script resolves the
 * Lucide SVG (honouring `LUCIDE_ALIASES`), converts its children to JSX and
 * replaces the constant in place. Frozen icons keep their committed geometry.
 *
 * Run it after changing the `lucide-static` pin, then run Prettier:
 *   npm run sync:icons --workspace=@enterpriseui/components
 *   npx prettier --write packages/components/src/Icon/icons.tsx
 *
 * It exits non-zero when a catalog name has no Lucide file, so a renamed or
 * removed upstream icon is reported instead of being silently skipped.
 */
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { canonicalIconMarkup, parseIconRegistry } from './icon-provenance.mjs';
import { FROZEN_ICONS, LUCIDE_ALIASES } from './lucide-config.mjs';

const iconsUrl = new URL('../src/Icon/icons.tsx', import.meta.url);
const require = createRequire(import.meta.url);
const lucidePackagePath = require.resolve('lucide-static/package.json');
const lucideDir = join(dirname(lucidePackagePath), 'icons');
const { version } = require(lucidePackagePath);

const source = (await readFile(iconsUrl, 'utf8')).replace(/\r\n/g, '\n');
const { entries, paths } = parseIconRegistry(source);

const camel = (attr) => attr.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());

function jsxChildren(svg) {
  const start = svg.indexOf('>', svg.indexOf('<svg'));
  const inner = svg.slice(start + 1, svg.lastIndexOf('</svg>'));
  return [...inner.matchAll(/<([a-z][a-z0-9]*)([^>]*?)\/>/g)].map(([, tag, rawAttrs]) => {
    const attrs = rawAttrs
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/([a-z][a-z0-9-]*)=/g, (_, name) => `${camel(name)}=`);
    return `<${tag}${attrs ? ` ${attrs}` : ''} />`;
  });
}

function renderGeometry(children) {
  if (children.length === 0) throw new Error('icon has no SVG children');
  if (children.length === 1) return children[0];
  return `(\n  <>\n${children.map((child) => `    ${child}`).join('\n')}\n  </>\n)`;
}

const missing = [];
let updated = 0;
let unchanged = 0;
let frozen = 0;
let next = source;

for (const { name, pathsName } of entries) {
  if (FROZEN_ICONS[name]) {
    frozen += 1;
    continue;
  }

  const sourceName = LUCIDE_ALIASES[name] ?? name;
  let svg;

  try {
    svg = await readFile(join(lucideDir, `${sourceName}.svg`), 'utf8');
  } catch {
    missing.push(name);
    continue;
  }

  const geometry = renderGeometry(jsxChildren(svg));
  const previous = paths.get(pathsName);

  if (canonicalIconMarkup(previous) === canonicalIconMarkup(geometry)) {
    unchanged += 1;
    continue;
  }

  const block = new RegExp(`^const ${pathsName} = [\\s\\S]*?;$`, 'm');
  if (!block.test(next)) throw new Error(`cannot find the ${pathsName} block in icons.tsx`);
  next = next.replace(block, () => `const ${pathsName} = ${geometry};`);
  updated += 1;
}

if (missing.length > 0) {
  console.error(
    `Icon sync failed: missing from lucide-static ${version}: ${missing.sort().join(', ')}`,
  );
  process.exit(1);
}

const headerStart = next.indexOf('// Icon geometry from Lucide');
if (headerStart === -1) throw new Error('icon header not found');
const firstConstant = next.indexOf('const ', headerStart);
if (firstConstant === -1) throw new Error('first icon constant not found');

const missingFrozen = Object.keys(FROZEN_ICONS).filter(
  (name) => !existsSync(join(lucideDir, `${name}.svg`)),
);
const frozenVersions = [...new Set(Object.values(FROZEN_ICONS).map((icon) => icon.frozenAt))].join(
  ', ',
);
const frozenNote =
  missingFrozen.length > 0
    ? `\n//\n// ${missingFrozen.map((name) => `\`${name}\``).join(' and ')} ${
        missingFrozen.length === 1 ? 'was' : 'were'
      } removed upstream; geometry is frozen at\n// ${frozenVersions} to keep the public IconName stable.`
    : '';
const header = `// Icon geometry from Lucide ${version} (ISC), including portions derived from
// Feather (MIT). See THIRD_PARTY_NOTICES.md for the full license texts.${frozenNote}`;

next = `${next.slice(0, headerStart)}${header}\n\n${next.slice(firstConstant)}`;

if (next !== source) await writeFile(iconsUrl, next);

console.log(
  `${updated} updated, ${unchanged} unchanged, ${frozen} frozen (lucide-static ${version})`,
);
