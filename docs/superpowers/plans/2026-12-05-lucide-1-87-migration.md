# Lucide 1.87 Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the bundled icon catalog from `lucide-static` 0.545.0 to exact 1.87.0 without changing the public icon API.

**Architecture:** A committed `sync-icons.mjs` rewrites the `*Paths` geometry constants from the installed `lucide-static` package, driven by a shared `lucide-config.mjs` that holds the `refresh` alias and two frozen icons. `check-icon-provenance.mjs` becomes version-aware and pins the frozen geometry by SHA-256. The manifest is regenerated; `types.ts` and the 1,263-name catalog stay unchanged.

**Tech Stack:** Node 24 ESM scripts, React 19/18.3, TypeScript 6, Vite 8, Vitest 5, Prettier, Changesets.

**Spec:** `docs/superpowers/specs/2026-12-05-lucide-1-87-migration-design.md`

## Global Constraints

- `lucide-static` is pinned exactly to `1.87.0`; use an exact version, not a range.
- Catalog is 1,263 icons: 350 change, 911 stay byte-identical, 2 (`pocket`, `rail-symbol`) stay frozen at 0.545.0 geometry.
- Public API is frozen: `IconName`, all `*Icon` exports, `ICONS`, `Icon` and their props must not change.
- Never hand-author SVG geometry; every non-frozen block comes from the installed package.
- No new runtime dependency; icon JavaScript stays side-effect-free.
- Scripts normalize CRLF to LF; Prettier formats the output.
- The changeset is `minor` for `@enterpriseui/components` (the fixed group bumps tokens with it).
- Do not regenerate `icons.removed.json`, the gallery or `types.ts`.

## Review Focus

- A catalog icon has no same-named SVG in 1.87 (renamed/removed): the sync must fail loudly and list it, not silently leave stale or drop the block.
- A frozen icon returns upstream: provenance must fail and force an unfreeze/resync, not keep stale geometry or overwrite it.
- The `refresh` alias drifts from `refresh-cw`: both the alias assertion in `Icon.test.tsx` and the provenance alias path must catch it.
- Single-path, long-path and multi-child SVGs are re-serialised with different wrappers: canonical comparison, the manifest and the render tests must prove the geometry is identical where expected.
- The dependency range drifts from exact: the lockfile and package metadata must keep `1.87.0` exact.

---

### Task 1: Reproducible sync tooling (no catalog change)

**Files:**

- Create: `packages/components/scripts/lucide-config.mjs`
- Create: `packages/components/scripts/sync-icons.mjs`
- Modify: `packages/components/scripts/icon-provenance.mjs`
- Modify: `packages/components/scripts/check-icon-provenance.mjs`
- Modify: `packages/components/package.json`

**Interfaces:**

- Produces: `canonicalIconMarkup(markup: string): string` exported from `icon-provenance.mjs`; it collapses every self-closing child tag to a sorted, whitespace-free attribute string.
- Produces: `LUCIDE_ALIASES: Record<string, string>` and `FROZEN_ICONS: Record<string, { frozenAt: string; geometrySha256: string; reason: string }>` from `lucide-config.mjs`.
- Produces: `npm run sync:icons --workspace=@enterpriseui/components`, which prints `N updated, M unchanged, K frozen`; it writes nothing and exits non-zero when an SVG is missing or unparseable.

- [ ] **Step 1: Export the canonical helper**

Move the `canonical` function out of `check-icon-provenance.mjs` into
`icon-provenance.mjs` as `export function canonicalIconMarkup(markup)`, with
the body unchanged (attribute names camelCase, values whitespace-normalised,
sorted, no quotes). Have the check script import it. The frozen hashes below
stay stable because the function is byte-for-byte the same logic.

- [ ] **Step 2: Create the config module**

`packages/components/scripts/lucide-config.mjs`:

