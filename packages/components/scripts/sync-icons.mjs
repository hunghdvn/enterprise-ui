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
 * It writes nothing and exits non-zero when a catalog name has no Lucide file
 * or its SVG cannot be parsed, so a renamed, removed or unparseable upstream
 * icon is reported instead of being silently skipped or half-applied. A shared
 * `*Paths` block that mixes frozen/unfrozen icons or resolves to different
 * geometry aborts before anything is written.
 */
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { formatFrozenVersions, parseIconRegistry, planIconSync } from './icon-provenance.mjs';
import { FROZEN_ICONS, LUCIDE_ALIASES } from './lucide-config.mjs';

const iconsUrl = new URL('../src/Icon/icons.tsx', import.meta.url);
const require = createRequire(import.meta.url);
const lucidePackagePath = require.resolve('lucide-static/package.json');
const lucideDir = join(dirname(lucidePackagePath), 'icons');
const { version } = require(lucidePackagePath);

const source = (await readFile(iconsUrl, 'utf8')).replace(/\r\n/g, '\n');
const { entries, paths } = parseIconRegistry(source);

const { updates, missing, invalid, updated, unchanged, frozenEntries } = await planIconSync({
  entries,
  paths,
  aliases: LUCIDE_ALIASES,
  frozen: FROZEN_ICONS,
  readSvg: (sourceName) => readFile(join(lucideDir, `${sourceName}.svg`), 'utf8'),
});

if (missing.length > 0 || invalid.length > 0) {
  if (missing.length > 0) {
    console.error(
      `Icon sync failed: missing from lucide-static ${version}: ${missing.sort().join(', ')}`,
    );
  }
  if (invalid.length > 0) {
    const details = invalid
      .map(({ name, sourceName, message }) => `${name} (${sourceName}.svg): ${message}`)
      .sort();
    console.error(
      `Icon sync failed: unparseable in lucide-static ${version}:\n- ${details.join('\n- ')}`,
    );
  }
  process.exit(1);
}

let next = source;
for (const [pathsName, geometry] of updates) {
  const block = new RegExp(`^const ${pathsName} = [\\s\\S]*?;$`, 'm');
  if (!block.test(next)) throw new Error(`cannot find the ${pathsName} block in icons.tsx`);
  next = next.replace(block, () => `const ${pathsName} = ${geometry};`);
}

const headerStart = next.indexOf('// Icon geometry from Lucide');
if (headerStart === -1) throw new Error('icon header not found');
const firstConstant = next.indexOf('const ', headerStart);
if (firstConstant === -1) throw new Error('first icon constant not found');

const missingFrozen = Object.keys(FROZEN_ICONS).filter(
  (name) => !existsSync(join(lucideDir, `${name}.svg`)),
);
const frozenVersions = formatFrozenVersions(FROZEN_ICONS);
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
  `${updated} updated, ${unchanged} unchanged, ${frozenEntries} frozen (lucide-static ${version})`,
);
