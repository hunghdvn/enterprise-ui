# Icon Tree-Shaking Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make individual icons tree-shakeable via named components (`PlusIcon`, …) while keeping `<Icon name="…" />` and `ICONS` working, and migrate internal static icon usages so common components stop pulling all 1,263 icons.

**Architecture:** Extract the SVG wrapper into `SvgIcon`, define each icon's geometry once in `icons.tsx` as a `Paths` constant plus a named component, and build the existing `ICONS` map from those constants. Named exports flow through the root barrel, so a modern bundler keeps only the imported icon. Internal components switch from `<Icon name>` to named components; a Vite-based bundle guard pins the behavior.

**Tech Stack:** React 18.3, TypeScript strict, Vite lib build, Vitest + Testing Library, CSS Modules, npm workspaces.

**Spec:** `docs/superpowers/specs/2026-11-29-icon-tree-shaking-design.md`

## Global Constraints

- No runtime dependency beyond `@enterpriseui/tokens`; React 18.3 is a peer dependency.
- CSS Modules only; keep `Icon.module.css` as the wrapper style.
- Keep one Vite library entry (`src/index.ts`) and the 150 KiB gzip library limit.
- Keep `sideEffects: ["**/*.css"]`; icon JavaScript stays side-effect-free.
- `icons.manifest.json` must stay byte-identical; all 1,263 geometries are pinned.
- Every `IconName` gets exactly one named export; collisions fail the gate.
- `Icon` and `ICONS` remain public and render exactly as before.
- `SegmentedControlItem.icon` and `TimelineItem.icon` stay `IconName` in this slice.
- All scripts must work on Windows (normalize CRLF, use `node:path`/`fileURLToPath`).
- Docs snippets are typechecked; Prettier and ESLint must stay green.
- Release is a minor changeset for `@enterpriseui/components`; the fixed group bumps `@enterpriseui/tokens` to `0.2.0`.

## Review Focus

- **Named geometry parity for every icon, not only the test sample.** The manifest test hashes all 1,263 `ICONS` entries; the codemod must leave every geometry byte-identical.
- **Tree-shaking in a realistic bundle.** The source-module guard and the packed-tarball consumer check must both show one icon stays small and no unrelated geometry leaks.
- **Internal components keep the same icon after migration.** Alert tone, NotificationCenter kind and ErrorPage status mappings must render the same geometry as before.
- **Dynamic `IconName` props keep working.** `SegmentedControl` and `Timeline` still use `<Icon name={item.icon}>`; their existing icon tests must stay green.
- **Legacy full-set API is unchanged.** `<Icon name>` and `ICONS` still render every icon and keep the accessibility contract.

---

### Task 1: Extract the shared SVG wrapper

**Files:**

- Create: `packages/components/src/Icon/SvgIcon.tsx`
- Modify: `packages/components/src/Icon/types.ts`
- Modify: `packages/components/src/Icon/Icon.tsx`
- Test: `packages/components/src/Icon/Icon.test.tsx` (existing)

**Interfaces:**

- Produces: `IconComponentProps = Omit<IconProps, 'name'>` in `Icon/types.ts`.
- Produces: `SvgIcon(props: IconComponentProps & { children: ReactNode })`, internal to `src/Icon`.
- Consumes: `IconProps` and `IconName` from `./types`; `Icon.module.css`.

- [ ] **Step 1: Run the existing icon tests as the green baseline**

Run: `npm run test --workspace=@enterpriseui/components -- --run src/Icon`
Expected: all Icon tests pass (the current wrapper is the reference).

- [ ] **Step 2: Add `IconComponentProps` to `types.ts`**

Add below `IconProps`:

```ts
export type IconComponentProps = Omit<IconProps, 'name'>;
```

Keep `IconName` and `IconProps` unchanged.

- [ ] **Step 3: Create `SvgIcon.tsx`**

Move the exact `<svg>` wrapper from `Icon.tsx` into a new `SvgIcon` component. The signature is:

```tsx
export function SvgIcon({
  size = 16,
  label,
  className = '',
  children,
}: IconComponentProps & { children: ReactNode }) {
  // same svg attributes, aria-hidden/role/title logic and class merge as today
}
```

