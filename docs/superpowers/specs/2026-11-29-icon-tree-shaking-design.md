# Icon Tree-Shaking Design

Date: 2026-11-29
Status: Final — awaiting approval
Base: `packages/components/src/Icon/`, `packages/components/src/index.ts`,
`apps/docs/src/content/docs/foundations/icons.mdx`, consumer check of
`@enterpriseui/components@0.1.0`.

## 1. Intent & why

The published `0.1.0` package was validated in a clean Vite 8 + React 18.3.1 +
TypeScript 5.9.3 app (`moduleResolution: "bundler"`, `skipLibCheck: false`,
`noUncheckedSideEffectImports: true`). Typecheck and build passed, but the
bundle exposed one problem:

| App                        |         JS raw |       JS gzip |
| -------------------------- | -------------: | ------------: |
| No `Icon`                  |      142.15 kB |      46.37 kB |
| One `<Icon name="plus" />` |      470.01 kB |     100.08 kB |
| Delta                      | **+327.86 kB** | **+53.71 kB** |

`Icon` imports `ICONS`, a record containing the geometry of all 1,263 icons.
Importing one icon therefore pulls the whole set. Internal components also use
`<Icon name>` (33 static usages across 16 component files, plus 6 dynamic
lookups), so an app using those
components pays the same cost even when it never renders `<Icon>` directly.
Consumers currently have no way to import a single icon.

The goal is to make individual icons tree-shakeable without breaking the
existing convenient `<Icon name>` API.

## 2. Goals

- G1: `import { PlusIcon } from '@enterpriseui/components'` includes only the
  Plus geometry plus the shared SVG wrapper in a tree-shaking bundler.
- G2: Keep `<Icon name="plus" />` and the `ICONS` export working unchanged, for
  consumers who prefer the name-based API and accept the full set.
- G3: Migrate internal static `<Icon name>` usages to named icon components so
  common components (Modal, Combobox, FileUpload, Calendar, …) do not pull the
  full icon set.
- G4: Every `IconName` has a named component; the existing `IconName` generator,
  geometry manifest and Lucide provenance checks keep passing.
- G5: A CI bundle guard proves that a one-icon import and a component with
  internal icons stay small.
- G6: Docs and package README explain both APIs and the bundle trade-off.

Non-goals:

- Removing `Icon` or `ICONS`, or changing their behavior.
- Changing icon names, geometry, the Lucide version or the icon gallery.
- Adding per-icon package subpaths (the root named exports are the public API).
- Changing `SegmentedControlItem.icon` / `TimelineItem.icon` prop types.
- Per-component deep imports for non-icon components.
- A separate `@enterpriseui/icons` package.
- Lazy/dynamic loading of icon geometry.
- Changing the full-library bundle limit.

Anti-goals:

- A named icon import still pulls the full `ICONS` map.
- Breaking existing root imports, accessibility attributes or rendered markup.
- Duplicating geometry in the source or in the published output.
- Adding a runtime dependency.
- A guard that only checks a hand-built module graph rather than a realistic
  Vite/Rollup consumer bundle.

## 3. Constraints

- React 18.3 peer dependencies; no runtime JavaScript dependency beyond
  `@enterpriseui/tokens`.
- CSS Modules only; `Icon.module.css` remains the wrapper style.
- One Vite library entry (`src/index.ts`), `tsc` declarations, the CSS strip
  step and the 150 kB gzip library limit stay in place.
- `sideEffects` is `["**/*.css"]`; icon JavaScript must remain side-effect-free
  so bundlers can drop unused exports.
- TypeScript strict; the docs snippet checker typechecks examples against the
  source via the existing `@enterpriseui/components` path mapping.
- Generated/checked files are committed; `gen:icon-types`,
  `gen:icon-manifest` and `check-icon-provenance` must keep working (updated
  where the source format changes).
- Scripts normalize CRLF for Windows checkouts; Prettier formatting applies.
- `icons.manifest.json` is a geometry allowlist and must not change as a result
  of this refactor.

## 4. Public API

Existing, unchanged:

```tsx
import { Icon, ICONS } from '@enterpriseui/components';

<Icon name="plus" size={16} label="Thêm" />;
```

New:

```tsx
import { PlusIcon } from '@enterpriseui/components';

<PlusIcon size={16} label="Thêm" />;
```

