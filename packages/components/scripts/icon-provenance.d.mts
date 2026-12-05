export interface IconRegistryEntry {
  name: string;
  pathsName: string;
}

export interface IconRegistry {
  entries: IconRegistryEntry[];
  paths: Map<string, string>;
}

export interface FrozenIconDefinition {
  frozenAt: string;
  geometrySha256: string;
  reason: string;
}

export interface IconProvenanceOptions {
  source: string;
  lucideDir: string;
  version: string;
  aliases?: Record<string, string>;
  frozen?: Record<string, FrozenIconDefinition>;
}

export interface IconProvenanceResult {
  errors: string[];
  upstream: number;
  aliased: number;
  frozen: number;
  frozenVersions: string;
  staleAliases: string[];
}

export function parseIconRegistry(source: string): IconRegistry;

/** Collapse SVG/JSX child geometry to a comparable string. */
export function canonicalIconMarkup(markup: string): string;

/** Return the inner markup of an SVG, rejecting non-self-closing children. */
export function svgInnerMarkup(svg: string): string;

/** Parse the leaf elements of an SVG into JSX child strings. */
export function parseSvgChildren(svg: string): string[];

/** Canonicalise an SVG document's geometry. */
export function canonicalSvgGeometry(svg: string): string;

/** Compare a registry source against the installed Lucide icons. */
export function checkIconProvenance(options: IconProvenanceOptions): IconProvenanceResult;
