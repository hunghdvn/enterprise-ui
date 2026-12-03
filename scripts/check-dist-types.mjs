#!/usr/bin/env node
/**
 * check-dist-types — typecheck the published declarations as a consumer.
 *
 * `npm run build --workspace=@enterpriseui/components` emits `dist/*.d.ts`
 * with the React types currently installed. Source typechecking does not prove
 * those declarations work for a consumer, so this script writes a throwaway
 * consumer (React 18 and 19 are both supported) whose `paths` mapping points
 * at the built entry declaration and runs `tsc` with `skipLibCheck: false`.
 *
 * The temp project lives under `node_modules/.dist-types` (gitignored, wiped on
 * install). Exit codes: 0 = declarations compile; 1 = missing build, missing
 * TypeScript, or `tsc` diagnostics.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distTypes = path.join(repoRoot, 'packages/components/dist/index.d.ts');
const workDir = path.join(repoRoot, 'node_modules/.dist-types');
const tsconfigPath = path.join(workDir, 'tsconfig.json');

if (!existsSync(distTypes)) {
  console.error(
    'packages/components/dist/index.d.ts is missing; run npm run build --workspace=@enterpriseui/components',
  );
  process.exit(1);
}

const consumer = `import { Button, Icon, Table, type Column } from '@enterpriseui/components';
import type { ReactNode } from 'react';

interface Row {
  id: string;
  name: string;
}

const columns: Column<Row>[] = [
  { key: 'name', title: 'Name', render: (row) => <span>{row.name}</span> },
];
const rows: Row[] = [{ id: '1', name: 'A' }];
const content: ReactNode = 'hello';

export function Consumer() {
  return (
    <div>
      <Button variant="primary" onClick={() => undefined}>
        <Icon name="plus" size={14} />
        {content}
      </Button>
      <Table columns={columns} data={rows} rowKey={(row) => row.id} />
    </div>
  );
}
`;

const tsconfig = {
  compilerOptions: {
    target: 'ES2020',
    module: 'ESNext',
    moduleResolution: 'bundler',
    jsx: 'react-jsx',
    strict: true,
    skipLibCheck: false,
    noEmit: true,
    lib: ['ES2020', 'DOM', 'DOM.Iterable'],
    types: [],
    baseUrl: '.',
    paths: {
      '@enterpriseui/components': [path.relative(workDir, distTypes).split(path.sep).join('/')],
    },
  },
  include: ['consumer.tsx'],
};

rmSync(workDir, { recursive: true, force: true });
mkdirSync(workDir, { recursive: true });
writeFileSync(path.join(workDir, 'consumer.tsx'), consumer);
writeFileSync(tsconfigPath, `${JSON.stringify(tsconfig, null, 2)}\n`);

const require = createRequire(import.meta.url);
let tsc;
try {
  tsc = require.resolve('typescript/bin/tsc');
} catch {
  console.error('typescript is not installed; run npm ci before this check');
  process.exit(1);
}

try {
  execFileSync(process.execPath, [tsc, '-p', tsconfigPath], { stdio: 'inherit' });
} catch (error) {
  process.exit(typeof error.status === 'number' ? error.status : 1);
}

console.log('dist declarations typecheck ok');
