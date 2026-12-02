import { mkdir, rm, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const root = fileURLToPath(new URL('..', import.meta.url));
const tmp = path.join(root, 'node_modules', '.icon-bundle-check');
const unrelated = 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8'; // refresh-cw

async function measure(exportName) {
  await mkdir(tmp, { recursive: true });
  const entry = path.join(tmp, 'entry.tsx');
  const sourceEntry = path.relative(tmp, path.join(root, 'src/index.ts')).split(path.sep).join('/');
  await writeFile(
    entry,
    `import { ${exportName} } from ${JSON.stringify(sourceEntry)};\nexport { ${exportName} };\n`,
  );
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    plugins: [react()],
    build: {
      write: false,
      minify: 'esbuild',
      lib: { entry, formats: ['es'], fileName: () => 'out.js' },
      rollupOptions: { external: ['react', 'react-dom', 'react/jsx-runtime'] },
      cssCodeSplit: false,
    },
  });
  const outputs = Array.isArray(result) ? result.flatMap((item) => item.output) : result.output;
  const code = outputs
    .filter((item) => item.type === 'chunk')
    .map((item) => item.code)
    .join('\n');
  return { code, gzip: gzipSync(code).length };
}

const cases = [
  { name: 'PlusIcon', limit: 8 * 1024 },
  { name: 'Modal', limit: 15 * 1024 },
];

let failed = false;
for (const { name, limit } of cases) {
  const { code, gzip } = await measure(name);
  const leaked = code.includes(unrelated);
  console.log(`${name}: ${(gzip / 1024).toFixed(2)} KiB gzip (limit ${limit / 1024} KiB)`);
  if (gzip > limit || leaked) {
    console.error(`${name} pulled unrelated icon geometry (${gzip} bytes gzip).`);
    failed = true;
  }
}
await rm(tmp, { recursive: true, force: true });
if (failed) process.exit(1);
