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

/** Leaf elements Lucide has shipped; anything else is rejected, not dropped. */
const LEAF_TAGS = new Set(['circle', 'ellipse', 'line', 'path', 'polygon', 'polyline', 'rect']);

/**
 * One self-closing element with double-quoted attributes. Quoted values may
 * contain `>`; tag and attribute names are matched strictly, so mixed-case or
 * namespaced tags (`<linearGradient>`, `<svg:path>`) do not match at all.
 */
const LEAF_ELEMENT = /<([a-z][a-z0-9]*)((?:\s+[a-zA-Z][a-zA-Z0-9:-]*="[^"]*")*)\s*\/>/g;
const ATTRIBUTE = /([a-zA-Z][a-zA-Z0-9:-]*)="([^"]*)"/g;

function assertLeafElements(markup, errorPrefix) {
  const elements = [...markup.matchAll(LEAF_ELEMENT)];
  const leftover = markup.replace(LEAF_ELEMENT, '').trim();
  if (leftover !== '') {
    throw new Error(
      `${errorPrefix}; only self-closing leaf elements are supported: ${leftover.slice(0, 100)}`,
    );
  }
  if (elements.length === 0) {
    throw new Error(`${errorPrefix}; geometry is empty`);
  }
  for (const [, tag] of elements) {
    if (!LEAF_TAGS.has(tag)) {
      throw new Error(
        `${errorPrefix}; unsupported element <${tag}> (expected ${[...LEAF_TAGS].join(', ')})`,
      );
    }
  }
  return elements;
}

/** Find the end of an opening tag, ignoring `>` inside quoted attributes. */
function findTagEnd(source, start) {
  let quote = null;
  for (let index = start; index < source.length; index += 1) {
    const char = source[index];
    if (quote) {
      if (char === quote) quote = null;
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === '>') {
      return index;
    }
  }
  return -1;
}

const COMMENT = /<!--[\s\S]*?-->/g;

function readSvgDocument(svg) {
  // Strip comments first so an `<svg>` mentioned in one cannot be mistaken
  // for the root element.
  const source = svg.replace(COMMENT, '');
  const start = source.indexOf('<svg');
  const open = start === -1 ? -1 : findTagEnd(source, start);
  const close = source.lastIndexOf('</svg>');
  if (start === -1 || open === -1 || close === -1 || close < open) {
    throw new Error('malformed SVG document');
  }
  return assertLeafElements(source.slice(open + 1, close), 'unsupported SVG markup');
}

/**
 * Parse the leaf elements of an SVG into JSX child strings (hyphenated
 * attribute names camelCased, whitespace collapsed). The sync tool and the
 * provenance check both use this so the two cannot drift.
 */
export function parseSvgChildren(svg) {
  return readSvgDocument(svg).map(([, tag, rawAttrs]) => {
    const attrs = [...rawAttrs.matchAll(ATTRIBUTE)]
      .map(([, name, value]) => `${camel(name)}="${value}"`)
      .join(' ');
    return `<${tag}${attrs ? ` ${attrs}` : ''} />`;
  });
}

function unwrapGeometry(markup) {
  let body = markup.trim();
  if (body.startsWith('(') && body.endsWith(')')) body = body.slice(1, -1).trim();
  if (body.startsWith('<>')) {
    if (!body.endsWith('</>')) throw new Error('malformed icon fragment');
    body = body.slice(2, -3).trim();
  }
  return body;
}

/**
 * Collapse SVG/JSX child geometry to a comparable string: tag names, camelCase
 * attribute names and whitespace-normalised values, sorted, without quotes.
 * Attribute order and formatting drop out; element order is preserved. The
 * input may be a single leaf, a bare fragment or a parenthesised fragment, but
 * a wrapper element (`<g>`, `<mask>`, …) is rejected instead of ignored.
 */
