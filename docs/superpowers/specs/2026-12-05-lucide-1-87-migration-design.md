# Lucide 1.87 Migration Design

Date: 2026-12-05
Status: Final — awaiting approval
Base: `packages/components/src/Icon/`, `packages/components/scripts/`,
`packages/components/THIRD_PARTY_NOTICES.md`.

## 1. Intent & why

`@enterpriseui/components` pins `lucide-static` at `0.545.0`. This migration
targets `1.87.0` (2,502 SVGs versus 1,866). `1.88.0` was published while the
work was in progress; it adds four icons but leaves every catalog glyph
unchanged, so moving the pin again is the same `sync:icons` step.

The repo bundles 1,263 curated icons; comparing that catalog with 1.87.0 gives:

| Result                           |                       Count |
| -------------------------------- | --------------------------: |
| Geometry identical               |                         911 |
| Geometry changed upstream        |                         350 |
| Names no longer shipped upstream | 2 (`pocket`, `rail-symbol`) |

The 350 changes are real upstream geometry revisions (`trash`, `calendar`,
`file`, `clock`, `eye-off`, …), not formatting or attribute reordering. A
migration therefore changes how icons look in every consumer, while the public
API must stay untouched: `IconName`, the named `*Icon` components, `ICONS` and
`Icon` all keep their current shape.

Lucide 1.87 also rewrote its LICENSE (new copyright line, explicit Feather
list) and removed 19 icons upstream, including brand marks.

## 2. Goals

- G1: Pin `lucide-static` to exact `1.87.0` and refresh the catalog geometry
  from that package.
- G2: Rewrite exactly the 350 changed icons; the 911 unchanged icons must not
  appear in the diff.
- G3: Keep `pocket` and `rail-symbol` registered with their `0.545.0` geometry
  so no `IconName` or named export disappears.
- G4: Make the sync reproducible: a committed `sync:icons` command rewrites
  geometry from the installed package, skips frozen icons and honours aliases.
- G5: Make provenance version-aware and enforce the frozen list: fail when a
  frozen icon returns upstream, when its frozen geometry drifts, or when it is
  dropped from the registry.
- G6: Regenerate `icons.manifest.json`; `types.ts` and the icon count (1,263)
  stay unchanged.
- G7: Update `THIRD_PARTY_NOTICES.md` for the 1.87 license and the frozen
  0.545 geometry.
- G8: Ship a minor changeset and a green full gate, plus a visual old-vs-new
  artifact for review.

Non-goals:

- Adding, renaming or removing catalog icons; changing `IconName`.
- Changing `Icon`, `ICONS`, named icon components or their props.
- Splitting `icons.tsx`, changing the tree-shaking guard or the bundle limit.
- Changing the gallery, its 1,263 labels or docs API examples.
- Removing the two frozen icons (that is a future breaking major).
- Any runtime dependency or build-tool change.

## 3. Frozen icons

`pocket` (brand mark) and `rail-symbol` have no replacement in 1.87;
`pocket-knife`, `trailer` and `train-track` are different icons. Dropping them
would remove two `IconName` members and two named exports, which this repo
treats as a breaking change. The migration keeps both registered with their
0.545.0 geometry:

- `sync-icons.mjs` never rewrites a frozen block.
- `check-icon-provenance.mjs` does not compare frozen icons to the installed
  package (the files do not exist there). Instead it pins a SHA-256 of each
  frozen icon's canonical geometry and fails on drift.
- The same check fails if a frozen name disappears from the registry, or if
  Lucide ships it again — at that point the icon must be unfrozen and resynced.
- `THIRD_PARTY_NOTICES.md` states that the frozen geometry is from Lucide
  `0.545.0` (ISC) and reproduces that copyright line alongside the 1.87 text.

The `pocket` brand mark remains subject to its owner's trademark; it is kept
only for backwards compatibility and identification, with no endorsement
claimed. A future major may remove both names.

## 4. Tooling

### `scripts/lucide-config.mjs` (new)

Single source for the two exceptions:

- `LUCIDE_ALIASES = { refresh: 'refresh-cw' }` — catalog names that reuse
  another Lucide file's geometry.
- `FROZEN_ICONS` — keyed by catalog name, each entry has `frozenAt`,
  `geometrySha256` (SHA-256 of the canonical geometry) and `reason`.

`check-icon-provenance.mjs` and `sync-icons.mjs` both import it; the alias list
stops being duplicated.

### `scripts/icon-provenance.mjs` (new)

Shared parser and provenance logic, imported by the sync tool, the CLI and the
tests:

- `parseIconRegistry` reads the `*Paths` constants and the `ICONS` map.
- The SVG parser accepts exactly the seven self-closing leaf elements Lucide has
  shipped (`circle`, `ellipse`, `line`, `path`, `polygon`, `polyline`, `rect`)
  with double-quoted attributes. `polygon` is needed to replay the 0.545 baseline.
  Wrappers (`<g>`, `<defs>`, `<mask>`), mixed-case or namespaced tags
  (`<linearGradient>`, `<svg:path>`) and anything else fail loudly instead of
  being dropped; quoted root and child values may contain `>`, and empty
  geometry is rejected.
- `canonicalIconMarkup` applies the same strict parser to a registry block
  (single leaf, bare fragment or parenthesised fragment), so a wrapper added to
  `icons.tsx` is a hard error rather than silently ignored.
