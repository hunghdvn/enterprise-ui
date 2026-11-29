import { parseIconRegistry } from '../../scripts/icon-provenance.mjs';

const valid = `const CheckPaths = <path d="M20 6 9 17l-5-5" />;

export const ICONS: Record<IconName, ReactNode> = {
  check: CheckPaths,
};
`;

test('parses *Paths entries', () => {
  const { entries, paths } = parseIconRegistry(valid);
  expect(entries).toEqual([{ name: 'check', pathsName: 'CheckPaths' }]);
  expect(paths.get('CheckPaths')).toContain('<path');
});

test('rejects inline ICONS values', () => {
  const source = valid.replace('check: CheckPaths,', 'check: <path d="M0 0" />,');
  expect(() => parseIconRegistry(source)).toThrow(/Paths/);
});

test('rejects a missing Paths constant', () => {
  const source = valid.replace('check: CheckPaths,', 'check: MissingPaths,');
  expect(() => parseIconRegistry(source)).toThrow(/MissingPaths/);
});

test('normalizes CRLF source', () => {
  const crlf = valid.replace(/\n/g, '\r\n');
  expect(parseIconRegistry(crlf).entries).toEqual(parseIconRegistry(valid).entries);
});