```js
/** Catalog names that deliberately reuse another Lucide file's geometry. */
export const LUCIDE_ALIASES = { refresh: 'refresh-cw' };

/**
 * Icons Lucide removed but the public catalog keeps. The SHA-256 hashes the
 * canonical geometry, so provenance can pin the block without upstream files.
 */
export const FROZEN_ICONS = {
  pocket: {
    frozenAt: '0.545.0',
    geometrySha256: 'fbe2e595b62ba9acfda9445dbb048233292283bb949c0508e93cc0a7c0873b1d',
    reason: 'Brand icon removed in Lucide 1.87; kept for API compatibility.',
  },
  'rail-symbol': {
    frozenAt: '0.545.0',
    geometrySha256: 'e12d219f9418b157da7e1dc5970a740fc26d69be1a3f35544d451ac43ddc92b3',
    reason: 'Removed in Lucide 1.87 with no replacement; kept for API compatibility.',
  },
};
```

- [ ] **Step 3: Create the sync script**

`packages/components/scripts/sync-icons.mjs` must:

1. Read `src/Icon/icons.tsx` and parse it with `parseIconRegistry`.
2. Resolve `lucide-static` with `createRequire(import.meta.url)`; take both the
   version and the `icons/` directory from its resolved `package.json`.
3. For each registry entry: skip it when its own name or its resolved alias
   target is in `FROZEN_ICONS`. Plan each `*Paths` block once; a block that mixes
   frozen and unfrozen icons, or resolves to different canonical geometry, is an
   error. Resolve the Lucide file name through `LUCIDE_ALIASES` and collect
   absent files in `missing` (only `ENOENT`; rethrow other filesystem errors).
4. Convert the inner SVG markup to JSX children through the shared strict
   parser: match self-closing leaf tags from the allowlist (`circle`, `ellipse`,
   `line`, `path`, `polygon`, `polyline`, `rect`), trim and collapse attribute
   whitespace, camelCase hyphenated attribute names, and emit
   `<tag attr="…" />`. Reject wrappers, mixed-case/namespaced tags and empty
   geometry; collect unparseable files in `invalid` instead of aborting at the
   first one.
5. Render one child as its own leaf tag (`navigation` stays `<polygon … />`),
   several as `(\n  <>\n    …\n  </>\n)`, and replace the matching
   `^const <PathsName> = …;$` block.
6. Compare canonical geometry before replacing, counting `updated` versus
   `unchanged` per catalog entry.
7. Rewrite the header from `// Icon geometry from Lucide <version>` through the
   `THIRD_PARTY_NOTICES.md` line. Append the frozen note only when a frozen
   file is absent from the installed package.
8. Report `missing` and `invalid` together; write nothing and exit non-zero if
   either is non-empty. Otherwise write the file and print
   `<N> updated, <M> unchanged, <K> frozen (lucide-static <version>)`.

Add to `packages/components/package.json` scripts:

```json
"sync:icons": "node scripts/sync-icons.mjs"
```

- [ ] **Step 4: Prove the converter is faithful on 0.545.0**

Run:

```bash
npm run sync:icons --workspace=@enterpriseui/components
npx prettier --write packages/components/src/Icon/icons.tsx
git diff --exit-code packages/components/src/Icon/icons.tsx
```

Expected: `0 updated, 1261 unchanged, 2 frozen (lucide-static 0.545.0)` and a
clean `git diff`. A non-zero count or a diff means the converter re-serialises
geometry differently and must be fixed before the bump.

- [ ] **Step 5: Commit**

```bash
git add packages/components/scripts/lucide-config.mjs \
  packages/components/scripts/sync-icons.mjs \
  packages/components/scripts/icon-provenance.mjs \
  packages/components/scripts/check-icon-provenance.mjs \
  packages/components/package.json
git commit -m "chore(icons): add reproducible lucide sync tooling"
```

### Task 2: Bump to 1.87.0 and rewrite the 350 icons

**Files:**

- Modify: `packages/components/package.json:59`
- Modify: `package-lock.json`
- Modify: `packages/components/src/Icon/icons.tsx`
- Modify: `packages/components/src/Icon/icons.manifest.json`

**Interfaces:**

- Consumes: `sync:icons` from Task 1.
- Produces: the 1.87.0 geometry and manifest used by every later task.

- [ ] **Step 1: Pin the new version**

Change `"lucide-static": "0.545.0"` to `"lucide-static": "1.87.0"` in
`packages/components/package.json`, then run `npm install` from the repo root.
Verify `node -p "require('lucide-static/package.json').version"` prints
`1.87.0`.

