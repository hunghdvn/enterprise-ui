export interface IconRegistryEntry {
  name: string;
  pathsName: string;
}

export function parseIconRegistry(source: string): {
  entries: IconRegistryEntry[];
  paths: Map<string, string>;
};

/** Collapse SVG/JSX child geometry to a comparable string. */
export function canonicalIconMarkup(markup: string): string;
