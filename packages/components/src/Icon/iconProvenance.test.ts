import { parseIconRegistry } from '../../scripts/icon-provenance.mjs';

const valid = `const CheckPaths = (
  <>
    <path d="M20 6 9 17l-5-5" />
    <circle cx="12" cy="12" r="3" />
  </>
);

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

test('rejects duplicate ICONS keys', () => {
  const source = valid.replace(
    '  check: CheckPaths,',
    '  check: CheckPaths,\n  check: CheckPaths,',
  );
  expect(() => parseIconRegistry(source)).toThrow(/duplicate ICONS key/);
});

test('normalizes CRLF source, including multi-line path bodies', () => {
  const crlf = valid.replace(/\n/g, '\r\n');
  const normalized = parseIconRegistry(valid);
  const fromCrlf = parseIconRegistry(crlf);
  expect(fromCrlf.entries).toEqual(normalized.entries);
  expect(fromCrlf.paths).toEqual(normalized.paths);
});