export function canonicalIconMarkup(markup) {
  return assertLeafElements(unwrapGeometry(markup), 'unsupported icon markup')
    .map(([, tag, rawAttrs]) => {
      const attrs = [...rawAttrs.matchAll(ATTRIBUTE)]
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

/** Render JSX children as the body of a `*Paths` constant. */
function renderGeometry(children) {
  if (children.length === 1) return children[0];
  return `(\n  <>\n${children.map((child) => `    ${child}`).join('\n')}\n  </>\n)`;
}

const resolveSourceName = (name, aliases) => aliases[name] ?? name;

/** Format the distinct `frozenAt` versions for logs and the file header. */
export function formatFrozenVersions(frozen) {
  return [...new Set(Object.values(frozen).map((icon) => icon.frozenAt))].join(', ');
}

/**
 * Resolve the geometry every non-frozen catalog icon should have from the
 * installed Lucide SVGs. `readSvg` is injected so this is testable without a
 * filesystem. An alias whose target is frozen is treated as frozen: upstream
 * no longer ships the target, so the registry keeps the pinned geometry.
 *
 * Blocks (`*Paths` constants) are planned once. Two catalog names may share a
 * block, but only if they agree on frozen status and resolve to identical
 * geometry; otherwise the rewrite would silently make one icon wrong.
 */
export async function planIconSync({ entries, paths, aliases = {}, frozen = {}, readSvg }) {
  const updates = new Map();
  const missing = [];
  const invalid = [];
  const blockFrozen = new Map();
  const planned = new Map();
  const blockOutcome = new Map();
  let updated = 0;
  let unchanged = 0;
  let frozenEntries = 0;

  for (const { name, pathsName } of entries) {
    const sourceName = resolveSourceName(name, aliases);
    const isFrozen = Boolean(frozen[name] || frozen[sourceName]);

    if (blockFrozen.has(pathsName) && blockFrozen.get(pathsName) !== isFrozen) {
      throw new Error(`shared block ${pathsName} mixes frozen and unfrozen icons (${name})`);
    }
    blockFrozen.set(pathsName, isFrozen);

    if (isFrozen) {
      frozenEntries += 1;
      continue;
    }

    let svg;
    try {
      svg = await readSvg(sourceName);
    } catch (error) {
      if (error?.code === 'ENOENT') {
        missing.push(name);
        continue;
      }
      throw new Error(`cannot read ${sourceName}.svg for ${name}: ${error?.message ?? error}`);
    }

    let geometry;
    try {
      geometry = renderGeometry(parseSvgChildren(svg));
    } catch (error) {
      invalid.push({ name, sourceName, message: error.message });
      continue;
    }

    const canonical = canonicalIconMarkup(geometry);
    if (planned.has(pathsName)) {
      if (planned.get(pathsName).canonical !== canonical) {
        throw new Error(`shared block ${pathsName} resolves to different geometry (${name})`);
      }
      if (blockOutcome.get(pathsName) === 'updated') updated += 1;
      else unchanged += 1;
      continue;
    }
    planned.set(pathsName, { geometry, canonical });

    const previous = paths.get(pathsName);
    if (previous === undefined) throw new Error(`missing geometry for ${name} (${pathsName})`);

    let previousCanonical;
    try {
      previousCanonical = canonicalIconMarkup(previous);
    } catch (error) {
      throw new Error(`invalid geometry for ${name} (${pathsName}): ${error.message}`);
    }
    if (previousCanonical === canonical) {
      unchanged += 1;
      blockOutcome.set(pathsName, 'unchanged');
      continue;
    }

    updates.set(pathsName, geometry);
    updated += 1;
    blockOutcome.set(pathsName, 'updated');
  }

  return { updates, missing, invalid, updated, unchanged, frozenEntries };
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
  const registered = new Set(entries.map(({ name }) => name));
  const errors = [];
  const geometry = new Map();
  const invalid = new Set();

  for (const { name, pathsName } of entries) {
    try {
      geometry.set(name, canonicalIconMarkup(paths.get(pathsName)));
    } catch (error) {
      invalid.add(name);
      errors.push(`${name}: invalid registry geometry (${error.message})`);
    }
  }

  const frozenGeometry = new Map();

  for (const [name, meta] of Object.entries(frozen)) {
    const actual = geometry.get(name);
    if (actual === undefined) {
      if (!invalid.has(name)) {
        errors.push(`frozen icon ${name} is not registered in icons.tsx (${meta.reason})`);
      }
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
  let aliasedFrozen = 0;

  for (const [name, actual] of geometry) {
    if (frozen[name]) continue;
    const sourceName = resolveSourceName(name, aliases);
    if (frozen[sourceName]) {
      const target = frozenGeometry.get(sourceName);
      // The frozen target is already reported as missing or invalid; do not
      // add a misleading alias mismatch on top of it.
      if (target === undefined) continue;
      if (sourceName !== name) aliasedFrozen += 1;
      if (actual !== target) {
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
    let upstreamGeometry;
    try {
      upstreamGeometry = canonicalSvgGeometry(svg);
    } catch (error) {
      errors.push(`${name}: invalid Lucide SVG ${sourceName}.svg (${error.message})`);
      continue;
    }
    // Count only icons whose upstream file parsed: an invalid file is an error,
    // not a "verified" icon.
    upstream += 1;
    if (sourceName !== name) aliased += 1;
    if (upstreamGeometry !== actual) {
      const note =
        sourceName === name ? '' : ` (expected from ${sourceName}.svg, lucide-static ${version})`;
      errors.push(`${name}: geometry differs from lucide-static ${version}${note}`);
    }
  }

  return {
    errors,
    upstream,
    aliased,
    aliasedFrozen,
    frozenDefinitions: Object.keys(frozen).length,
    frozenVersions: formatFrozenVersions(frozen),
    staleAliases,
  };
}