The only structural change is `{children}` where `Icon` currently renders `{ICONS[name]}`. Do not change viewBox, stroke attributes, attribute order, the `styles.icon` merge, or the `<title>` placement. Move the `Icon.module.css` import from `Icon.tsx` into `SvgIcon.tsx` and delete it from `Icon.tsx` so ESLint does not see an unused `styles` import.

- [ ] **Step 4: Refactor `Icon.tsx` to use `SvgIcon`**

```tsx
import { SvgIcon } from './SvgIcon';
import { ICONS } from './icons';
import type { IconProps } from './types';

export function Icon({ name, ...props }: IconProps) {
  return <SvgIcon {...props}>{ICONS[name]}</SvgIcon>;
}
```

- [ ] **Step 5: Re-run the icon tests**

Run: `npm run test --workspace=@enterpriseui/components -- --run src/Icon`
Expected: PASS; rendered SVG markup is unchanged.

- [ ] **Step 6: Commit**

```bash
git add packages/components/src/Icon/SvgIcon.tsx packages/components/src/Icon/types.ts packages/components/src/Icon/Icon.tsx
git commit -m "refactor(icon): extract shared SvgIcon wrapper"
```

---

### Task 2: Generate named icon components and export them

**Files:**

- Modify: `packages/components/src/Icon/icons.tsx` (one-off codemod; 1,263 entries)
- Modify: `packages/components/src/Icon/index.ts`
- Modify: `packages/components/src/index.ts`
- Modify: `packages/components/scripts/check-icon-provenance.mjs`
- Create: `packages/components/src/Icon/icons.test.tsx`

**Interfaces:**

- Produces: `PlusIcon`, `ArrowUpIcon`, `Axis3dIcon`, `AArrowDownIcon`, … (one per `IconName`), each `(props: IconComponentProps) => JSX.Element`.
- Produces: root exports for every named component plus `Icon`, `ICONS`, `IconProps`, `IconComponentProps`, `IconName`.
- Keeps: `ICONS: Record<IconName, ReactNode>` with the same geometry.

- [ ] **Step 1: Write the failing named-icon tests**

Create `packages/components/src/Icon/icons.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { ComponentType } from 'react';
import { Icon } from './Icon';
import * as iconExports from './icons';
import { ICONS } from './icons';
import type { IconComponentProps } from './types';

const iconComponentName = (name: string) =>
  `${name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')}Icon`;

const namedIcon = (name: string) =>
  (iconExports as Record<string, unknown>)[iconComponentName(name)] as
    ComponentType<IconComponentProps> | undefined;

test.each(['plus', 'arrow-up', 'check-circle', 'axis-3d', 'a-arrow-down'] as const)(
  'named %s icon renders the same markup as Icon',
  (name) => {
    const Named = namedIcon(name);
    expect(typeof Named).toBe('function');
    const namedMarkup = renderToStaticMarkup(<Named />);
    const legacyMarkup = renderToStaticMarkup(<Icon name={name} />);
    expect(namedMarkup).toBe(legacyMarkup);
  },
);

test('named icons keep the accessibility and size contract', () => {
  const PlusIcon = namedIcon('plus')!;
  render(<PlusIcon size={24} label="Thêm" className="my-icon" />);
  const svg = screen.getByRole('img', { name: 'Thêm' });
  expect(svg).toHaveAttribute('width', '24');
  expect(svg).toHaveAttribute('height', '24');
  expect(svg).toHaveClass('my-icon');
  expect(svg.querySelector('title')).toHaveTextContent('Thêm');
});

test('every registered icon has a named component', () => {
  for (const name of Object.keys(ICONS)) {
    expect(typeof namedIcon(name), `${name} has no ${iconComponentName(name)}`).toBe('function');
  }
});

test('named icon exports are unique', () => {
  const names = Object.keys(ICONS).map(iconComponentName);
  expect(new Set(names).size).toBe(names.length);
});

test('named icons are exported from the package root', async () => {
  const root = await import('../index');
  expect(root.PlusIcon).toBe(namedIcon('plus'));
});
```

- [ ] **Step 2: Run the test and verify it fails**

Run: `npm run test --workspace=@enterpriseui/components -- --run src/Icon/icons`
Expected: FAIL because `PlusIcon`/the other named exports do not exist.

- [ ] **Step 3: Run the one-off codemod**

Write a temporary Node script (do not commit it) that reads `packages/components/src/Icon/icons.tsx`, finds the `ICONS` map with the same `start`/`end` markers as `gen-icon-types.mjs`, and parses entries with its existing regex:

```js
const entries = [
  ...mapText.matchAll(/^ {2}'?([a-z0-9-]+)'?: ([\s\S]*?)(?=^ {2}'?[a-z0-9-]+'?:|^\};)/gm),
].map(([, name, body]) => ({ name, body: body.trim() }));