- Every `IconName` gets a named component with the `Icon` suffix:
  `plus` → `PlusIcon`, `arrow-up` → `ArrowUpIcon`,
  `axis-3d` → `Axis3dIcon`, `a-arrow-down` → `AArrowDownIcon`.
- Props: `IconComponentProps = Omit<IconProps, 'name'>`, i.e. `size`, `label`
  and `className`.
- Named components render the same `<svg>` wrapper and accessibility contract
  as `Icon`: default `size={16}`, `aria-hidden` unless `label` is set,
  `role="img"` + `<title>` when labelled, same viewBox/stroke/class merging.
- `Icon` and `ICONS` stay public. Docs describe them as the full-set
  convenience API.
- Naming collisions fail the generator/test: two icon names may not produce the
  same `XIcon` export.

## 5. Source architecture

- `src/Icon/SvgIcon.tsx` extracts the current SVG wrapper from `Icon.tsx`.
  Props: `IconComponentProps & { children: ReactNode }`. It stays internal
  (not exported from the package root).
- `src/Icon/Icon.tsx` becomes:

  ```tsx
  export function Icon({ name, ...props }: IconProps) {
    return <SvgIcon {...props}>{ICONS[name]}</SvgIcon>;
  }
  ```

- `src/Icon/icons.tsx` defines each geometry once, exports the named component
  and builds the map from the same nodes:

  ```tsx
  const PlusPaths = (
    <>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </>
  );

  export function PlusIcon(props: IconComponentProps) {
    return <SvgIcon {...props}>{PlusPaths}</SvgIcon>;
  }

  // … one block per icon …

  export const ICONS: Record<IconName, ReactNode> = {
    plus: PlusPaths,
    // …
  };
  ```

  A one-off codemod converts the current map (1,263 inline entries) into this
  shape. After that, `icons.tsx` remains the source of truth; no geometry is
  duplicated between the map and the components.

- `src/Icon/types.ts` adds `IconComponentProps`; `IconName` generation is
  unchanged.
- `src/index.ts` exports the icon module (`export * from './Icon/icons'` or an
  equivalent generated list) plus `Icon`, `IconProps`, `IconComponentProps` and
  `IconName`. `ICONS` remains exported.
- `check-icon-provenance.mjs` reads the `Paths` constants and the map instead of
  inline map values, then compares to Lucide exactly as today.
  `gen-icon-types.mjs` still parses the map keys; `gen-icon-manifest.mjs` still
  imports `ICONS`.

Why one module rather than 1,263 files: a root ESM barrel is tree-shakeable in
Vite/Rollup, avoids 1,263 files plus 1,263 declaration files in the tarball, and
keeps the build at one entry. The bundle guard is the proof. If it fails, the
builder may split `icons.tsx` into modules as an implementation detail, but the
public API stays the root named exports.

## 6. Internal migration

- Move the 33 static `<Icon name="…">` usages in 16 component files, plus
  `ErrorPage`'s dynamic status icon (17 component files in total), to the
  corresponding named components. Examples: `Modal` (x), `Combobox`
  (x, chevron-down), `FileUpload` (upload, x), `Calendar` (chevrons),
  `SavedViews` (chevron-down, check, x, plus), `Kanban` (plus, chevrons).
- Finite dynamic maps become local maps of named components:
  - `Alert` tone → its 3–4 tone icons plus the close icon.
  - `NotificationCenter` kind → its finite kind icons plus bell/inbox/check/
    arrow-right/x.
  - `ErrorPage` status defaults → the finite default icons.
- Keep `<Icon name>` for the two genuinely data-driven `IconName` props:
  `SegmentedControlItem.icon` and `TimelineItem.icon`. These components keep
  the full-map cost; changing their props to `ReactNode` is a later breaking
  slice. Document the limitation.
- Do not change any public prop types in this slice.
- `Icon.test.tsx` keeps testing the legacy component; add coverage for the named
  components and the naming contract.

## 7. Build & packaging

- Keep the single Vite library entry. Named icons are part of `dist/index.js`
  and `dist/index.d.ts`; no new package subpath or `exports` entry.
- `tsc` emits the per-icon declarations under `dist/Icon/icons.d.ts`; the root
  declaration re-exports them.
- `files` already includes `dist` and the CSS strip step ignores the new
  declarations (they contain no CSS specifiers).
