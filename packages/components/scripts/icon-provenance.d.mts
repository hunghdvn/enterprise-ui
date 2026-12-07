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
  aliasedFrozen: number;
  frozenDefinitions: number;
  frozenVersions: string;
  staleAliases: string[];
}

export interface InvalidIconSvg {
  name: string;
  sourceName: string;
  message: string;
}

export interface IconSyncPlan {
  updates: Map<string, string>;
  missing: string[];
  invalid: InvalidIconSvg[];
  updated: number;
  unchanged: number;
  frozenEntries: number;
}

export interface PlanIconSyncOptions {
  entries: IconRegistryEntry[];
  paths: Map<string, string>;
  aliases?: Record<string, string>;
  frozen?: Record<string, FrozenIconDefinition>;
  readSvg: (sourceName: string) => Promise<string> | string;
}

export function parseIconRegistry(source: string): IconRegistry;

/** Collapse SVG/JSX child geometry to a comparable string. */
export function canonicalIconMarkup(markup: string): string;

/** Parse the leaf elements of an SVG into JSX child strings. */
export function parseSvgChildren(svg: string): string[];

/** Canonicalise an SVG document's geometry. */
export function canonicalSvgGeometry(svg: string): string;

/** Format the distinct `frozenAt` versions for logs and the file header. */
export function formatFrozenVersions(frozen: Record<string, FrozenIconDefinition>): string;

/** Plan the geometry rewrite for every non-frozen catalog icon. */
export function planIconSync(options: PlanIconSyncOptions): Promise<IconSyncPlan>;

/** Compare a registry source against the installed Lucide icons. */
export function checkIconProvenance(options: IconProvenanceOptions): IconProvenanceResult;