const pascal = (name) =>
  name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

const seen = new Set();
const blocks = entries.map(({ name, body }) => {
  const P = pascal(name);
  if (seen.has(P)) throw new Error(`icon export collision: ${P}`);
  seen.add(P);
  return `const ${P}Paths = ${body};\n\nexport function ${P}Icon(props: IconComponentProps) {\n  return <SvgIcon {...props}>{${P}Paths}</SvgIcon>;\n}`;
});
```

Emit a file with:

```tsx
import type { ReactNode } from 'react';
import { SvgIcon } from './SvgIcon';
import type { IconComponentProps, IconName } from './types';

// preserve the existing Lucide/Feather license comment

// one block per icon, joined by blank lines

export const ICONS: Record<IconName, ReactNode> = {
  // entries in the original order: 'name': PascalPaths,
};
```

Assert `entries.length === 1263` before writing, preserve the original map order, and run `npx prettier --write packages/components/src/Icon/icons.tsx` afterwards. Delete the temporary script.

- [ ] **Step 4: Run the named-icon tests**

Run: `npm run test --workspace=@enterpriseui/components -- --run src/Icon`
Expected: PASS for the named-icon tests and the existing Icon tests.

- [ ] **Step 5: Update the provenance parser**

In `packages/components/scripts/check-icon-provenance.mjs`, keep the existing `start`/`end` slice but name it `mapText`, then build two maps instead of reading inline map values:

```js
const mapText = source.slice(start, end);
const map = new Map(
  [...mapText.matchAll(/^ {2}'?([a-z0-9-]+)'?: ([A-Za-z0-9]+Paths),?$/gm)].map(
    ([, name, pathsName]) => [name, pathsName],
  ),
);
const paths = new Map(
  [...source.matchAll(/^const ([A-Za-z0-9]+Paths) = ([\s\S]*?);$/gm)].map(([, pathsName, body]) => [
    pathsName,
    canonical(body),
  ]),
);
const icons = new Map([...map].map(([name, pathsName]) => [name, paths.get(pathsName)]));
```

Keep the Lucide alias list and canonicalization unchanged. Fail if a map entry points at a missing `Paths` constant.

- [ ] **Step 6: Verify the icon generators and manifest are unchanged**

```bash
node packages/components/scripts/gen-icon-types.mjs --check
node packages/components/scripts/check-icon-provenance.mjs
npm run gen:icon-manifest --workspace=@enterpriseui/components -- --check
```

Expected: `IconName is in sync (1263 icons)`, `Icon provenance ok: 1261 icons verified against lucide-static <version> (1260 direct, 1 aliased, 2 frozen at 0.545.0)`, `Icon manifest is in sync (1263 icons)`. `git diff -- packages/components/src/Icon/icons.manifest.json` must be empty.

- [ ] **Step 7: Wire the public exports**

`packages/components/src/Icon/index.ts`:

```ts
export { Icon } from './Icon';
export type { IconComponentProps, IconName, IconProps } from './types';
export * from './icons';
```

`packages/components/src/index.ts` — replace the explicit `ICONS` export with the icon module and add the type:

```ts
export { Icon } from './Icon/Icon';
export type { IconComponentProps, IconName, IconProps } from './Icon/types';
export * from './Icon/icons';
```

Remove the old `export { ICONS } from './Icon/icons';` line so `ICONS` is exported once, via the star.

- [ ] **Step 8: Re-run the icon tests and typecheck**

```bash
npm run test --workspace=@enterpriseui/components -- --run src/Icon
npm --workspaces run typecheck --if-present
```

Expected: PASS; the root import test proves `PlusIcon` is public.

- [ ] **Step 9: Commit**

```bash
git add packages/components/src/Icon/icons.tsx packages/components/src/Icon/index.ts packages/components/src/index.ts packages/components/src/Icon/icons.test.tsx packages/components/scripts/check-icon-provenance.mjs
git commit -m "feat(icon): add tree-shakeable named icon components"
```

---

### Task 3: Migrate internal icon usage and add the bundle guard

**Files:**

- Create: `packages/components/scripts/check-icon-tree-shaking.mjs`
- Modify: `packages/components/package.json` (test script)
- Modify the component files listed below.
- Test: existing component tests plus the new bundles guard.

**Interfaces:**

- Consumes: named icon components from `../Icon/icons` and `IconComponentProps`.
- Produces: `check-icon-tree-shaking.mjs` as an executable guard run by `npm test`.
- Keeps: `<Icon>` usage only in `SegmentedControl` and `Timeline` (dynamic `name={...}`).

- [ ] **Step 1: Write the bundle guard**

Create `packages/components/scripts/check-icon-tree-shaking.mjs`. It must build two temporary Vite entries with React external and measure the emitted JS:

```js
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const root = fileURLToPath(new URL('..', import.meta.url));
const tmp = path.join(root, 'node_modules', '.icon-bundle-check');
const unrelated = 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8'; // refresh-cw

