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
    throw new Error(
      `ICONS entries must be *Paths constants; unresolved: ${unresolved.join(', ') || '(duplicate key)'}`,
    );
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
