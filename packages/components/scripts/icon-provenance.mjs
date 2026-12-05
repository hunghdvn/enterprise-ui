import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export function parseIconRegistry(source) {
  const normalized = source.replace(/\r\n/g, '\n');
  const start = normalized.indexOf('export const ICONS: Record<IconName, ReactNode> = {');
  const end = normalized.indexOf('\n};', start);
  if (start === -1 || end === -1) throw new Error('ICONS registry not found');
  const mapText = normalized.slice(start, end + 3);

  const keys = [...mapText.matchAll(/^ {2}'?([a-z0-9-]+)'?:/gm)].map(([, name]) => name);
  const entries = [...mapText.matchAll(/^ {2}'?([a-z0-9-]+)'?: ([A-Za-z0-9]+Paths),?$/gm)].map(
    ([, name, pathsName]) => ({ name, pathsName }),
  );

  if (new Set(keys).size !== keys.length) {
    throw new Error('duplicate ICONS key');
  }
  if (entries.length !== keys.length) {
    const resolved = new Set(entries.map(({ name }) => name));
    const unresolved = keys.filter((name) => !resolved.has(name));
    throw new Error(`ICONS entries must be *Paths constants; unresolved: ${unresolved.join(', ')}`);
  }

  const paths = new Map(
    [...normalized.matchAll(/^const ([A-Za-z0-9]+Paths) = ([\s\S]*?);$/gm)].map(
      ([, pathsName, body]) => [pathsName, body],
    ),
  );
  for (const { name, pathsName } of entries) {
    if (!paths.has(pathsName)) throw new Error(`missing ${pathsName} for icon ${name}`);
  }
  return { entries, paths };
}

const camel = (attr) => attr.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
const normalize = (value) => value.replace(/\s+/g, ' ').trim();

/**
 * Return the inner markup of an SVG, rejecting any child that is not a
 * self-closing leaf element. Lucide currently emits only `<circle>`,
 * `<ellipse>`, `<line>`, `<path>`, `<polyline>` and `<rect>`; a future
 * `<g>`/`<defs>`/`<mask>` wrapper would be silently dropped by the flat
 * parser, so fail loudly instead.
 */
export function svgInnerMarkup(svg) {
  const start = svg.indexOf('<svg');
  const open = start === -1 ? -1 : svg.indexOf('>', start);
  const close = svg.lastIndexOf('</svg>');
  if (start === -1 || open === -1 || close === -1) {
    throw new Error('malformed SVG document');
  }
  const inner = svg.slice(open + 1, close).replace(/<!--[\s\S]*?-->/g, '');
  const leftover = inner.replace(/<([a-z][a-z0-9]*)([^>]*?)\/>/g, '').trim();
  if (leftover !== '') {
    throw new Error(
      `unsupported SVG markup; only self-closing leaf elements are supported: ${leftover.slice(0, 100)}`,
    );
  }
  return inner;
}

/**
 * Parse the leaf elements of an SVG into JSX child strings (hyphenated
 * attribute names camelCased, whitespace collapsed). The sync tool and the
 * provenance check both use this so the two cannot drift.
 */
export function parseSvgChildren(svg) {
  return [...svgInnerMarkup(svg).matchAll(/<([a-z][a-z0-9]*)([^>]*?)\/>/g)].map(
    ([, tag, rawAttrs]) => {
      const attrs = rawAttrs
        .trim()
        .replace(/\s+/g, ' ')
        .replace(/([a-z][a-z0-9-]*)=/g, (_, name) => `${camel(name)}=`);
      return `<${tag}${attrs ? ` ${attrs}` : ''} />`;
    },
  );
}

/**
 * Collapse SVG/JSX child geometry to a comparable string: tag names, camelCase
 * attribute names and whitespace-normalised values, sorted, without quotes.
 * Attribute order and formatting drop out; element order is preserved.
 */
export function canonicalIconMarkup(markup) {
  return [...markup.matchAll(/<([a-z0-9]+)([^>]*?)\/>/g)]
    .map(([, tag, rawAttrs]) => {
      const attrs = [...rawAttrs.matchAll(/([a-zA-Z][a-zA-Z0-9-]*)="([^"]*)"/g)]
        .map(([, attr, value]) => `${camel(attr)}=${normalize(value)}`)
        .sort()
        .join(' ');
      return `<${tag}${attrs ? ` ${attrs}` : ''}>`;
    })
    .join('');
}

export function canonicalSvgGeometry(svg) {
  return canonicalIconMarkup(parseSvgChildren(svg).join(''));
}

/**
 * Compare a registry source against the installed Lucide icons.
 *
 * Frozen icons are not compared upstream (their files are gone); they are
 * pinned by the SHA-256 of their canonical geometry instead. An alias whose
 * target is frozen is checked against the frozen geometry, so freezing either
 * side of an alias keeps working.
 */
export function checkIconProvenance({ source, lucideDir, version, aliases = {}, frozen = {} }) {
  const { entries, paths } = parseIconRegistry(source);
  const geometry = new Map(
    entries.map(({ name, pathsName }) => [name, canonicalIconMarkup(paths.get(pathsName))]),
  );
  const registered = new Set(entries.map(({ name }) => name));
  const errors = [];
  const frozenGeometry = new Map();

  for (const [name, meta] of Object.entries(frozen)) {
    const actual = geometry.get(name);
    if (actual === undefined) {
      errors.push(`frozen icon ${name} is not registered in icons.tsx (${meta.reason})`);
      continue;
    }
    frozenGeometry.set(name, actual);
    if (existsSync(join(lucideDir, `${name}.svg`))) {
      errors.push(
        `frozen icon ${name} is back in lucide-static ${version}; remove it from FROZEN_ICONS and resync (${meta.reason})`,
      );
    }
    const actualHash = createHash('sha256').update(actual).digest('hex');
    if (actualHash !== meta.geometrySha256) {
      errors.push(
        `frozen icon ${name} geometry changed: expected ${meta.geometrySha256} (frozen at ${meta.frozenAt}), got ${actualHash} (${meta.reason})`,
      );
    }
  }

  const staleAliases = Object.keys(aliases).filter((name) => !registered.has(name));
  let upstream = 0;
  let aliased = 0;

  for (const [name, actual] of geometry) {
    if (frozen[name]) continue;
    const sourceName = aliases[name] ?? name;
    if (frozen[sourceName]) {
      if (actual !== frozenGeometry.get(sourceName)) {
        errors.push(
          `${name}: geometry differs from frozen ${sourceName} (${frozen[sourceName].reason})`,
        );
      }
      continue;
    }

    let svg;
    try {
      svg = readFileSync(join(lucideDir, `${sourceName}.svg`), 'utf8');
    } catch {
      errors.push(`${name}: missing from lucide-static ${version}`);
      continue;
    }
    upstream += 1;
    if (sourceName !== name) aliased += 1;
    if (canonicalSvgGeometry(svg) !== actual) {
      const note =
        sourceName === name ? '' : ` (expected from ${sourceName}.svg, lucide-static ${version})`;
      errors.push(`${name}: geometry differs from lucide-static ${version}${note}`);
    }
  }

  const frozenCount = Object.keys(frozen).length;
  const frozenVersions = [...new Set(Object.values(frozen).map((icon) => icon.frozenAt))].join(
    ', ',
  );
  return { errors, upstream, aliased, frozen: frozenCount, frozenVersions, staleAliases };
}