- [ ] **Step 2: Rewrite geometry**

```bash
npm run sync:icons --workspace=@enterpriseui/components
npx prettier --write packages/components/src/Icon/icons.tsx
```

Expected: `350 updated, 911 unchanged, 2 frozen (lucide-static 1.87.0)`.
Any `missing from lucide-static 1.87.0` error is a blocker: report the names
instead of adding them to the frozen list.

- [ ] **Step 3: Check the header**

The first lines of `icons.tsx` must read:

```tsx
// Icon geometry from Lucide 1.87.0 (ISC), including portions derived from
// Feather (MIT). See THIRD_PARTY_NOTICES.md for the full license texts.
//
// `pocket` and `rail-symbol` were removed upstream; geometry is frozen at
// 0.545.0 to keep the public IconName stable.
```

- [ ] **Step 4: Regenerate the manifest and verify types**

```bash
npm run gen:icon-manifest --workspace=@enterpriseui/components
npm run gen:icon-types --workspace=@enterpriseui/components -- --check
```

Expected: `Wrote 1263 icon hashes` and `IconName is in sync (1263 icons).`

- [ ] **Step 5: Prove the blast radius**

```bash
git show HEAD:packages/components/src/Icon/icons.manifest.json > /tmp/old-manifest.json
node -e '
const old = require("/tmp/old-manifest.json");
const next = require("./packages/components/src/Icon/icons.manifest.json");
const changed = Object.keys(next.icons).filter((n) => old.icons[n] !== next.icons[n]);
const added = Object.keys(next.icons).filter((n) => !(n in old.icons));
const removed = Object.keys(old.icons).filter((n) => !(n in next.icons));
console.log({ count: next.count, changed: changed.length, added: added.length, removed: removed.length });
'
```

Expected: `{ count: 1263, changed: 350, added: 0, removed: 0 }`.

Then run `git diff --stat` and confirm only `package.json`,
`package-lock.json`, `icons.tsx` and `icons.manifest.json` are touched.

- [ ] **Step 6: Commit**

```bash
git add packages/components/package.json package-lock.json \
  packages/components/src/Icon/icons.tsx \
  packages/components/src/Icon/icons.manifest.json
git commit -m "chore(icons): refresh geometry from lucide-static 1.87.0"
```

### Task 3: Version-aware provenance and frozen enforcement

**Files:**

- Modify: `packages/components/scripts/check-icon-provenance.mjs`

**Interfaces:**

- Consumes: `LUCIDE_ALIASES`, `FROZEN_ICONS`, `canonicalIconMarkup` from Tasks 1–2.
- Produces: a check that reports
  `verified (direct, aliased, aliased-to-frozen, frozen)` with the live Lucide
  version and exits 1 on any frozen violation.

- [ ] **Step 1: Rewrite the check**

Replace the hardcoded alias map and `0.545.0` strings with the config imports
and the installed package version. Keep the canonical comparison for
non-frozen icons. Add, before the normal loop:

1. Remove every `FROZEN_ICONS` name from the comparison map, but first assert
   the name exists in the registry.
2. Fail with `frozen icon <name> is back in lucide-static <version>; remove it
from FROZEN_ICONS and resync` when the upstream SVG exists.
3. Hash the canonical geometry with `node:crypto` SHA-256 and fail when it does
   not equal `geometrySha256`.
4. Keep the stale-alias check and report
   `Icon provenance ok: <checked> icons verified against lucide-static <version> (<direct> direct, <aliased> aliased[, <aliased-to-frozen> aliased-to-frozen], <frozen> frozen at <versions>).`

- [ ] **Step 2: Run the check**

```bash
npm run test --workspace=@enterpriseui/components -- --run
```

Expected: provenance passes with `1261 icons verified … (1260 direct, 1
aliased, 2 frozen at 0.545.0)`, the manifest check and the icon tests pass.

- [ ] **Step 3: Negative frozen check**

Temporarily change one coordinate in `PocketPaths`, run:

```bash
node packages/components/scripts/check-icon-provenance.mjs
```

