import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { checkIconProvenance } from './icon-provenance.mjs';
import { FROZEN_ICONS, LUCIDE_ALIASES } from './lucide-config.mjs';

const root = new URL('../src/Icon/', import.meta.url);
const require = createRequire(import.meta.url);
const lucidePackagePath = require.resolve('lucide-static/package.json');
const lucideDir = join(dirname(lucidePackagePath), 'icons');
const { version } = require(lucidePackagePath);

const source = await readFile(new URL('icons.tsx', root), 'utf8');
const {
  errors,
  upstream,
  aliased,
  aliasedFrozen,
  frozenDefinitions,
  frozenVersions,
  staleAliases,
} = checkIconProvenance({
  source,
  lucideDir,
  version,
  aliases: LUCIDE_ALIASES,
  frozen: FROZEN_ICONS,
});

if (errors.length > 0 || staleAliases.length > 0) {
  if (errors.length > 0) console.error(`Icon provenance check failed:\n- ${errors.join('\n- ')}`);
  if (staleAliases.length > 0)
    console.error(`Alias list references missing icons: ${staleAliases.join(', ')}`);
  process.exit(1);
}

const frozenAliases = aliasedFrozen > 0 ? `, ${aliasedFrozen} aliased-to-frozen` : '';
console.log(
  `Icon provenance ok: ${upstream} icons verified against lucide-static ${version} (${upstream - aliased} direct, ${aliased} aliased${frozenAliases}, ${frozenDefinitions} frozen at ${frozenVersions}).`,
);
