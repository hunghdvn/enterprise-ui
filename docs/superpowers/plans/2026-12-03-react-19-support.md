# React 19 Support Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship `@enterpriseui/components` with React 18.3 and React 19 both supported, proven on every pull request.

**Architecture:** React 19 becomes the development/test baseline (hoisted single copy), while CI keeps the required `verify` check and appends a React 18.3 compatibility pass that re-runs component/shared tests, typechecks, rebuilds, and typechecks the emitted declarations as a consumer. Peer ranges widen to `^18.3.0 || ^19.0.0`.

**Tech Stack:** React 18.3/19, TypeScript 5.9 strict, Vitest 5, jsdom 31, Vite 7, npm workspaces, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-03-react-19-support-design.md`

## Global Constraints

- Minimum supported React stays **18.3**; peers are `^18.3.0 || ^19.0.0` (`react` and `react-dom`), demo-shared peer `^18.0.0 || ^19.0.0`.
- No breaking exported prop or type signature (spec G7). If React 19 types force one, stop and escalate.
- The built `dist/*.d.ts` must typecheck as a consumer under React 18 **and** React 19 types (spec G8).
- CI required check stays named **`verify`**; no new required context.
- Do not adopt React 19-only APIs, React Compiler, or Server Components.
- Do not upgrade TypeScript, ESLint, Vite, or Vitest in this work.
- No new runtime dependencies.
- Root development engines stay `^22.22.2 || ^24.15.0 || >=26.0.0`; CI Node 24.
- React 19 warnings pointing into this repository are fixed, never allowlisted (spec §5.3).

## Review Focus

- **A React 18 consumer typechecks the published declarations.** Task 2's dist consumer check must pass under React 18 in Task 4.
- **A second React copy survives the upgrade.** Task 1 must end with one hoisted React 19; no nested 18.
- **React 19 emits a warning React 18 did not.** Task 3's log gate must fail on new warning lines.
- **`cloneElement` children in Tooltip/Form lose className, aria wiring, or event handlers under 19.** The existing Tooltip/Form tests run under 19 in Task 1 and the full gate in Task 6.
- **`npm install --no-save` rewrites the lockfile.** Task 4 guards with `git diff --exit-code`; Task 6 repeats it locally.

---

### Task 1: React 19 development baseline and widened peers

**Files:**

- Modify: `packages/components/package.json`
- Modify: `apps/shared/package.json`
- Modify: `apps/showcase/package.json`
- Modify: `apps/docs/package.json`
- Modify: `package-lock.json`
- Add (already on disk): `docs/superpowers/specs/2026-12-03-react-19-support-design.md`

**Interfaces:**

- Consumes: nothing.
- Produces: single hoisted `react@19.x`, `react-dom@19.x`, `@types/react@19.x`, `@types/react-dom@19.x`; components peer `^18.3.0 || ^19.0.0`; demo-shared peer `^18.0.0 || ^19.0.0`.

- [ ] **Step 1: Create the branch and commit the approved spec**

```bash
git checkout -b feat/react-19-support
git add docs/superpowers/specs/2026-12-03-react-19-support-design.md
git commit -m "docs: add React 19 support design"
```

- [ ] **Step 2: Apply the exact dependency ranges**

| File                               | Field                                                        | Value                  |
| ---------------------------------- | ------------------------------------------------------------ | ---------------------- |
| `packages/components/package.json` | peer `react`                                                 | `^18.3.0 \|\| ^19.0.0` |
| `packages/components/package.json` | peer `react-dom`                                             | `^18.3.0 \|\| ^19.0.0` |
| `packages/components/package.json` | dev `react`, `react-dom`, `@types/react`, `@types/react-dom` | `^19.0.0`              |
| `apps/shared/package.json`         | peer `react`                                                 | `^18.0.0 \|\| ^19.0.0` |
| `apps/shared/package.json`         | dev `react`, `react-dom`, `@types/react`, `@types/react-dom` | `^19.0.0`              |
| `apps/showcase/package.json`       | deps `react`, `react-dom`; dev types                         | `^19.0.0`              |
| `apps/docs/package.json`           | deps `react`, `react-dom`; dev types                         | `^19.0.0`              |

Leave `packages/components` `engines.node` at `>=18`.

- [ ] **Step 3: Install and collapse the duplicate React copies**

```bash
npm install
npm dedupe
```

`npm install` alone leaves a hoisted React 18 and nested React 19 copies (verified in a throwaway worktree); `npm dedupe` hoists React 19 and removes the nested copies.

- [ ] **Step 4: Verify exactly one React version is installed**

```bash
node -p "require('react/package.json').version + ' ' + require('react-dom/package.json').version + ' ' + require('@types/react/package.json').version"
! npm ls react react-dom @types/react @types/react-dom --all | grep -E 'react-dom@18|react@18|@types/react@18|@types/react-dom@18'
```

Expected: first command prints three `19.x` versions; second exits 0 with no output.

- [ ] **Step 5: Run the focused cloneElement suites under React 19**

```bash
npm run test --workspace=@enterpriseui/components -- --run src/Tooltip
npm run test --workspace=@enterpriseui/components -- --run src/Form
```

Expected: both pass, no React warnings.

- [ ] **Step 6: Run the full local gate**

```bash
npm test
npm --workspaces run typecheck --if-present
npm run docs:snippets
npm run lint
npm run format:check
npm run build --workspace=@enterpriseui/components
npm run build --workspace=@enterpriseui/showcase
npm run build --workspace=@enterpriseui/docs
```

Expected: all exit 0. If a TypeScript error appears, fix it without changing an exported signature; if that is impossible, stop and report (spec G7).

- [ ] **Step 7: Commit**

```bash
git add packages/components/package.json apps/shared/package.json apps/showcase/package.json apps/docs/package.json package-lock.json
git commit -m "feat: support React 19 alongside React 18.3"
```

---

### Task 2: Consumer typecheck of the built declarations

**Files:**

- Create: `scripts/check-dist-types.mjs`

**Interfaces:**

- Consumes: `packages/components/dist/index.d.ts` from `npm run build --workspace=@enterpriseui/components`.
- Produces: `node scripts/check-dist-types.mjs` — exit 0 when the emitted declarations typecheck for a consumer under the currently installed React types; exit 1 with the missing-file message or `tsc` diagnostics otherwise.

- [ ] **Step 1: Run the command before the script exists**

```bash
node scripts/check-dist-types.mjs
```

Expected: FAIL, `Cannot find module .../scripts/check-dist-types.mjs`.

- [ ] **Step 2: Implement `scripts/check-dist-types.mjs`**

Behavior:

- Resolve repo root from `import.meta.url`; fail with `packages/components/dist/index.d.ts is missing; run npm run build --workspace=@enterpriseui/components` when absent.
- Recreate `node_modules/.dist-types/`, write `consumer.tsx` and `tsconfig.json` with the contents below, then run the local `typescript/bin/tsc` with `-p` and `stdio: 'inherit'` (resolve via `createRequire(import.meta.url).resolve('typescript/bin/tsc')`, execute with `process.execPath`).
- Exit with `tsc`'s code; print `dist declarations typecheck ok` on success.
- Use `skipLibCheck: false` so declaration errors are not hidden.

`consumer.tsx`:

```tsx
import { Button, Table, type Column } from '@enterpriseui/components';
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
        {content}
      </Button>
      <Table columns={columns} data={rows} rowKey={(row) => row.id} />
    </div>
  );
}
```

`tsconfig.json` (paths value is relative to the temp directory):

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "skipLibCheck": false,
    "noEmit": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "types": [],
    "baseUrl": ".",
    "paths": {
      "@enterpriseui/components": ["../../packages/components/dist/index.d.ts"]
    }
  },
  "include": ["consumer.tsx"]
}
```

- [ ] **Step 3: Prove it fails on missing declarations**

```bash
rm -rf packages/components/dist
node scripts/check-dist-types.mjs; echo "exit=$?"
```

Expected: `exit=1` and the missing-file message.

- [ ] **Step 4: Prove it passes on a React 19 build**

```bash
npm run build --workspace=@enterpriseui/components
node scripts/check-dist-types.mjs
```

Expected: `dist declarations typecheck ok`, exit 0.

- [ ] **Step 5: Commit**

```bash
git add scripts/check-dist-types.mjs
git commit -m "test: typecheck built declarations as a consumer"
```

---

### Task 3: Fail CI on new React warnings

**Files:**

- Create: `scripts/check-react-warnings.mjs`

**Interfaces:**

- Consumes: two log files produced in Task 4: `node scripts/check-react-warnings.mjs <react19-log> <react18-log>`.
- Produces: exit 0 when every React-warning line in the React 19 log also appears in the React 18 log or the allowlist; exit 1 listing new lines, or when either log is missing/empty.

- [ ] **Step 1: Implement `scripts/check-react-warnings.mjs`**

Behavior:

- Require exactly two positional arguments; missing arguments or unreadable files exit 1 with usage.
- A warning line matches `/(?:^|\s)Warning:|not wrapped in act|validateDOMNesting|React does not recognize/`.
- Normalize lines with `trim()`; dedupe.
- `const ALLOWLIST = [];` — a comment above it states entries must name the upstream package and version and are removed when upstream fixes the warning.
- Fail when any React 19 line is neither in the React 18 set nor allowed; print each with an `unexpected React warning:` prefix.
- Print `no new React warnings (N baseline line(s))` on success.

- [ ] **Step 2: Prove it fails on a new React 19 warning**

```bash
printf 'Warning: An update to X inside a test was not wrapped in act(...)\n' > /tmp/r19.log
printf 'ok\n' > /tmp/r18.log
node scripts/check-react-warnings.mjs /tmp/r19.log /tmp/r18.log; echo "exit=$?"
```

Expected: `exit=1`, one `unexpected React warning:` line.

- [ ] **Step 3: Prove it ignores a baseline warning and passes clean logs**

```bash
printf 'Warning: same upstream warning\n' > /tmp/r19.log
printf 'Warning: same upstream warning\n' > /tmp/r18.log
node scripts/check-react-warnings.mjs /tmp/r19.log /tmp/r18.log; echo "exit=$?"
printf 'tests passed\n' > /tmp/r19.log
printf 'tests passed\n' > /tmp/r18.log
node scripts/check-react-warnings.mjs /tmp/r19.log /tmp/r18.log; echo "exit=$?"
```

Expected: first pair prints `exit=0` with `1 baseline line(s)`; second prints `exit=0`.

- [ ] **Step 4: Commit**

```bash
git add scripts/check-react-warnings.mjs
git commit -m "test: fail CI on new React 19 warnings"
```

---

### Task 4: React 18 compatibility pass in CI

**Files:**

- Modify: `.github/workflows/ci.yml`

**Interfaces:**

- Consumes: `scripts/check-dist-types.mjs`, `scripts/check-react-warnings.mjs`, and the React 19 lockfile from Task 1.
- Produces: `verify` still the only required check, now failing when React 18 tests/typecheck/declarations regress or the no-save install mutates tracked files.

- [ ] **Step 1: Capture the React 19 test log**

Replace the `Unit tests` step's one-line `run` with:

```yaml
- name: Unit tests
  run: |
    set -o pipefail
    npm test 2>&1 | tee /tmp/react19-tests.log
```

- [ ] **Step 2: Append the compatibility step after `Build docs site`**

```yaml
- name: React 18 compatibility
  run: |
    npm install --no-save --workspaces=false \
      react@18.3.1 react-dom@18.3.1 \
      @types/react@18.3.31 @types/react-dom@18.3.7
    node -e "const v=require('react/package.json').version; if (!v.startsWith('18.')) { console.error('expected React 18, got '+v); process.exit(1) }"
    git diff --exit-code -- package.json package-lock.json
    set -o pipefail
    npm run test --workspace=@enterpriseui/components 2>&1 | tee /tmp/react18-tests.log
    npm run test --workspace=@enterpriseui/demo-shared 2>&1 | tee -a /tmp/react18-tests.log
    npm run typecheck --workspace=@enterpriseui/components
    npm run typecheck --workspace=@enterpriseui/demo-shared
    npm run build --workspace=@enterpriseui/components
    node scripts/check-dist-types.mjs
    node scripts/check-react-warnings.mjs /tmp/react19-tests.log /tmp/react18-tests.log
```

`git diff --exit-code` fails if `--no-save` touched a tracked file. `--workspaces=false` targets the root hoisted copy; the version guard catches a nested React 19.

- [ ] **Step 3: Validate the YAML**

```bash
npx prettier --check .github/workflows/ci.yml
```

Expected: `All matched files use Prettier code style!`

- [ ] **Step 4: Commit**

```bash
git add .github/workflows/ci.yml
git commit -m "ci: run a React 18 compatibility pass"
```

---

### Task 5: Documentation and release changeset

**Files:**

- Modify: `README.md`
- Modify: `packages/components/README.md`
- Modify: `apps/docs/src/content/docs/index.mdx`
- Modify: `apps/docs/src/content/docs/getting-started.mdx`
- Create: `.changeset/react-19-support.md`

**Interfaces:**

- Consumes: peer ranges from Task 1.
- Produces: public docs match the shipped peer range; one `minor` changeset.

- [ ] **Step 1: Update the English docs**

Exact replacements:

- `README.md`: `React 18.3 and React DOM 18.3 are peer dependencies.` → `React 18.3 and later — including React 19 — are supported peer dependencies.`
- `packages/components/README.md` intro: `React 18 + TypeScript ERP component kit` → `React 18.3+ (including React 19) + TypeScript ERP component kit`
- `packages/components/README.md` peer sentence: `React 18.3 and React DOM 18.3 are peer dependencies.` → `React 18.3 and later, including React 19, are supported peer dependencies.`
- `packages/components/README.md` moduleResolution sentence: `the standard for React 18 + Vite/Next/Remix/Astro` → `the standard for React 18/19 + Vite/Next/Remix/Astro`

- [ ] **Step 2: Update the Vietnamese docs**

Exact replacements:

- `apps/docs/src/content/docs/index.mdx`: `React 18.3 và React DOM 18.3 là peer dependencies;` → `React 18.3 trở lên (bao gồm React 19) là peer dependency;`
- `apps/docs/src/content/docs/getting-started.mdx`: `- React 18.3 và React DOM 18.3 (peer dependency)` → `- React 18.3 trở lên (bao gồm React 19) — peer dependency`

- [ ] **Step 3: Add the changeset**

Create `.changeset/react-19-support.md`:

```markdown
---
'@enterpriseui/components': minor
---

Support React 19 alongside React 18.3. The `react` and `react-dom` peer ranges are now `^18.3.0 || ^19.0.0`, and the built declarations are typechecked against both React 18 and React 19 types.
```

The fixed group bumps `@enterpriseui/tokens` with it.

- [ ] **Step 4: Verify formatting and snippet typecheck**

```bash
npm run format:check
npm run docs:snippets
```

Expected: both exit 0.

- [ ] **Step 5: Commit**

```bash
git add README.md packages/components/README.md apps/docs/src/content/docs/index.mdx apps/docs/src/content/docs/getting-started.mdx .changeset/react-19-support.md
git commit -m "docs: document React 18.3 and 19 support"
```

---

### Task 6: Full gate, pack inspection, pull request

**Files:**

- No source changes.

**Interfaces:**

- Consumes: all previous tasks.
- Produces: green local gate and a PR whose CI proves both React majors.

- [ ] **Step 1: Reinstall from the lockfile and run the full gate**

```bash
npm ci
set -o pipefail
npm test 2>&1 | tee /tmp/react19-tests.log
npm --workspaces run typecheck --if-present
npm run docs:snippets
npm run lint
npm run format:check
npm run build --workspace=@enterpriseui/components
npm run build --workspace=@enterpriseui/showcase
npm run build --workspace=@enterpriseui/docs
```

Expected: all exit 0, and `/tmp/react19-tests.log` holds the test output for Step 2's warning check.

- [ ] **Step 2: Rehearse the React 18 compatibility step locally**

```bash
npm install --no-save --workspaces=false \
  react@18.3.1 react-dom@18.3.1 \
  @types/react@18.3.31 @types/react-dom@18.3.7
node -e "const v=require('react/package.json').version; if (!v.startsWith('18.')) process.exit(1)"
git diff --exit-code -- package.json package-lock.json
set -o pipefail
npm run test --workspace=@enterpriseui/components 2>&1 | tee /tmp/react18-tests.log
npm run test --workspace=@enterpriseui/demo-shared 2>&1 | tee -a /tmp/react18-tests.log
npm run typecheck --workspace=@enterpriseui/components
npm run typecheck --workspace=@enterpriseui/demo-shared
npm run build --workspace=@enterpriseui/components
node scripts/check-dist-types.mjs
node scripts/check-react-warnings.mjs /tmp/react19-tests.log /tmp/react18-tests.log
npm ci
```

Expected: every command exits 0; `check-dist-types` passes against React 18-built declarations; the warning check reports no new warnings; `npm ci` restores React 19.

- [ ] **Step 3: Inspect the packed artifact**

```bash
rm -rf /tmp/react19-pack
mkdir -p /tmp/react19-pack
npm pack --workspace=@enterpriseui/components --pack-destination /tmp/react19-pack
tar -xOf /tmp/react19-pack/enterpriseui-components-*.tgz package/package.json \
  | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const p=JSON.parse(s);console.log(JSON.stringify(p.peerDependencies));if(p.peerDependencies.react!=='^18.3.0 || ^19.0.0'||p.peerDependencies['react-dom']!=='^18.3.0 || ^19.0.0')process.exit(1)})"
! tar -tzf /tmp/react19-pack/enterpriseui-components-*.tgz | grep -qE 'node_modules/'
```

Expected: peers print `^18.3.0 || ^19.0.0`; the tarball contains no `node_modules/` entries.

- [ ] **Step 4: Push and open the PR**

```bash
git push -u origin feat/react-19-support
gh pr create --base main --head feat/react-19-support \
  --title "feat: support React 19 alongside React 18.3" \
  --body "Supports both React majors instead of forcing consumers onto 19.

## Changes
- Peer ranges: \`^18.3.0 || ^19.0.0\` (\`demo-shared\`: \`^18.0.0 || ^19.0.0\`).
- Development/test baseline is React 19; one hoisted copy after \`npm dedupe\`.
- CI keeps the required \`verify\` check and appends a React 18.3 pass: tests, typecheck, rebuild, dist declarations consumer check.
- New \`scripts/check-dist-types.mjs\` typechecks \`dist/*.d.ts\` for a consumer.
- New \`scripts/check-react-warnings.mjs\` fails on React warnings that only appear under 19.
- Docs updated; \`minor\` changeset.

## Verification
- Full local gate green on React 19.
- Rehearsed the CI React 18 step locally: components + demo-shared tests/typecheck, React 18 build, dist consumer check, warning check.
- \`npm pack\` peers are \`^18.3.0 || ^19.0.0\`; no React copy bundled.
- No exported prop/type signature changed."
```

- [ ] **Step 5: Watch CI**

```bash
gh pr checks --watch --interval 20
```

Expected: `verify` passes. If the React 18 `--no-save` swap proves unreliable, stop and report before adopting the spec's fallback job.