- The full-library gzip size may grow slightly from 1,263 tiny wrappers; it must
  stay under the existing 150 kB limit.
- `npm pack --dry-run` must include the updated `dist/index.js` and
  `dist/index.d.ts`; the tarball must not contain duplicate geometry.

## 8. Verification

- Unit tests:
  - A named component renders the same markup as `<Icon>` for a sample covering
    single-path, multi-path, aliased and digit names (`plus`, `arrow-up`,
    `check-circle`, `axis-3d`, `a-arrow-down`).
  - Accessibility: `label` produces `role="img"`, `aria-label` and `<title>`;
    no `label` produces `aria-hidden="true"`.
  - `size` and `className` are applied.
  - Every `ICONS` key has a corresponding named export; conversion collisions
    fail.
  - Existing icon manifest, provenance, type-generation and render tests pass.
- Bundle guard (`packages/components/scripts/check-icon-tree-shaking.mjs`):
  - Build a temp entry importing `{ PlusIcon }` from the package source with
    Vite, React external. Assert the JS is ≤ 8 kB gzip and contains no
    unrelated icon geometry (e.g. a `refresh-cw`/`zoom-in` path).
  - Build a temp entry importing a static-icon component such as `{ Modal }`
    (uses x) or `{ FileUpload }` (upload/x). Assert the JS is ≤ 15 kB gzip and
    no unrelated icon geometry is present.
  - Run the guard from the components `test` script so the root `npm test` and
    CI exercise it.
- Consumer check (manual or CI fixture): install the packed tarball into a clean
  Vite + React 18 + TS 5.9 app, `tsc --noEmit` with the strict options above,
  import one named icon, `vite build`, and record the delta versus a no-icon
  build.
- Full gate: `npm test`, workspace typecheck, `docs:snippets`, lint,
  `format:check` and the three builds.
- Changeset: minor for `@enterpriseui/components`; the fixed group bumps
  `@enterpriseui/tokens` to `0.2.0` as well.

## 9. Risks & decisions

- **Tree-shaking requires a modern bundler.** Vite/Rollup (and modern Webpack/
  esbuild) drop unused named exports; older CJS consumers may still pull the
  barrel. Docs point at the guard-verified behavior; `<Icon>` remains the
  fallback. This is acceptable for a React 18 ESM library.
- **One large module.** `icons.tsx` grows in source and `dist/index.js` carries
  all wrappers, but consumer bundles keep only what they import. If build time
  or bundler parsing becomes a problem, splitting modules is a builder call.
- **Dynamic icon-name props.** `SegmentedControl` and `Timeline` still import
  `Icon` and therefore the full map. Documented; follow-up may change those
  props to `ReactNode`.
- **Codemod size.** The transformation touches every icon. The geometry
  manifest must stay byte-identical; provenance and render tests catch mistakes.
- **`ICONS` remains public.** It is a full-set escape hatch, not deprecated in
  this slice; docs say so explicitly.
- **Release window.** `0.2.0` needs a successful trusted-publishing run; if the
  current trust config expires before the Version Packages PR is merged,
  recreate it first.
- **No per-icon subpaths.** If a target bundler cannot tree-shake the root
  barrel, adding subpaths is a follow-up, not part of this API.

## 10. Out of scope / follow-ups

- Changing `SegmentedControlItem.icon` and `TimelineItem.icon` to `ReactNode`.
- Per-icon package subpaths or a separate icons package.
- Removing or deprecating `Icon`/`ICONS`.
- Lazy-loading icon geometry.
- New icons or a Lucide upgrade.
- Tree-shaking for non-icon components (already works for unused components).

## 11. Definition of Done

1. A consumer importing one named icon adds ≤ 8 kB gzip excluding React and
   contains no unrelated icon geometry.
2. A consumer importing a static-icon component (Modal/FileUpload) does not pull
   the full set.
3. `<Icon name>` and `ICONS` render exactly as before; all existing tests pass.
4. Every icon has a named component; naming collisions fail the gate.
5. `icons.manifest.json` is unchanged; provenance, type generation and manifest
   checks pass.
6. Docs (`foundations/icons.mdx`) and `packages/components/README.md` show both
   APIs and the trade-off; snippets typecheck.
7. The bundle guard runs in CI and the full gate is green.
8. A minor changeset is present; the release notes mention named icons.