Expected: exit 1 with `frozen icon pocket geometry changed`. Restore the file
with `git checkout -- packages/components/src/Icon/icons.tsx` and rerun; it
must pass again.

- [ ] **Step 4: Commit**

```bash
git add packages/components/scripts/check-icon-provenance.mjs
git commit -m "fix(icons): verify provenance against the live lucide version"
```

### Task 4: Notices and changeset

**Files:**

- Modify: `packages/components/THIRD_PARTY_NOTICES.md`
- Create: `.changeset/lucide-1-87-geometry.md`

**Interfaces:**

- Produces: accurate licensing text and the release note for the minor bump.

- [ ] **Step 1: Update the notice**

Change the version sentence to 1.87.0. Add one paragraph: `pocket` and
`rail-symbol` keep Lucide 0.545.0 geometry because 1.87.0 removed them, and
reproduce the 0.545 copyright line
(`Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2023 as part
of Feather (MIT). All other copyright (c) for Lucide are held by Lucide
Contributors 2025.`). Replace the license body with the exact 1.87.0 LICENSE:
ISC (`Copyright (c) 2026 Lucide Icons and Contributors`) plus the Feather
icon list and MIT text (`Copyright (c) 2013-present Cole Bemis`).

- [ ] **Step 2: Add the changeset**

`.changeset/lucide-1-87-geometry.md`:

```md
---
'@enterpriseui/components': minor
---

Refresh bundled icon geometry from Lucide 0.545 to 1.87. Public icon names,
`Icon`, `ICONS` and the named icon components are unchanged; 350 icons pick up
upstream geometry fixes. `pocket` and `rail-symbol` were removed upstream and
stay frozen at their 0.545 geometry so existing names keep working.
```

- [ ] **Step 3: Check formatting and licenses**

```bash
npx prettier --write packages/components/THIRD_PARTY_NOTICES.md .changeset/lucide-1-87-geometry.md
node scripts/check-licenses.mjs
```

Expected: `licenses ok`.

- [ ] **Step 4: Commit**

```bash
git add packages/components/THIRD_PARTY_NOTICES.md .changeset/lucide-1-87-geometry.md
git commit -m "docs(icons): update Lucide 1.87 notices and changeset"
```

### Task 5: Full gate, visual review artifact and PR

**Files:**

- Create (gitignored): `.superpowers/lucide-1-87-diff/index.html`
- No committed source changes.

**Interfaces:**

- Consumes: everything from Tasks 1–4.

- [ ] **Step 1: Generate the visual diff**

Write a throwaway Node script under `.superpowers/` that reads the old registry
with `git show origin/main:packages/components/src/Icon/icons.tsx`, reads the
new `icons.tsx`, compares canonical geometry, and emits a self-contained HTML
page with a grid of the 350 changed icons: old SVG and new SVG side by side,
labelled with the icon name. Verify the page lists 350 rows.

- [ ] **Step 2: Run the full gate**

```bash
npm test > /tmp/lucide-tests.log 2>&1; echo "test=$?"
npm --workspaces run typecheck --if-present
npm run docs:snippets
npm run lint
npm run format:check
npm run build --workspace=@enterpriseui/components
npm run check:dist-types
npm run build --workspace=@enterpriseui/showcase
npm run build --workspace=@enterpriseui/docs
npm run check:react18 -- /tmp/lucide-tests.log
```

Expected: every command exits 0; the component bundle stays under 150 KiB
gzip; `check:dist-types` prints `dist declarations typecheck ok`; React 18
prints `no new React warnings` and restores React 19.

- [ ] **Step 3: Check the packed tarball**

```bash
npm pack --dry-run --workspace=@enterpriseui/components
```

Expected: no error; `THIRD_PARTY_NOTICES.md` and `dist/` are present.

- [ ] **Step 4: Push and open the PR**

```bash
git push -u origin chore/lucide-1.87
gh pr create --base main --head chore/lucide-1.87 \
  --title "chore(icons): migrate to lucide-static 1.87" \
  --body-file /tmp/lucide-pr-body.md
```

The PR body must list the 350/911/2 counts, the frozen-icon rationale, the
verification results and a link to the spec. Do not merge without an explicit
`merge đi` from the user.