async function measure(exportName) {
  await mkdir(tmp, { recursive: true });
  const entry = path.join(tmp, 'entry.tsx');
  const sourceEntry = pathToFileURL(path.join(root, 'src/index.ts')).href;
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
  const code = result.output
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
```

- [ ] **Step 2: Add the guard to the components test script and run it red**

In `packages/components/package.json`, insert `node scripts/check-icon-tree-shaking.mjs` after the manifest check and before `vitest run`.

Run: `node packages/components/scripts/check-icon-tree-shaking.mjs`
Expected: `PlusIcon` passes; `Modal` fails the 15 KiB limit because `Modal` still imports `<Icon name>` and pulls the full map.

- [ ] **Step 3: Migrate static `<Icon name>` usages**

Replace the import `{ Icon } from '../Icon'` with the named imports from `../Icon/icons` and replace each JSX. The complete static list:

| File                                            | Icons                                                                                                                                                  |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/Accordion/Accordion.tsx`                   | `ChevronDownIcon`                                                                                                                                      |
| `src/Alert/Alert.tsx`                           | `InfoIcon`, `CheckCircleIcon`, `AlertTriangleIcon`, `AlertCircleIcon`, `XIcon` (tone map)                                                              |
| `src/AppShell/AppShell.tsx`                     | `ChevronLeftIcon`, `ChevronRightIcon`, `InboxIcon`                                                                                                     |
| `src/Calendar/Calendar.tsx`                     | `ChevronLeftIcon`, `ChevronRightIcon`                                                                                                                  |
| `src/Combobox/Combobox.tsx`                     | `XIcon`, `ChevronDownIcon`                                                                                                                             |
| `src/DateRangePicker/DateRangePicker.tsx`       | `CalendarIcon`, `ChevronDownIcon`, `ChevronLeftIcon`, `ChevronRightIcon`                                                                               |
| `src/Empty/Empty.tsx`                           | `InboxIcon`                                                                                                                                            |
| `src/ErrorPage/ErrorPage.tsx`                   | `LockIcon`, `SearchIcon`, `AlertTriangleIcon` (status map)                                                                                             |
| `src/FileUpload/FileUpload.tsx`                 | `UploadIcon`, `XIcon`                                                                                                                                  |
| `src/Kanban/Kanban.tsx`                         | `PlusIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `ChevronUpIcon`, `ChevronDownIcon`                                                                  |
| `src/LoginForm/LoginForm.tsx`                   | `AlertCircleIcon`                                                                                                                                      |
| `src/Modal/Modal.tsx`                           | `XIcon`                                                                                                                                                |
| `src/NotificationCenter/NotificationCenter.tsx` | `BellIcon`, `InboxIcon`, `CheckIcon`, `ArrowRightIcon`, `XIcon`, plus kind map (`CheckCircleIcon`, `AlertTriangleIcon`, `AlertCircleIcon`, `InfoIcon`) |
| `src/SavedViews/SavedViews.tsx`                 | `ChevronDownIcon`, `CheckIcon`, `XIcon`, `PlusIcon`                                                                                                    |
| `src/Steps/Steps.tsx`                           | `CheckIcon`                                                                                                                                            |
| `src/Toast/Toast.tsx`                           | `XIcon`                                                                                                                                                |
| `src/Tree/Tree.tsx`                             | `ChevronDownIcon`                                                                                                                                      |

Do not migrate `SegmentedControl` or `Timeline`; they keep `<Icon name={item.icon}>`.

- [ ] **Step 4: Replace the finite dynamic maps**

`Alert` — replace the name map with components:

```tsx
import {
  AlertCircleIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  InfoIcon,
  XIcon,
} from '../Icon/icons';
import type { IconComponentProps } from '../Icon/types';

const TONE_ICONS: Record<AlertTone, ComponentType<IconComponentProps>> = {
  info: InfoIcon,
  success: CheckCircleIcon,
  warning: AlertTriangleIcon,
  danger: AlertCircleIcon,
};
// const ToneIcon = TONE_ICONS[tone]; <ToneIcon size={16} />
```

`NotificationCenter` — replace `kindIcon` with:

```tsx
const KIND_ICONS: Record<NonNullable<Notification['kind']>, ComponentType<IconComponentProps>> = {
  success: CheckCircleIcon,
  warning: AlertTriangleIcon,
  danger: AlertCircleIcon,
  info: InfoIcon,
};
// const KindIcon = KIND_ICONS[n.kind ?? 'info']; {n.icon ?? <KindIcon size={16} />}
```

`ErrorPage` — keep the `icon` name in `DEFAULTS` for `data-icon`, and add:

```tsx
const DEFAULT_ICONS: Record<ErrorStatus, ComponentType<IconComponentProps>> = {
  403: LockIcon,
  404: SearchIcon,
  500: AlertTriangleIcon,
};
// const DefaultIcon = DEFAULT_ICONS[status] ?? AlertTriangleIcon;
// icon === undefined ? <DefaultIcon size={28} /> : icon
```

`AppShell` — use `collapsed ? ChevronRightIcon : ChevronLeftIcon`; the fallback becomes `<InboxIcon size={16} />`.

- [ ] **Step 5: Add component tests for the finite maps**

Extend the existing tests (follow their render helpers):

- `Alert.test.tsx`: for each tone, assert the rendered SVG equals `renderToStaticMarkup(ICONS[toneIcon])` (no `onDismiss`, so the tone icon is the only SVG).
- `NotificationCenter.test.tsx`: open the panel with one notification per kind and assert each item icon matches the corresponding `ICONS` geometry. Keep the existing custom-icon test.
- `ErrorPage.test.tsx`: the existing table already checks `data-icon`; add an assertion that the SVG markup matches the default icon for 403/404/500.
- `SegmentedControl.test.tsx` and `Timeline.test.tsx` already assert icon SVGs; do not change their public props.

- [ ] **Step 6: Run the guard and component tests**

```bash
node packages/components/scripts/check-icon-tree-shaking.mjs
npm run test --workspace=@enterpriseui/components -- --run src/Alert src/NotificationCenter src/ErrorPage src/Modal src/SegmentedControl src/Timeline
```

Expected: guard prints `PlusIcon` and `Modal` under their limits; all focused component tests pass.

- [ ] **Step 7: Verify no static `<Icon name>` remains outside the allowed dynamic files**

```bash
grep -rn '<Icon' packages/components/src --include='*.tsx' \
  | grep -v 'Icon.test.tsx' \
  | grep -v 'Icon/icons.tsx' \
  | grep -v 'SegmentedControl' \
  | grep -v 'Timeline'
```

Expected: no output.

- [ ] **Step 8: Commit**

```bash
git add packages/components/scripts/check-icon-tree-shaking.mjs packages/components/package.json packages/components/src
git commit -m "refactor(icon): use named icons internally and guard bundle size"
```

---

### Task 4: Document the API, add the changeset, and run the full gate

**Files:**

- Modify: `apps/docs/src/content/docs/foundations/icons.mdx`
- Modify: `packages/components/README.md`
- Create: `.changeset/tree-shakeable-icons.md`

- [ ] **Step 1: Add the tree-shaking section to the Icon docs**

After the first `<Icon>` usage example, add:

````md
## Tree-shaking

Named icon components import only the geometry they need:

```tsx
import { SearchIcon } from '@enterpriseui/components';

export function SearchButton() {
  return (
    <button type="button" aria-label="Tìm kiếm">
      <SearchIcon size={16} />
    </button>
  );
}
```

`<Icon name="search" />` vẫn tiện cho icon động, nhưng nó kéo toàn bộ bộ icon.
Dùng named component khi bundle size quan trọng.
````

Keep the existing `<Icon>` examples and the gallery; they document the full-set API.

- [ ] **Step 2: Add the same guidance to the components README**

Add a short “Icons” section with one named-import example and the trade-off sentence. The snippet must be valid TSX because the README is scanned by `docs:snippets`.

- [ ] **Step 3: Add the changeset**

Create `.changeset/tree-shakeable-icons.md`:

```md
---
'@enterpriseui/components': minor
---

Add tree-shakeable named icon components (`PlusIcon`, `ArrowUpIcon`, …).
`<Icon name="…">` and `ICONS` remain available as the full-set convenience API.
Static internal icon usages now import named components, so common components
no longer pull the whole icon set.
```

The fixed group bumps `@enterpriseui/tokens` to `0.2.0`.

- [ ] **Step 4: Run the docs snippet check**

Run: `npm run docs:snippets`
Expected: all snippets typecheck; the named-import example resolves through the existing root path mapping.

- [ ] **Step 5: Run the full gate**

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

Expected: every command exits 0. The components build prints the new bundle size; it must stay under 150 KiB gzip. The test run includes the new bundle guard.

- [ ] **Step 6: Check the tarball and run the consumer check**

```bash
npm pack --workspace=@enterpriseui/components --dry-run
```

Expected: the same package file count as before (named icons live in `dist/index.js` / `dist/index.d.ts`; no new files).

Then repeat the consumer check from the spec with the packed tarball from this branch (the version stays `0.1.0` until the Version Packages PR bumps it):

- Vite + React 18.3 + TS 5.9;
- `moduleResolution: "bundler"`, `skipLibCheck: false`, `noUncheckedSideEffectImports: true`;
- import `PlusIcon`, run `tsc -b` and `vite build`;
- one-icon JS ≤ 8 KiB gzip excluding React; no `refresh-cw` path in the output;
- import `Modal` and confirm no unrelated icon geometry.

- [ ] **Step 7: Commit**

```bash
git add apps/docs/src/content/docs/foundations/icons.mdx packages/components/README.md .changeset/tree-shakeable-icons.md
git commit -m "docs(icon): document named tree-shakeable icons"
```

---

## Verification Map

| Spec requirement                   | Task / evidence                                    |
| ---------------------------------- | -------------------------------------------------- |
| Named icon parity                  | Task 2 `icons.test.tsx` + manifest check           |
| All 1,263 icons have components    | Task 2 `every registered icon…` + uniqueness       |
| Internal static migration          | Task 3 table + grep step + `Modal` guard           |
| Finite dynamic maps                | Task 3 Alert/NotificationCenter/ErrorPage tests    |
| Dynamic `IconName` props unchanged | Task 3 SegmentedControl/Timeline tests             |
| Bundle size guard                  | Task 3 `check-icon-tree-shaking.mjs` in `npm test` |
| Docs/README                        | Task 4 docs snippet check                          |
| Release                            | Task 4 changeset + full gate                       |
| Consumer proof                     | Task 4 packed-tarball check                        |