- `planIconSync` resolves the geometry each non-frozen icon should have and
  treats an alias whose target is frozen as frozen. Blocks are planned once: a
  shared `*Paths` block that mixes frozen and unfrozen icons, or resolves to
  different geometry, is an error. Unreadable (`missing`) and unparseable
  (`invalid`) upstream files are collected instead of aborting at the first
  icon, and `updated` / `unchanged` / `frozenEntries` count catalog entries.
  `readSvg` is injected, so sync planning is unit-tested without the
  filesystem.
- `formatFrozenVersions` is shared by the sync header and the check log.
- `checkIconProvenance` returns `errors` plus `upstream`, `aliased`,
  `aliasedFrozen` and `frozenDefinitions` counts, `frozenVersions` (the
  distinct frozen versions as a string) and `staleAliases`. An icon whose
  upstream file fails to parse is reported as an error and is not counted as
  `upstream`.

### `scripts/sync-icons.mjs` (new)

Reads `icons.tsx`, parses the `*Paths` constants and the `ICONS` map with
`parseIconRegistry`, then plans the rewrite with `planIconSync`:

1. Resolves the Lucide file (`LUCIDE_ALIASES` first).
2. Reads it from the installed `lucide-static` package.
3. Converts the inner SVG children to JSX through the shared strict parser
   (self-closing leaf tags, camelCase attribute names), failing on wrappers or
   unknown elements.
4. Replaces the `const XPaths = …;` block.
5. Updates the file header to the installed version, adding the frozen note
   only when frozen files are absent upstream.

Entries whose own name or alias target is frozen are skipped and counted as
`frozenEntries`. A shared `*Paths` block is planned once, and a block that mixes
frozen and unfrozen icons or resolves to different geometry is an error. A
changed block is detected by comparing canonical geometry, so Prettier wrapper
differences do not count. `updated` / `unchanged` count catalog entries (not
blocks), so on a successful run the three totals add up to the registry size.
Missing and unparseable upstream files are collected and reported together; the
command writes nothing and exits non-zero on either kind of error, naming every
affected icon. Running it against `0.545.0` before the bump must rewrite `0`
icons, proving the converter is faithful.

### `scripts/check-icon-provenance.mjs` (modify)

- Read the version from `lucide-static/package.json` instead of hardcoding it.
- Import `LUCIDE_ALIASES` and `FROZEN_ICONS` from the config module.
- Delegate parsing and frozen/alias logic to `icon-provenance.mjs`; skip frozen
  names in the upstream comparison, hash their canonical geometry and enforce
  the pinned SHA-256 plus the stale/returned checks.
- Report `verified (direct, aliased, aliased-to-frozen, frozen)` counts with the
  live version.

### Generated files

- `icons.tsx`: exactly 350 geometry blocks plus the header.
- `icons.manifest.json`: regenerate. Comparing the old and new manifests must
  show exactly 350 changed hashes and 1,263 entries.
- `types.ts`: `gen-icon-types --check` must pass untouched.
- `icons.removed.json` and the gallery count stay untouched.

## 5. Public API & versioning

No public API change: same `IconName` union, same `*Icon` exports, same `Icon`
and `ICONS`, same props. The visual output of 350 icons changes, which is
user-visible, so the changeset is `minor` for `@enterpriseui/components`; the
fixed group bumps `@enterpriseui/tokens` with it. Nothing is published as part
of this PR.

`check-icon-tree-shaking.mjs` keeps using the `refresh-cw` path as its leak
sentinel; that geometry is identical in 1.87, so the guard stays meaningful.

## 6. Verification

- Pre-bump: `sync:icons` on `0.545.0` rewrites 0 icons and leaves a clean
  `git diff` after Prettier.
- Post-bump: `sync:icons` reports 350 updated, 911 unchanged, 2 frozen.
- Manifest diff: exactly 350 hash changes, 1,263 keys.
- `gen-icon-types --check`, provenance and the full component test suite pass.
- Frozen guard negative check: tampering with a frozen block fails with a
  frozen-hash message; restoring it passes again.
- Full gate: `npm test`, workspace typechecks, `docs:snippets`, lint,
  `format:check`, components/showcase/docs builds, `check:dist-types`,
  `check:react18`.
- A self-contained HTML artifact in gitignored `.superpowers/` renders old and
  new geometry side by side for all 350 changed icons.

## 7. Risks

- **Visual change in 350 icons.** Intended; the changeset calls it out and the
  review artifact makes it inspectable.
- **Frozen brand icon.** `pocket` was removed upstream. Keeping it preserves
  compatibility at the cost of carrying an upstream-removed brand mark; the
  notice documents this and a future major can drop it.
- **Frozen hash maintenance.** Changing a frozen block intentionally requires
  updating `lucide-config.mjs`. That is deliberate friction.
- **Converter fidelity.** A bad SVG-to-JSX conversion would break rendering;
  the 0.545 no-op run, the manifest hashes, provenance and the Icon tests
  catch it.
- **Formatting drift.** The script emits raw geometry and the plan runs
  Prettier; `format:check` is the gate.
- **Upstream keeps moving.** 1.87 is pinned exactly; the sync command makes
  the next bump repeatable.

## 8. Definition of Done

1. `lucide-static` is exactly `1.87.0`; lockfile updated.
2. 350 geometry blocks changed, 911 untouched, `pocket`/`rail-symbol` frozen.
3. `IconName`, named exports and icon count are unchanged.
4. Provenance uses the live version and enforces the frozen hashes.
5. Manifest regenerated; type generation check passes.
6. Notices describe 1.87 plus the frozen 0.545 geometry.
7. Minor changeset present.
8. Full gate green and the visual review artifact generated.
